'use server';
/**
 * @fileOverview A Genkit flow for personalized food recommendations.
 *
 * - personalizedFoodRecommendations - A function that generates personalized food recommendations.
 * - PersonalizedFoodRecommendationsInput - The input type for the personalizedFoodRecommendations function.
 * - PersonalizedFoodRecommendationsOutput - The return type for the personalizedFoodRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedFoodRecommendationsInputSchema = z.object({
  pastOrderItems: z
    .array(z.string())
    .describe('A list of food item names the user has ordered in the past.'),
  popularItems: z
    .array(z.string())
    .describe(
      'A list of food item names that are currently popular on the menu.'
    )
    .optional(),
  dietaryRestrictions: z
    .array(z.string())
    .describe(
      'Any dietary restrictions or allergies the user might have (e.g., "vegetarian", "gluten-free", "nut allergy").'
    )
    .optional(),
  preferences: z
    .array(z.string())
    .describe(
      'User preferences for food (e.g., "spicy", "comfort food", "healthy options").'
    )
    .optional(),
});
export type PersonalizedFoodRecommendationsInput = z.infer<
  typeof PersonalizedFoodRecommendationsInputSchema
>;

const PersonalizedFoodRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(
      z.object({
        name: z.string().describe('The name of the recommended food item.'),
        description: z
          .string()
          .describe('A short description of the recommended food item.'),
      })
    )
    .describe('A list of personalized food recommendations.'),
});
export type PersonalizedFoodRecommendationsOutput = z.infer<
  typeof PersonalizedFoodRecommendationsOutputSchema
>;

const recommendationPrompt = ai.definePrompt({
  name: 'personalizedFoodRecommendationPrompt',
  input: {schema: PersonalizedFoodRecommendationsInputSchema},
  output: {schema: PersonalizedFoodRecommendationsOutputSchema},
  prompt: `You are an AI assistant for a food ordering platform called FlavorFetch. Your goal is to provide personalized food recommendations to customers.

Consider the user's past order history and popular items to suggest new and exciting dishes, or remind them of their favorites. If available, also consider their dietary restrictions and preferences.

Instructions:
- Recommend 3-5 distinct food items.
- For each recommendation, provide a 'name' and a 'description'.
- If the user has past orders, try to recommend items that are similar to their past favorites, complementary dishes, or popular items they might enjoy based on their history.
- If the user has no past orders, or a very limited history, prioritize popular items, and diverse options.
- Ensure recommendations adhere to any specified dietary restrictions.
- Incorporate preferences into your suggestions where appropriate.

User's past order items:
{{#if pastOrderItems}}
  {{#each pastOrderItems}}- {{{this}}}
  {{/each}}
{{else}}
  No past order history available.
{{/if}}

Popular items:
{{#if popularItems}}
  {{#each popularItems}}- {{{this}}}
  {{/each}}
{{else}}
  No popular items provided.
{{/if}}

Dietary restrictions:
{{#if dietaryRestrictions}}
  {{#each dietaryRestrictions}}- {{{this}}}
  {{/each}}
{{else}}
  No specific dietary restrictions.
{{/if}}

Preferences:
{{#if preferences}}
  {{#each preferences}}- {{{this}}}
  {{/each}}
{{else}}
  No specific preferences.
{{/if}}

Please provide your recommendations in JSON format, strictly following the output schema.`,
});

const personalizedFoodRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedFoodRecommendationsFlow',
    inputSchema: PersonalizedFoodRecommendationsInputSchema,
    outputSchema: PersonalizedFoodRecommendationsOutputSchema,
  },
  async (input) => {
    const {output} = await recommendationPrompt(input);
    if (!output) {
      throw new Error('Failed to get recommendations from the prompt.');
    }
    return output;
  }
);

export async function personalizedFoodRecommendations(
  input: PersonalizedFoodRecommendationsInput
): Promise<PersonalizedFoodRecommendationsOutput> {
  return personalizedFoodRecommendationsFlow(input);
}
