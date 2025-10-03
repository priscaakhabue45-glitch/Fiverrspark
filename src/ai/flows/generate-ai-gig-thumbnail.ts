'use server';

/**
 * @fileOverview Generates an image prompt for creating a gig thumbnail.
 *
 * - generateAIGigThumbnail - A function that handles the gig thumbnail prompt generation process.
 * - GenerateAIGigThumbnailInput - The input type for the generateAIGigThumbnail function.
 * - GenerateAIGigThumbnailOutput - The return type for the generateAIGigThumbnail function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAIGigThumbnailInputSchema = z.object({
  serviceDescription: z
    .string()
    .describe('A description of the service the gig is offering.'),
  stylePreferences: z
    .string()
    .describe('Any style preferences for the thumbnail image.'),
});
export type GenerateAIGigThumbnailInput = z.infer<typeof GenerateAIGigThumbnailInputSchema>;

const GenerateAIGigThumbnailOutputSchema = z.object({
  imagePrompt: z.string().describe('A prompt suitable for generating a gig thumbnail image.'),
});
export type GenerateAIGigThumbnailOutput = z.infer<typeof GenerateAIGigThumbnailOutputSchema>;

export async function generateAIGigThumbnail(input: GenerateAIGigThumbnailInput): Promise<GenerateAIGigThumbnailOutput> {
  return generateAIGigThumbnailFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAIGigThumbnailPrompt',
  input: {schema: GenerateAIGigThumbnailInputSchema},
  output: {schema: GenerateAIGigThumbnailOutputSchema},
  prompt: `You are an expert in creating prompts for image generation, specifically for Fiverr gig thumbnails.

  Based on the service description and style preferences, generate a prompt that will result in an eye-catching and relevant thumbnail image.

  Service Description: {{{serviceDescription}}}
  Style Preferences: {{{stylePreferences}}}

  The prompt should be detailed and specific, including keywords that will help the AI generate a high-quality image. Focus on visual elements that will attract potential buyers.
  Ensure that the generated prompt specifies the Fiverr gig thumbnail format (e.g., aspect ratio, resolution).  Target a thumbnail format that is 1280 x 769 pixels.
  Incorporate elements that convey professionalism, trustworthiness, and the unique value proposition of the gig.
  Consider adding request for text overlays with short phrases like "I will...", "High Quality", "Pro Service" to attract clicks.

  Ensure that the prompt will generate images that adhere to Fiverr's terms of service and community standards.

  Output only the prompt.  Do not include any additional text or conversation.
  `,
});

const generateAIGigThumbnailFlow = ai.defineFlow(
  {
    name: 'generateAIGigThumbnailFlow',
    inputSchema: GenerateAIGigThumbnailInputSchema,
    outputSchema: GenerateAIGigThumbnailOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
