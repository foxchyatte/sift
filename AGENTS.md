# Sift

Single-file app: `sift.html` (React 18 + htm, loaded from CDNs; no build step).
The privacy policy is a separate static page, `privacy.html`.

## Verify changes

- Syntax-check the inline module (imports are only parsed, not resolved):

  ```sh
  python3 - <<'PY'
  import re
  src = open('sift.html').read()
  m = re.search(r'<script type="module" data-keep>(.*?)</script>', src, re.S)
  open('/tmp/sift-check.mjs', 'w').write(m.group(1))
  PY
  node --check /tmp/sift-check.mjs
  ```

- Run it with any static server, e.g. `python3 -m http.server 8765`, then open
  `http://localhost:8765/sift.html`.
- The welcome screen's **Explore two sample mailboxes** link loads deterministic
  sample data (no OAuth), which is the easiest way to exercise views, filters,
  search, and bulk actions.
- The app needs network access to `cdn.jsdelivr.net` and `cdn.tailwindcss.com`.

## Runtime config (`env.js`)

`sift.html` loads `env.js` before its module. It sets `window.SIFT_ENV`:

- `env`: `'dev'` (default) or `'prod'`.
- `showSamples`: whether the welcome screen and account menu offer sample
  mailboxes. Defaults to `true` unless `env` is `'prod'`.
- `clientId.gmail` / `clientId.outlook`: OAuth client IDs. When present, Sift
  skips the client ID setup dialog; otherwise it falls back to the ID saved in
  the browser, then shows the setup dialog.

The committed `env.js` is the dev config. A downloaded copy of `sift.html` has
no `env.js` and behaves like dev.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which checks the inline
module, writes a production `env.js`, and deploys `_site/` to GitHub Pages
(`https://foxchyatte.github.io/sift/`). `sift.html` is served as the index and
`privacy.html` at `/privacy.html`; that URL is the one to register with Google
and Microsoft as the app's privacy policy. Configure these repository variables
(or secrets) before the first deploy:

- `SIFT_GMAIL_CLIENT_ID`, `SIFT_OUTLOOK_CLIENT_ID` (optional; empty shows the
  setup dialog)
- `SIFT_ENV` (defaults to `prod`) and `SIFT_SHOW_SAMPLES` (defaults to true
  only when `SIFT_ENV` is not `prod`)

Register the Pages URL as the OAuth redirect URI: `https://foxchyatte.github.io/sift/`.

## Branding

`branding/` holds the logo exports, palette, and the Google Cloud OAuth
verification guide (`branding/google-cloud-verification.md`). `branding/logo/*.svg`
are the sources; the PNGs are rendered from them with headless Chrome at 4x and
downsampled with ImageMagick (`magick -resize`), with Hanken Grotesk 700 loaded
from a local `@font-face` so the wordmark does not fall back. Re-export from the
SVG rather than editing a PNG, and keep `logo/sift-mark-120.png` exactly
120×120 — that is the file Google's consent screen accepts.
