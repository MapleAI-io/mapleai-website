// Shared page chrome for generated pages (blog posts, blog index).
// Mirrors the nav/footer markup used across the hand-written pages.

export const SITE = 'https://mapleai.io';

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Inline formatting: **bold** and [text](url). Everything else is escaped.
export function inline(text) {
  let out = esc(text);
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
    const ext = /^https?:\/\//.test(url);
    const attrs = ext ? ' target="_blank" rel="noopener"' : '';
    return `<a href="${url}"${attrs}>${label}</a>`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return out;
}

export function fmtDate(iso) {
  const d = new Date(iso + 'T12:00:00Z');
  return d.toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

const LOGO = `<svg viewBox="0 0 24 24" fill="none" width="24" height="24" aria-hidden="true"><path d="M12 2C12 2 10.5 5 8 6C8 6 10 6.5 10 8C10 8 7 7 5 9C5 9 7.5 9.5 7 11C7 11 4 10 3 13C3 13 6 12.5 6 14.5C6 14.5 4 15 4.5 17C4.5 17 7 15.5 8 16.5L10.5 22H11V18H13V22H13.5L16 16.5C17 15.5 19.5 17 19.5 17C20 15 18 14.5 18 14.5C18 12.5 21 13 21 13C20 10 17 11 17 11C16.5 9.5 19 9 19 9C17 7 14 8 14 8C14 6.5 16 6 16 6C13.5 5 12 2 12 2Z" fill="#1d6b3a"/></svg>`;

const LINKS = [
  ['/services', 'Services'],
  ['/claude-code/', 'Claude Code'],
  ['/codex/', 'Codex'],
  ['/workshops/', 'Workshops'],
  ['/how-it-works', 'How It Works'],
  ['/blog/', 'Blog'],
  ['/about', 'About'],
  ['/#contact', 'Contact'],
];

export function nav() {
  const li = LINKS.map(([h, t]) => `    <li><a href="${h}">${t}</a></li>`).join('\n');
  const mm = LINKS.map(([h, t]) => `  <a href="${h}">${t}</a>`).join('\n');
  return `<nav id="nav"><div class="container"><div class="nav-inner">
  <a href="/" class="nav-logo">
    ${LOGO}
    Maple <span class="logo-ai">AI</span>
  </a>
  <ul class="nav-links">
${li}
  </ul>
  <a href="/#contact" class="btn btn-primary btn-sm nav-cta">Book Free Audit</a>
  <button class="hamburger" id="hamburger" aria-label="Toggle menu"><span></span><span></span><span></span></button>
</div></div></nav>
<div class="mobile-menu" id="mobile-menu">
${mm}
  <a href="/#contact" class="btn btn-primary">Book Free Audit</a>
</div>`;
}

export function footer() {
  return `<footer>
  <div class="container">
    <div class="footer-bottom" style="border-top:1px solid var(--border);padding-top:32px;">
      <p>&copy; 2026 Maple AI. All rights reserved. Orangeville, Ontario.</p>
      <div class="footer-legal"><a href="/">Home</a><a href="/blog/">Blog</a><a href="/#contact">Contact</a><a href="/privacy">Privacy</a><a href="/sitemap.xml">Sitemap</a></div>
    </div>
  </div>
</footer>
<script src="/js/main.js"></script>`;
}

export function head({ title, description, url, type = 'article', ogTitle, schemas = [], style = '' }) {
  const t = ogTitle || title;
  const ld = schemas.map((s) => `  <script type="application/ld+json">\n${JSON.stringify(s, null, 2)}\n  </script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="en-CA">
<head>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" type="application/rss+xml" title="Maple AI Blog" href="${SITE}/blog/feed.xml">
  <meta property="og:type" content="${type}">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(t)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:site_name" content="Maple AI">
  <meta property="og:locale" content="en_CA">
  <meta property="og:image" content="${SITE}/images/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Maple AI - done-for-you AI systems for Canadian small business">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(t)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta property="twitter:image" content="${SITE}/images/og-image.png">
${ld}
  <link rel="stylesheet" href="/css/styles.css">
  <style>
${style}
  </style>
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-JCV3WZ232D"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-JCV3WZ232D');
  </script>
</head>`;
}

export const POST_CSS = `    .post-hero { padding: 160px 0 60px; background: var(--bg-2); border-bottom: 1px solid var(--border); }
    .post-hero h1 { font-size: clamp(2rem, 4vw, 3rem); max-width: 800px; line-height: 1.18; }
    .post-hero .lede { font-size: 1.12rem; max-width: 700px; margin-top: 18px; color: var(--text-2); line-height: 1.7; }
    .post-meta { margin-top: 18px; display: flex; gap: 18px; flex-wrap: wrap; font-size: 0.88rem; color: var(--text-3); }
    .breadcrumb { display: flex; align-items: center; gap: 8px; font-size: 0.82rem; color: var(--text-3); margin-bottom: 22px; }
    .breadcrumb a { color: var(--text-3); transition: color 0.2s; }
    .breadcrumb a:hover { color: var(--accent); }
    .breadcrumb span { color: var(--text-2); }
    .verdict { background: var(--accent-low); border: 1px solid var(--accent); border-radius: var(--radius-lg); padding: 30px 32px; margin-top: 28px; max-width: 760px; }
    .verdict .v-label { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent); margin-bottom: 10px; }
    .verdict h3 { font-family: var(--font-d); font-size: 1.4rem; margin-bottom: 10px; }
    .verdict p { font-size: 1rem; line-height: 1.7; color: var(--text); margin-bottom: 0; }
    .post-body { padding: 70px 0 90px; }
    .post-layout { display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 64px; align-items: start; }
    .post-content { max-width: 720px; }
    .post-content h2 { font-size: clamp(1.55rem, 2.6vw, 2rem); margin: 48px 0 14px; }
    .post-content h2:first-child { margin-top: 0; }
    .post-content p { font-size: 1.04rem; line-height: 1.8; margin-bottom: 18px; color: var(--text); }
    .post-content ul { margin: 0 0 22px 22px; }
    .post-content ul li { font-size: 1.02rem; line-height: 1.8; margin-bottom: 8px; list-style: disc; color: var(--text); }
    .post-content a { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }
    .callout { background: var(--accent-low); border-left: 3px solid var(--accent); padding: 22px 26px; border-radius: 0 var(--radius) var(--radius) 0; margin: 28px 0; }
    .callout p { margin-bottom: 0; font-size: 0.98rem; }
    .sources { margin-top: 48px; padding-top: 24px; border-top: 1px solid var(--border); }
    .sources h2 { font-size: 1.1rem; margin: 0 0 12px; }
    .sources ol { margin-left: 20px; }
    .sources li { font-size: 0.9rem; line-height: 1.7; color: var(--text-2); margin-bottom: 6px; list-style: decimal; }
    .side-cta { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 28px; position: sticky; top: 100px; }
    .side-cta h3 { font-family: var(--font-d); font-size: 1.2rem; margin-bottom: 10px; }
    .side-cta p { font-size: 0.94rem; color: var(--text-2); margin-bottom: 18px; line-height: 1.65; }
    .side-cta hr { border: none; border-top: 1px solid var(--border); margin: 18px 0; }
    .side-cta .tick { display: flex; gap: 8px; align-items: flex-start; font-size: 0.88rem; color: var(--text-2); margin-bottom: 8px; }
    .side-cta .tick span:first-child { color: var(--accent); font-weight: 700; flex-shrink: 0; }
    .rel-strip { background: var(--bg-2); border-top: 1px solid var(--border); padding: 70px 0; }
    .rel-strip h3 { font-family: var(--font-d); font-size: 1.6rem; margin-bottom: 22px; }
    .rel-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
    .rel-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); padding: 22px; transition: all 0.2s var(--ease); }
    .rel-card:hover { border-color: var(--accent); transform: translateY(-2px); }
    .rel-card .when { font-size: 0.78rem; color: var(--text-3); margin-bottom: 8px; }
    .rel-card h4 { font-family: var(--font-d); font-size: 1.05rem; margin-bottom: 8px; }
    .rel-card p { font-size: 0.9rem; color: var(--text-2); margin-bottom: 12px; line-height: 1.6; }
    .rel-card .arrow { color: var(--accent); font-weight: 600; font-size: 0.85rem; }
    @media (max-width: 900px) {
      .post-layout { grid-template-columns: 1fr; gap: 40px; }
      .side-cta { position: static; }
      .rel-grid { grid-template-columns: 1fr; }
    }`;

export const INDEX_CSS = `    .blog-hero { padding: 160px 0 56px; border-bottom: 1px solid var(--border); }
    .blog-hero h1 { font-size: clamp(2.1rem, 4.2vw, 3.2rem); max-width: 760px; line-height: 1.15; }
    .blog-hero .lede { font-size: 1.12rem; max-width: 660px; margin-top: 18px; color: var(--text-2); line-height: 1.7; }
    .breadcrumb { display: flex; align-items: center; gap: 8px; font-size: 0.82rem; color: var(--text-3); margin-bottom: 22px; }
    .breadcrumb a { color: var(--text-3); }
    .breadcrumb span { color: var(--text-2); }
    .blog-list { padding: 56px 0 96px; }
    .post-row { display: grid; grid-template-columns: 160px minmax(0, 1fr) auto; gap: 32px; align-items: baseline; padding: 28px 0; border-bottom: 1px solid var(--border); }
    .post-row:first-child { border-top: 1px solid var(--border); }
    .post-row .when { font-size: 0.86rem; color: var(--text-3); }
    .post-row .tag { display: inline-block; padding: 3px 10px; background: var(--accent-low); color: var(--accent); border-radius: 100px; font-size: 0.72rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 8px; }
    .post-row h2 { font-size: clamp(1.2rem, 2vw, 1.45rem); margin-bottom: 6px; }
    .post-row h2 a:hover { color: var(--accent); }
    .post-row p { font-size: 0.98rem; color: var(--text-2); line-height: 1.65; max-width: 640px; }
    .post-row .arrow { color: var(--accent); font-weight: 600; font-size: 0.88rem; white-space: nowrap; }
    @media (max-width: 720px) {
      .post-row { grid-template-columns: 1fr; gap: 6px; }
    }`;
