// Builds /workshops/: half-day and full-day AI workshops.
// Hand-maintained content, rendered with the same chrome as the blog.
//
//   node scripts/pages/workshops.mjs
//
// No prices on the page on purpose. Workshops are quoted per team after the
// free call. Tool-specific Claude Code training lives at /claude-code/training.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, esc, inline, nav, footer, head } from '../blog/lib/site.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'workshops');

// Hub styling is shared with /claude-code/ and /codex/, agenda tables with /claude-code/training.
const hubSrc = fs.readFileSync(path.join(ROOT, 'claude-code', 'index.html'), 'utf8');
const trainingSrc = fs.readFileSync(path.join(ROOT, 'claude-code', 'training.html'), 'utf8');
const agendaCss = trainingSrc.split('\n').filter((l) => /^\s*\.agenda-(table|pair)/.test(l)).join('\n');
const STYLE = hubSrc.match(/<style>\n([\s\S]*?)\n  <\/style>/)[1] + '\n' + agendaCss + `
    .opt-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 8px; }
    .opt-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); padding: 30px 28px; display: flex; flex-direction: column; }
    .opt-card.featured { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent); }
    .opt-card .tag { font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent); font-weight: 700; margin-bottom: 10px; }
    .opt-card h3 { font-family: var(--font-d); font-size: 1.5rem; margin-bottom: 6px; }
    .opt-card .len { color: var(--text-3); font-size: 0.92rem; margin-bottom: 18px; }
    .opt-card ul { list-style: none; padding: 0; margin: 0 0 24px; flex: 1; }
    .opt-card li { padding: 8px 0 8px 26px; position: relative; color: var(--text-2); border-bottom: 1px solid var(--border); font-size: 0.95rem; }
    .opt-card li:last-child { border-bottom: none; }
    .opt-card li::before { content: "\\2713"; position: absolute; left: 0; color: var(--accent); font-weight: 700; }
    .opt-card .best { font-size: 0.9rem; color: var(--text-2); margin-bottom: 20px; }
    .opt-card .btn { justify-content: center; }
    .agenda-pair { margin-top: 8px; }
    @media (max-width: 860px) { .opt-grid, .agenda-pair { grid-template-columns: 1fr; } }`;

const FAQ_ICON = '<span class="faq-icon"><svg viewBox="0 0 12 12"><path d="M6 1v10M1 6h10"/></svg></span>';

const FAQS = [
  ['Do we need to be technical?', 'No. The workshops are built for owners, office staff, sales teams and managers. If you can use email and a spreadsheet, you can keep up. We skip the jargon and work on real tasks from your week.'],
  ['Which AI tools do you teach?', 'Whichever ones your team will actually use. Usually that is ChatGPT, Claude or Microsoft Copilot, plus [Codex](/codex/) or [Claude Code](/claude-code/) for teams ready to hand off bigger jobs. If you already pay for one, we start there.'],
  ['How many people can attend?', 'Team workshops work best with 3 to 15 people. Owners who want to get sharp before rolling AI out to the team can book a one-on-one session instead.'],
  ['In person or online?', 'Both. We run in-person workshops across Orangeville, Dufferin County, Caledon, Brampton and the rest of the GTA, and live online sessions anywhere in Canada.'],
  ['What does a workshop cost?', 'Every workshop is a fixed price, quoted up front after a free call, so there are no hourly surprises. The price depends on the format, group size and how much we tailor to your business.'],
  ['Is our company data safe during the workshop?', 'We use your real tasks, but we set ground rules first: what is fine to paste into an AI tool, what is not, and which settings to turn on so your data is not used for training. Sensitive client files stay out of the room unless your plan covers them.'],
  ['What happens after the workshop?', 'Your team keeps the prompts, workflows and notes we built together. Full-day workshops include a 30-day check-in. If you want help building automations after, that is what we do the rest of the time.'],
];

const HALF = [
  ['0:00 - 0:30', 'How AI actually works', 'What these tools are good at, where they make things up, and what that means for your business.'],
  ['0:30 - 1:15', 'Setup and ground rules', 'Accounts, the right settings, and what is safe to paste in. Everyone leaves set up properly.'],
  ['1:15 - 2:00', 'Your first real win', 'Each person brings a real task from their week. We do it together, start to finish.'],
  ['2:00 - 2:15', 'Break', ''],
  ['2:15 - 3:15', 'Prompts that do real work', 'Writing, summarizing, email replies, reports and spreadsheets. Saved as reusable prompts for the team.'],
  ['3:15 - 4:00', 'Q&A and 30-day plan', 'Open questions, plus a short written plan for weeks one, two and four.'],
];

const FULL = [
  ['0:00 - 0:45', 'How AI actually works', 'The deeper version. Chat tools, agents, and where each one fits in your business.'],
  ['0:45 - 1:45', 'Setup and connections', 'Accounts, settings and safe-use rules, plus connecting AI to your email, files and CRM where it makes sense.'],
  ['1:45 - 2:00', 'Break', ''],
  ['2:00 - 3:30', 'Three real wins per person', 'Everyone brings three tasks. We work through all of them and spot the patterns.'],
  ['3:30 - 4:15', 'Lunch', ''],
  ['4:15 - 5:45', 'Agents and automation', 'Let AI do multi-step jobs on its own. Your team picks one small tool or workflow and we build it together.'],
  ['5:45 - 6:30', 'Team playbook', 'We write up the prompts, workflows and rules into a plain-English playbook your team keeps.'],
  ['6:30 - 7:00', '30-day plan and Q&A', 'What to do this week, this month and next quarter.'],
];

const TOPICS = [
  ['AI basics for everyone', 'How the tools work, where they go wrong, and how to check their work.'],
  ['ChatGPT, Claude and Copilot', 'Getting real output from the tool your team already pays for.'],
  ['Email and writing', 'Replies, proposals and follow-ups in your voice, in a fraction of the time.'],
  ['Spreadsheets and reports', 'Clean up data, build summaries and turn exports into answers.'],
  ['Sales and customer service', 'Call prep, quote follow-ups, FAQ answers and CRM notes.'],
  ['Agents and computer use', 'AI that does multi-step jobs and operates apps, with guardrails. See our [computer use guide](/codex/computer-use).'],
  ['Build without code', 'Simple internal tools, calculators and forms built by describing them in plain English.'],
  ['Safe use and policy', 'What staff can paste in, approved tools and a one-page AI policy for your team.'],
];

const ICONS = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><polyline points="20 6 9 17 4 12"/></svg>',
};

function agenda(rows) {
  return rows.map(([t, title, body]) => body
    ? `            <tr><td>${t}</td><td><strong>${esc(title)}</strong><span>${esc(body)}</span></td></tr>`
    : `            <tr><td>${t}</td><td>${esc(title)}</td></tr>`).join('\n');
}

function faqHtml(faqs) {
  return faqs.map(([q, a]) => `      <div class="faq-item"><button class="faq-q" aria-expanded="false">${esc(q)}${FAQ_ICON}</button><div class="faq-a"><div class="faq-a-inner">${inline(a)}</div></div></div>`).join('\n');
}

function faqSchema(faqs) {
  const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })),
  };
}

function page() {
  const url = `${SITE}/workshops/`;
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'AI Workshops for Business Teams',
      provider: { '@type': 'LocalBusiness', name: 'Maple AI', email: 'sales@mapleai.io', address: { '@type': 'PostalAddress', addressLocality: 'Orangeville', addressRegion: 'ON', addressCountry: 'CA' } },
      description: 'Half-day and full-day hands-on AI workshops for small and medium business teams, in person in Ontario or live online across Canada.',
      areaServed: 'Canada',
      serviceType: ['AI Training', 'AI Workshop', 'ChatGPT Training', 'Claude Training'],
    },
    faqSchema(FAQS),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [['Home', `${SITE}/`], ['Workshops', url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
    },
  ];

  return `${head({ title: 'AI Workshops for Business Teams in Ontario | Maple AI', description: 'Half-day and full-day hands-on AI workshops for small business teams. ChatGPT, Claude, Copilot and AI agents, built around your real work. In person in Ontario or online.', url, type: 'website', schemas, style: STYLE })}
<body>
${nav()}

<section class="cc-hero">
  <div class="container">
    <div class="breadcrumb">
      <a href="/">Home</a> / <span>Workshops</span>
    </div>
    <span class="section-label">AI Workshops</span>
    <h1>Hands-on AI workshops for your team. <em>Half day or full day.</em></h1>
    <p class="lede">Most teams have AI tools and barely use them. In one session your people learn how the tools work, set them up properly and leave with real work done and prompts they will use the next morning. No jargon, no slide marathon.</p>
    <div style="margin-top:28px;display:flex;gap:14px;flex-wrap:wrap;">
      <a href="/#contact" class="btn btn-primary">Book a Workshop</a>
      <a href="#options" class="btn btn-ghost">Compare Options</a>
    </div>
    <div class="meta-row">
      <span><span class="dot">&#x2713;</span> Built around your real work</span>
      <span><span class="dot">&#x2713;</span> In person or online</span>
      <span><span class="dot">&#x2713;</span> Fixed price, quoted up front</span>
      <span><span class="dot">&#x2713;</span> Canadian, Ontario-based</span>
    </div>
  </div>
</section>

<section class="cc-section" id="options">
  <div class="container">
    <span class="section-label">Pick a Format</span>
    <h2>Half day or full day</h2>
    <p class="sec-intro">Both are hands-on, on your laptops, using tasks from your week. The full day goes further into agents and building.</p>
    <div class="opt-grid">
      <div class="opt-card">
        <div class="tag">Get Started</div>
        <h3>Half-Day Workshop</h3>
        <div class="len">4 hours. Morning or afternoon.</div>
        <p class="best"><strong>Best for:</strong> teams new to AI, or who tried it and stalled.</p>
        <ul>
          <li>How AI tools work and where they go wrong</li>
          <li>Accounts and safe settings for everyone</li>
          <li>One real task done per person</li>
          <li>Saved prompts for writing, email and reports</li>
          <li>Simple safe-use rules for staff</li>
          <li>Written 30-day plan</li>
        </ul>
        <a href="/#contact" class="btn btn-ghost">Book a Half Day</a>
      </div>
      <div class="opt-card featured">
        <div class="tag">Most Popular</div>
        <h3>Full-Day Workshop</h3>
        <div class="len">7 hours with lunch.</div>
        <p class="best"><strong>Best for:</strong> teams ready to hand real jobs to AI.</p>
        <ul>
          <li>Everything in the half day</li>
          <li>AI connected to your email, files and CRM</li>
          <li>Three real tasks done per person</li>
          <li>Agents and multi-step automation</li>
          <li>One small tool or workflow built together</li>
          <li>Team playbook plus a 30-day check-in</li>
        </ul>
        <a href="/#contact" class="btn btn-primary">Book a Full Day</a>
      </div>
    </div>
    <p class="price-note" style="margin-top:18px;font-size:0.88rem;color:var(--text-3);">Prefer one-on-one? Owners can book a private session to get sharp before rolling AI out to the team.</p>
  </div>
</section>

<section class="cc-section alt">
  <div class="container">
    <span class="section-label">Sample Agendas</span>
    <h2>What the day actually looks like</h2>
    <p class="sec-intro">Starting points. We tailor the agenda after a short call so the whole session is spent on your real problems.</p>
    <div class="agenda-pair">
      <div>
        <h3>Half Day (4 hours)</h3>
        <table class="agenda-table">
          <tbody>
${agenda(HALF)}
          </tbody>
        </table>
      </div>
      <div>
        <h3>Full Day (7 hours)</h3>
        <table class="agenda-table">
          <tbody>
${agenda(FULL)}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</section>

<section class="cc-section">
  <div class="container">
    <span class="section-label">Topic Menu</span>
    <h2>Pick what matters to your team</h2>
    <p class="sec-intro">Every workshop covers the basics. Then we lean into the topics that fit your business.</p>
    <div class="feature-grid">
${TOPICS.map(([h, p]) => `      <div class="feature-card">
        <div class="ic">${ICONS.check}</div>
        <h3>${esc(h)}</h3>
        <p>${inline(p)}</p>
      </div>`).join('\n')}
    </div>
  </div>
</section>

<section class="cc-section alt">
  <div class="container">
    <span class="section-label">How It Works</span>
    <h2>From first call to a team that uses AI daily</h2>
    <div class="step-grid">
      <div class="step-card">
        <div class="num">01</div>
        <h3>Free call</h3>
        <p>Thirty minutes on how your team works, which tools you have and what you want out of the day.</p>
      </div>
      <div class="step-card">
        <div class="num">02</div>
        <h3>Fixed quote</h3>
        <p>A tailored agenda and one fixed price. No hourly billing and no surprises.</p>
      </div>
      <div class="step-card">
        <div class="num">03</div>
        <h3>Workshop day</h3>
        <p>Hands-on at your office or live online. Everyone works on their own real tasks.</p>
      </div>
      <div class="step-card">
        <div class="num">04</div>
        <h3>Follow-through</h3>
        <p>Your team keeps the prompts, notes and plan. Full days include a 30-day check-in.</p>
      </div>
    </div>
  </div>
</section>

<section class="cc-section">
  <div class="container">
    <span class="section-label">Go Deeper</span>
    <h2>Tool-specific training</h2>
    <div class="hub-links">
      <a href="/claude-code/training" class="hub-link">
        <span class="pill">Training</span>
        <h3>Claude Code Training</h3>
        <p>A workshop focused on Claude Code and Cowork for teams ready to hand off bigger jobs.</p>
        <span class="arrow">Read more &rarr;</span>
      </a>
      <a href="/codex/" class="hub-link">
        <span class="pill">Guide</span>
        <h3>OpenAI Codex for Small Business</h3>
        <p>Already paying for ChatGPT? What Codex does, what it costs and how we set it up.</p>
        <span class="arrow">Read more &rarr;</span>
      </a>
      <a href="/blog/" class="hub-link">
        <span class="pill">Blog</span>
        <h3>What's New in AI</h3>
        <p>Plain-English updates on the latest AI tools, every week.</p>
        <span class="arrow">Read more &rarr;</span>
      </a>
    </div>
  </div>
</section>

<section class="cc-section alt">
  <div class="container">
    <span class="section-label">Common Questions</span>
    <h2>Workshop FAQ</h2>
    <div class="faq-list" style="margin-top:32px;max-width:820px;">
${faqHtml(FAQS)}
    </div>
  </div>
</section>

<section class="final-cta">
  <div class="container">
    <div class="inner">
      <span class="section-label">Get Started</span>
      <h2>Get your team using AI by next week</h2>
      <p>Book a free 30-minute call. We will learn how your team works and send a tailored agenda with one fixed price.</p>
      <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;">
        <a href="/#contact" class="btn btn-primary">Book a Free Call</a>
        <a href="#options" class="btn btn-ghost">Compare Options</a>
      </div>
    </div>
  </div>
</section>

${footer()}
</body>
</html>
`;
}

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'index.html'), page());
console.log('Wrote workshops/index.html');
