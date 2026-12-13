# Sapphire Client website

The website for [Sapphire Client](https://sapphireclient.org), a lightweight, ad-free launcher for Minecraft: Java Edition.

Plain HTML and CSS, no trackers, no cookies, self-hosted fonts. Everything that is published lives in `site/`; a GitHub Actions workflow (`.github/workflows/pages.yml`) publishes only that folder to GitHub Pages.

Preview locally:

```
powershell -ExecutionPolicy Bypass -File tools\preview.ps1
```

then open http://localhost:8080/.

Inter is © The Inter Project Authors, licensed under the SIL Open Font License 1.1 (see `site/fonts/LICENSE-Inter.txt`).

**NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.**
