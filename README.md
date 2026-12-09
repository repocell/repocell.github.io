# Repocell Releases

Vercel-ready dynamic download portal that fetches the latest desktop release packages from `repocell/app-releases` via an edge-cached serverless endpoint with direct GitHub Releases API fallback.

## Features

- **Vercel Edge-Cached Release API (`/api/releases`):** Serves sanitized release metadata with `s-maxage=120, stale-while-revalidate=600` CDN caching to prevent per-visitor GitHub API rate limits.
- **Automatic Client Fallback:** Falls back automatically to the GitHub Releases API (with ETag `304 Not Modified` caching), browser cache, or direct mirror links if deployed on static-only hosting.
- **Automatic Platform Detection:** Detects Windows, Linux (Debian/Ubuntu, Arch, Fedora, or generic Flatpak), and mobile browsers to highlight the best package automatically.
- **Dynamic Package Discovery:** Renders `.exe`, `.flatpak`, `.pkg.tar.zst`, `.deb`, `.AppImage`, `.rpm`, `.dmg`, `.tar.gz`, and `.zip` assets automatically whenever a new release is published.
- **Search Engine Privacy:** Ships with `noindex, nofollow` metadata, `robots.txt` disallow rules, and `X-Robots-Tag` headers in `vercel.json`.
- **TR / EN Interface:** Instant Turkish and English toggle with browser language auto-detection.

## Vercel Deployment

Import this repository directly in Vercel — `vercel.json` configures everything automatically:

- **Framework Preset:** `Other` (`"framework": null`)
- **Build Command:** *(none)*
- **Output Directory:** `public`
- **API Route:** `/api/releases` (automatically deployed from `api/releases.js`)
- **Optional Environment Variable:** `GITHUB_TOKEN` (increases upstream GitHub API limit from 60 to 5,000 req/hr if needed)

## Local Preview

```bash
python3 -m http.server 8080 --directory public
# or
npx vercel dev
```
