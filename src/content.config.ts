import { defineCollection, z } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({ extend: z.object({ audience: z.string(), reviewStatus: z.string(), topic: z.string().min(1).optional() }).superRefine((data, ctx) => {
      if (data.audience !== 'Everyone' && data.audience !== 'Contributors' && !data.topic) {
        ctx.addIssue({ code: 'custom', path: ['topic'], message: 'Browsable articles require a topic.' });
      }
    }) }),
  }),
};
