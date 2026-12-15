# Worldwide ranking server

Cloudflare Worker with a D1 database. `GET /rankings` and `GET /rankings/actresses` return the summed points; `POST` to the same paths records one finished championship.

Deploy (PowerShell; the cache override avoids the `&` in the Windows user folder name):

```powershell
$env:npm_config_cache = "C:\npm-cache"
npx.cmd wrangler login
npx.cmd wrangler d1 create big-championship-scores   # once; put the id into wrangler.toml
npx.cmd wrangler d1 migrations apply big-championship-scores --remote
npx.cmd wrangler deploy
```

The totals saved from the old ChatGPT Sites server on 2026-12-15 are loaded with `seed-from-backup.mjs` (one summary row per championship).
