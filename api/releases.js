const GITHUB_OWNER = "repocell";
const GITHUB_REPO = "app-releases";
const MAX_RELEASES = 10;
const REQUEST_TIMEOUT_MS = 8000;

const RELEASES_LIST_URL = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases?per_page=${MAX_RELEASES}`;
const RELEASE_LATEST_URL = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest`;
const FALLBACK_RELEASES_PAGE = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest`;

function buildGitHubHeaders() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "repocell-downloads-web/1.0",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = (process.env.GITHUB_TOKEN || "").trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

function sanitizeRelease(raw) {
  if (!raw || typeof raw !== "object" || raw.draft) return null;
  const assets = Array.isArray(raw.assets)
    ? raw.assets
        .filter((a) => a && typeof a === "object" && typeof a.name === "string" && a.name.length > 0)
        .map((a) => ({
          name: a.name,
          size: Number(a.size) || 0,
          browser_download_url:
            typeof a.browser_download_url === "string" ? a.browser_download_url : "",
        }))
    : [];

  return {
    tag_name: typeof raw.tag_name === "string" ? raw.tag_name : "",
    name: typeof raw.name === "string" && raw.name ? raw.name : String(raw.tag_name || ""),
    html_url: typeof raw.html_url === "string" && raw.html_url ? raw.html_url : FALLBACK_RELEASES_PAGE,
    published_at:
      typeof raw.published_at === "string" && raw.published_at
        ? raw.published_at
        : typeof raw.created_at === "string"
          ? raw.created_at
          : "",
    prerelease: Boolean(raw.prerelease),
    draft: false,
    assets,
  };
}

async function fetchJsonWithTimeout(url, headers) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers,
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) {
      return { ok: false, status: res.status, data: null };
    }
    const data = await res.json();
    return { ok: true, status: res.status, data };
  } finally {
    clearTimeout(timer);
  }
}

export async function GET(request) {
  const url = new URL(request.url);
  const fresh = url.searchParams.get("fresh") === "1";
  const headers = buildGitHubHeaders();

  try {
    let releases = [];

    const listRes = await fetchJsonWithTimeout(RELEASES_LIST_URL, headers);
    if (listRes.ok && Array.isArray(listRes.data)) {
      releases = listRes.data.map(sanitizeRelease).filter(Boolean);
    }

    if (!releases.length) {
      const latestRes = await fetchJsonWithTimeout(RELEASE_LATEST_URL, headers);
      if (latestRes.ok && latestRes.data) {
        const single = sanitizeRelease(latestRes.data);
        if (single) releases = [single];
      }
    }

    if (!releases.length) {
      return Response.json(
        { error: "No published releases available", releases: [] },
        {
          status: 502,
          headers: {
            "Cache-Control": "no-store",
            "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet, noimageindex, notranslate, noai, noimageai",
          },
        }
      );
    }

    const cacheHeader = fresh
      ? "public, max-age=0, s-maxage=15, stale-while-revalidate=60"
      : "public, max-age=30, s-maxage=120, stale-while-revalidate=600";

    const cdnCacheHeader = fresh
      ? "public, s-maxage=15, stale-while-revalidate=60"
      : "public, s-maxage=120, stale-while-revalidate=600";

    return Response.json(
      {
        owner: GITHUB_OWNER,
        repo: GITHUB_REPO,
        fetchedAt: Date.now(),
        releases,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": cacheHeader,
          "Vercel-CDN-Cache-Control": cdnCacheHeader,
          "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet, noimageindex, notranslate, noai, noimageai",
        },
      }
    );
  } catch {
    return Response.json(
      { error: "Upstream release mirror temporarily unavailable", releases: [] },
      {
        status: 502,
        headers: {
          "Cache-Control": "no-store",
          "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet, noimageindex, notranslate, noai, noimageai",
        },
      }
    );
  }
}
