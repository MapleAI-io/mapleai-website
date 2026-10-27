// Renders every post in scripts/blog/posts/*.json into static pages and
// rebuilds the blog index, RSS feed, sitemap block, llms.txt section and
// netlify.toml routes. Safe to run any time: output is a pure function of
// the posts folder.
//
//   node scripts/blog/render.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, esc, inline, fmtDate, nav, footer, head, POST_CSS, INDEX_CSS } from './lib/site.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const POSTS_DIR = path.join(HERE, 'posts');
const BLOG_DIR = path.join(ROOT, 'blog');

export function loadPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(fs.readFileSync(path.join(POSTS_DIR, f), 'utf8')))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

const HUB_CARDS = [
  { href: '/codex/', when: 'Guide', title: 'Codex for Small Business', description: 'What OpenAI Codex is in 2026 and where it fits in a small business.' },
  { href: '/claude-code/', when: 'Guide', title: 'Claude Code for Small Business', description: 'What Claude Code does for a non-technical team and how we set it up.' },
  { href: '/claude-code/vs-codex', when: 'Comparison', title: 'Claude Code vs Codex', description: 'Which one fits your business, in plain English.' },
];

function block(b) {
  switch (b.type) {
    case 'h2': return `        <h2>${inline(b.text)}</h2>`;
    case 'p': return `        <p>${inline(b.text)}</p>`;
    case 'ul': return `        <ul>\n${b.items.map((i) => `          <li>${inline(i)}</li>`).join('\n')}\n        </ul>`;
    case 'callout': return `        <div class="callout"><p>${inline(b.text)}</p></div>`;
    default: throw new Error(`unknown block type ${b.type}`);
  }
}

function renderPost(post, all) {
  const url = `${SITE}/blog/${post.slug}`;
  const others = all.filter((p) => p.slug !== post.slug).slice(0, 3)
    .map((p) => ({ href: `/blog/${p.slug}`, when: fmtDate(p.date), title: p.title, description: p.description }));
  const related = [...others, ...HUB_CARDS].slice(0, 3);
  const words = [post.lede, ...post.blocks.flatMap((b) => b.items || [b.text])].join(' ').split(/\s+/).length;
  const mins = Math.max(3, Math.round(words / 230));

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.updated || post.date,
      author: { '@type': 'Organization', name: 'Maple AI', url: SITE },
      publisher: { '@type': 'Organization', name: 'Maple AI', url: SITE },
      mainEntityOfPage: url,
      image: `${SITE}/images/og-image.png`,
      citation: post.sources.map((s) => s.url),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog/` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ];

  return `${head({ title: `${post.title} | Maple AI`, ogTitle: post.title, description: post.description, url, schemas, style: POST_CSS })}
<body>
${nav()}

<section class="post-hero">
  <div class="container">
    <div class="breadcrumb">
      <a href="/">Home</a> / <a href="/blog/">Blog</a> / <span>${esc(post.tag)}</span>
    </div>
    <span class="section-label">${esc(post.tag)}</span>
    <h1>${esc(post.title)}</h1>
    <p class="lede">${inline(post.lede)}</p>
    <div class="post-meta"><span>${fmtDate(post.date)}</span><span>${mins} min read</span><span>By Maple AI</span></div>
    <div class="verdict">
      <div class="v-label">The short version</div>
      <h3>${esc(post.tldr.heading)}</h3>
      <p>${inline(post.tldr.body)}</p>
    </div>
  </div>
</section>

<section class="post-body">
  <div class="container">
    <div class="post-layout">
      <article class="post-content">
${post.blocks.map(block).join('\n')}
        <div class="sources">
          <h2>Sources</h2>
          <ol>
${post.sources.map((s) => `            <li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a></li>`).join('\n')}
          </ol>
        </div>
      </article>

      <aside class="side-cta">
        <h3>Want this working in your business?</h3>
        <p>30-minute call. We look at how your team works and tell you which of these tools is worth setting up first. No pitch.</p>
        <a href="/#contact" class="btn btn-primary" style="width:100%;justify-content:center;">Book Free Audit</a>
        <hr>
        <div class="tick"><span>&#x2713;</span><span>Tool-agnostic advice</span></div>
        <div class="tick"><span>&#x2713;</span><span>Claude Code and Codex setups</span></div>
        <div class="tick"><span>&#x2713;</span><span>SMB-focused, Ontario-based</span></div>
      </aside>
    </div>
  </div>
</section>

<section class="rel-strip">
  <div class="container">
    <span class="section-label">Keep Reading</span>
    <h3>More from Maple AI</h3>
    <div class="rel-grid">
${related.map((r) => `      <a href="${r.href}" class="rel-card">
        <div class="when">${esc(r.when)}</div>
        <h4>${esc(r.title)}</h4>
        <p>${esc(r.description)}</p>
        <span class="arrow">Read &rarr;</span>
      </a>`).join('\n')}
    </div>
  </div>
</section>

${footer()}
</body>
</html>
`;
}

function renderIndex(posts) {
  const url = `${SITE}/blog/`;
  const description = 'Plain-English updates on new AI tools for Canadian small business owners. What changed this week, and whether it matters for your business.';
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Maple AI Blog',
      url,
      description,
      publisher: { '@type': 'Organization', name: 'Maple AI', url: SITE },
      blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE}/blog/${p.slug}`, datePublished: p.date })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: url },
      ],
    },
  ];
  const rows = posts.map((p) => `      <div class="post-row">
        <div class="when">${fmtDate(p.date)}</div>
        <div>
          <span class="tag">${esc(p.tag)}</span>
          <h2><a href="/blog/${p.slug}">${esc(p.title)}</a></h2>
          <p>${esc(p.description)}</p>
        </div>
        <a class="arrow" href="/blog/${p.slug}">Read &rarr;</a>
      </div>`).join('\n');

  return `${head({ title: 'AI News for Small Business | Maple AI Blog', description, url, type: 'website', schemas, style: INDEX_CSS })}
<body>
${nav()}

<section class="blog-hero">
  <div class="container">
    <div class="breadcrumb"><a href="/">Home</a> / <span>Blog</span></div>
    <span class="section-label">Maple AI Blog</span>
    <h1>What's new in AI, and whether it matters for your business.</h1>
    <p class="lede">A new post every week on the tools that actually shipped: GPT, Claude, Codex, computer use and the rest. Every claim links to its source. <a href="/blog/feed.xml" style="color:var(--accent);">RSS feed</a>.</p>
  </div>
</section>

<section class="blog-list">
  <div class="container">
${rows}
  </div>
</section>

<section class="final-cta" style="padding:80px 0;background:var(--bg-soft);">
  <div class="container" style="text-align:center;max-width:640px;">
    <span class="section-label">Get Started</span>
    <h2 style="margin-bottom:16px;">Not sure which of these is worth your time?</h2>
    <p style="font-size:1.05rem;color:var(--text-2);margin-bottom:28px;">Book a free 30-minute audit. We will tell you which tools fit how your team works and what we would set up first.</p>
    <a href="/#contact" class="btn btn-primary">Book Free Audit</a>
  </div>
</section>

${footer()}
</body>
</html>
`;
}

function renderFeed(posts) {
  const items = posts.slice(0, 20).map((p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${SITE}/blog/${p.slug}</link>
      <guid isPermaLink="true">${SITE}/blog/${p.slug}</guid>
      <pubDate>${new Date(p.date + 'T13:00:00Z').toUTCString()}</pubDate>
      <description>${esc(p.description)}</description>
    </item>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Maple AI Blog</title>
    <link>${SITE}/blog/</link>
    <atom:link href="${SITE}/blog/feed.xml" rel="self" type="application/rss+xml"/>
    <description>Plain-English AI news for Canadian small business owners.</description>
    <language>en-ca</language>
${items}
  </channel>
</rss>
`;
}

// Replace the text between two markers, or insert the marked block before `anchor`.
// Works on LF internally and writes back with the file's own line endings
// (Windows checkouts are CRLF, the GitHub runner is LF).
function splice(file, start, end, body, anchor) {
  const raw = fs.readFileSync(file, 'utf8');
  const crlf = raw.includes('\r\n');
  const src = raw.replace(/\r\n/g, '\n');
  const blockTxt = `${start}\n${body}${end}`;
  const i = src.indexOf(start);
  const j = src.indexOf(end);
  let out;
  if (i !== -1 && j > i) out = src.slice(0, i) + blockTxt + src.slice(j + end.length);
  else {
    const k = src.indexOf(anchor);
    if (k === -1) throw new Error(`${path.basename(file)}: anchor not found: ${anchor}`);
    out = src.slice(0, k) + blockTxt + '\n' + src.slice(k);
  }
  if (out !== src) fs.writeFileSync(file, crlf ? out.replace(/\n/g, '\r\n') : out);
}

export function renderAll() {
  const posts = loadPosts();
  fs.mkdirSync(BLOG_DIR, { recursive: true });
  for (const p of posts) fs.writeFileSync(path.join(BLOG_DIR, `${p.slug}.html`), renderPost(p, posts));
  fs.writeFileSync(path.join(BLOG_DIR, 'index.html'), renderIndex(posts));
  fs.writeFileSync(path.join(BLOG_DIR, 'feed.xml'), renderFeed(posts));

  const latest = posts[0]?.date || new Date().toISOString().slice(0, 10);
  const urls = [{ loc: `${SITE}/blog/`, lastmod: latest, freq: 'weekly' },
    ...posts.map((p) => ({ loc: `${SITE}/blog/${p.slug}`, lastmod: p.updated || p.date, freq: 'monthly' }))];
  splice(path.join(ROOT, 'sitemap.xml'), '  <!-- blog:start -->', '  <!-- blog:end -->',
    urls.map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.freq}</changefreq>\n  </url>\n`).join(''),
    '</urlset>');

  splice(path.join(ROOT, 'llms.txt'), '## Blog', '<!-- blog:end -->',
    `\nWeekly plain-English posts on new AI tools for small business. Every claim links to its source.\n\n- [Blog index](${SITE}/blog/): All posts, newest first\n` +
    posts.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.description}\n`).join('') + '\n',
    '## Company');

  const rules = ['/blog', '/blog/index'].map((f) => ({ from: f, to: '/blog/index.html' }))
    .concat(posts.map((p) => ({ from: `/blog/${p.slug}`, to: `/blog/${p.slug}.html` })));
  splice(path.join(ROOT, 'netlify.toml'), '# blog:start', '# blog:end',
    rules.map((r) => `[[redirects]]\n  from = "${r.from}"\n  to = "${r.to}"\n  status = 200\n\n`).join(''),
    '[[redirects]]\n  from = "/*.html"');

  return posts;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const posts = renderAll();
  console.log(`Rendered ${posts.length} post(s) + index, feed, sitemap, llms.txt, netlify.toml`);
}
