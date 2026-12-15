# Sapphire Client website

The public website for Sapphire Client at https://sapphireclient.org.
This repository is **public** and holds the website only.

## Layout
- **Only `site/` is published.** `.github/workflows/pages.yml` uploads that folder to GitHub Pages on every push to
  `main` that touches it (Pages source: "GitHub Actions"). Everything outside `site/` (this file, `README.md`,
  `tools/`) is never served.
- Pages (plain HTML) in `site/`: `index.html` (home), `news/index.html` + one file per post in `news/`,
  `support/index.html`, `privacy.html`, `404.html`.
- **Changelogs are hidden until the full public release** (fix round 11, #4): the changelog page, the Home "What's new"
  card, the hero's "New" chip and the version posts in the news feed live in `drafts/` (never published). New versions
  still get their entry in `drafts/changelog/index.html`. See `drafts/README.md` for how to bring them back.
- The header and footer are repeated in every page, marked with HTML comments. Change all pages together.
  The current page's links carry `aria-current="page"`. The header has the desktop links and a `<details class="menu">`
  for phones (works without the script). There is no theme button: the site shows only the Sapphire theme.
- New changelog version: copy one `<article class="release">` block in `drafts/changelog/index.html` and paste it above (newest first).
  Section headings use the classes `added`, `improved`, `fixed` (the mark in front comes from the CSS).
- New news post: copy one `<li class="post-card">` in `site/news/index.html`, copy a post page in `site/news/`, and add the post to `site/news/feed.json` (title, date as YYYY-MM-DD, one-line summary, url on this site). The launcher's Home page reads that file as plain data: keep it small (under 64 KB), only links to sapphireclient.org, no HTML.
- `site/css/theme.css`: the ONE place for colours: the Sapphire theme (from the launcher's
  `src/SapphireClient.App/Themes/SapphireColors.axaml`). Dead Sapphire stays a secret launcher theme and is not on
  the website (fix round 11, #1). Keep it in step with the launcher.
- `site/css/site.css`: layout, components and motion; uses only the variables from `theme.css`.
- `site/js/menu.js`: the ONLY script. It closes the phone menu; it stores nothing (no localStorage, no cookies).
- `site/fonts/InterVariable.woff2` + `site/fonts/LICENSE-Inter.txt`: self-hosted Inter (SIL Open Font License).
- `site/assets/logo.png`, `site/assets/favicon.ico`: one file each, replaceable. They come from the launcher repo's `design/exports/` (`icon-512.png`, `sapphire.ico`).
- `site/assets/og.png`: the 1200×630 social preview. Source: `tools/og.html` (render it with headless Edge, see the comment in it).
- `site/assets/screens/*.webp`: launcher pages (home, mods, profile, boost) rendered off-screen from our own launcher, at 1x and 2x (`@2x`).
- `site/CNAME`, `site/.nojekyll`: kept for reference; with the Actions deploy the custom domain is set in the repo's Pages settings.
- `tools/preview.ps1`: local preview server for `site/` (`powershell -ExecutionPolicy Bypass -File tools\preview.ps1`, then open http://localhost:8080/).

## Content Security Policy
Every page has `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; ...">`.
So: no inline `<script>`, no inline `style="..."` attributes and no `<style>` blocks (they are blocked). Put styles in `site.css`.

## Polish rules (keep all of them)
1. One column (1120 px), one left edge for eyebrows, headings, text, buttons and cards.
2. Every page: description, canonical, Open Graph and `twitter:card` = summary_large_image with the PNG `og.png`.
3. Animate only `transform` and `opacity`, at the screen's own rate (no `steps()`); everything inside
   `@media (prefers-reduced-motion: no-preference)`.
4. One hue family: blues.
5. Button labels never wrap (`white-space: nowrap`); on very small phones buttons take the full width.
6. Eased gradients: many stops along a curve, never just two.
7. Slashed zeros in code (`font-variant-numeric: slashed-zero`).
8. Overlapping parts (the gem and its glow) animate as one isolated group.
9. Highlights ("New" chip) are solid accent with contrasting text.
10. Colours only from `theme.css`.
11. Visible 3 px focus ring on `:focus-visible`; never removed.
12. No sideways scrolling at 320, 360, 375, 768 or 1440 px (grid items may shrink, tables stack on phones).
13. Body text 17 px, never below 15 px; weight 400 or more; muted text at least 4.5:1.
14. Urgency in words, not only colour: notices are an icon + a bold word + a sentence.
15. Full-screen sections use `svh` (with a `vh` fallback).
16. Shadows take the background's hue (`--shadow-tint`), never plain grey.
17. Quotes use hanging punctuation.

## Rules (permanent)
- **Website only.** No launcher code, no keys, no tokens, no secrets, no private email addresses or personal data in this repo. It is public.
- **Plain HTML + CSS + minimal JS** (only `site/js/menu.js`). No frameworks, build steps, trackers, analytics, cookies, external fonts or CDNs. Everything is served from this site. Keep pages fast and light.
- **Responsive and accessible:** phone to desktop, good contrast, alt text on every meaningful image, visible keyboard focus, respect reduced motion.
- **Every page's footer** shows "NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.", the contact email (support@sapphireclient.org, as a mailto link) and a link to the privacy policy.
- **Never use Minecraft's logo, fonts or official artwork** (including Mojang's default skins). Only our own screenshots of our own launcher, with sample accounts that use original names and skins.
- The name must never contain Minecraft, Mojang, Microsoft or Xbox.
- **The privacy policy must match what the launcher really does** (sign-in, local storage and how long things are kept, the hosts in the launcher's `HostAllowlist.cs`, no telemetry, file-check reports). Update it, with a new "Last updated" date, before any online feature launches.
- **Until the first release** the download button says "Coming soon" and is disabled.
- **Commits** use name FIFIN and the GitHub noreply address `308895005+FIFIN1-BOOp@users.noreply.github.com` (repo-local config).
- **Work style:** small steps, commit after each working step, and ask before anything that needs the owner's accounts or money (GitHub settings, DNS at Porkbun, publishing).
