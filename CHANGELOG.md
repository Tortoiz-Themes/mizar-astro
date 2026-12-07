# Changelog

## 1.0.0 (2026-12-07)

First release: the Mizar link-in-bio theme, ported from Jekyll to Astro 7. It looks exactly like Mizar for Jekyll.

- Profile (avatar or initials, name, one line, bio), a main button, social icons and a list of links, all set in `src/data/mizar.yml`.
- The settings file is checked when the site builds, so a typo stops the build with a message that names the field.
- Three colour presets (ink, moss, clay), light and dark mode with a remembered switch.
- Source Serif 4 for the name and bio (self-hosted through Astro's font settings), the system font for everything else.
- A JPG, PNG or WebP avatar is resized and served as WebP.
- Share picture, ProfilePage structured data, sitemap, robots.txt and a 404 page.
- A GitHub Pages workflow that fills in your address for you, including a `/repository-name` sub-path.
