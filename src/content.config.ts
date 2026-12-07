import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse } from 'yaml';

// src/data/mizar.yml is read as one entry ("mizar") and checked here, so a typo stops the build
// with a message that names the field, instead of quietly breaking the page.

// An empty YAML field (`line:`) arrives as null: treat it as "not set".
const text = (fallback = '') => z.string().nullish().transform((v) => v ?? fallback);
const empty = (v: unknown) => (v === '' || v === null ? undefined : v);

const settings = defineCollection({
  loader: file('src/data/mizar.yml', { parser: (raw) => [{ id: 'mizar', ...parse(raw) }] }),
  schema: ({ image }) =>
    z.object({
      site: z
        .object({ title: text(), description: text(), lang: text('en'), url: text() })
        .nullish()
        .transform((v) => v ?? { title: '', description: '', lang: 'en', url: '' }),
      // ink | moss | clay, or the name of a preset you added in src/styles/tokens.css
      preset: text('ink'),
      color_scheme: z.enum(['auto', 'light', 'dark']).nullish().transform((v) => v ?? 'auto'),
      share_image: z.preprocess(empty, image().optional()),
      profile: z.object({
        name: z.string(),
        avatar: z.preprocess(empty, image().optional()),
        line: text(),
        bio: text(),
        button: z.object({ label: text(), url: text() }).nullish(),
      }),
      links: z
        .array(
          z.object({
            title: z.string(),
            url: z.string(),
            group: text(),
            note: text(),
            hidden: z.boolean().nullish(),
          }),
        )
        .nullish()
        .transform((v) => v ?? []),
      social: z
        .array(z.object({ icon: z.string(), url: z.string(), label: text() }))
        .nullish()
        .transform((v) => v ?? []),
      footer: z
        .object({ text: text(), credit: z.boolean().nullish() })
        .nullish()
        .transform((v) => ({ text: v?.text ?? '', credit: v?.credit !== false })),
      words: z
        .object({
          skip_link: text('Skip to links'),
          links: text('Links'),
          theme_switch: text('Light or dark'),
          credit: text('Theme by'),
          not_found_title: text("This page doesn't exist."),
          not_found_text: text('The link may be old, or mistyped.'),
          not_found_button: text('Back to the links'),
        })
        .prefault({}),
    }),
});

export const collections = { settings };
