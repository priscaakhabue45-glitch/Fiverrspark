'use server';
/**
 * @fileOverview A flow that generates a compelling gig description for Fiverr.
 *
 * - createCompellingGigDescription - A function that generates a gig description.
 * - CreateCompellingGigDescriptionInput - The input type for the createCompellingGigDescription function.
 * - CreateCompellingGigDescriptionOutput - The return type for the createCompellingGigDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreateCompellingGigDescriptionInputSchema = z.object({
  serviceDescription: z
    .string()
    .describe('Detailed description of the service offered in the gig.'),
  targetAudience: z.string().describe('The target audience for the gig.'),
  uniqueSellingPoints: z
    .string()
    .describe('Unique selling points of the service.'),
  callToAction: z.string().describe('Desired call to action for potential buyers.'),
});

export type CreateCompellingGigDescriptionInput = z.infer<
  typeof CreateCompellingGigDescriptionInputSchema
>;

const CreateCompellingGigDescriptionOutputSchema = z.object({
  gigDescription: z
    .string()
    .describe('A compelling gig description between 200 and 400 words.'),
});

export type CreateCompellingGigDescriptionOutput = z.infer<
  typeof CreateCompellingGigDescriptionOutputSchema
>;

export async function createCompellingGigDescription(
  input: CreateCompellingGigDescriptionInput
): Promise<CreateCompellingGigDescriptionOutput> {
  return createCompellingGigDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'createCompellingGigDescriptionPrompt',
  input: {schema: CreateCompellingGigDescriptionInputSchema},
  output: {schema: CreateCompellingGigDescriptionOutputSchema},
  prompt: `You are an expert copywriter specializing in creating compelling gig descriptions for Fiverr. Your goal is to write a description that highlights the benefits of the service, includes a clear call to action, and is formatted appropriately for the Fiverr platform.

  Here are the details about the service:
  Service Description: {{{serviceDescription}}}
  Target Audience: {{{targetAudience}}}
  Unique Selling Points: {{{uniqueSellingPoints}}}
  Call to Action: {{{callToAction}}}

  Write a gig description between 200 and 400 words that incorporates the above information. The description should be persuasive and encourage potential buyers to purchase the gig, and include some testimonial features to persuade the user. Return the gig description in the 'gigDescription' field.`,
});

const createCompellingGigDescriptionFlow = ai.defineFlow(
  {
    name: 'createCompellingGigDescriptionFlow',
    inputSchema: CreateCompellingGigDescriptionInputSchema,
    outputSchema: CreateCompellingGigDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
