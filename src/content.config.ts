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
      // ink | moss | clay | sea | plum | rose, or the name of a preset you added in src/styles/tokens.css
      preset: text('ink'),
      color_scheme: z.enum(['auto', 'light', 'dark']).nullish().transform((v) => v ?? 'auto'),
      share_image: z.preprocess(empty, image().optional()),
      profile: z.object({
        name: z.string(),
        // A decorative tick after the name.
        badge: z.boolean().nullish(),
        avatar: z.preprocess(empty, image().optional()),
        line: text(),
        bio: text(),
        button: z.object({ label: text(), url: text() }).nullish(),
      }),
      links: z
        .array(
          z
            .object({
              // A heading between links: only `heading:` (and `hidden:`) on that line.
              heading: text(),
              title: text(),
              url: text(),
              group: text(),
              note: text(),
              // A small square picture on the left of the link, in src/assets/.
              image: z.preprocess(empty, image().optional()),
              // Live data, read when the site builds:
              // feed      an RSS or Atom address: the link shows your newest post
              // countdown a date (2027-03-01): the grey line says how many days are left
              // github    owner/repository: the grey line shows its stars
              feed: text(),
              countdown: z.preprocess(empty, z.coerce.date().optional()),
              github: z
                .preprocess(empty, z.string().regex(/^[\w.-]+\/[\w.-]+$/, 'use owner/repository, like withastro/astro').optional()),
              // Makes this link stand out from the others.
              featured: z.boolean().nullish(),
              hidden: z.boolean().nullish(),
              // The first and last day the link shows, like 2027-03-01.
              from: z.preprocess(empty, z.coerce.date().optional()),
              until: z.preprocess(empty, z.coerce.date().optional()),
            })
            .refine((l) => l.heading || l.feed || (l.title && l.url), {
              message: 'each link needs a title and a url (or a feed), or is a heading',
            })
            .refine((l) => !l.from || !l.until || l.from <= l.until, {
              message: 'until is before from, so this link would never show',
            }),
        )
        .nullish()
        .transform((v) => v ?? []),
      social: z
        .array(z.object({ icon: z.string(), url: z.string(), label: text() }))
        .nullish()
        .transform((v) => v ?? []),
      // Launch mode: sends every visitor to one address for a while. Off when empty.
      launch: z
        .object({
          url: text(),
          from: z.preprocess(empty, z.coerce.date().optional()),
          until: z.preprocess(empty, z.coerce.date().optional()),
        })
        .nullish()
        .transform((v) => (v?.url ? { ...v, url: v.url.trim() } : undefined))
        .refine((v) => !v || /^https?:\/\/[^/]/.test(v.url), { message: 'needs a full web address, starting with https://' })
        .refine((v) => !v?.from || !v.until || v.from <= v.until, { message: 'until is before from, so it would never start' }),
      // The "Save my contact" button and /contact.vcf, the file it opens. Off when empty.
      contact: z
        .object({
          name: text(),
          // YAML reads an unquoted +15550100 as a number and drops the plus.
          phone: z.preprocess(empty, z.string({ error: 'put the phone number in quotes, like "+15550100"' }).optional()),
          email: text(),
          company: text(),
          job: text(),
          website: text(),
        })
        .nullish()
        .transform((v) => v ?? undefined)
        .refine((c) => !c || c.phone || c.email, { message: 'contact needs a phone or an email' }),
      // Makes /qr/, /qr.svg and /qr-card.svg: a QR code of your page's address, to print. false turns it off.
      qr: z.boolean().nullish().transform((v) => v !== false),
      // Visitor and click counts from Plausible, Umami, GoatCounter or Google Analytics. Off when empty.
      analytics: z
        .object({
          provider: z.enum(['plausible', 'umami', 'goatcounter', 'google']),
          id: z.string(),
          script: text(),
        })
        .nullish(),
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
          save_contact: text('Save my contact'),
          countdown: text('{days} days to go'),
          countdown_one: text('1 day to go'),
          countdown_today: text('Today'),
          stars: text('{stars} stars'),
          qr_title: text('Scan to open this page'),
          qr_download: text('Download the QR code'),
          qr_download_card: text('Download with the address'),
          qr_back: text('Back to the links'),
        })
        .prefault({}),
    }),
});

export const collections = { settings };
