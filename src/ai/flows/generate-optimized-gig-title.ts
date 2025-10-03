'use server';

/**
 * @fileOverview Generates an optimized gig title for a Fiverr gig.
 *
 * - generateOptimizedGigTitle - A function that generates an optimized gig title.
 * - GenerateOptimizedGigTitleInput - The input type for the generateOptimizedGigTitle function.
 * - GenerateOptimizedGigTitleOutput - The return type for the generateOptimizedGigTitle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateOptimizedGigTitleInputSchema = z.object({
  serviceDescription: z
    .string()
    .describe('A description of the service the gig provides.'),
  keywords: z
    .string()
    .describe(
      'A comma-separated list of keywords related to the service. Example: logo design, branding, minimalist'
    ),
});
export type GenerateOptimizedGigTitleInput = z.infer<
  typeof GenerateOptimizedGigTitleInputSchema
>;

const GenerateOptimizedGigTitleOutputSchema = z.object({
  gigTitle: z
    .string()
    .describe(
      'An optimized gig title, under 80 characters, incorporating relevant keywords and engaging phrasing.'
    ),
});
export type GenerateOptimizedGigTitleOutput = z.infer<
  typeof GenerateOptimizedGigTitleOutputSchema
>;

export async function generateOptimizedGigTitle(
  input: GenerateOptimizedGigTitleInput
): Promise<GenerateOptimizedGigTitleOutput> {
  return generateOptimizedGigTitleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateOptimizedGigTitlePrompt',
  input: {schema: GenerateOptimizedGigTitleInputSchema},
  output: {schema: GenerateOptimizedGigTitleOutputSchema},
  prompt: `You are an expert at creating engaging and SEO optimized Fiverr gig titles.

  Your goal is to create a title that is under 80 characters, incorporates relevant keywords, and uses engaging phrasing to attract clicks and rank highly in search results.

  Consider successful gig patterns and high-performing titles in your suggestions.

  Service Description: {{{serviceDescription}}}
  Keywords: {{{keywords}}}

  Ensure the title is easy to understand and accurately represents the service being offered.
  Focus on benefit-driven language where possible.
  Strictly adhere to the 80 character limit.

  Output ONLY the title. Do not include any other text or explanation.
  `,
});

const generateOptimizedGigTitleFlow = ai.defineFlow(
  {
    name: 'generateOptimizedGigTitleFlow',
    inputSchema: GenerateOptimizedGigTitleInputSchema,
    outputSchema: GenerateOptimizedGigTitleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
