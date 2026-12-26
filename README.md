# Mizar: a free link-in-bio theme for Astro

Your own Linktree-style page, built with Astro and set up in one YAML file. For writers, creators and anyone who needs one link for their social bios, without another account, ads or tracking.

**[Live demo](https://mizar-astro.tortoizthemes.com)** · **[Use this template](https://github.com/new?template_name=mizar-astro&template_owner=Tortoiz-Themes)** · **[Full documentation](https://tortoizthemes.com/docs/mizar-astro/)** · MIT licence

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/screenshot-dark.jpg">
  <img src=".github/readme/screenshot-light.jpg" alt="Mizar on a desktop screen and a phone: a round avatar, the name Mizar, a short bio, a black Subscribe button, social icons and a list of links with small grey labels.">
</picture>

On 7 December 2026, Google PageSpeed Insights gave the demo 100 for Performance, Accessibility, Best Practices and SEO, on mobile and desktop.

Mizar for Astro looks exactly like [Mizar for Jekyll](https://github.com/Tortoiz-Themes/mizar-jekyll). Pick the one that fits the tools you like.

## Quick start on GitHub Pages: 5 steps, no terminal

1. Click **[Use this template](https://github.com/new?template_name=mizar-astro&template_owner=Tortoiz-Themes)**, then **Create repository**.
2. Name it `your-username.github.io`. (Any other name works too: the page then lives at `your-username.github.io/that-name`, and Mizar handles that for you.)
3. In the new repository, open **Settings → Pages**. Under **Build and deployment → Source**, pick **GitHub Actions**.
4. Open `src/data/mizar.yml`, click the pencil icon, change it to your name, words and links, and commit.
5. Open the **Actions** tab and wait for the green tick (about a minute).

Your page is live at `https://your-username.github.io`. Paste that address into your Instagram, TikTok, X or YouTube bio. Every later commit rebuilds it.

> [!IMPORTANT]
> Use **Use this template**, not **Fork**. A template gives you a clean copy of your own. A fork stays linked to this repository, so your personal changes can end up as pull requests here.

- **Your own domain**, like `links.yourname.com`? Add it under **Settings → Pages → Custom domain**. The workflow picks it up on the next build.
- **Netlify or Vercel?** One click copies Mizar into your GitHub account and puts it online. Your page's address is picked up for you.

  [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Tortoiz-Themes/mizar-astro) [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FTortoiz-Themes%2Fmizar-astro&project-name=mizar&repository-name=mizar)

- **Another host** (Cloudflare or any static host)? Connect the repository, use `npm run build` as the build command and `dist` as the output folder, and set `url:` under `site:` in `src/data/mizar.yml` to your page's address.

## Check your page once it's live

Before you share your address, take two minutes:

1. **Open your page.** Every picture, icon and link shows, and the address starts with `https://`.
2. **Check the share card.** Paste your address into the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) or the [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/). The card shows your title, description and share picture.
3. **Test it on a phone, signed out.** Open your page in a private tab and tap every button, icon and link. Each one opens the right public profile, even if the app opens instead of the browser or the site asks visitors to sign in.

The [full checklist](https://tortoizthemes.com/docs/mizar-astro/deploy/#check-your-page-once-its-live) says what to do when something looks wrong.

## Getting started on your computer

You need [Node.js](https://nodejs.org) 22.12 or newer.

1. Get the code: create your copy with **Use this template** and clone it, or [download the zip](https://github.com/Tortoiz-Themes/mizar-astro/archive/refs/heads/main.zip) and unzip it.
2. Install: `npm install`
3. Run it: `npm run dev`, then open http://localhost:4321. The page updates as you save.
4. Edit `src/data/mizar.yml`: your name, photo, bio, links and colours.
5. Build: `npm run build` writes the finished site to `dist/`. `npm run preview` shows that build.

## What you get

- **One file to edit.** Profile, links, icons, colours, page title and the theme's own few words all live in `src/data/mizar.yml`, with a comment on every field.
- **Typos caught for you.** The settings are checked when the site builds. A misspelt option stops the build with a message that names the field, instead of quietly breaking the page.
- **Free hosting on GitHub Pages** with the included workflow, or on any static host.
- **Links that say where they go.** Each link can have a small label ("Newsletter", "Podcast"), a one-line note and a small picture, and shows the site it leads to. Headings split a long list into groups.
- **Live data.** A link can show your newest post from an RSS feed, the days left to a launch, or a GitHub repository's stars. It's read when the page builds, and the workflow rebuilds once a day.
- **A QR code** of your page at `/qr/`, with your address written under it for anyone who can't scan it. Ready to print on a card, a poster or a slide.
- **Scheduled links.** Give a link a first and a last day, and it comes and goes on time by itself.
- **A featured link.** One line makes a link stand out from the rest.
- **Launch mode.** One setting sends every visitor straight to a new book, a sale or an event, then your page comes back by itself.
- **A badge after your name,** if you want one: a small tick in your preset's colour.
- **A "Save my contact" button,** if you want it. It opens a contact card people can add to their phone.
- **50 social icons,** from Instagram, TikTok and YouTube to Patreon, Ko-fi, Bandcamp and Discord.
- **Six colour presets** (ink, moss, clay, sea, plum, rose), each with a light and a dark version, picked with one line.
- **Light and dark mode** that follows the visitor's device, with a switch that remembers their choice.
- **Fast and private.** One small self-hosted font, all CSS inside the page, under 1 KB of JavaScript, and no requests to anyone else's servers. A photo avatar is resized and served as WebP.
- **Accessible.** Every colour pair passes WCAG AA in both modes, every button is at least 44 px tall, and every icon has a name for screen readers.
- **Share-ready.** A share picture for social media, a sitemap, robots.txt and structured data that tells search engines who the page is about.
- **Analytics if you want it.** Plausible, Umami, GoatCounter or Google Analytics with two lines of settings, including which links get clicked. Off until you add them.

## What Mizar is not

- **Not a website.** It's one page on purpose. For a blog or portfolio, see [Need more than one page?](#need-more-than-one-page) below.
- **No newsletter box or editor built in, and no tracking by default.** Out of the box it sends nothing anywhere, so there's no cookie banner to add. Analytics is there only if you switch it on.
- **Not a hosted service.** Your page lives in your own repository, and you own every file.

## Edit your page

All of it is in `src/data/mizar.yml`:

```yaml
site:
  title: Mizar — Link-in-bio theme for Astro   # browser tab and search results (empty = your name)
  description: A free link-in-bio theme for Astro. A short bio, social icons and all your links on one page.
  lang: en
  url: https://links.example.com   # empty is fine on GitHub Pages

preset: ink            # ink | moss | clay | sea | plum | rose
color_scheme: auto     # auto follows the visitor | light | dark

profile:
  name: Mizar
  avatar: ../assets/avatar.svg        # a picture in src/assets/; empty = your initials
  line: Essays and a weekly letter
  bio: A weekly letter about doing *fewer things, better*.
  button:                             # your one main link; delete to hide
    label: Subscribe to the letter
    url: https://example.com/subscribe

links:
  - group: Newsletter                 # optional small label
    title: Read this week's letter
    url: https://example.com/letters/41
    note: On keeping a notebook you never reread   # optional
    image: ../assets/letter.jpg       # optional small picture in src/assets/
  - heading: Listen                   # a small heading between links
  - group: Blog
    feed: https://example.com/rss.xml # shows your newest post
    title: My blog                    # used if the feed can't be read
    url: https://example.com/blog
  - title: An old essay
    url: https://example.com/essays/draft
    hidden: true                      # stays in the file, off the page

social:
  - icon: instagram
    url: https://instagram.com/you
  - icon: email
    url: mailto:you@example.com
```

- **Links** can go to a web page, an email address (`mailto:you@example.com`), a phone number (`tel:+15550100`) or a file you put in `public/` (`/cv.pdf`).
- **Link pictures:** set `image:` to a square picture (at least 112 × 112) in `src/assets/`, like `../assets/letter.jpg`. It's cropped and served as WebP.
- **Headings:** a line with only `heading:` starts a new group of links under a small heading.
- **Featured link:** add `featured: true` to a link and it gets an outline in your preset's colour. Best kept to one link.
- **Scheduled links:** `from:` and `until:` (dates like `2027-03-01`) set the first and last day a link shows. It comes and goes by itself, at midnight UTC.
- **Badge:** set `badge: true` under `profile:` for a small tick after your name. It's decoration, not proof of who you are.
- **Launch mode:** fill in `launch:` with a `url:` and every visitor goes there. `from:` and `until:` (dates like `2027-03-01`) are optional. To see your own page meanwhile, add `?stay` to its address.
- **Contact card:** fill in `contact:` with a `phone:` (in quotes, like `"+1 555 0100"`) or an `email:`, and a "Save my contact" button shows beside your main one. Anyone can read what you put there.
- **Live data:** `feed:` (an RSS or Atom address) shows your newest post, `countdown:` (a date like `2027-03-01`) shows "12 days to go", and `github:` (`owner/repository`) shows the stars. If something can't be read, the link keeps your own words and the build carries on.
- **QR code:** open `/qr/` on your page to show or download it. For print, pick **Download with the address**. Set `qr: false` to leave it out.
- **Social icons:** instagram, x, threads, bluesky, mastodon, linkedin, youtube, tiktok, github, medium, substack, spotify, facebook, whatsapp, telegram, signal, discord, reddit, pinterest, snapchat, tumblr, pixelfed, twitch, kick, vimeo, soundcloud, applemusic, applepodcasts, bandcamp, patreon, kofi, buymeacoffee, paypal, gumroad, etsy, behance, dribbble, figma, gitlab, devto, goodreads, letterboxd, strava, calendly, orcid, googlescholar, rss, phone, email and website. Any other name shows a globe. Add `label:` to change what screen readers say. Each web link carries `rel="me"`, so Mastodon can verify your page.
- **Analytics:** fill in `analytics:` with `provider:` (plausible, umami, goatcounter or google) and `id:`. It counts visits, and clicks on each link by name (Google: by address). Google Analytics sets cookies, so in many countries you'd need a cookie banner too.
- **Bio:** `*stars*` make words bold and `[text](https://…)` makes a link. A blank line starts a new paragraph.
- **Your photo:** put a square picture (at least 192 × 192, JPG, PNG or WebP) in `src/assets/` and set `avatar:` to `../assets/your-photo.jpg`. It's resized and served as WebP for you.
- **Share picture:** set `share_image:` to a 1200 × 630 JPG or PNG in `src/assets/`. Leave it empty and your avatar is used instead (unless it's an SVG, which social sites can't show).
- **Another language:** change the lines under `words:` at the bottom of the file, and set `lang:` under `site:`.

## Colours and fonts

- The presets live in `src/styles/tokens.css`. To make your own, copy the `moss` line, change the two colours (one for light mode, one for dark) and use its name in `preset:`. Check that text on your colours stays readable with a free contrast checker such as [WebAIM's](https://webaim.org/resources/contrastchecker/) (aim for AA).
- Your name and bio use Source Serif 4, self-hosted through Astro's font settings in `astro.config.mjs`, with a size-matched fallback so nothing jumps while it loads. Everything else uses each visitor's own system font.

## Tech stack

- [Astro 7](https://astro.build), static output, no UI framework.
- Astro content collections with a Zod schema for the settings file (`src/content.config.ts`).
- `astro:assets` for the avatar and share picture, and Astro's font settings for Source Serif 4.
- Plain CSS in cascade layers (`src/styles/`), inlined into the page at build.
- `@astrojs/sitemap` for the sitemap, and `qrcode` for the QR code.
- A GitHub Pages workflow using the official `withastro/action`.

## Project structure

```text
src/
  data/mizar.yml        everything on your page
  assets/               avatar, share picture, link pictures, font
  pages/index.astro     the page
  pages/404.astro       the "not found" page
  pages/[qr].astro      the QR code page (and [qr].svg.ts and [qr]-card.svg.ts, the files)
  pages/[contact].vcf.ts  the contact card file
  layouts/Base.astro    <head>, footer and the light/dark switch
  components/           Seo.astro, ThemeSwitch.astro, Analytics.astro
  lib/                  settings helpers, social icons, live data, the QR code and the contact card
  styles/               tokens.css, base.css, page.css
  content.config.ts     the checks for mizar.yml
public/                 favicon, and any files you link to
.github/workflows/      the GitHub Pages workflow
```

## Bugs and feature ideas

- **Something not working?** [Open an issue](https://github.com/Tortoiz-Themes/mizar-astro/issues/new) with your page's address and the browser you used.
- **An idea for Mizar?** [Open an issue](https://github.com/Tortoiz-Themes/mizar-astro/issues/new) and tell us what you'd like and why. We read every one and add the ideas that keep Mizar simple.

## Show us your page

Made a page with Mizar? Post the link in **[Show your page](https://github.com/Tortoiz-Themes/mizar-astro/discussions)**. We add good ones to a "Built with Mizar" list here.

## The footer credit

The footer says "Theme by Tortoiz Themes" with a link to this repository. It's how other people find this free theme, so we'd be grateful if you keep it. To remove it, set `credit: false` under `footer:` in `src/data/mizar.yml`.

If Mizar saved you time, a star on this repository helps other people find it.

## Need more than one page?

If you need a blog, a portfolio or a full website, take a look at our Astro themes:

- [Altair](https://tortoizthemes.com/products/altair/): a one-page portfolio for developers and designers
- [Lyra](https://tortoizthemes.com/products/lyra/): a site for non-profits
- [Polaris](https://tortoizthemes.com/products/polaris/): a travel and tours site

All Tortoiz themes: [tortoizthemes.com](https://tortoizthemes.com)

## Licence and credits

MIT, for the code, the demo avatar and the share picture. See [LICENSE](LICENSE), and [NOTICE](NOTICE) for the font and the brand icons.

- [Source Serif 4](https://github.com/adobe-fonts/source-serif) by Adobe, under the SIL Open Font License.
- Brand icons from [Simple Icons](https://simpleicons.org) (CC0). The brands are trademarks of their owners.
