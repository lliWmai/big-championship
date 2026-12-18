# BIG CHAMPIONSHIP

Choose between two actors or actresses in each duel and crown your favourite. The game includes Best Actor and Best Actress championships, English and Russian interfaces, and personal and worldwide rankings.

- [Play in your browser](https://lliwmai.github.io/big-championship/)
- [Download the Android app](https://github.com/lliWmai/big-championship/releases/latest/download/big-championship.apk)

On iPhone, open the browser edition in Safari. On Android, download and open the APK to install the app.

## Development

- `web/` is the game itself: a static site with no build step. Every push to `main` that changes `web/` republishes it to GitHub Pages.
- `android/` is the WebView wrapper for the Android app. Build a preview APK with `tools/build-preview.ps1` (PowerShell 7); set `BC_KEYSTORE_PASSWORD` first. Never commit the keystore.
- `hosting/championship-scores/` is the worldwide ranking server (Cloudflare Workers + D1: https://big-championship-scores.championship-scores.workers.dev/rankings).
- APKs are published as GitHub releases, never committed.
