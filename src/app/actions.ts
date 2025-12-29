'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { addTransaction, deleteTransaction, getTransactions } from '@/lib/data';
import { BaseTransactionSchema, TransactionSchema } from '@/lib/types';
import { predictFutureExpenses } from '@/ai/flows/predict-future-expenses';
import type { PredictFutureExpensesOutput } from '@/ai/flows/predict-future-expenses';

// The base schema for a transaction from the form, before it has an ID or a final date object.
const AddTransactionFormSchema = BaseTransactionSchema.pick({
    type: true,
    amount: true,
    description: true,
    frequency: true,
    category: true,
}).extend({
  date: z.date(),
}).refine(data => data.type === 'income' || !!data.category, {
  message: 'Category is required for expenses.',
  path: ['category'],
});

export async function addTransactionAction(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries());
    
    // Convert amount to number
    if (data.amount) {
      data.amount = parseFloat(data.amount as string);
    }
    
    // The form sends category as an empty string if it's not applicable (for income)
    // Zod would fail this, so we remove it if it's empty. The refine check will pass.
    if (data.type === 'income' && data.category === '') {
        delete data.category;
    }
    
    if (data.date) {
        data.date = new Date(data.date as string);
    }

    const validatedData = AddTransactionFormSchema.parse(data);
    await addTransaction(validatedData);
    revalidatePath('/');
    return { success: true, message: `${validatedData.type === 'income' ? 'Income' : 'Expense'} added successfully.` };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, message: 'Validation failed', errors: error.flatten().fieldErrors };
    }
    console.error(error);
    return { success: false, message: 'An unexpected error occurred.' };
  }
}

export async function deleteTransactionAction(id: string) {
    try {
        await deleteTransaction(id);
        revalidatePath('/');
        return { success: true, message: 'Transaction deleted successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to delete transaction.' };
    }
}


export async function predictExpensesAction(): Promise<{ success: boolean; data?: PredictFutureExpensesOutput; message?: string }> {
  try {
    const transactions = await getTransactions();
    const expenses = transactions.filter(t => t.type === 'expense');

    if (expenses.length === 0) {
      return { success: false, message: "Not enough expense data to make a prediction." };
    }
    
    const spendingPatterns = expenses
      .map(e => `${e.category} - $${e.amount.toFixed(2)} on ${e.date.toLocaleDateString()} (${e.description})`)
      .join('\n');
      
    const categories = [...new Set(expenses.map(e => e.category))].join(', ');

    const prediction = await predictFutureExpenses({
      spendingPatterns,
      categories,
    });
    
    return { success: true, data: prediction };
  } catch(error) {
    console.error(error);
    return { success: false, message: "AI prediction failed. Please try again later." };
  }
}
