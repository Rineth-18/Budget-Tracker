'use server';

/**
 * @fileOverview AI-powered expense prediction flow.
 *
 * - predictFutureExpenses - Predicts future monthly expenses based on spending patterns.
 * - PredictFutureExpensesInput - The input type for the predictFutureExpenses function.
 * - PredictFutureExpensesOutput - The return type for the predictFutureExpenses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictFutureExpensesInputSchema = z.object({
  spendingPatterns: z
    .string()
    .describe(
      'A detailed description of the user\'s current spending patterns, including categories and amounts.'
    ),
  categories: z
    .string()
    .describe(
      'A comma-separated list of expense categories (e.g., groceries, rent, entertainment).'
    ),
});
export type PredictFutureExpensesInput = z.infer<
  typeof PredictFutureExpensesInputSchema
>;

const PredictFutureExpensesOutputSchema = z.object({
  predictedExpenses: z
    .string()
    .describe(
      'A detailed prediction of future monthly expenses, broken down by category, with amounts.'
    ),
  confidenceLevel: z
    .string()
    .describe(
      'A qualitative assessment of the confidence level of the prediction (e.g., high, medium, low).'
    ),
});
export type PredictFutureExpensesOutput = z.infer<
  typeof PredictFutureExpensesOutputSchema
>;

export async function predictFutureExpenses(
  input: PredictFutureExpensesInput
): Promise<PredictFutureExpensesOutput> {
  return predictFutureExpensesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictFutureExpensesPrompt',
  input: {schema: PredictFutureExpensesInputSchema},
  output: {schema: PredictFutureExpensesOutputSchema},
  prompt: `You are a personal finance advisor. Analyze the user\'s spending patterns and predict their future monthly expenses.

Categories: {{{categories}}}
Spending Patterns: {{{spendingPatterns}}}

Provide a detailed prediction of future monthly expenses, broken down by category, with amounts. Also, include a qualitative assessment of the confidence level of the prediction (e.g., high, medium, low).`,
});

const predictFutureExpensesFlow = ai.defineFlow(
  {
    name: 'predictFutureExpensesFlow',
    inputSchema: PredictFutureExpensesInputSchema,
    outputSchema: PredictFutureExpensesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
