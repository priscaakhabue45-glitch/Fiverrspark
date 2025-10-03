"use server";

import { generateOptimizedGigTitle, GenerateOptimizedGigTitleInput } from "@/ai/flows/generate-optimized-gig-title";
import { suggestRelevantKeywordTags, SuggestRelevantKeywordTagsInput } from "@/ai/flows/suggest-relevant-keyword-tags";
import { createCompellingGigDescription, CreateCompellingGigDescriptionInput } from "@/ai/flows/create-compelling-gig-description";
import { generateAIGigThumbnail, GenerateAIGigThumbnailInput } from "@/ai/flows/generate-ai-gig-thumbnail";

export async function generateTitleAction(input: GenerateOptimizedGigTitleInput) {
  try {
    if (!input.serviceDescription.trim()) {
      return { success: false, error: "Service description cannot be empty." };
    }
    const result = await generateOptimizedGigTitle(input);
    return { success: true, title: result.gigTitle };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to generate title. Please try again." };
  }
}

export async function suggestTagsAction(input: SuggestRelevantKeywordTagsInput) {
  try {
    if (!input.serviceDescription.trim() && !input.userInput.trim()) {
        return { success: false, error: "Please provide a service description or some keywords." };
    }
    const result = await suggestRelevantKeywordTags(input);
    return { success: true, tags: result.keywordTags };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to suggest tags. Please try again." };
  }
}

export async function createDescriptionAction(input: CreateCompellingGigDescriptionInput) {
  try {
    if (!input.serviceDescription.trim()) {
        return { success: false, error: "Service description cannot be empty." };
    }
    const result = await createCompellingGigDescription(input);
    return { success: true, description: result.gigDescription };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to create description. Please try again." };
  }
}

export async function generateThumbnailPromptAction(input: GenerateAIGigThumbnailInput) {
    try {
        if (!input.serviceDescription.trim()) {
            return { success: false, error: "Service description cannot be empty." };
        }
        const result = await generateAIGigThumbnail(input);
        return { success: true, prompt: result.imagePrompt };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to generate thumbnail prompt. Please try again." };
    }
}
