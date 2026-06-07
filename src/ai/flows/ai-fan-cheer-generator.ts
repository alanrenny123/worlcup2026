'use server';
/**
 * @fileOverview A Genkit flow for generating localized and culturally appropriate fan chants and cheers.
 *
 * - generateAIFanCheer - A function that generates fan cheers.
 * - AIFanCheerGeneratorInput - The input type for the generateAIFanCheer function.
 * - AIFanCheerGeneratorOutput - The return type for the generateAIFanCheer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const AIFanCheerGeneratorInputSchema = z.object({
  nation: z.string().describe('The name of the chosen nation (e.g., "Brazil", "Germany").'),
  languages: z.array(z.string()).optional().describe('An optional array of desired languages for the cheers (e.g., ["English", "Spanish", "Portuguese"]). If not provided, the AI should select relevant languages for the nation.'),
});
export type AIFanCheerGeneratorInput = z.infer<typeof AIFanCheerGeneratorInputSchema>;

// Output Schema
const AIFanCheerGeneratorOutputSchema = z.object({
  cheers: z.array(z.object({
    language: z.string().describe('The language of the cheer (e.g., "English", "Portuguese").'),
    cheer: z.string().describe('The generated fan chant or cheer.'),
    translation: z.string().optional().describe('An English translation of the cheer, if the original cheer is not in English.'),
  })).describe('An array of localized and culturally appropriate fan chants and cheers.'),
});
export type AIFanCheerGeneratorOutput = z.infer<typeof AIFanCheerGeneratorOutputSchema>;

// Wrapper function
export async function generateAIFanCheer(input: AIFanCheerGeneratorInput): Promise<AIFanCheerGeneratorOutput> {
  return aiFanCheerGeneratorFlow(input);
}

// Prompt definition
const aiFanCheerGeneratorPrompt = ai.definePrompt({
  name: 'aiFanCheerGeneratorPrompt',
  input: {schema: AIFanCheerGeneratorInputSchema},
  output: {schema: AIFanCheerGeneratorOutputSchema},
  prompt: `You are a global football fan expert. Your task is to generate culturally appropriate, enthusiastic, and authentic fan chants and cheers for the given nation.

Nation: {{{nation}}}

{{#if languages}}
Generate cheers in the following languages: {{#each languages}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}.
{{else}}
Select 3-5 of the most culturally relevant languages for {{{nation}}} and generate cheers in those languages.
{{/if}}

For each language, provide unique chants or cheers. Each cheer should reflect the passion, spirit, and common themes associated with the nation's football fans and their team.
If a cheer is not in English, provide an accurate English translation.

The output must be a JSON object containing a 'cheers' key which is an array of objects, as described by the output schema.`,
});

// Flow definition
const aiFanCheerGeneratorFlow = ai.defineFlow(
  {
    name: 'aiFanCheerGeneratorFlow',
    inputSchema: AIFanCheerGeneratorInputSchema,
    outputSchema: AIFanCheerGeneratorOutputSchema,
  },
  async (input) => {
    let attempts = 0;
    const maxAttempts = 3;
    
    while (attempts < maxAttempts) {
      try {
        const {output} = await aiFanCheerGeneratorPrompt(input);
        if (!output || !output.cheers) {
          throw new Error('Invalid AI response structure.');
        }
        return output;
      } catch (error: any) {
        attempts++;
        const errorMessage = error.message || '';
        const isRetryable = errorMessage.includes('503') || 
                           errorMessage.includes('demand') || 
                           errorMessage.includes('UNAVAILABLE') ||
                           errorMessage.includes('limit') ||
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
    throw new Error('Maximum retry attempts reached while generating fan cheers.');
  }
);
