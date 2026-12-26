# Changelog

## 1.7.0 (2026-12-26)

- **Featured link.** Add `featured: true` to a link and it stands out from the rest, with an outline and title in your preset's colour.
- **Dated links change on time.** `from:` and `until:` are now checked in the visitor's browser too, so a link comes and goes at midnight UTC without a rebuild.
- A link that hasn't started yet is now in the page's code, hidden, so don't put a secret in one. After its last day, it's gone from the code the next time the page builds.

## 1.6.0 (2026-12-26)

- **Three new colour presets.** `sea` is blue, `plum` is purple and `rose` is pink. With `ink`, `moss` and `clay` that makes six, each with a light and a dark version, and every colour pair passes WCAG AA.
- With `sea`, the badge after your name is black (white in dark mode), so it doesn't look like a social network's blue tick.

## 1.5.0 (2026-12-25)

- **A badge after your name.** Set `badge: true` under `profile:` for a small tick in your preset's colour. Off unless you turn it on.
- It's decoration, and screen readers skip it. To prove a page is yours, use the Mastodon verification from 1.3.0.

## 1.4.0 (2026-12-24)

- **Launch mode.** Fill in `launch:` with one address and every visitor goes straight there, for a new book, a sale or an event. Your page comes back by itself after the last day. Off unless you fill it in.
- `from:` and `until:` are optional. They're checked in the visitor's browser, so launch mode starts and stops on time without a rebuild.
- Add `?stay` to your page's address to see your own page while it's on.

## 1.3.0 (2026-12-23)

- **Scheduled links.** Add `from:` and `until:` dates to a link and it shows only between them, both days included. The daily rebuild on GitHub Pages puts it up and takes it down for you.
- **"Save my contact" button.** Fill in `contact:` with a phone or an email, and a second button opens a contact card (`/contact.vcf`) people can add to their phone. Off unless you fill it in.
- **Verified on Mastodon.** Social icons now carry `rel="me"`, so Mastodon can show your page as a verified link on your profile.
- New word under `words:`: `save_contact`. Copy it into your file if you've translated the others.

## 1.2.0 (2026-12-22)

- **Click counts.** With `analytics:` on, Plausible, Umami and GoatCounter now count clicks on your button, social icons and links by name, such as "Instagram". Google Analytics counts clicks to other sites by address, on its own.
- **Your address beside the QR code.** `/qr/` shows it as text, and the new `/qr-card.svg` has the code with the address written under it, so people whose camera won't scan it can type it instead. `/qr.svg` is still the code alone.
- Plausible now loads its `script.tagged-events.js`. If you host Plausible yourself and set `script:`, change the end of that address to match, or clicks won't be counted.
- New word under `words:`: `qr_download_card`. Copy it into your file if you've translated the others.

## 1.1.0 (2026-12-20)

- **Link pictures.** Add `image:` to a link for a small square picture beside it. Photos are cropped and served as WebP.
- **Headings between links.** A line with only `heading:` starts a new group under a small heading.
- **50 social icons**, up from 14: Facebook, WhatsApp, Telegram, Discord, Twitch, Patreon, Ko-fi, Bandcamp, Apple Music and more, plus a phone icon.
- **Live data, read when the site builds:** `feed:` shows your newest post from an RSS or Atom feed, `countdown:` shows the days left to a date, and `github:` shows a repository's stars. If something can't be read, the build carries on with your own words.
- **Daily rebuild.** The GitHub Pages workflow now also runs once a day, so live data and countdowns stay fresh.
- **QR code.** Your page's address as a QR code at `/qr/` and `/qr.svg`, to print or show. Turn it off with `qr: false`.
- **Analytics, if you want it.** Set `analytics:` for Plausible, Umami, GoatCounter or Google Analytics. Off unless you fill it in.
- **One-click deploy to Netlify or Vercel.** Buttons in the README, and the page's address is picked up from either host on its own.
- New words under `words:` for the countdown, stars and QR page. Copy them into your file if you've translated the others.

## 1.0.1 (2026-12-08)

- The demo page now belongs to "Mizar", with plain sample links, and the tab title reads "Mizar — Link-in-bio theme for Astro". New share picture to match.
- The footer credit links to this repository instead of the Tortoiz Themes store.

## 1.0.0 (2026-12-07)

First release: the Mizar link-in-bio theme, ported from Jekyll to Astro 7. It looks exactly like Mizar for Jekyll.

- Profile (avatar or initials, name, one line, bio), a main button, social icons and a list of links, all set in `src/data/mizar.yml`.
- The settings file is checked when the site builds, so a typo stops the build with a message that names the field.
- Three colour presets (ink, moss, clay), light and dark mode with a remembered switch.
- Source Serif 4 for the name and bio (self-hosted through Astro's font settings), the system font for everything else.
- A JPG, PNG or WebP avatar is resized and served as WebP.
- Share picture, ProfilePage structured data, sitemap, robots.txt and a 404 page.
- A GitHub Pages workflow that fills in your address for you, including a `/repository-name` sub-path.
