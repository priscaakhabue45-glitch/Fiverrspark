'use server';

/**
 * @fileOverview Suggests the top 5 most relevant and high-traffic tags for a Fiverr gig.
 *
 * - suggestRelevantKeywordTags - A function that suggests keyword tags for a gig.
 * - SuggestRelevantKeywordTagsInput - The input type for the suggestRelevantKeywordTags function.
 * - SuggestRelevantKeywordTagsOutput - The return type for the suggestRelevantKeywordTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelevantKeywordTagsInputSchema = z.object({
  serviceDescription: z
    .string()
    .describe('A description of the service being offered in the gig.'),
  userInput: z
    .string()
    .describe('The user input describing the gig and its specifics.'),
});
export type SuggestRelevantKeywordTagsInput = z.infer<
  typeof SuggestRelevantKeywordTagsInputSchema
>;

const SuggestRelevantKeywordTagsOutputSchema = z.object({
  keywordTags: z
    .array(z.string())
    .length(5)
    .describe('The top 5 most relevant and high-traffic keyword tags for the gig.'),
});
export type SuggestRelevantKeywordTagsOutput = z.infer<
  typeof SuggestRelevantKeywordTagsOutputSchema
>;

export async function suggestRelevantKeywordTags(
  input: SuggestRelevantKeywordTagsInput
): Promise<SuggestRelevantKeywordTagsOutput> {
  return suggestRelevantKeywordTagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRelevantKeywordTagsPrompt',
  input: {schema: SuggestRelevantKeywordTagsInputSchema},
  output: {schema: SuggestRelevantKeywordTagsOutputSchema},
  prompt: `You are an expert in Fiverr SEO and keyword optimization. Your goal is to suggest the top 5 most relevant and high-traffic keyword tags for a Fiverr gig, to maximize its visibility in Fiverr's search algorithm.

  Consider the following information about the gig:

  Service Description: {{{serviceDescription}}}
  User Input: {{{userInput}}}

  Based on this information, suggest 5 keyword tags that are most likely to attract relevant traffic to the gig. Return ONLY an array of 5 strings. Do NOT return any additional text outside of the array.`,
});

const suggestRelevantKeywordTagsFlow = ai.defineFlow(
  {
    name: 'suggestRelevantKeywordTagsFlow',
    inputSchema: SuggestRelevantKeywordTagsInputSchema,
    outputSchema: SuggestRelevantKeywordTagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
