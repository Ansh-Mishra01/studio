'use server';

/**
 * @fileOverview An AI tool that suggests relevant projects from a portfolio based on a given company or role.
 *
 * - suggestProjects - A function that suggests projects based on input.
 * - SkillMatcherInput - The input type for the suggestProjects function.
 * - SkillMatcherOutput - The return type for the suggestProjects function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillMatcherInputSchema = z.object({
  companyDescription: z
    .string()
    .describe('A description of the company or role the user is targeting.'),
  portfolioProjects: z
    .array(z.string())
    .describe('An array of project descriptions from the user portfolio.'),
});
export type SkillMatcherInput = z.infer<typeof SkillMatcherInputSchema>;

const SkillMatcherOutputSchema = z.object({
  suggestedProjects: z
    .array(z.string())
    .describe(
      'An array of project titles from the user portfolio that are most relevant to the company or role.'
    ),
  reasoning: z
    .string()
    .describe('A short explanation of why these projects were suggested.'),
});
export type SkillMatcherOutput = z.infer<typeof SkillMatcherOutputSchema>;

export async function suggestProjects(
  input: SkillMatcherInput
): Promise<SkillMatcherOutput> {
  return suggestProjectsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'skillMatcherPrompt',
  input: {schema: SkillMatcherInputSchema},
  output: {schema: SkillMatcherOutputSchema},
  prompt: `You are a career advisor who specializes in helping people tailor their portfolios to specific job applications.

  Based on the following company/role description and the available portfolio projects, suggest the most relevant projects and explain why they are a good fit.

  Company/Role Description: {{{companyDescription}}}

  Portfolio Projects:
  {{#each portfolioProjects}}
  - {{{this}}}
  {{/each}}
  
  Output only a JSON object.
  {
    "suggestedProjects": ["Project Title 1", "Project Title 2"],
    "reasoning": "Explanation of why these projects are a good fit."
  }
  `,
});

const suggestProjectsFlow = ai.defineFlow(
  {
    name: 'suggestProjectsFlow',
    inputSchema: SkillMatcherInputSchema,
    outputSchema: SkillMatcherOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
