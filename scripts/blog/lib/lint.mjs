// Publish gate. Any problem returned here blocks the post.

const BANNED = [
  // House style
  { re: /—/, why: 'em dash' },
  { re: /–/, why: 'en dash' },
  { re: /;/, why: 'semicolon' },
  // Privacy: never the owner's last name on Maple AI copy
  { re: /lowry/i, why: 'owner last name' },
  // Fluff
  { re: /\b(game[- ]changer|revolutioni[sz]e|unleash|leverage|synerg\w*|cutting[- ]edge|delve|seamless(ly)?|paradigm|in today's fast-paced|landscape of)\b/i, why: 'buzzword' },
  { re: /I hope this (email|post) finds you/i, why: 'stock opener' },
  // Model name people get wrong
  { re: /ChatGPT[ -]6\.1/i, why: 'say "GPT-6.1 Terra" or "GPT-6.1 Sol", not "ChatGPT 6.1"' },
  { re: /\bGPT-6\.1\b(?!\s+(Terra|Sol|Ultrafast|family|models?\b))/, why: 'name the model: GPT-6.1 Terra or GPT-6.1 Sol' },
];

function textOf(post) {
  const parts = [post.title, post.description, post.lede, post.tldr?.heading, post.tldr?.body];
  for (const b of post.blocks) parts.push(...(b.items || [b.text]));
  return parts.filter(Boolean);
}

function linksIn(s) {
  return [...s.matchAll(/\[[^\]]+\]\(([^)\s]+)\)/g)].map((m) => m[1]);
}

export function lintPost(post, { existingSlugs = [], existingTitles = [] } = {}) {
  const problems = [];
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(post.slug)) problems.push(`slug "${post.slug}" is not kebab-case`);
  if (existingSlugs.includes(post.slug)) problems.push(`slug "${post.slug}" already published`);
  const norm = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  if (existingTitles.map(norm).includes(norm(post.title))) problems.push('title duplicates an existing post');

  const texts = textOf(post);
  for (const t of texts) {
    for (const { re, why } of BANNED) if (re.test(t)) problems.push(`${why}: "${t.slice(0, 90)}"`);
  }

  const words = texts.join(' ').split(/\s+/).length;
  if (words < 550) problems.push(`too short (${words} words, need 550+)`);
  if (words > 2200) problems.push(`too long (${words} words)`);
  if (post.description.length > 165) problems.push('description over 165 chars');
  if (post.title.length > 90) problems.push('title over 90 chars');

  const sourceUrls = new Set(post.sources.map((s) => s.url));
  if (post.sources.length < 2) problems.push('needs at least 2 sources');
  for (const s of post.sources) if (!/^https:\/\//.test(s.url)) problems.push(`source not https: ${s.url}`);
  let external = 0;
  for (const t of texts) {
    for (const u of linksIn(t)) {
      if (u.startsWith('/')) continue;
      external++;
      if (!sourceUrls.has(u)) problems.push(`link not in sources list: ${u}`);
    }
  }
  if (external < 2) problems.push('body must cite sources inline (2+ links)');

  return problems;
}
