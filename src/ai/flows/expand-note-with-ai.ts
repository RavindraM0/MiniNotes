'use server';

/**
 * @fileOverview AI-powered note expansion flow.
 *
 * - expandNoteWithAI - Expands a note's content using AI.
 * - ExpandNoteWithAIInput - The input type for the expandNoteWithAI function.
 * - ExpandNoteWithAIOutput - The return type for the expandNoteWithAI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExpandNoteWithAIInputSchema = z.object({
  noteContent: z.string().describe('The content of the note to expand.'),
});

export type ExpandNoteWithAIInput = z.infer<typeof ExpandNoteWithAIInputSchema>;

const ExpandNoteWithAIOutputSchema = z.object({
  expandedContent: z.string().describe('The AI-expanded content of the note.'),
});

export type ExpandNoteWithAIOutput = z.infer<typeof ExpandNoteWithAIOutputSchema>;

export async function expandNoteWithAI(input: ExpandNoteWithAIInput): Promise<ExpandNoteWithAIOutput> {
  return expandNoteWithAIFlow(input);
}

const expandNotePrompt = ai.definePrompt({
  name: 'expandNotePrompt',
  input: {schema: ExpandNoteWithAIInputSchema},
  output: {schema: ExpandNoteWithAIOutputSchema},
  prompt: `Expand on the following note content, adding details and fleshing out ideas:\n\n{{{noteContent}}}`,
});

const expandNoteWithAIFlow = ai.defineFlow(
  {
    name: 'expandNoteWithAIFlow',
    inputSchema: ExpandNoteWithAIInputSchema,
    outputSchema: ExpandNoteWithAIOutputSchema,
  },
  async input => {
    const {output} = await expandNotePrompt(input);
    return output!;
  }
);
