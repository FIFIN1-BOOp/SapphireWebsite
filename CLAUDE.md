
# Sapphire Client website

The public website for Sapphire Client at https://sapphireclient.org.
This repository is **public** and holds the website only.

## Layout
- Pages (plain HTML): `index.html` (home), `news/index.html` + one file per post in `news/`, `changelog/index.html`,
  `support/index.html`, `privacy.html`, `404.html`.
- The navigation bar and footer are repeated in every page, marked with HTML comments. Change all pages together.
  The current page's nav link carries `aria-current="page"`.
- New changelog version: copy one `<article class="release">` block in `changelog/index.html` and paste it above (newest first).
- New news post: copy one `<li class="post-card">` in `news/index.html`, copy a post page in `news/`, and add the post to `news/feed.json` (title, date as YYYY-MM-DD, one-line summary, url on this site). The launcher's Home page reads that file as plain data: keep it small (under 64 KB), only links to sapphireclient.org, no HTML.
- `css/theme.css`: the ONE place for colours, copied from the launcher's `src/SapphireClient.App/Themes/SapphireColors.axaml`. Keep them in step.
- `css/site.css`: layout, components and motion; uses only the variables from `theme.css`.
- `js/menu.js`: the ONLY script. It runs the phone slide-in menu and closes the SOCIALS dropdown. Without it the site still works (links wrap).
- `fonts/InterVariable.woff2` + `fonts/LICENSE-Inter.txt`: self-hosted Inter (SIL Open Font License).
- `assets/logo.png`, `assets/favicon.ico`: one file each, replaceable. They come from the launcher repo's `design/exports/` (`icon-512.png`, `sapphire.ico`).
- `assets/screens/*.webp`: launcher pages (home, mods, profile, boost) rendered off-screen from our own launcher, at 1x and 2x (`@2x`).
- `CNAME`: the custom domain for GitHub Pages. `.nojekyll`: serve files as they are.
- `tools/preview.ps1`: local preview server (`powershell -ExecutionPolicy Bypass -File tools\preview.ps1`, then open http://localhost:8080/).

## Motion
- Animate only `transform` and `opacity` (glows change via the opacity of a pseudo-element, not box-shadow).
- Every animation sits inside `@media (prefers-reduced-motion: no-preference)`. Scroll-reveal uses CSS scroll-driven
  animations (`.reveal`) and simply shows the content where they aren't supported.

## Rules (permanent)
- **Website only.** No launcher code, no keys, no tokens, no secrets, no private email addresses or personal data in this repo. It is public.
- **Plain HTML + CSS + minimal JS** (only `js/menu.js`, for the menu). No frameworks, build steps, trackers, analytics, cookies, external fonts or CDNs. Everything is served from this site. Keep pages fast and light.
- **Theme:** the launcher's colours, from `css/theme.css` only (gradient #05070D → #0B1F4D, sapphire #0F52BA, glow #3B82F6, white headings, #9FB3D1 secondary text).
- **Responsive and accessible:** phone to desktop, good contrast, alt text on every meaningful image, visible keyboard focus, respect reduced motion.
- **Every page's footer** shows "NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.", the contact email (support@sapphireclient.org, as a mailto link) and a link to the privacy policy.
- **Never use Minecraft's logo, fonts or official artwork** (including Mojang's default skins). Only our own screenshots of our own launcher, with sample accounts that use original names and skins.
- The name must never contain Minecraft, Mojang, Microsoft or Xbox.
- **The privacy policy must match what the launcher really does** (sign-in, local storage, the hosts in the launcher's `HostAllowlist.cs`, no telemetry, file-check reports). Update it, with a new "Last updated" date, before any online feature launches.
- **Commits** use name FIFIN and the GitHub noreply address `308895005+FIFIN1-BOOp@users.noreply.github.com` (repo-local config).
- **Work style:** small steps, commit after each working step, and ask before anything that needs the owner's accounts or money (GitHub settings, DNS at Porkbun, publishing).
