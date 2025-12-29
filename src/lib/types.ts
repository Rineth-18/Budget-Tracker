import { z } from 'zod';

export const TransactionFrequencies = ['one-time', 'daily', 'weekly', 'bi-monthly', 'monthly', 'yearly'] as const;
export type TransactionFrequency = (typeof TransactionFrequencies)[number];

export const ExpenseCategories = ['groceries', 'rent', 'entertainment', 'transport', 'utilities', 'other'] as const;
export type ExpenseCategory = (typeof ExpenseCategories)[number];

export const BaseTransactionSchema = z.object({
  id: z.string(),
  type: z.enum(['income', 'expense']),
  amount: z.number().positive('Amount must be positive'),
  date: z.date(),
  description: z.string().min(1, 'Description is required'),
  frequency: z.enum(TransactionFrequencies),
  category: z.enum(ExpenseCategories).optional(),
});

export const TransactionSchema = BaseTransactionSchema.refine(data => data.type === 'income' || (data.type === 'expense' && data.category), {
  message: 'Category is required for expenses',
  path: ['category'],
});

export type Transaction = z.infer<typeof TransactionSchema>;
