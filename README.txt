# Dreamscape — Sleep Sounds (PWA)
A minimal installable PWA with offline support, ready for PWABuilder → Android AAB.

## Quick Start (Local)
1) Serve the folder with any static server, e.g. `python -m http.server 8080`
2) Open http://localhost:8080
3) Chrome → Inspect → Application → Service Workers (verify it's registered)
4) Add to Home Screen (mobile) or Install (desktop)

## Deploy for PWABuilder
- Host the folder on the web (GitHub Pages, Netlify, Vercel, Replit, etc.).
- Visit https://www.pwabuilder.com, paste your site URL, follow prompts to generate an AAB.

## Notes
- Replace demo WAVs in /assets with your own longer loops for production.
- Update icons if desired (assets/icon-192.png, icon-512.png).
- Edit texts/colors in styles.css and index.html.
