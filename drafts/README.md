# Drafts (not published)

Only `site/` is published. Everything here waits for the full public release (fix round 11, #4: "hide all changelogs
until the release").

- `changelog/index.html`: the website changelog. Each fix round still adds its entry here (newest first). At release,
  move it back to `site/changelog/index.html`, give it the current header (no theme button, `/js/menu.js`) and add the
  Changelog link to the nav of every page again.
- `home-whats-new.html`: the Home page's "What's new" version card and the hero's "New" chip. At release, put them
  back into `site/index.html` with the current version.
- `feed-with-versions.json`: the news feed with its version posts (they linked to the changelog). At release, merge
  them back into `site/news/feed.json`.
