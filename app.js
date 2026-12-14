/**
 * Repocell Releases — Dynamic Package Download Portal
 * - Live GitHub Releases API sync with ETag conditional caching (304 = 0 quota)
 * - Automatic visitor platform detection (Windows / Linux distros / Mobile)
 * - Dynamic asset discovery & copyable install commands bound to live filenames
 * - Bilingual UI (TR / EN)
 */

const CONFIG = {
  owner: "repocell",
  repo: "app-releases",
  cacheKey: "repocell_releases_cache_v1",
  langKey: "repocell_lang_v1",
  snapshotUrl: "./releases.json",
  revalidateGapMs: 60 * 1000,
  pollIntervalMs: 2 * 60 * 1000,
  lowQuotaPollIntervalMs: 5 * 60 * 1000,
  maxReleases: 10,
};

const REPO_URL = `https://github.com/${CONFIG.owner}/${CONFIG.repo}`;
const RELEASES_PAGE_URL = `${REPO_URL}/releases`;
const LATEST_RELEASE_PAGE_URL = `${REPO_URL}/releases/latest`;
const API_RELEASES_LIST = `https://api.github.com/repos/${CONFIG.owner}/${CONFIG.repo}/releases?per_page=${CONFIG.maxReleases}`;
const API_RELEASE_LATEST = `https://api.github.com/repos/${CONFIG.owner}/${CONFIG.repo}/releases/latest`;

const I18N = {
  en: {
    "meta.title": "Repocell — Release Downloads",
    "meta.desc": "Direct download mirror for the latest Repocell desktop packages on Windows and Linux.",
    "brand.tag": "Releases",
    "btn.refreshAria": "Check latest release",
    "btn.refreshTitle": "Check latest release",
    "hero.syncing": "Syncing latest release…",
    "hero.latestLabel": "Latest release",
    "hero.title": "Direct Desktop Package Downloads",
    "hero.subtitle":
      "Download links are resolved dynamically from the release mirror. Use the auto-detected package below or pick another format.",
    "hero.primaryDefault": "Download Latest Package",
    "hero.detecting": "Detecting platform…",
    "hero.allPackages": "All Packages",
    "stats.version": "Latest Version",
    "stats.packages": "Available Packages",
    "stats.arch": "Architecture",
    "stats.source": "Mirror Status",
    "status.loading": "Checking…",
    "status.live": "Live Synced",
    "status.cached": "Cached Snapshot",
    "status.fallback": "Direct Mirror Mode",
    "packages.title": "Available Packages",
    "packages.desc": "Every binary below is resolved live from the newest published release.",
    "filter.all": "All",
    "setup.title": "Quick Install Guide",
    "setup.desc": "Commands automatically use the live filenames from the active release.",
    "history.title": "Release Archive",
    "history.latest": "Latest",
    "history.empty": "No archived releases loaded yet.",
    "footer.dynamic": "Dynamic release mirror",
    "footer.syncedAt": "Synced",
    "footer.mirror": "GitHub Releases",
    "pkg.recommended": "Recommended",
    "pkg.universal": "Universal Linux",
    "pkg.native": "Native Package",
    "pkg.portable": "Portable",
    "pkg.download": "Download",
    "pkg.copyLink": "Copy Link",
    "pkg.copyCmd": "Copy",
    "pkg.noUpdateForLatest": "No update published for {latest} (showing {tag})",
    "pkg.emptyFilter": "No packages match the selected platform filter.",
    "pkg.fallbackTitle": "Open Release Mirror",
    "pkg.fallbackDesc":
      "Live package metadata could not be reached right now (offline or API rate limit). Open the release page directly to download.",
    "pkg.fallbackBtn": "Open Releases Page",
    "notice.rateLimitedCached":
      "Live API check could not complete; displaying the most recent cached release links.",
    "notice.rateLimitedFallback":
      "GitHub API is temporarily unavailable or rate-limited. Direct release mirror links remain active below.",
    "toast.copiedLink": "Direct download link copied",
    "toast.copiedCmd": "Install command copied",
    "toast.refreshed": "Release metadata is up to date",
    "toast.newRelease": "New release live: {tag}",
    "toast.packagesUpdated": "Packages updated for {tag}",
    "toast.refreshError": "Could not refresh right now",
    "cta.winMain": "Download for Windows",
    "cta.linuxFlatpakMain": "Download for Linux (Flatpak)",
    "cta.linuxArchMain": "Download for Arch Linux",
    "cta.linuxDebMain": "Download for Debian / Ubuntu",
    "cta.linuxAppImageMain": "Download for Linux (AppImage)",
    "cta.linuxRpmMain": "Download for Fedora / RHEL",
    "cta.linuxGenericMain": "Download for Linux",
    "cta.mobileMain": "Browse Desktop Packages",
    "cta.mobileSub": "Windows & Linux 64-bit",
    "kind.winExe.title": "Windows Installer",
    "kind.winExe.desc": "Standard 64-bit Windows setup wizard with automatic upgrade and clean uninstall.",
    "kind.flatpak.title": "Linux Flatpak",
    "kind.flatpak.desc": "Universal sandboxed bundle for Ubuntu, Fedora, Arch, Mint, openSUSE, and other distributions.",
    "kind.arch.title": "Arch Linux Package",
    "kind.arch.desc": "Native pacman package for Arch Linux, CachyOS, EndeavourOS, and Manjaro.",
    "kind.deb.title": "Debian / Ubuntu Package",
    "kind.deb.desc": "Native APT package for Ubuntu, Debian, Linux Mint, and Pop!_OS.",
    "kind.appimage.title": "Linux AppImage",
    "kind.appimage.desc": "Portable single-file binary that runs directly without system installation.",
    "kind.rpm.title": "Fedora / RHEL Package",
    "kind.rpm.desc": "Native RPM package for Fedora, Nobara, RHEL, and openSUSE.",
    "kind.macos.title": "macOS Package",
    "kind.macos.desc": "Desktop bundle for macOS systems.",
    "kind.archive.title": "Compressed Archive",
    "kind.archive.desc": "Direct release archive package.",
    "setup.win.tab": "Windows (.exe)",
    "setup.win.s1": "Download the <strong>Windows Installer</strong> (<code>{file}</code>) from the list above.",
    "setup.win.s2": "Run the setup file and follow the installer prompts.",
    "setup.win.s3":
      "If Windows SmartScreen shows an unrecognized publisher warning, click <strong>More info → Run anyway</strong>.",
    "setup.flatpak.tab": "Flatpak",
    "setup.flatpak.s1": "Download <code>{file}</code> and make sure <strong>Flatpak</strong> is installed on your system.",
    "setup.flatpak.s2": "Open a terminal in your downloads folder and install the bundle for your user:",
    "setup.flatpak.s3": "Once installed, open the application from your desktop menu.",
    "setup.arch.tab": "Arch Linux",
    "setup.arch.s1": "Download <code>{file}</code> from the packages section above.",
    "setup.arch.s2": "Open a terminal in your downloads folder and install with <strong>pacman</strong>:",
    "setup.arch.s3": "Works on Arch Linux, CachyOS, EndeavourOS, and Manjaro without requiring an AUR helper.",
    "setup.deb.tab": "Debian / Ubuntu",
    "setup.deb.s1": "Download <code>{file}</code> from the packages section above.",
    "setup.deb.s2": "Open a terminal in your downloads folder and install with <strong>apt</strong>:",
    "setup.deb.s3": "APT resolves required system libraries automatically during setup.",
    "setup.appimage.tab": "AppImage",
    "setup.appimage.s1": "Download <code>{file}</code> from the packages section above.",
    "setup.appimage.s2": "Mark the file executable and launch it directly:",
    "setup.rpm.tab": "Fedora / RPM",
    "setup.rpm.s1": "Download <code>{file}</code> from the packages section above.",
    "setup.rpm.s2": "Install using <strong>dnf</strong> in your downloads folder:",
  },
  tr: {
    "meta.title": "Repocell — Sürüm İndirmeleri",
    "meta.desc": "Windows ve Linux için en güncel Repocell masaüstü paketlerinin dinamik indirme sayfası.",
    "brand.tag": "Sürümler",
    "btn.refreshAria": "Son sürümü kontrol et",
    "btn.refreshTitle": "Son sürümü kontrol et",
    "hero.syncing": "Son sürüm kontrol ediliyor…",
    "hero.latestLabel": "Güncel sürüm",
    "hero.title": "Doğrudan Masaüstü Paket İndirme",
    "hero.subtitle":
      "İndirme bağlantıları sürüm deposundan anlık ve dinamik olarak çekilir. Otomatik algılanan paketi indirin veya aşağıdan istediğiniz formatı seçin.",
    "hero.primaryDefault": "Son Sürümü İndir",
    "hero.detecting": "Platform algılanıyor…",
    "hero.allPackages": "Tüm Paketler",
    "stats.version": "Güncel Sürüm",
    "stats.packages": "Hazır Paketler",
    "stats.arch": "Mimari",
    "stats.source": "Ayna Durumu",
    "status.loading": "Kontrol ediliyor…",
    "status.live": "Canlı Senkron",
    "status.cached": "Önbellek Görünümü",
    "status.fallback": "Doğrudan Ayna Modu",
    "packages.title": "Mevcut Paketler",
    "packages.desc": "Aşağıdaki her paket yayınlanan en güncel sürümden otomatik olarak listelenir.",
    "filter.all": "Tümü",
    "setup.title": "Hızlı Kurulum Rehberi",
    "setup.desc": "Komutlar aktif sürümün gerçek dosya adlarına göre otomatik güncellenir.",
    "history.title": "Sürüm Geçmişi",
    "history.latest": "Güncel",
    "history.empty": "Henüz arşivlenmiş sürüm yüklenmedi.",
    "footer.dynamic": "Dinamik sürüm dağıtım aynası",
    "footer.syncedAt": "Senkron",
    "footer.mirror": "GitHub Releases",
    "pkg.recommended": "Önerilen",
    "pkg.universal": "Evrensel Linux",
    "pkg.native": "Yerel Paket",
    "pkg.portable": "Taşınabilir",
    "pkg.download": "İndir",
    "pkg.copyLink": "Linki Kopyala",
    "pkg.copyCmd": "Kopyala",
    "pkg.noUpdateForLatest": "Bu sürüm ({latest}) için güncelleme yayınlanmadı (mevcut: {tag})",
    "pkg.emptyFilter": "Seçili platform filtresine uygun paket bulunamadı.",
    "pkg.fallbackTitle": "Sürüm Aynasını Aç",
    "pkg.fallbackDesc":
      "Canlı sürüm bilgisine şu an ulaşılamadı (çevrimdışı veya API hız sınırı). Doğrudan sürüm sayfasından indirebilirsiniz.",
    "pkg.fallbackBtn": "Sürüm Sayfasını Aç",
    "notice.rateLimitedCached":
      "Canlı API kontrolü şu an tamamlanamadı; en son kaydedilen sürüm bağlantıları gösteriliyor.",
    "notice.rateLimitedFallback":
      "GitHub API geçici olarak yanıt vermiyor veya hız sınırına ulaştı. Doğrudan indirme aynası aşağıda aktif.",
    "toast.copiedLink": "Doğrudan indirme bağlantısı kopyalandı",
    "toast.copiedCmd": "Kurulum komutu kopyalandı",
    "toast.refreshed": "Sürüm bilgileri güncellendi",
    "toast.newRelease": "Yeni sürüm yayınlandı: {tag}",
    "toast.packagesUpdated": "Paket listesi güncellendi: {tag}",
    "toast.refreshError": "Şu an yenilenemedi",
    "cta.winMain": "Windows İçin İndir",
    "cta.linuxFlatpakMain": "Linux İçin İndir (Flatpak)",
    "cta.linuxArchMain": "Arch Linux İçin İndir",
    "cta.linuxDebMain": "Debian / Ubuntu İçin İndir",
    "cta.linuxAppImageMain": "Linux İçin İndir (AppImage)",
    "cta.linuxRpmMain": "Fedora / RHEL İçin İndir",
    "cta.linuxGenericMain": "Linux İçin İndir",
    "cta.mobileMain": "Masaüstü Paketlerini Gör",
    "cta.mobileSub": "Windows & Linux 64-bit",
    "kind.winExe.title": "Windows Kurulumu",
    "kind.winExe.desc": "Otomatik güncelleme ve temiz kaldırma destekli standart 64-bit Windows kurulum sihirbazı.",
    "kind.flatpak.title": "Linux Flatpak",
    "kind.flatpak.desc": "Ubuntu, Fedora, Arch, Mint, openSUSE ve diğer tüm dağıtımlar için evrensel izole paket.",
    "kind.arch.title": "Arch Linux Paketi",
    "kind.arch.desc": "Arch Linux, CachyOS, EndeavourOS ve Manjaro için yerel pacman kurulum paketi.",
    "kind.deb.title": "Debian / Ubuntu Paketi",
    "kind.deb.desc": "Ubuntu, Debian, Linux Mint ve Pop!_OS için yerel APT kurulum paketi.",
    "kind.appimage.title": "Linux AppImage",
    "kind.appimage.desc": "Kurulum gerektirmeyen, tek dosyadan doğrudan çalışan taşınabilir paket.",
    "kind.rpm.title": "Fedora / RHEL Paketi",
    "kind.rpm.desc": "Fedora, Nobara, RHEL ve openSUSE için yerel RPM paketi.",
    "kind.macos.title": "macOS Paketi",
    "kind.macos.desc": "macOS sistemleri için masaüstü paketi.",
    "kind.archive.title": "Arşiv Paketi",
    "kind.archive.desc": "Doğrudan sıkıştırılmış sürüm paketi.",
    "setup.win.tab": "Windows (.exe)",
    "setup.win.s1": "Yukarıdan <strong>Windows Kurulumu</strong> (<code>{file}</code>) dosyasını indirin.",
    "setup.win.s2": "Kurulum dosyasını çalıştırıp sihirbaz adımlarını tamamlayın.",
    "setup.win.s3":
      "Windows SmartScreen uyarısı çıkarsa <strong>Ek Bilgi → Yine de Çalıştır</strong> seçeneğine tıklayın.",
    "setup.flatpak.tab": "Flatpak",
    "setup.flatpak.s1": "<code>{file}</code> paketini indirin ve sisteminizde <strong>Flatpak</strong> kurulu olduğundan emin olun.",
    "setup.flatpak.s2": "Dosyanın indirildiği klasörde terminal açıp kullanıcı düzeyinde kurulum yapın:",
    "setup.flatpak.s3": "Kurulum bitince uygulamayı masaüstü menünüzden başlatabilirsiniz.",
    "setup.arch.tab": "Arch Linux",
    "setup.arch.s1": "Yukarıdaki listeden <code>{file}</code> paketini indirin.",
    "setup.arch.s2": "Dosyanın indirildiği klasörde terminal açıp <strong>pacman</strong> ile kurun:",
    "setup.arch.s3": "AUR yardımcısı gerekmeden Arch Linux, CachyOS, EndeavourOS ve Manjaro üzerinde çalışır.",
    "setup.deb.tab": "Debian / Ubuntu",
    "setup.deb.s1": "Yukarıdaki listeden <code>{file}</code> paketini indirin.",
    "setup.deb.s2": "Dosyanın indirildiği klasörde terminal açıp <strong>apt</strong> ile kurun:",
    "setup.deb.s3": "APT kurulum sırasında gerekli sistem kütüphanelerini otomatik olarak tamamlar.",
    "setup.appimage.tab": "AppImage",
    "setup.appimage.s1": "Yukarıdaki listeden <code>{file}</code> dosyasını indirin.",
    "setup.appimage.s2": "Çalıştırma izni verip doğrudan başlatın:",
    "setup.rpm.tab": "Fedora / RPM",
    "setup.rpm.s1": "Yukarıdaki listeden <code>{file}</code> paketini indirin.",
    "setup.rpm.s2": "İndirilen klasörde <strong>dnf</strong> komutu ile kurun:",
  },
};

const ICONS = {
  windows: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 5.5 10.8 4.4v7.1H3V5.5Zm8.9-1.3L21 3v8.5h-9.1V4.2ZM3 12.6h7.8v7.1L3 18.6v-6Zm8.9 0H21V21l-9.1-1.3v-7.1Z"/></svg>`,
  flatpak: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.2 19.6 7.6v8.8L12 20.8l-7.6-4.4V7.6L12 3.2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 3.2v17.6M19.6 7.6 12 12 4.4 7.6" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  arch: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.5c-1.4 3.4-3.6 7.7-7.2 16 2.3-1.2 4.3-1.9 6.1-2.1-.2-.8-.2-1.7.1-2.5.4-1.2 1.7-1.9 2.8-1.4.8.4 1.3 1.2 1.3 2.1 0 .6-.1 1.2-.3 1.8 1.6.3 3.1.9 4.4 2.1-3.4-8.1-5.6-12.5-7.2-16Z" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/></svg>`,
  deb: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5a4.5 4.5 0 1 1-4.1 6.3M12 10.2a1.8 1.8 0 1 1-1.8 1.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  appimage: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="4.5" width="16" height="15" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="m9 10 2.5 2.5L9 15m4 0h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  rpm: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.8"/><path d="M9.5 15.5V9.8a2.5 2.5 0 0 1 5 0v.7m-5 2h4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  archive: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 6.5h15v12a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5v-12Zm-1-2.5h17v2.5h-17V4Zm6.5 6.5h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  download: `<svg class="btn-icon-sm" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4.5v10.5m0 0-4-4m4 4 4-4M5 19h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  link: `<svg class="btn-icon-sm" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10 14 14 10m-5.5 2.5-1.4 1.4a3.2 3.2 0 1 0 4.5 4.5l1.4-1.4m-1.5-8.5 1.4-1.4a3.2 3.2 0 1 1 4.5 4.5L16 13" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

const state = {
  lang: "en",
  filter: "all",
  activeSetupTab: null,
  syncStatus: "loading", // loading | live | cached | fallback
  lastSyncAt: 0,
  lastAttemptAt: 0,
  isFetching: false,
  releases: [],
  latestRelease: null,
  classifiedAssets: [],
  fingerprint: "",
  rateLimitRemaining: null,
  rateLimitResetAt: 0,
  pollTimer: null,
  visitor: { os: "windows", distro: "generic" },
  toastTimer: null,
};

function t(key, vars = {}) {
  const dict = I18N[state.lang] || I18N.en;
  let value = dict[key] ?? I18N.en[key] ?? key;
  for (const [k, v] of Object.entries(vars)) {
    value = value.replaceAll(`{${k}}`, v);
  }
  return value;
}

function escapeHtml(raw) {
  return String(raw ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function safeHref(url, fallback = LATEST_RELEASE_PAGE_URL) {
  try {
    const parsed = new URL(String(url || ""));
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
  } catch {
    // Fallback below
  }
  return fallback;
}

function formatSize(bytes) {
  const n = Number(bytes);
  if (!Number.isFinite(n) || n <= 0) return "—";
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDate(isoStr) {
  if (!isoStr) return "—";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return "—";
  const locale = state.lang === "tr" ? "tr-TR" : "en-US";
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(d);
}

function formatTime(ts) {
  if (!ts) return "";
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return "";
  const locale = state.lang === "tr" ? "tr-TR" : "en-US";
  return new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2400);
}

async function copyText(text, successKey) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(t(successKey));
  } catch {
    showToast(t("toast.refreshError"));
  }
}

/* ======================== PLATFORM DETECTION ======================== */

function detectVisitorPlatform() {
  const ua = (navigator.userAgent || "").toLowerCase();
  const plat = (
    (navigator.userAgentData && navigator.userAgentData.platform) ||
    navigator.platform ||
    ""
  ).toLowerCase();

  if (/android|iphone|ipad|ipod|mobile/i.test(ua)) {
    return { os: "mobile", distro: "mobile" };
  }
  if (plat.includes("win") || ua.includes("windows")) {
    return { os: "windows", distro: "windows" };
  }
  if (plat.includes("linux") || ua.includes("linux") || ua.includes("x11")) {
    if (ua.includes("ubuntu") || ua.includes("debian") || ua.includes("mint")) {
      return { os: "linux", distro: "deb" };
    }
    if (ua.includes("arch") || ua.includes("manjaro") || ua.includes("cachy") || ua.includes("endeavour")) {
      return { os: "linux", distro: "arch" };
    }
    if (ua.includes("fedora") || ua.includes("redhat") || ua.includes("suse")) {
      return { os: "linux", distro: "rpm" };
    }
    return { os: "linux", distro: "flatpak" };
  }
  if (plat.includes("mac") || ua.includes("mac os")) {
    return { os: "macos", distro: "macos" };
  }
  return { os: "windows", distro: "windows" };
}

/* ======================== ASSET CLASSIFICATION ======================== */

function classifyAsset(rawAsset) {
  const name = String(rawAsset?.name || "");
  const lower = name.toLowerCase();
  const url = safeHref(rawAsset?.browser_download_url);
  const size = Number(rawAsset?.size) || 0;

  if (lower.endsWith(".exe") || lower.endsWith(".msi")) {
    return {
      kind: "winExe",
      platform: "windows",
      setupKey: "win",
      order: 10,
      ext: lower.endsWith(".msi") ? ".msi" : ".exe",
      icon: ICONS.windows,
      badgeKey: "pkg.native",
      command: null,
      name,
      url,
      size,
    };
  }
  if (lower.endsWith(".flatpak")) {
    return {
      kind: "flatpak",
      platform: "linux",
      setupKey: "flatpak",
      order: 20,
      ext: ".flatpak",
      icon: ICONS.flatpak,
      badgeKey: "pkg.universal",
      command: `flatpak install --user ./${name}`,
      name,
      url,
      size,
    };
  }
  if (lower.endsWith(".pkg.tar.zst") || lower.endsWith(".pkg.tar.xz")) {
    return {
      kind: "arch",
      platform: "linux",
      setupKey: "arch",
      order: 30,
      ext: lower.endsWith(".pkg.tar.xz") ? ".pkg.tar.xz" : ".pkg.tar.zst",
      icon: ICONS.arch,
      badgeKey: "pkg.native",
      command: `sudo pacman -U ./${name}`,
      name,
      url,
      size,
    };
  }
  if (lower.endsWith(".deb")) {
    return {
      kind: "deb",
      platform: "linux",
      setupKey: "deb",
      order: 40,
      ext: ".deb",
      icon: ICONS.deb,
      badgeKey: "pkg.native",
      command: `sudo apt install ./${name}`,
      name,
      url,
      size,
    };
  }
  if (lower.endsWith(".appimage")) {
    return {
      kind: "appimage",
      platform: "linux",
      setupKey: "appimage",
      order: 45,
      ext: ".AppImage",
      icon: ICONS.appimage,
      badgeKey: "pkg.portable",
      command: `chmod +x ./${name} && ./${name}`,
      name,
      url,
      size,
    };
  }
  if (lower.endsWith(".rpm")) {
    return {
      kind: "rpm",
      platform: "linux",
      setupKey: "rpm",
      order: 50,
      ext: ".rpm",
      icon: ICONS.rpm,
      badgeKey: "pkg.native",
      command: `sudo dnf install ./${name}`,
      name,
      url,
      size,
    };
  }
  if (lower.endsWith(".dmg") || lower.endsWith(".pkg")) {
    return {
      kind: "macos",
      platform: "macos",
      setupKey: null,
      order: 60,
      ext: lower.endsWith(".pkg") ? ".pkg" : ".dmg",
      icon: ICONS.archive,
      badgeKey: "pkg.native",
      command: null,
      name,
      url,
      size,
    };
  }

  const inferredPlatform = lower.includes("win")
    ? "windows"
    : lower.includes("linux")
      ? "linux"
      : "other";
  const extMatch = name.match(/(\.[a-z0-9]+(?:\.[a-z0-9]+)?)$/i);

  return {
    kind: "archive",
    platform: inferredPlatform,
    setupKey: null,
    order: 90,
    ext: extMatch ? extMatch[1] : "file",
    icon: ICONS.archive,
    badgeKey: "pkg.portable",
    command: null,
    name,
    url,
    size,
  };
}

function findRecommendedAsset(assets, visitor) {
  if (!assets.length) return null;
  const fresh = assets.filter((a) => !a.isOutdated);
  const pool = fresh.length ? fresh : assets;
  if (visitor.os === "windows") {
    return pool.find((a) => a.kind === "winExe") || pool.find((a) => a.platform === "windows") || pool[0];
  }
  if (visitor.os === "linux") {
    if (visitor.distro === "deb") {
      return pool.find((a) => a.kind === "deb") || pool.find((a) => a.kind === "flatpak") || pool.find((a) => a.platform === "linux") || pool[0];
    }
    if (visitor.distro === "arch") {
      return pool.find((a) => a.kind === "arch") || pool.find((a) => a.kind === "flatpak") || pool.find((a) => a.platform === "linux") || pool[0];
    }
    if (visitor.distro === "rpm") {
      return pool.find((a) => a.kind === "rpm") || pool.find((a) => a.kind === "flatpak") || pool.find((a) => a.platform === "linux") || pool[0];
    }
    return (
      pool.find((a) => a.kind === "flatpak") ||
      pool.find((a) => a.kind === "appimage") ||
      pool.find((a) => a.kind === "deb") ||
      pool.find((a) => a.kind === "arch") ||
      pool.find((a) => a.platform === "linux") ||
      pool[0]
    );
  }
  if (visitor.os === "macos") {
    return pool.find((a) => a.kind === "macos") || null;
  }
  return null;
}

/* ======================== CACHE & GITHUB API ======================== */

function readCache() {
  try {
    const raw = localStorage.getItem(CONFIG.cacheKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.releases) || !parsed.releases.length) return null;
    return parsed;
  } catch {
    return null;
  }
}

function normalizeReleases(releases) {
  return (Array.isArray(releases) ? releases : [])
    .filter((r) => r && !r.draft)
    .map((r) => ({
      tag_name: r.tag_name || "",
      name: r.name || r.tag_name || "",
      html_url: r.html_url || LATEST_RELEASE_PAGE_URL,
      published_at: r.published_at || r.created_at || "",
      prerelease: Boolean(r.prerelease),
      draft: false,
      assets: (Array.isArray(r.assets) ? r.assets : []).map((a) => ({
        name: a.name || "",
        size: Number(a.size) || 0,
        updated_at: a.updated_at || "",
        browser_download_url: a.browser_download_url || "",
      })),
    }));
}

function getReleasesFingerprint(releases) {
  return normalizeReleases(releases)
    .map((r) => {
      const assetsSig = r.assets
        .map((a) => `${a.name}:${a.size}:${a.updated_at}:${a.browser_download_url}`)
        .sort()
        .join(",");
      return `${r.tag_name}|${r.published_at}|${r.prerelease ? 1 : 0}|${assetsSig}`;
    })
    .join(";");
}

function pickLatestTimestamp(releases) {
  const valid = normalizeReleases(releases);
  const latest = valid.find((r) => !r.prerelease) || valid[0];
  const ts = latest?.published_at ? Date.parse(latest.published_at) : 0;
  return Number.isFinite(ts) ? ts : 0;
}

function writeCache(releases, etag) {
  try {
    const minimal = normalizeReleases(releases);
    localStorage.setItem(
      CONFIG.cacheKey,
      JSON.stringify({
        etag: etag || "",
        fetchedAt: Date.now(),
        releases: minimal,
      })
    );
  } catch {
    // Ignore storage quota errors
  }
}

function updateRateLimitFromHeaders(headers) {
  if (!headers) return;
  const remRaw = headers.get("X-RateLimit-Remaining");
  if (remRaw !== null && remRaw !== "") {
    const rem = Number(remRaw);
    if (Number.isFinite(rem)) {
      state.rateLimitRemaining = rem;
    }
  }
  const resetRaw = headers.get("X-RateLimit-Reset");
  if (resetRaw !== null && resetRaw !== "") {
    const resetSec = Number(resetRaw);
    if (Number.isFinite(resetSec) && resetSec > 0) {
      if (state.rateLimitRemaining === 0) {
        state.rateLimitResetAt = resetSec * 1000 + 5000;
      } else {
        state.rateLimitResetAt = 0;
      }
    }
  }
}

async function fetchStaticSnapshot() {
  try {
    const bucket = Math.floor(Date.now() / (2 * 60 * 1000));
    const res = await fetch(`${CONFIG.snapshotUrl}?v=${bucket}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const list = Array.isArray(data) ? data : Array.isArray(data?.releases) ? data.releases : null;
    if (!list || !list.length) return null;
    return {
      releases: normalizeReleases(list),
      generatedAt: data?.generatedAt ? Date.parse(data.generatedAt) || Date.now() : Date.now(),
    };
  } catch {
    return null;
  }
}

function buildClassifiedAssetsWithFallback(validReleases, latest) {
  if (!latest) return [];
  const latestTag = latest.tag_name || latest.name || "";
  const result = (latest.assets || []).map((raw) => ({
    ...classifyAsset(raw),
    releaseTag: latestTag,
    latestTag,
    isOutdated: false,
  }));
  const seenKinds = new Set(result.map((a) => a.kind));

  for (const rel of validReleases) {
    if (rel === latest) continue;
    if (!latest.prerelease && rel.prerelease) continue;
    const relTag = rel.tag_name || rel.name || "";
    for (const raw of rel.assets || []) {
      const item = classifyAsset(raw);
      if (item.kind === "archive" || seenKinds.has(item.kind)) continue;
      seenKinds.add(item.kind);
      result.push({
        ...item,
        releaseTag: relTag,
        latestTag,
        isOutdated: Boolean(latestTag && relTag && latestTag !== relTag),
      });
    }
  }

  return result.sort((a, b) => a.order - b.order);
}

function hydrateReleases(releases, status, syncedAt) {
  const valid = normalizeReleases(releases);
  const latest = valid.find((r) => !r.prerelease) || valid[0] || null;
  state.releases = valid;
  state.latestRelease = latest;
  state.fingerprint = getReleasesFingerprint(valid);
  state.classifiedAssets = buildClassifiedAssetsWithFallback(valid, latest);
  state.syncStatus = status;
  if (syncedAt) state.lastSyncAt = syncedAt;

  if (!state.activeSetupTab) {
    const rec = findRecommendedAsset(state.classifiedAssets, state.visitor);
    if (rec?.setupKey) {
      state.activeSetupTab = rec.setupKey;
    } else if (state.classifiedAssets.find((a) => a.setupKey)) {
      state.activeSetupTab = state.classifiedAssets.find((a) => a.setupKey).setupKey;
    } else {
      state.activeSetupTab = state.visitor.os === "linux" ? "flatpak" : "win";
    }
  }

  renderAll();
}

function notifyIfReleasesChanged(prevTag, prevFingerprint, nextReleases, manual) {
  const nextFingerprint = getReleasesFingerprint(nextReleases);
  const valid = normalizeReleases(nextReleases);
  const nextLatest = valid.find((r) => !r.prerelease) || valid[0] || null;
  const nextTag = nextLatest?.tag_name || "";

  if (prevFingerprint && nextFingerprint && prevFingerprint !== nextFingerprint) {
    if (prevTag && nextTag && prevTag !== nextTag) {
      showToast(t("toast.newRelease", { tag: nextTag }));
      return;
    }
    if (nextTag) {
      showToast(t("toast.packagesUpdated", { tag: nextTag }));
      return;
    }
  }
  if (manual) {
    showToast(t("toast.refreshed"));
  }
}

function scheduleNextPoll() {
  clearTimeout(state.pollTimer);
  if (document.visibilityState !== "visible") return;

  let delay = CONFIG.pollIntervalMs;
  if (state.rateLimitResetAt > Date.now()) {
    delay = Math.max(CONFIG.lowQuotaPollIntervalMs, state.rateLimitResetAt - Date.now());
  } else if (typeof state.rateLimitRemaining === "number" && state.rateLimitRemaining <= 15) {
    delay = CONFIG.lowQuotaPollIntervalMs;
  }

  state.pollTimer = setTimeout(() => {
    syncReleases({ force: false, manual: false });
  }, delay);
}

async function syncReleases({ force = false, manual = false } = {}) {
  const now = Date.now();
  if (state.isFetching) return;
  if (!force && now - state.lastAttemptAt < CONFIG.revalidateGapMs) {
    scheduleNextPoll();
    return;
  }

  state.isFetching = true;
  state.lastAttemptAt = now;
  const refreshBtn = document.getElementById("refreshBtn");
  refreshBtn?.classList.add("spinning");

  const prevTag = state.latestRelease?.tag_name || "";
  const prevFingerprint = state.fingerprint;

  const cached = readCache();
  if (cached && !state.latestRelease) {
    hydrateReleases(cached.releases, "cached", cached.fetchedAt);
  }

  try {
    let releases = null;
    let etag = cached?.etag || "";
    const isRateLimitedNow = !manual && state.rateLimitResetAt > Date.now();

    if (!isRateLimitedNow) {
      const headers = { Accept: "application/vnd.github+json" };
      if (cached?.etag && !manual) {
        headers["If-None-Match"] = cached.etag;
      }

      let res = await fetch(API_RELEASES_LIST, { cache: "no-store", headers });
      updateRateLimitFromHeaders(res.headers);

      if (res.status === 304 && cached) {
        writeCache(cached.releases, cached.etag);
        hydrateReleases(cached.releases, "live", Date.now());
        if (manual) showToast(t("toast.refreshed"));
        return;
      }

      if (res.status === 403 || res.status === 429) {
        if (state.rateLimitResetAt <= Date.now()) {
          state.rateLimitResetAt = Date.now() + 10 * 60 * 1000;
        }
      } else if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json) && json.length > 0) {
          releases = json;
          etag = res.headers.get("ETag") || "";
        }
      }

      if (!releases && res.status !== 403 && res.status !== 429) {
        res = await fetch(API_RELEASE_LATEST, {
          cache: "no-store",
          headers: { Accept: "application/vnd.github+json" },
        });
        updateRateLimitFromHeaders(res.headers);
        if (res.ok) {
          const single = await res.json();
          if (single && single.tag_name) {
            releases = [single];
            etag = res.headers.get("ETag") || "";
          }
        }
      }
    }

    if (releases && releases.length > 0) {
      writeCache(releases, etag);
      hydrateReleases(releases, "live", Date.now());
      notifyIfReleasesChanged(prevTag, prevFingerprint, releases, manual);
      return;
    }

    // Zero-rate-limit same-origin snapshot fallback
    const snapshot = await fetchStaticSnapshot();
    if (snapshot && snapshot.releases.length > 0) {
      const useCacheInstead =
        cached &&
        cached.releases.length > 0 &&
        pickLatestTimestamp(cached.releases) > pickLatestTimestamp(snapshot.releases);

      if (useCacheInstead) {
        hydrateReleases(cached.releases, "cached", cached.fetchedAt);
      } else {
        hydrateReleases(snapshot.releases, "cached", snapshot.generatedAt);
        notifyIfReleasesChanged(prevTag, prevFingerprint, snapshot.releases, false);
      }
      if (manual) showToast(t("toast.refreshError"));
      return;
    }

    throw new Error("No release data");
  } catch {
    const snapshot = await fetchStaticSnapshot();
    if (snapshot && snapshot.releases.length > 0) {
      const useCacheInstead =
        cached &&
        cached.releases.length > 0 &&
        pickLatestTimestamp(cached.releases) > pickLatestTimestamp(snapshot.releases);
      if (useCacheInstead) {
        hydrateReleases(cached.releases, "cached", cached.fetchedAt);
      } else {
        hydrateReleases(snapshot.releases, "cached", snapshot.generatedAt);
      }
    } else if (cached) {
      hydrateReleases(cached.releases, "cached", cached.fetchedAt);
    } else {
      hydrateReleases([], "fallback", 0);
    }
    if (manual) showToast(t("toast.refreshError"));
  } finally {
    state.isFetching = false;
    refreshBtn?.classList.remove("spinning");
    scheduleNextPoll();
  }
}

/* ======================== RENDERING ======================== */

function renderStaticTexts() {
  document.documentElement.lang = state.lang;
  document.documentElement.setAttribute("data-lang", state.lang);
  document.title = t("meta.title");

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", t("meta.desc"));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (key) el.setAttribute("aria-label", t(key));
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (key) el.setAttribute("title", t(key));
  });

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang-btn") === state.lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function renderHeroAndStatus() {
  const latest = state.latestRelease;
  const tag = latest?.tag_name || "latest";

  const dot = document.getElementById("syncStatusDot");
  const headerVersion = document.getElementById("headerVersion");
  const heroTag = document.getElementById("heroReleaseTag");
  const heroDate = document.getElementById("heroReleaseDate");
  const statVersion = document.getElementById("statVersion");
  const statAssetCount = document.getElementById("statAssetCount");
  const statMirrorStatus = document.getElementById("statMirrorStatus");
  const footerSyncInfo = document.getElementById("footerSyncInfo");
  const fallbackNotice = document.getElementById("fallbackNotice");
  const fallbackNoticeText = document.getElementById("fallbackNoticeText");

  if (dot) {
    dot.className = `sync-dot ${state.syncStatus}`;
  }
  if (headerVersion) {
    headerVersion.textContent = latest ? tag : "v—";
  }
  if (heroTag) {
    heroTag.textContent = latest
      ? `${t("hero.latestLabel")} • ${tag}`
      : state.syncStatus === "fallback"
        ? t("status.fallback")
        : t("hero.syncing");
  }
  if (heroDate) {
    heroDate.textContent = latest ? formatDate(latest.published_at) : `${CONFIG.owner}/${CONFIG.repo}`;
  }
  if (statVersion) {
    statVersion.textContent = latest ? tag : "—";
  }
  if (statAssetCount) {
    statAssetCount.textContent = latest ? String(state.classifiedAssets.length) : "—";
  }
  if (statMirrorStatus) {
    const statusMap = {
      loading: "status.loading",
      live: "status.live",
      cached: "status.cached",
      fallback: "status.fallback",
    };
    statMirrorStatus.textContent = t(statusMap[state.syncStatus] || "status.loading");
  }
  if (footerSyncInfo) {
    footerSyncInfo.textContent = state.lastSyncAt
      ? `${CONFIG.owner}/${CONFIG.repo} • ${t("footer.syncedAt")} ${formatTime(state.lastSyncAt)}`
      : `${CONFIG.owner}/${CONFIG.repo} • ${t("footer.dynamic")}`;
  }

  if (fallbackNotice && fallbackNoticeText) {
    if (state.syncStatus === "fallback") {
      fallbackNotice.hidden = false;
      fallbackNoticeText.textContent = t("notice.rateLimitedFallback");
    } else if (state.syncStatus === "cached" && !state.isFetching && state.lastAttemptAt > 0) {
      fallbackNotice.hidden = false;
      fallbackNoticeText.textContent = t("notice.rateLimitedCached");
    } else {
      fallbackNotice.hidden = true;
    }
  }

  renderPrimaryCta();
}

function renderPrimaryCta() {
  const btn = document.getElementById("primaryDownloadBtn");
  const labelEl = document.getElementById("primaryDownloadLabel");
  const subEl = document.getElementById("primaryDownloadSub");
  if (!btn || !labelEl || !subEl) return;

  const latest = state.latestRelease;
  const verSuffix = latest?.tag_name ? ` • ${latest.tag_name}` : "";

  if (state.visitor.os === "mobile") {
    btn.href = "#packages";
    labelEl.textContent = t("cta.mobileMain");
    subEl.textContent = `${t("cta.mobileSub")}${verSuffix}`;
    return;
  }

  const rec = findRecommendedAsset(state.classifiedAssets, state.visitor);

  if (!rec) {
    btn.href = safeHref(latest?.html_url, LATEST_RELEASE_PAGE_URL);
    labelEl.textContent = t("hero.primaryDefault");
    subEl.textContent = `${CONFIG.owner}/${CONFIG.repo}${verSuffix}`;
    return;
  }

  const ctaKeyByKind = {
    winExe: "cta.winMain",
    flatpak: "cta.linuxFlatpakMain",
    arch: "cta.linuxArchMain",
    deb: "cta.linuxDebMain",
    appimage: "cta.linuxAppImageMain",
    rpm: "cta.linuxRpmMain",
  };

  btn.href = rec.url;
  labelEl.textContent = t(ctaKeyByKind[rec.kind] || "cta.linuxGenericMain");
  subEl.textContent = `${rec.name} • ${formatSize(rec.size)}`;
}

function renderPackagesGrid() {
  const grid = document.getElementById("packagesGrid");
  if (!grid) return;

  if (state.syncStatus === "loading" && !state.classifiedAssets.length) {
    return;
  }

  if (!state.classifiedAssets.length) {
    const mirrorUrl = safeHref(state.latestRelease?.html_url, LATEST_RELEASE_PAGE_URL);
    grid.innerHTML = `
      <div class="pkg-empty">
        <p><strong>${escapeHtml(t("pkg.fallbackTitle"))}</strong></p>
        <p>${escapeHtml(t("pkg.fallbackDesc"))}</p>
        <a class="btn btn-primary btn-sm" href="${escapeHtml(mirrorUrl)}" target="_blank" rel="noopener noreferrer nofollow">
          ${ICONS.download}
          <span>${escapeHtml(t("pkg.fallbackBtn"))}</span>
        </a>
      </div>
    `;
    return;
  }

  const rec = findRecommendedAsset(state.classifiedAssets, state.visitor);
  const filtered = state.classifiedAssets.filter((asset) => {
    if (state.filter === "all") return true;
    return asset.platform === state.filter;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="pkg-empty">${escapeHtml(t("pkg.emptyFilter"))}</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((asset) => {
      const isRec = rec && rec.name === asset.name;
      const badgeClass = isRec ? "rec" : "tag";
      const badgeText = isRec ? t("pkg.recommended") : t(asset.badgeKey);
      const title = t(`kind.${asset.kind}.title`);
      const desc = t(`kind.${asset.kind}.desc`);

      const cmdBlock = asset.command
        ? `
          <div class="pkg-cmd-box">
            <code>${escapeHtml(asset.command)}</code>
            <button type="button" class="copy-mini-btn" data-copy-cmd="${escapeHtml(asset.command)}">
              ${escapeHtml(t("pkg.copyCmd"))}
            </button>
          </div>
        `
        : "";

      const outdatedBlock = asset.isOutdated
        ? `
          <div class="pkg-outdated-note">
            ${escapeHtml(t("pkg.noUpdateForLatest", { latest: asset.latestTag, tag: asset.releaseTag }))}
          </div>
        `
        : "";

      return `
        <article class="pkg-card ${isRec ? "recommended" : ""} ${asset.isOutdated ? "outdated" : ""}">
          <div class="pkg-top">
            <div class="pkg-identity">
              <div class="pkg-icon">${asset.icon}</div>
              <div>
                <h3 class="pkg-title">${escapeHtml(title)}</h3>
                <span class="pkg-ext">${escapeHtml(asset.ext)}</span>
              </div>
            </div>
            <span class="pkg-badge ${badgeClass}">${escapeHtml(badgeText)}</span>
          </div>

          <p class="pkg-desc">${escapeHtml(desc)}</p>

          <div class="pkg-file-row">
            <span class="pkg-filename" title="${escapeHtml(asset.name)}">${escapeHtml(asset.name)}</span>
            <span class="pkg-size">${escapeHtml(formatSize(asset.size))}</span>
          </div>

          ${outdatedBlock}

          ${cmdBlock}

          <div class="pkg-actions">
            <a class="btn btn-primary btn-sm" href="${escapeHtml(asset.url)}" rel="noopener noreferrer nofollow">
              ${ICONS.download}
              <span>${escapeHtml(t("pkg.download"))}</span>
            </a>
            <button
              type="button"
              class="btn btn-secondary btn-sm"
              data-copy-url="${escapeHtml(asset.url)}"
              aria-label="${escapeHtml(t("pkg.copyLink"))}"
              title="${escapeHtml(t("pkg.copyLink"))}"
            >
              ${ICONS.link}
              <span>${escapeHtml(t("pkg.copyLink"))}</span>
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function buildSetupDefs() {
  const byKind = Object.fromEntries(state.classifiedAssets.map((a) => [a.kind, a]));
  const ver = (state.latestRelease?.tag_name || "1.0.1").replace(/^v/i, "");

  const defs = [
    {
      key: "win",
      tab: t("setup.win.tab"),
      file: byKind.winExe?.name || `app-${ver}-x64-setup.exe`,
      steps: ["setup.win.s1", "setup.win.s2", "setup.win.s3"],
      command: null,
      alwaysShow: true,
    },
    {
      key: "flatpak",
      tab: t("setup.flatpak.tab"),
      file: byKind.flatpak?.name || `app-${ver}-x86_64.flatpak`,
      steps: ["setup.flatpak.s1", "setup.flatpak.s2", "setup.flatpak.s3"],
      command: `flatpak install --user ./${byKind.flatpak?.name || `app-${ver}-x86_64.flatpak`}`,
      alwaysShow: true,
    },
    {
      key: "arch",
      tab: t("setup.arch.tab"),
      file: byKind.arch?.name || `app-${ver}-x86_64.pkg.tar.zst`,
      steps: ["setup.arch.s1", "setup.arch.s2", "setup.arch.s3"],
      command: `sudo pacman -U ./${byKind.arch?.name || `app-${ver}-x86_64.pkg.tar.zst`}`,
      alwaysShow: true,
    },
    {
      key: "deb",
      tab: t("setup.deb.tab"),
      file: byKind.deb?.name || `app-${ver}-amd64.deb`,
      steps: ["setup.deb.s1", "setup.deb.s2", "setup.deb.s3"],
      command: `sudo apt install ./${byKind.deb?.name || `app-${ver}-amd64.deb`}`,
      alwaysShow: true,
    },
    {
      key: "appimage",
      tab: t("setup.appimage.tab"),
      file: byKind.appimage?.name || `app-${ver}-amd64.AppImage`,
      steps: ["setup.appimage.s1", "setup.appimage.s2"],
      command: `chmod +x ./${byKind.appimage?.name || `app-${ver}-amd64.AppImage`} && ./${byKind.appimage?.name || `app-${ver}-amd64.AppImage`}`,
      alwaysShow: Boolean(byKind.appimage),
    },
    {
      key: "rpm",
      tab: t("setup.rpm.tab"),
      file: byKind.rpm?.name || `app-${ver}-x86_64.rpm`,
      steps: ["setup.rpm.s1", "setup.rpm.s2"],
      command: `sudo dnf install ./${byKind.rpm?.name || `app-${ver}-x86_64.rpm`}`,
      alwaysShow: Boolean(byKind.rpm),
    },
  ];

  return defs.filter((d) => d.alwaysShow);
}

function renderSetupGuide() {
  const tabsEl = document.getElementById("setupTabs");
  const bodyEl = document.getElementById("setupBody");
  if (!tabsEl || !bodyEl) return;

  const defs = buildSetupDefs();
  if (!defs.some((d) => d.key === state.activeSetupTab)) {
    state.activeSetupTab = defs[0]?.key || "win";
  }

  tabsEl.innerHTML = defs
    .map(
      (def) => `
      <button
        type="button"
        class="setup-tab ${def.key === state.activeSetupTab ? "active" : ""}"
        data-setup-tab="${escapeHtml(def.key)}"
        role="tab"
        aria-selected="${String(def.key === state.activeSetupTab)}"
      >
        ${escapeHtml(def.tab)}
      </button>
    `
    )
    .join("");

  const active = defs.find((d) => d.key === state.activeSetupTab) || defs[0];
  if (!active) return;

  const stepsHtml = active.steps
    .map((key) => `<li>${t(key, { file: escapeHtml(active.file) })}</li>`)
    .join("");

  const commandHtml = active.command
    ? `
      <div class="setup-command-wrap">
        <pre>${escapeHtml(active.command)}</pre>
        <button type="button" class="copy-mini-btn" data-copy-cmd="${escapeHtml(active.command)}">
          ${escapeHtml(t("pkg.copyCmd"))}
        </button>
      </div>
    `
    : "";

  bodyEl.innerHTML = `
    <ol class="setup-steps">${stepsHtml}</ol>
    ${commandHtml}
  `;
}

function renderHistory() {
  const countEl = document.getElementById("historyCount");
  const listEl = document.getElementById("historyList");
  if (!countEl || !listEl) return;

  countEl.textContent = String(state.releases.length);

  if (!state.releases.length) {
    listEl.innerHTML = `<p class="section-desc">${escapeHtml(t("history.empty"))}</p>`;
    return;
  }

  listEl.innerHTML = state.releases
    .map((rel, idx) => {
      const assets = (rel.assets || []).map(classifyAsset).sort((a, b) => a.order - b.order);
      const chips = assets
        .map(
          (a) => `
          <a class="history-asset-chip" href="${escapeHtml(a.url)}" rel="noopener noreferrer nofollow">
            ${escapeHtml(a.name)} <span>(${escapeHtml(formatSize(a.size))})</span>
          </a>
        `
        )
        .join("");

      return `
        <div class="history-item">
          <div class="history-item-head">
            <div class="history-tag-wrap">
              <span class="history-tag">${escapeHtml(rel.tag_name || rel.name)}</span>
              ${idx === 0 ? `<span class="history-latest-pill">${escapeHtml(t("history.latest"))}</span>` : ""}
            </div>
            <span class="history-date">${escapeHtml(formatDate(rel.published_at))}</span>
          </div>
          <div class="history-assets">${chips}</div>
        </div>
      `;
    })
    .join("");
}

function renderAll() {
  renderStaticTexts();
  renderHeroAndStatus();
  renderPackagesGrid();
  renderSetupGuide();
  renderHistory();
}

/* ======================== INIT & EVENTS ======================== */

function resolveInitialLanguage() {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = (params.get("lang") || "").toLowerCase();
    if (paramLang === "tr" || paramLang === "en") return paramLang;

    const saved = (localStorage.getItem(CONFIG.langKey) || "").toLowerCase();
    if (saved === "tr" || saved === "en") return saved;
  } catch {
    // Ignore storage/URL errors
  }

  const browserLang = (navigator.language || "").toLowerCase();
  return browserLang.startsWith("tr") ? "tr" : "en";
}

function setLanguage(lang) {
  if (lang !== "tr" && lang !== "en") return;
  state.lang = lang;
  try {
    localStorage.setItem(CONFIG.langKey, lang);
  } catch {
    // Ignore storage errors
  }
  renderAll();
}

function bindEvents() {
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-lang-btn");
      if (next) setLanguage(next);
    });
  });

  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-filter") || "all";
      state.filter = next;
      document.querySelectorAll("[data-filter]").forEach((el) => {
        const active = el.getAttribute("data-filter") === next;
        el.classList.toggle("active", active);
        el.setAttribute("aria-selected", String(active));
      });
      renderPackagesGrid();
    });
  });

  document.getElementById("refreshBtn")?.addEventListener("click", () => {
    syncReleases({ force: true, manual: true });
  });

  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const setupBtn = target.closest("[data-setup-tab]");
    if (setupBtn) {
      const key = setupBtn.getAttribute("data-setup-tab");
      if (key) {
        state.activeSetupTab = key;
        renderSetupGuide();
      }
      return;
    }

    const copyUrlBtn = target.closest("[data-copy-url]");
    if (copyUrlBtn) {
      const url = copyUrlBtn.getAttribute("data-copy-url");
      if (url) copyText(url, "toast.copiedLink");
      return;
    }

    const copyCmdBtn = target.closest("[data-copy-cmd]");
    if (copyCmdBtn) {
      const cmd = copyCmdBtn.getAttribute("data-copy-cmd");
      if (cmd) copyText(cmd, "toast.copiedCmd");
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      syncReleases({ force: false, manual: false });
    } else {
      clearTimeout(state.pollTimer);
    }
  });

  window.addEventListener("focus", () => {
    syncReleases({ force: false, manual: false });
  });

  window.addEventListener("online", () => {
    syncReleases({ force: true, manual: false });
  });

  window.addEventListener("storage", (e) => {
    if (e.key !== CONFIG.cacheKey || !e.newValue) return;
    try {
      const parsed = JSON.parse(e.newValue);
      if (!parsed || !Array.isArray(parsed.releases) || !parsed.releases.length) return;
      const nextFp = getReleasesFingerprint(parsed.releases);
      if (nextFp && nextFp !== state.fingerprint) {
        const prevTag = state.latestRelease?.tag_name || "";
        const prevFp = state.fingerprint;
        hydrateReleases(parsed.releases, "live", parsed.fetchedAt || Date.now());
        notifyIfReleasesChanged(prevTag, prevFp, parsed.releases, false);
      }
    } catch {
      // Ignore malformed storage events
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  state.visitor = detectVisitorPlatform();
  state.lang = resolveInitialLanguage();

  const mirrorLink = document.getElementById("mirrorLink");
  if (mirrorLink) mirrorLink.href = RELEASES_PAGE_URL;

  bindEvents();
  renderAll();
  syncReleases({ force: true, manual: false });
});
