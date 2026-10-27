// Weekly blog post generator. Runs from GitHub Actions every Monday.
//
//   1. Research: Claude searches trusted sources for the past week's AI news
//      that matters to small business owners, and picks one topic we have
//      not covered yet.
//   2. Write: turns the research notes into a structured post.
//   3. Fact-check: a second pass compares every claim to the notes.
//   4. Lint: house style, privacy rule, sourcing, dedupe.
//   5. Save the post JSON and re-render the site.
//
// Any failure exits non-zero and nothing is written, so the workflow fails
// and GitHub emails the repo owner. Needs ANTHROPIC_API_KEY.
//
//   node scripts/blog/generate.mjs            # generate + render
//   node scripts/blog/generate.mjs --dry-run  # print the post, write nothing

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Anthropic from '@anthropic-ai/sdk';
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod';
import { z } from 'zod';
import { lintPost } from './lib/lint.mjs';
import { loadPosts, renderAll } from './render.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const POSTS_DIR = path.join(HERE, 'posts');
const RESEARCH_DIR = path.join(HERE, 'research');
const DRY = process.argv.includes('--dry-run');

const MODEL = 'claude-opus-5-5';
// Server-side fallback: if a request is declined, the API re-runs it on
// Anthropic's recommended fallback model inside the same call.
const BETA = { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' };

const TRUSTED_DOMAINS = [
  'openai.com', 'help.openai.com', 'developers.openai.com', 'platform.openai.com', 'chatgpt.com', 'github.com',
  'theregister.com', 'bleepingcomputer.com', '9to5mac.com', 'helpnetsecurity.com',
  'anthropic.com', 'claude.com', 'docs.claude.com', 'platform.claude.com', 'support.claude.com',
  'blog.google', 'deepmind.google', 'ai.google.dev', 'microsoft.com', 'blogs.microsoft.com', 'github.blog',
  'theverge.com', 'techcrunch.com', 'arstechnica.com', 'reuters.com', 'wired.com', 'cnbc.com',
  'bloomberg.com', 'venturebeat.com', 'zdnet.com', 'axios.com', 'theinformation.com', 'betakit.com',
];

const client = new Anthropic();

function today() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'America/Toronto' });
}

function fail(msg) {
  console.error(`\nBLOG BOT FAILED: ${msg}`);
  process.exit(1);
}

function check(msg, label) {
  if (msg.stop_reason === 'refusal') fail(`${label}: model refused (${msg.stop_details?.category ?? 'no category'})`);
  if (msg.stop_reason === 'max_tokens') fail(`${label}: ran out of tokens`);
}

const Block = z.object({
  type: z.enum(['h2', 'p', 'ul', 'callout']),
  text: z.string().optional().describe('For h2, p, callout'),
  items: z.array(z.string()).optional().describe('For ul only'),
});

const Post = z.object({
  slug: z.string().describe('kebab-case, 3 to 7 words, no date'),
  title: z.string().describe('Plain, specific headline, under 80 characters'),
  description: z.string().describe('Meta description, 120 to 160 characters'),
  tag: z.enum(['OpenAI', 'Anthropic', 'Codex', 'Claude Code', 'Computer Use', 'Google', 'Microsoft', 'AI Tools']),
  lede: z.string().describe('Two or three sentences under the headline'),
  tldr: z.object({
    heading: z.string().describe('One-line takeaway for an owner'),
    body: z.string().describe('Two or three sentences: what changed and what to do about it'),
  }),
  blocks: z.array(Block),
  sources: z.array(z.object({ title: z.string(), url: z.string() })),
});

const Verdict = z.object({
  ok: z.boolean(),
  issues: z.array(z.string()).describe('Each unsupported, wrong or overstated claim, quoted, with what the notes actually say'),
});

const STYLE = `House style (hard rules, a post that breaks any of these is rejected):
- Audience: owners of small Canadian businesses (2 to 50 staff) who are not technical. Plain English. Explain any technical term in one short sentence.
- Never use em dashes or en dashes. Never use semicolons. Use commas, periods or parentheses.
- No hype words: game-changer, revolutionize, unleash, leverage, synergy, cutting-edge, delve, seamless, paradigm.
- Never name a person who runs Maple AI. The author is "Maple AI". Write as "we".
- Always name the specific OpenAI model (for example GPT-6.1 Terra or GPT-6.1 Sol). Never "ChatGPT 6.1" and never a bare "GPT-6.1". ChatGPT is the app.
- Benchmark numbers are always framed as the vendor's own ("OpenAI says", "in Anthropic's own testing"). Say a model "succeeds" an older one unless the notes say the old one was retired.
- Every number, date, price or benchmark must come from the research notes and carry an inline markdown link to its source, like [OpenAI's announcement](https://...). Only link URLs that appear in the notes. Vendor benchmarks are labelled as the vendor's own numbers.
- Inline formatting allowed: **bold** and [text](url). Nothing else.
- Be balanced. Maple AI sets up both Claude Code and OpenAI Codex. For most small businesses we lean Claude Code, but say plainly when an OpenAI tool is the better pick.
- 700 to 1300 words across lede, tldr and blocks.
- Structure: 4 to 6 h2 sections. Include one section on what this means for a small business, with concrete examples (trades, law firms, distributors, offices). End with an h2 like "What we'd do this week" and a short practical list. You may link internal pages: /codex/, /claude-code/, /claude-code/vs-codex, /#contact.`;

async function research(existing) {
  const covered = existing.map((p) => `- ${p.date}: ${p.title}`).join('\n') || '(none yet)';
  const prompt = `Today is ${today()}. You research a weekly blog for Maple AI, a consultancy that sets up AI tools (Claude Code, OpenAI Codex, ChatGPT, automations) for Canadian small businesses.

Find the most useful AI product news from roughly the last 7 days for a small business owner. Priority: new OpenAI models and ChatGPT features, Codex, Claude and Claude Code, computer use (AI that operates a desktop or browser), and other agent tools office workers can use. Skip funding rounds, lawsuits and research papers unless they change what an owner can buy or do.

Already published, do not repeat these (a genuinely new development on the same product is fine):
${covered}

Pick ONE topic. Then gather facts with the official source first (vendor announcement, docs, release notes, help centre), plus one independent outlet where possible. Fetch pages to confirm details, do not rely on search snippets alone.

Reply with research notes in this format:
TOPIC: <one line>
WHY IT MATTERS: <two lines>
FACTS:
- <fact> | <exact source URL> | <publish date of the source>
(15 to 30 facts: release dates, availability by plan and country, prices, limits, vendor benchmark numbers labelled as vendor claims, what is in beta)
CAVEATS: <anything unconfirmed, conflicting or region-limited>

Only include facts you confirmed on a fetched page. If nothing worthwhile shipped this week, reply with exactly NO_TOPIC.`;

  const messages = [{ role: 'user', content: prompt }];
  let msg;
  for (let i = 0; i < 6; i++) {
    msg = await client.beta.messages
      .stream({
        model: MODEL,
        max_tokens: 32000,
        thinking: { type: 'adaptive' },
        output_config: { effort: 'high' },
        tools: [
          { type: 'web_search_20260209', name: 'web_search', max_uses: 12, allowed_domains: TRUSTED_DOMAINS },
          { type: 'web_fetch_20260209', name: 'web_fetch', max_uses: 15, allowed_domains: TRUSTED_DOMAINS },
        ],
        messages,
        ...BETA,
      })
      .finalMessage();
    if (msg.stop_reason !== 'pause_turn') break;
    messages.push({ role: 'assistant', content: msg.content });
  }
  check(msg, 'research');
  if (msg.stop_reason === 'pause_turn') fail('research: still paused after 6 rounds');

  const notes = msg.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim();
  // Every URL the model actually saw: search results, fetched pages, citations.
  const seen = new Set(JSON.stringify(msg.content).match(/https?:\/\/[^\s"'\\)<>\]]+/g) || []);
  return { notes, seen };
}

async function parse(schema, prompt, label, effort = 'high') {
  const msg = await client.beta.messages.parse({
    model: MODEL,
    max_tokens: 16000,
    thinking: { type: 'adaptive' },
    output_config: { effort, format: betaZodOutputFormat(schema) },
    messages: [{ role: 'user', content: prompt }],
    ...BETA,
  });
  check(msg, label);
  if (!msg.parsed_output) fail(`${label}: output did not match the schema`);
  return msg.parsed_output;
}

const writePrompt = (notes, date, extra = '') => `Write this week's Maple AI blog post from these research notes. Publish date ${date}.

${STYLE}

The sources list must contain every URL you link, each with a short human title. Use only facts in the notes.
${extra}
RESEARCH NOTES:
${notes}`;

const checkPrompt = (notes, post) => `You are the fact-checker for a small-business AI blog. Compare the draft to the research notes.
Flag any claim that is not supported by the notes, any number or date that differs, any vendor benchmark presented as independent, any link whose URL does not support the sentence it is attached to, and anything stated as available that the notes say is beta, limited or not in Canada. Opinions and general advice are fine.
Set ok=true only if there are no issues.

RESEARCH NOTES:
${notes}

DRAFT (JSON):
${JSON.stringify(post, null, 2)}`;

async function main() {
  if (!process.env.ANTHROPIC_API_KEY) fail('ANTHROPIC_API_KEY is not set');
  const existing = loadPosts();
  const date = today();
  if (!DRY && existing.some((p) => p.date === date)) {
    console.log(`A post for ${date} already exists, nothing to do.`);
    return;
  }

  console.log('1/4 researching...');
  const { notes, seen } = await research(existing);
  if (/^NO_TOPIC\b/.test(notes)) {
    console.log('No worthwhile news this week, skipping.');
    return;
  }
  if (!DRY) {
    fs.mkdirSync(RESEARCH_DIR, { recursive: true });
    fs.writeFileSync(path.join(RESEARCH_DIR, `${date}.md`), notes + '\n');
  }

  const ctx = { existingSlugs: existing.map((p) => p.slug), existingTitles: existing.map((p) => p.title) };
  const problemsFor = (post) => [
    ...lintPost(post, ctx),
    ...post.sources.filter((s) => !seen.has(s.url) && !notes.includes(s.url)).map((s) => `source URL never seen during research: ${s.url}`),
  ];

  console.log('2/4 writing...');
  let post = { ...(await parse(Post, writePrompt(notes, date), 'write')), date };

  // Up to two repair rounds for fact-check or lint problems.
  for (let round = 0; ; round++) {
    console.log(`3/4 fact-checking (round ${round + 1})...`);
    const verdict = await parse(Verdict, checkPrompt(notes, post), 'fact-check', 'xhigh');
    const issues = [...(verdict.ok ? [] : verdict.issues), ...problemsFor(post)];
    if (!issues.length) break;
    if (round === 2) fail(`post still has problems after 2 repairs:\n- ${issues.join('\n- ')}`);
    console.log(`   fixing ${issues.length} issue(s)`);
    const extra = `\nA previous draft had these problems. Fix every one (drop a claim rather than guess):\n- ${issues.join('\n- ')}\n\nPREVIOUS DRAFT:\n${JSON.stringify(post)}\n`;
    post = { ...(await parse(Post, writePrompt(notes, date, extra), 'rewrite')), date };
  }

  console.log('4/4 publishing...');
  if (DRY) {
    console.log(JSON.stringify(post, null, 2));
    return;
  }
  fs.writeFileSync(path.join(POSTS_DIR, `${date}-${post.slug}.json`), JSON.stringify(post, null, 2) + '\n');
  renderAll();
  console.log(`Published /blog/${post.slug}`);
}

main().catch((e) => fail(e?.stack || String(e)));
