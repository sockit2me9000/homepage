import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      // New posts stay labeled as samples until this is set to false.
      sample: z.boolean().default(true),
      draft: z.boolean().default(false),
      kind: z.enum(['essay', 'link']).default('essay'),
      link: z.url().optional(),
    })
    .superRefine((data, ctx) => {
      if (data.kind === 'link' && !data.link) {
        ctx.addIssue({
          code: 'custom',
          message: 'A link entry needs a link.',
          path: ['link'],
        });
      }
    }),
});

export const collections = { blog };
