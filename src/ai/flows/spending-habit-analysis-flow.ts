'use server';
/**
 * @fileOverview An AI agent that analyzes a user's spending habits against their financial goals.
 *
 * - analyzeSpendingHabits - A function that analyzes spending habits and goals.
 * - SpendingHabitAnalysisInput - The input type for the analyzeSpendingHabits function.
 * - SpendingHabitAnalysisOutput - The return type for the analyzeSpendingHabits function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TransactionSchema = z.object({
  title: z.string().describe('Title of the transaction.'),
  amount: z.number().describe('Amount of the transaction.'),
  category: z.string().describe('Category of the transaction.'),
  date: z.string().describe('Date of the transaction in ISO string format.'),
  notes: z.string().optional().describe('Optional notes for the transaction.'),
});

const SpendingHabitAnalysisInputSchema = z.object({
  transactions: z.array(TransactionSchema).describe('A list of recent financial transactions.'),
  financialGoals: z.string().describe('The user\'s financial goals.'),
});
export type SpendingHabitAnalysisInput = z.infer<typeof SpendingHabitAnalysisInputSchema>;

const SpendingHabitAnalysisOutputSchema = z.object({
  analysisSummary: z.string().describe('A summary of the user\'s spending habits in relation to their financial goals.'),
  onTrack: z.boolean().describe('True if the user is generally on track with their financial goals, false otherwise.'),
  recommendations: z.array(z.string()).describe('A list of recommendations for the user to improve their spending habits or stay on track.'),
});
export type SpendingHabitAnalysisOutput = z.infer<typeof SpendingHabitAnalysisOutputSchema>;

export async function analyzeSpendingHabits(input: SpendingHabitAnalysisInput): Promise<SpendingHabitAnalysisOutput> {
  return spendingHabitAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'spendingHabitAnalysisPrompt',
  input: { schema: SpendingHabitAnalysisInputSchema },
  output: { schema: SpendingHabitAnalysisOutputSchema },
  prompt: `You are a helpful and experienced financial analyst. Your task is to analyze a user's recent spending habits against their stated financial goals.\n\nRecent Transactions:\n{{{JSON.stringify transactions}}}\n\nUser's Financial Goals:\n{{{financialGoals}}}\n\nBased on the provided transactions and financial goals, provide the following:\n1.  An analysis summary of the user's spending habits in relation to their financial goals.\n2.  A boolean value indicating whether the user is generally on track with their goals.\n3.  A list of actionable recommendations to help the user improve their spending habits or stay on track.\n\nEnsure your response is clear, concise, and directly addresses how the spending aligns with or deviates from the goals.`,
});

const spendingHabitAnalysisFlow = ai.defineFlow(
  {
    name: 'spendingHabitAnalysisFlow',
    inputSchema: SpendingHabitAnalysisInputSchema,
    outputSchema: SpendingHabitAnalysisOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
