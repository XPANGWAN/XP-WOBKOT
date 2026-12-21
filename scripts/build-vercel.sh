#!/usr/bin/env bash
set -euo pipefail

mkdir -p dist/xp-dashboard
cp -a index.html assets vendor/wobkot dist/xp-dashboard/
cp -a vendor/webkitty/. dist/
rm -f dist/CNAME
test ! -e dist/CNAME
python3 - <<'PY'
from pathlib import Path
p = Path("dist/index.html")
html = p.read_text(encoding="utf-8")
html = html.replace("<title>WebKitty</title>", "<title>XP WOBKOT — powered by WebKitty</title>", 1)
# Keep the upstream HTTPS warning, but never redirect users to the upstream author's host.
upstream_redirect = """        // redirect to http request
        var goToHttps = localStorage.getItem("dontHTTPS") != "1";
        var isThisPS4 = navigator.userAgent.indexOf("PlayStation 4") !== -1;
        var isLocalServer = /^(127\\.|192\\.168\\.|10\\.|172\\.(1[6-9]|2[0-9]|3[0-1])\\.)/.test(window.location.hostname);
        var isCurrentHTTPS = window.location.protocol === 'https:';
        if (isThisPS4 && goToHttps && !isLocalServer && isCurrentHTTPS) {
            if (confirm("You are currently using HTTPS, which prevents loading payloads through a local bin/elf loader servers, switch to http instead? (recommended)")) {
                window.abortLoading = true;
                window.location.href = "http://webkitty.arabpixel.net";
            } else {
                localStorage.setItem("dontHTTPS", "1");
            }
        }"""
replacement = """        // XP WOBKOT is hosted on GitHub Pages; keep users on this host.
        // The upstream demo redirect is intentionally disabled.
"""
if upstream_redirect not in html:
    raise SystemExit("Expected upstream redirect block not found; refusing to publish an unpatched host.")
html = html.replace(upstream_redirect, replacement, 1)
html = html.replace("http://webkitty.arabpixel.net", "https://xpangwan.github.io/XP-WOBKOT")
if "webkitty.arabpixel.net" in html:
    raise SystemExit("Upstream WebKitty hostname remains in published homepage.")
html = html.replace('<meta name="author" content="ArabPixel">', '<meta name="author" content="XPANGWAN — independent XP WOBKOT distribution; upstream WebKitty by ArabPixel">', 1)
html = html.replace("var savedColor = localStorage.getItem('color') || \"default\";", "var savedColor = \"default\"; localStorage.setItem(\"color\", \"default\");", 1)
html = html.replace('title="Theme Customization"', 'title="Language &amp; Layout"')
pink_theme = """
<style id="xp-wobkot-black-pink">
  :root { color-scheme: dark; --xp-pink: #f472b6; --xp-pink-strong: #ec4899; --xp-pink-deep: #be185d; }
  html, body, .mainContainer, #initial-screen, #exploit-main-screen { background-color: #08070b !important; color: #f8f4f8 !important; }
  .bg-gray-900 { background-color: #08070b !important; }
  .bg-gray-800, #exploit-status-panel, #payloadsSection, #choosejb-initial { background-color: #151019 !important; }
  .bg-gray-700, .bg-gray-700\\/60 { background-color: #241a27 !important; }
  .bg-white\\/5 { background-color: rgba(244,114,182,.055) !important; }
  .bg-white\\/10 { background-color: rgba(244,114,182,.10) !important; }
  .bg-blue-600, #exploitRun { background-color: var(--xp-pink-strong) !important; color: #170811 !important; }
  .hover\\:bg-blue-700:hover { background-color: var(--xp-pink-deep) !important; color: #fff !important; }
  .text-blue-500, .tabs button[aria-selected="true"] { color: var(--xp-pink) !important; }
  .border-blue-500, .focus-within\\:border-blue-500:focus-within { border-color: var(--xp-pink) !important; }
  .accent-blue-500 { accent-color: var(--xp-pink-strong) !important; }
  input[type="radio"]:checked { background: var(--xp-pink-strong) !important; }
  .fwSelected { background-color: var(--xp-pink-deep) !important; color: #fff !important; }
  .tabs button[aria-selected="true"] { border-color: var(--xp-pink) !important; border-bottom-color: var(--xp-pink) !important; }
  #ps-logo { fill: var(--xp-pink) !important; }
  #ps-logo-container { box-shadow: 0 0 34px rgba(244,114,182,.13); border: 1px solid rgba(244,114,182,.22); }
  .settings-btn, .about-btn, .theme-btn, #updateCache { border: 1px solid rgba(244,114,182,.16); }
  .tabs ul, .border-gray-700 { border-color: #39263a !important; }
  ::-webkit-scrollbar-thumb { background: var(--xp-pink-strong) !important; border-radius: 10px; }
  button:focus-visible, a:focus-visible, input:focus-visible { outline: 2px solid var(--xp-pink) !important; outline-offset: 2px; }
  #xp-wobkot-credits { background: #100b12 !important; border-color: rgba(244,114,182,.3) !important; }

  /* Finish the XP black/pink palette across every remaining accent. */
  :root { --xp-bg:#08070b; --xp-panel:#151019; --xp-panel-raised:#211725; --xp-border:#39263a; --xp-pink:#f472b6; --xp-pink-bright:#ec4899; --xp-pink-soft:#f9a8d4; --xp-pink-deep:#be185d; }
  body, html { background:var(--xp-bg) !important; color:#f8f4f8 !important; }
  a, a:visited { color:var(--xp-pink-soft); }
  a:hover { color:#fff; }
  button, [role="button"], input[type="button"], input[type="submit"] { accent-color:var(--xp-pink-bright); }
  button:not(:disabled):hover, [role="button"]:hover { border-color:rgba(244,114,182,.55); }
  input, select, textarea { accent-color:var(--xp-pink-bright); }
  input[type="checkbox"], input[type="radio"], progress { accent-color:var(--xp-pink-bright) !important; }
  ::selection { background:rgba(236,72,153,.35); color:#fff; }
  [class*="bg-blue-"], [class*="bg-indigo-"], [class*="bg-violet-"], [class*="bg-purple-"] { background-color:var(--xp-pink-strong) !important; color:#190b13 !important; }
  [class*="text-blue-"], [class*="text-indigo-"], [class*="text-violet-"], [class*="text-purple-"] { color:var(--xp-pink) !important; }
  [class*="border-blue-"], [class*="border-indigo-"], [class*="border-violet-"], [class*="border-purple-"] { border-color:var(--xp-pink) !important; }
  [class*="ring-blue-"], [class*="ring-indigo-"], [class*="ring-violet-"] { --tw-ring-color:var(--xp-pink) !important; }
  [class*="shadow-blue-"], [class*="shadow-indigo-"], [class*="shadow-violet-"] { --tw-shadow-color:rgba(244,114,182,.2) !important; }
  .category-tools, .category-advanced, .category-linux, .category-homebrew { background:rgba(244,114,182,.12) !important; color:var(--xp-pink-soft) !important; border:1px solid rgba(244,114,182,.24) !important; }
  .bg-green-50, .bg-green-100, .bg-green-200, .bg-green-500, .bg-green-600, .bg-green-700 { background:rgba(244,114,182,.14) !important; }
  [class*="text-green-"] { color:#f9a8d4 !important; }
  [class*="border-green-"] { border-color:rgba(244,114,182,.5) !important; }
  [class*="bg-yellow-"], [class*="bg-amber-"], [class*="bg-orange-"] { background:rgba(244,114,182,.13) !important; }
  [class*="text-yellow-"], [class*="text-amber-"], [class*="text-orange-"] { color:#f9a8d4 !important; }
  [class*="border-yellow-"], [class*="border-amber-"], [class*="border-orange-"] { border-color:rgba(244,114,182,.48) !important; }
  [class*="bg-red-"], [class*="bg-rose-"] { background:rgba(190,24,93,.2) !important; }
  [class*="text-red-"], [class*="text-rose-"] { color:#fb91bd !important; }
  [class*="border-red-"], [class*="border-rose-"] { border-color:rgba(251,113,153,.55) !important; }
  [class*="bg-cyan-"], [class*="bg-teal-"], [class*="bg-emerald-"] { background:rgba(244,114,182,.12) !important; }
  [class*="text-cyan-"], [class*="text-teal-"], [class*="text-emerald-"] { color:var(--xp-pink-soft) !important; }
  [class*="border-cyan-"], [class*="border-teal-"], [class*="border-emerald-"] { border-color:rgba(244,114,182,.38) !important; }
  .bg-gray-50, .bg-gray-100, .bg-slate-50, .bg-slate-100 { background:#211725 !important; color:#f8f4f8 !important; }
  [class*="border-gray-"], [class*="border-slate-"] { border-color:var(--xp-border) !important; }
  [class*="text-gray-"], [class*="text-slate-"] { color:#c9bdc8 !important; }
  svg [fill="#3b82f6"], svg [fill="#2563eb"], svg [stroke="#3b82f6"], svg [stroke="#2563eb"] { fill:var(--xp-pink) !important; stroke:var(--xp-pink) !important; }
  .tabs button[aria-selected="true"], .fwSelected, #exploitRun { box-shadow:0 0 0 1px rgba(244,114,182,.12), 0 5px 18px rgba(236,72,153,.12); }
  .payload, .rounded, .rounded-lg, .rounded-xl { border-color:var(--xp-border); }
  hr, .divide-y > :not([hidden]) ~ :not([hidden]) { border-color:var(--xp-border) !important; }
  [aria-pressed="true"], [aria-current="true"], .active, .selected { outline-color:var(--xp-pink) !important; }
  :disabled { opacity:.55; }
  @media (max-width: 640px) { #initial-screen { padding-left: 14px !important; padding-right: 14px !important; } }
  /* Final palette lock: neutral surfaces + XP pink only. Normalize remaining Tailwind and inline accent colors. */
  :root {
    color-scheme:dark !important;
    --blue-50:#2a1422;--blue-100:#35172a;--blue-200:#55213c;--blue-300:#8f3b63;--blue-400:#f08abd;--blue-500:#f472b6;--blue-600:#ec4899;--blue-700:#be185d;--blue-800:#831843;--blue-900:#500724;
    --green-500:#f472b6;--green-600:#ec4899;--yellow-500:#f472b6;--orange-500:#f472b6;--red-500:#f472b6;--purple-500:#f472b6;--violet-500:#f472b6;--indigo-500:#f472b6;--cyan-500:#f472b6;--teal-500:#f472b6;--emerald-500:#f472b6;--lime-500:#f472b6;--sky-500:#f472b6;--fuchsia-500:#f472b6;--rose-500:#f472b6;
  }
  [class*="bg-sky-"],[class*="bg-fuchsia-"],[class*="bg-lime-"] { background-color:rgba(244,114,182,.14) !important;color:#f9a8d4 !important; }
  [class*="text-sky-"],[class*="text-fuchsia-"],[class*="text-lime-"] { color:#f9a8d4 !important; }
  [class*="border-sky-"],[class*="border-fuchsia-"],[class*="border-lime-"] { border-color:rgba(244,114,182,.45) !important; }
  [class*="from-blue-"],[class*="from-indigo-"],[class*="from-purple-"],[class*="from-violet-"],[class*="from-cyan-"],[class*="from-green-"],[class*="from-emerald-"],[class*="from-teal-"],[class*="from-yellow-"],[class*="from-orange-"],[class*="from-red-"],[class*="from-rose-"],[class*="from-sky-"],[class*="from-fuchsia-"],[class*="from-lime-"] { --tw-gradient-from:#ec4899 var(--tw-gradient-from-position) !important;--tw-gradient-to:rgba(236,72,153,0) var(--tw-gradient-to-position) !important; }
  [class*="via-blue-"],[class*="via-indigo-"],[class*="via-purple-"],[class*="via-violet-"],[class*="via-cyan-"],[class*="via-green-"],[class*="via-emerald-"],[class*="via-teal-"],[class*="via-yellow-"],[class*="via-orange-"],[class*="via-red-"],[class*="via-rose-"] { --tw-gradient-via:#f472b6 var(--tw-gradient-via-position) !important; }
  [class*="to-blue-"],[class*="to-indigo-"],[class*="to-purple-"],[class*="to-violet-"],[class*="to-cyan-"],[class*="to-green-"],[class*="to-emerald-"],[class*="to-teal-"],[class*="to-yellow-"],[class*="to-orange-"],[class*="to-red-"],[class*="to-rose-"],[class*="to-sky-"],[class*="to-fuchsia-"],[class*="to-lime-"] { --tw-gradient-to:#be185d var(--tw-gradient-to-position) !important; }
  [style*="#3b82f6"],[style*="#2563eb"],[style*="#0d6efd"],[style*="rgb(59, 130, 246)"],[style*="rgb(37, 99, 235)"] { color:#f472b6 !important;border-color:#f472b6 !important;background-color:rgba(244,114,182,.14) !important; }
  [style*="#22c55e"],[style*="#16a34a"],[style*="rgb(34, 197, 94)"],[style*="#eab308"],[style*="#f59e0b"],[style*="#f97316"],[style*="#ef4444"],[style*="#a855f7"],[style*="#8b5cf6"],[style*="#06b6d4"],[style*="#14b8a6"] { color:#f9a8d4 !important;border-color:rgba(244,114,182,.5) !important;background-color:rgba(244,114,182,.13) !important; }
  svg [fill="#3b82f6"],svg [fill="#2563eb"],svg [fill="#22c55e"],svg [fill="#16a34a"],svg [fill="#eab308"],svg [fill="#f97316"],svg [fill="#ef4444"],svg [fill="#a855f7"],svg [fill="#8b5cf6"],svg [stroke="#3b82f6"],svg [stroke="#2563eb"],svg [stroke="#22c55e"],svg [stroke="#16a34a"],svg [stroke="#eab308"],svg [stroke="#f97316"],svg [stroke="#ef4444"],svg [stroke="#a855f7"],svg [stroke="#8b5cf6"] { fill:#f472b6 !important;stroke:#f472b6 !important; }
  .owner-credit { color:#f472b6 !important;text-decoration:none;font-weight:700; }
  .owner-credit:hover { color:#f9a8d4 !important; }
  /* XP WOBKOT keeps one fixed black/pink color scheme; language and layout settings remain available. */
  #themeWord, #colors { display:none !important; }
</style>
"""
if 'id="xp-wobkot-black-pink"' not in html:
    if "</head>" not in html:
        raise SystemExit("WebKitty index.html has no closing head tag; refusing to publish the theme.")
    html = html.replace("</head>", pink_theme + "\n</head>", 1)
credits = """
<footer id="xp-wobkot-credits" style="position:relative;z-index:20;margin:2rem auto 1rem;padding:1rem 1.25rem;max-width:960px;text-align:center;background:#100b12;border:1px solid rgba(244,114,182,.3);border-radius:14px;color:#e9dce7;font:14px/1.7 system-ui,sans-serif">
  <div style="font-weight:800;letter-spacing:.08em;color:#fff">XP WOBKOT</div>
  <div>Independent distribution &amp; integration by <a href="https://github.com/XPANGWAN" style="color:#f472b6;text-decoration:none;font-weight:700">XPANGWAN</a></div>
  <div>Powered by <a href="https://github.com/ArabPixel/WebKitty" style="color:#f472b6;text-decoration:none">WebKitty — ArabPixel and contributors</a> · Wobkot by <a href="https://github.com/ufm42/wobkot" style="color:#f472b6;text-decoration:none">ufm42</a></div>
  <div style="font-size:12px;color:#b9a9b8">Original developers’ credits, copyright notices and license terms remain with their respective projects. XPANGWAN claims no authorship of upstream exploit research or payloads.</div>
  <div><a href="https://github.com/XPANGWAN/XP-WOBKOT/blob/main/UPSTREAM_NOTICES.md" style="color:#f472b6;text-decoration:none">Credits &amp; licenses</a></div>
</footer>
"""
if 'id="xp-wobkot-credits"' not in html:
    if "</body>" not in html:
        raise SystemExit("WebKitty index.html has no closing body tag; refusing to publish without attribution.")
    html = html.replace("</body>", credits + "\n</body>", 1)

# Add the XP project owner directly inside WebKitty's visible About > Credits list.
owner_credit = """
<div id="xp-wobkot-owner-credit" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.2rem;margin:1rem 0 .5rem;padding:.85rem 1rem;text-align:center;background:rgba(244,114,182,.09);border:1px solid rgba(244,114,182,.42);border-radius:12px">
  <strong style="color:#f472b6;font-size:1rem;letter-spacing:.04em">XPANGWAN</strong>
  <span style="color:#f9a8d4;font-size:.82rem;font-weight:600">Project Creator &amp; Lead Maintainer — XP WOBKOT</span>
  <span style="color:#d8c8d5;font-size:.75rem">Independent project setup, dashboard, integration, branding and deployment.</span>
  <a href="https://github.com/XPANGWAN/XP-WOBKOT" target="_blank" rel="noopener" style="color:#f472b6;font-size:.75rem;text-decoration:underline">Official XP WOBKOT repository</a>
</div>
"""
if 'id="xp-wobkot-owner-credit"' not in html:
    credit_anchor = "<p>Payloads' devs</p>"
    if credit_anchor not in html:
        raise SystemExit("WebKitty About Credits list anchor not found; refusing to publish without visible XPANGWAN credit.")
    html = html.replace(credit_anchor, credit_anchor + "\n" + owner_credit, 1)

note = """
<aside id="xp-wobkot-fw1404" style="position:relative;z-index:30;max-width:960px;margin:1.5rem auto;padding:1rem 1.25rem;background:#100b12;border:1px solid rgba(244,114,182,.38);border-radius:14px;color:#f8f4f8;font:14px/1.7 system-ui,sans-serif">
  <strong style="color:#f472b6">XP WOBKOT · PS4 Firmware 14.04</strong>
  <p style="margin:.45rem 0">Firmware 14.04 uses a separate project (1404hen), not the Wobkot 9.00–14.02 chain. This WebKitty host does not launch 1404hen.</p>
  <a href="https://github.com/saudid0s/1404hen" style="color:#f9a8d4;font-weight:700">Official 1404hen source, requirements and compatibility ↗</a>
</aside>
"""
# XP branding: target the exact upstream controls and override the upstream blue cache styling.
xp_cache_branding = """
<style id="xp-cache-branding-style">
  #updateCache { background:#ec4899 !important; color:#170811 !important; border:1px solid #f472b6 !important; }
  #updateCache:hover { background:#be185d !important; color:#fff !important; }
  #about-popup h2 { color:#f472b6 !important; }
</style>
<script id="xp-cache-branding">
(function () {
  function applyXpBranding() {
    var cacheButton = document.querySelector("#updateCache");
    if (cacheButton) {
      cacheButton.textContent = "XP CACHE";
      cacheButton.setAttribute("aria-label", "XP CACHE");
      cacheButton.setAttribute("title", "XP CACHE");
    }
    var aboutHeading = document.querySelector("#about-popup > h2");
    if (aboutHeading) aboutHeading.textContent = "ABOUT XP";
  }
  applyXpBranding();
  document.addEventListener("DOMContentLoaded", applyXpBranding);
  window.addEventListener("load", applyXpBranding);
  // Observe only the title node; branding is applied once after the page is built.
  // Avoid watching the entire document, which can trigger work during cache-heavy UI updates.
  var titleNode = document.querySelector("title");
  if (titleNode) {
    var observer = new MutationObserver(function () {
      if (document.title !== "XP WOBKOT") document.title = "XP WOBKOT";
    });
    observer.observe(titleNode, { childList: true, subtree: true, characterData: true });
  }
})();
</script>
"""
if 'id="xp-cache-branding"' not in html:
    if "</body>" not in html:
        raise SystemExit("WebKitty body closing tag not found; refusing to publish XP CACHE branding.")
    html = html.replace("</body>", xp_cache_branding + "\n</body>", 1)

if 'id="xp-wobkot-fw1404"' not in html:
    html = html.replace("</body>", note + "\n</body>", 1)
p.write_text(html, encoding="utf-8")

# The actual caching screen is a separate cache.html page, not the Update Cache button.
cache_page = Path("dist/cache.html")
if not cache_page.exists():
    raise SystemExit("WebKitty cache.html is missing; refusing to publish without XP CACHE page branding.")
cache_html = cache_page.read_text(encoding="utf-8")
cache_html = cache_html.replace("<title>WebKitty - Caching</title>", "<title>XP CACHE — XP WOBKOT</title>", 1)
cache_html = cache_html.replace("Caching WebKitty", "XP CACHE", 1)
cache_html = cache_html.replace("Firmware-Based Caching System", "XP WOBKOT · Firmware Cache System", 1)
cache_theme = """
<style id="xp-cache-page-theme">
  :root { color-scheme:dark; --xp-cache-pink:#f472b6; --xp-cache-pink-strong:#ec4899; --xp-cache-panel:#151019; }
  html, body, body.bg-gray-900, .mainContainer { background:#08070b !important; color:#f8f4f8 !important; }
  .cache-screen { background:transparent !important; }
  .cache-title { color:var(--xp-cache-pink) !important; font-size:clamp(1.8rem,5vw,2.5rem) !important; font-weight:800 !important; letter-spacing:.06em; text-shadow:0 0 24px rgba(236,72,153,.22); }
  .cache-subtitle { color:#e8d5e2 !important; }
  .progress-bar-wrap { background:#241a27 !important; border:1px solid #513149 !important; box-shadow:0 0 18px rgba(236,72,153,.08); }
  .progress-bar-fill { background:linear-gradient(90deg,#be185d,#ec4899,#f9a8d4) !important; box-shadow:0 0 12px rgba(236,72,153,.4); }
  #fwElement, .absolute.bottom-10 { color:#c9bdc8 !important; }
  #cacheFrame { display:none !important; }
  ::selection { background:rgba(236,72,153,.35); color:#fff; }
</style>
"""
if 'id="xp-cache-page-theme"' not in cache_html:
    if "</head>" not in cache_html:
        raise SystemExit("cache.html has no closing head tag; refusing to publish XP CACHE theme.")
    cache_html = cache_html.replace("</head>", cache_theme + "\\n</head>", 1)
cache_page.write_text(cache_html, encoding="utf-8")

PY
