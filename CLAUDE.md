# Sapphire Client website

The public website for Sapphire Client at https://sapphireclient.org: a landing page, a privacy policy and a 404 page.
This repository is **public** and holds the website only.

## Layout
- `index.html`, `privacy.html`, `404.html`: the pages (plain HTML; header and footer are repeated in each page).
- `css/theme.css`: the ONE place for colours, copied from the launcher's `src/SapphireClient.App/Themes/SapphireColors.axaml`. Keep them in step.
- `css/site.css`: layout and components; uses only the variables from `theme.css`.
- `fonts/InterVariable.woff2` + `fonts/LICENSE-Inter.txt`: self-hosted Inter (SIL Open Font License).
- `assets/logo.png`, `assets/favicon.ico`: one file each, replaceable. They come from the launcher repo's `design/exports/` (`icon-512.png`, `sapphire.ico`).
- `assets/screenshot.png` (2x) and `assets/screenshot-1x.png`: the launcher's Home page, rendered off-screen from our own launcher.
- `CNAME`: the custom domain for GitHub Pages. `.nojekyll`: serve files as they are.
- `tools/preview.ps1`: local preview server (`powershell -ExecutionPolicy Bypass -File tools\preview.ps1`, then open http://localhost:8080/).

## Rules (permanent)
- **Website only.** No launcher code, no keys, no tokens, no secrets, no private email addresses or personal data in this repo. It is public.
- **Plain HTML + CSS + minimal JS.** No frameworks, build steps, trackers, analytics, cookies, external fonts or CDNs. Everything is served from this site. Keep pages fast and light.
- **Theme:** the launcher's colours, from `css/theme.css` only (gradient #05070D → #0B1F4D, sapphire #0F52BA, glow #3B82F6, white headings, #9FB3D1 secondary text).
- **Responsive and accessible:** phone to desktop, good contrast, alt text on every meaningful image, visible keyboard focus, respect reduced motion.
- **Every page's footer** shows "NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.", the contact (support@sapphireclient.org, coming soon) and a link to the privacy policy.
- **Never use Minecraft's logo, fonts or official artwork** (including Mojang's default skins). Only our own screenshots of our own launcher, with sample accounts that use original names and skins.
- The name must never contain Minecraft, Mojang, Microsoft or Xbox.
- **The privacy policy must match what the launcher really does** (sign-in, local storage, the hosts in the launcher's `HostAllowlist.cs`, no telemetry, file-check reports). Update it, with a new "Last updated" date, before any online feature launches.
- **Commits** use name FIFIN and the GitHub noreply address `308895005+FIFIN1-BOOp@users.noreply.github.com` (repo-local config).
- **Work style:** small steps, commit after each working step, and ask before anything that needs the owner's accounts or money (GitHub settings, DNS at Porkbun, publishing).
