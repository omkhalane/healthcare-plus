'use server';
/**
 * @fileOverview This file defines the AI symptom checker flow.
 *
 * It includes:
 * - `checkSymptoms` - A function that takes patient symptoms as input and returns an assessment of urgency and suggested next steps.
 * - `SymptomCheckerInput` - The input type for the `checkSymptoms` function.
 * - `SymptomCheckerOutput` - The return type for the `checkSymptoms` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SymptomCheckerInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A description of the patient\'s symptoms.'),
  vitals: z.string().optional().describe('Optional vitals information, such as temperature, blood pressure, heart rate, etc.'),
  images: z
    .array(z.string())
    .optional()
    .describe(
      'Optional images of the affected area, as data URIs that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'
    ),
});
export type SymptomCheckerInput = z.infer<typeof SymptomCheckerInputSchema>;

const SymptomCheckerOutputSchema = z.object({
  urgencyScore: z
    .enum(['emergency', 'see PCP', 'televisit', 'self-care'])
    .describe('The urgency level of the condition.'),
  suggestedNextSteps: z.string().describe('Suggested next steps for the patient.'),
  redFlagAlerts: z.string().optional().describe('Any red flag alerts that need immediate attention.'),
  confidence: z.number().describe('The confidence level of the assessment (0-1).'),
});
export type SymptomCheckerOutput = z.infer<typeof SymptomCheckerOutputSchema>;

export async function checkSymptoms(input: SymptomCheckerInput): Promise<SymptomCheckerOutput> {
  return symptomCheckerFlow(input);
}

const symptomCheckerPrompt = ai.definePrompt({
  name: 'symptomCheckerPrompt',
  input: {schema: SymptomCheckerInputSchema},
  output: {schema: SymptomCheckerOutputSchema},
  prompt: `You are an AI-powered symptom checker that provides an initial assessment of a patient\'s symptoms.

  Based on the provided symptoms, vitals, and images, determine the urgency level of the condition (emergency, see PCP, televisit, or self-care), suggest next steps for the patient, and identify any red flag alerts that need immediate attention.

  Symptoms: {{{symptoms}}}
  {{#if vitals}}
  Vitals: {{{vitals}}}
  {{/if}}
  {{#if images}}
  Images:
  {{#each images}}
  {{media url=this}}
  {{/each}}
  {{/if}}

  Provide a confidence level for your assessment (0-1).
  Follow the instructions closely and provide your answer in a JSON format.
  `,
});

const symptomCheckerFlow = ai.defineFlow(
  {
    name: 'symptomCheckerFlow',
    inputSchema: SymptomCheckerInputSchema,
    outputSchema: SymptomCheckerOutputSchema,
  },
  async input => {
    const {output} = await symptomCheckerPrompt(input, {config: {safetySettings: [{
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      }]}});
    return output!;
  }
);
