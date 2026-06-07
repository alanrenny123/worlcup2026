'use server';
/**
 * @fileOverview This file provides a Genkit flow for generating emotionally resonant narratives and key statistics for a World Cup match.
 *
 * - aiMatchStoryteller - A function that orchestrates the generation of match stories and stats.
 * - MatchStorytellerInput - The input type for the aiMatchStoryteller function.
 * - MatchStorytellerOutput - The return type for the aiMatchStoryteller function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MatchStorytellerInputSchema = z.object({
  team1: z.string().describe('The name of the first team.'),
  team2: z.string().describe('The name of the second team.'),
  score1: z.number().describe('The score of the first team.'),
  score2: z.number().describe('The score of the second team.'),
  matchDate: z.string().describe('The date of the match (e.g., "July 15, 2026").'),
  matchSummary: z.string().optional().describe('An optional brief summary or key events of the match for added context.'),
});
export type MatchStorytellerInput = z.infer<typeof MatchStorytellerInputSchema>;

const MatchStorytellerOutputSchema = z.object({
  narrative: z.string().describe('An emotionally resonant narrative describing the match.'),
  keyStatistics: z.array(z.object({
    stat: z.string().describe('The name of the statistic (e.g., "Goals", "Possession").'),
    value: z.string().describe('The value of the statistic (e.g., "3", "60%").'),
  })).describe('A list of key statistics from the match.'),
});
export type MatchStorytellerOutput = z.infer<typeof MatchStorytellerOutputSchema>;

export async function aiMatchStoryteller(input: MatchStorytellerInput): Promise<MatchStorytellerOutput> {
  return aiMatchStorytellerFlow(input);
}

const matchStorytellerPrompt = ai.definePrompt({
  name: 'matchStorytellerPrompt',
  input: { schema: MatchStorytellerInputSchema },
  output: { schema: MatchStorytellerOutputSchema },
  prompt: `You are a passionate and insightful football commentator and storyteller. Your task is to generate an emotionally resonant narrative and a list of key statistics for a FIFA World Cup match. Focus on the drama, the highs and lows, the individual brilliance, and the overall spirit of the game, making the reader feel the excitement.

Match Details:
Date: {{{matchDate}}}
Team 1: {{{team1}}} - Score: {{{score1}}}
Team 2: {{{team2}}} - Score: {{{score2}}}

{{#if matchSummary}}
Summary of key events to consider: {{{matchSummary}}}
{{/if}}

Generate a captivating narrative that encapsulates the essence of the match, highlighting its most memorable moments and emotional impact. Then, provide a concise list of key statistics.

Narrative:

Key Statistics:`,
});

const aiMatchStorytellerFlow = ai.defineFlow(
  {
    name: 'aiMatchStorytellerFlow',
    inputSchema: MatchStorytellerInputSchema,
    outputSchema: MatchStorytellerOutputSchema,
  },
  async (input) => {
    let attempts = 0;
    const maxAttempts = 3;
    
    while (attempts < maxAttempts) {
      try {
        const { output } = await matchStorytellerPrompt(input);
        return output!;
      } catch (error: any) {
        attempts++;
        const errorMessage = error.message || '';
        const isRetryable = errorMessage.includes('503') || 
                           errorMessage.includes('demand') || 
                           errorMessage.includes('UNAVAILABLE') ||
                           errorMessage.includes('404') ||
                           errorMessage.includes('not found') ||
                           errorMessage.includes('UNKNOWN');
        
        if (isRetryable && attempts < maxAttempts) {
          // Exponential backoff with jitter
          const delay = Math.pow(2, attempts) * 1000 + Math.random() * 1000;
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }
        throw error;
      }
    }
    throw new Error('Maximum retry attempts reached while generating match narrative.');
  }
);
