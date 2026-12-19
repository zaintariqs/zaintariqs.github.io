import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Each file in src/content/blocks is one block on the chain (one chapter).
// Blocks are ordered by `height`: 0 is the genesis block.
const blocks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blocks' }),
  schema: z.object({
    height: z.number(),
    year: z.string(),      // shown on the block, e.g. "2014"
    span: z.string(),      // shown as the timestamp, e.g. "2013 to 2015"
    location: z.string(),
    title: z.string(),
    summary: z.string(),   // one or two lines shown in the explorer panel
    lesson: z.string(),
  }),
});

export const collections = { blocks };
