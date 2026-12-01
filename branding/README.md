# Sift brand assets

Everything needed to present Sift consistently — on the site, in the GitHub
repo, and in the Google Cloud OAuth consent screen. See
[`google-cloud-verification.md`](google-cloud-verification.md) for the
verification form values and checklist.

## Contents

| File | Size | Use |
| --- | --- | --- |
| `logo/sift-mark-120.png` | 120×120 | **Upload this as the OAuth consent screen logo** (Google requires exactly 120×120 PNG/JPG, max 1 MB) |
| `logo/sift-mark-512.png` | 512×512 | App icon, store/social avatars, README badges |
| `logo/sift-mark-1024.png` | 1024×1024 | Print, press kit, high-DPI source |
| `logo/apple-touch-icon-180.png` | 180×180 | iOS home screen |
| `logo/favicon-32.png` / `favicon-16.png` | 32×32 / 16×16 | Browser tab icons |
| `logo/sift-logo-1600.png` | 1600×791 | Horizontal lockup on light backgrounds |
| `logo/sift-logo-dark-1600.png` | 1600×791 | Horizontal lockup on dark backgrounds |
| `logo/sift-mark.svg` | vector | Source for every mark export (transparent padding, 512 canvas) |
| `logo/sift-logo.svg` / `sift-logo-dark.svg` | vector | Lockup sources; wordmark uses Hanken Grotesk 700 |

All PNGs have a transparent background. The SVGs are the editable sources — the
PNGs were rendered from them, so edit the SVG and re-export rather than editing
a PNG.

`sift.html` doesn't reference the favicons yet; if you copy them next to the app,
add `<link rel="icon" href="favicon-32.png" sizes="32x32">` and
`<link rel="apple-touch-icon" href="apple-touch-icon-180.png">` to its `<head>`.

## Name and voice

- Always **Sift** — capital S, one word, no "app", no "SIFT".
- Tagline: **Clean up your inbox by sender.**
- Product one-liner: *Sift groups your mail by who sent it, so you can
  unsubscribe, archive, or delete hundreds of emails in a few clicks.*
- Sift is a browser app, not a service: *It runs entirely in your browser; your
  mail never passes through anyone else's server.*

Boilerplate lengths:

- **Short (89 chars):** `Sift groups your inbox by sender so you can unsubscribe, archive, or delete mail in bulk.`
- **Consent-screen description (175 chars):** `Sift groups your inbox by sender so you can unsubscribe, archive, or delete hundreds of emails at once. It runs entirely in your browser and never sends your mail to a server.`
- **Long (press/README):** `Sift is a single-page web app that groups your inbox by sender. It shows how much each sender sends, how often you open their mail, and whether they honor unsubscribes, then lets you act on whole senders at once: unsubscribe, archive, delete, or block. Everything runs in the browser — Sift reads mail directly from Gmail or Outlook with the permissions you grant, and no mail ever passes through a Sift server.`

## Color

| Token | Hex | RGB | Use |
| --- | --- | --- | --- |
| Accent (brand blue) | `#2F55D4` | 47 85 212 | Mark background, primary buttons, links |
| Accent hover | `#2547B9` | 37 71 185 | Hover/pressed states |
| Ink | `#161A21` | 22 26 33 | Wordmark, headings, body text |
| Ink 2 | `#525A68` | 82 90 104 | Secondary text |
| Ink 3 | `#858C98` | 133 140 152 | Tertiary text, hints |
| Line | `#E2E5EA` | 226 229 234 | Borders, dividers |
| Surface | `#FFFFFF` | 255 255 255 | Cards, panels |
| Background | `#F3F4F6` | 243 244 246 | Page background |
| Danger | `#B6392A` | 182 57 42 | Destructive actions |
| Warning | `#94570A` | 148 87 10 | Warnings |
| Success | `#2D7A4C` | 45 122 76 | Confirmations |
| Dark accent | `#7E9CFF` | 126 156 255 | Brand blue on dark backgrounds |
| On-dark ink | `#0C1328` | 12 19 40 | Text/lines on the dark accent |

Users can pick a different accent in Settings. Those alternates exist in the app
only and are **not** part of the brand: violet `#6D40C9`, green `#1A7F50`,
graphite `#262A32`. Marketing and the consent screen always use brand blue.

## Type

**Hanken Grotesk** (Google Fonts), weights 400, 500, 600, 700. Fallback stack:
`'Hanken Grotesk', Inter, -apple-system, 'Segoe UI', system-ui, sans-serif`.
The wordmark is Hanken Grotesk 700 with tight tracking (−0.02em). Don't
substitute a different typeface in the wordmark.

## Logo usage

- **Clear space:** at least half the mark's width on every side of the lockup;
  nothing else inside that margin.
- **Minimum sizes:** mark 16 px (favicon), lockup 96 px wide.
- **Do:** use the blue mark on white, light gray (`#F3F4F6`), or dark surfaces;
  use the dark lockup (`sift-logo-dark.svg`) on dark backgrounds.
- **Don't:** recolor the mark, outline it, add gradients/shadows/bevels, rotate
  it, squash or stretch it, rebuild the three-line glyph with different spacing,
  or set the wordmark in another font. Don't put the mark on a busy photo or a
  low-contrast background.

The mark is a rounded square (24×24 grid, 6-unit radius) holding three
right-aligned white rules that narrow downward — the "sift" of a list being
narrowed to a few senders. The rules are 2 units thick with round caps, spanning
12, 8, and 3 units.
