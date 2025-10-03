# **App Name**: FiverrSpark

## Core Features:

- Clarifying Question Prompts: Dynamically ask users clarifying questions about their skill/service to gather necessary details, prompting up to 2 questions per session if the initial input is vague. Uses reasoning to determine the most relevant question to ask the user tool.
- Gig Title Generation: Generate an optimized gig title (under 80 characters) using a combination of keywords and engaging phrasing. Incorporate successful gig patterns. Employs AI to select and arrange terms for maximum click-through rate and search relevance tool.
- Gig Description Creation: Write a compelling gig description (200-400 words) that includes benefit-driven language, a call to action, and formatting appropriate for the Fiverr platform. Generates the text to have testimonial features tool.
- Keyword Tag Suggestion: Suggest the top 5 most relevant and high-traffic tags for the gig based on the service and user input. This feature ensures optimal visibility in Fiverr's search algorithm.
- Package and Add-on Tiering: Construct three-tiered service packages (Basic, Standard, Premium) that include pricing placeholders and descriptive features. Provides several optional add-ons to enhance the gig's offering. Includes some AI to tailor features by querying common competitor options.
- AI Image/Thumbnail Generation: Generate a suitable image prompt for creating a gig thumbnail, sending it to Gemini, storing the returned URL and displaying it.
- Fiverr Gig Persistence: Store gig data, with user's UID, timestamp and keyword using Firebase Authentication

## Style Guidelines:

- Primary color: Vivid bkue (#440edc) for a digital, trustworthy feel.
- Background color: white (#ffffff), retaining the overall vibe.
- Accent color: light blue (#87CEFA) to signal 'go' actions (generate, save, download) to users.
- Body and headline font: 'Inter', a sans-serif typeface for a clean, modern look.
- Code font: 'Source Code Pro', useful for providing text-based output or structured information (e.g., suggested keyword tags)
- Utilize a minimalistic design with clear separation of input and output sections, employing React components like Material-UI cards and loading spinners to offer a smooth user experience.
- Incorporate relevant icons related to service types and functions, providing intuitive visual cues within the interface.
- Implement subtle loading animations during AI generation and image creation processes to maintain user engagement.