import { defineCollection, z } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { appIds } from './data/apps';
export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({ extend: z.object({ apps: z.array(z.enum(appIds)).refine(apps => new Set(apps).size === apps.length, 'App labels must be unique.'), audience: z.string(), reviewStatus: z.string(), topic: z.string().min(1).optional(),
      releaseDate: z.iso.date().optional(),
      taskQueries: z.array(z.string().trim().min(1)).optional(),
      handbookQueries: z.array(z.string().trim().min(1)).optional(),
    }).superRefine((data, ctx) => {
      if (data.handbookQueries && data.topic !== 'Handbooks') {
        ctx.addIssue({ code: 'custom', path: ['handbookQueries'], message: 'Only handbooks can use handbookQueries.' });
      }
      if (data.taskQueries && (!data.topic || data.topic === 'Handbooks')) {
        ctx.addIssue({ code: 'custom', path: ['taskQueries'], message: 'Task searches require a focused article.' });
      }
      if (data.audience !== 'Everyone' && data.audience !== 'Contributors' && !data.topic) {
        ctx.addIssue({ code: 'custom', path: ['topic'], message: 'Browsable articles require a topic.' });
      }
    }) }),
  }),
};
