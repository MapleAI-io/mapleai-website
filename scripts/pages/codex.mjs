// Builds the /codex/ section: hub + two guides.
// Hand-maintained content, rendered with the same chrome as the blog.
//
//   node scripts/pages/codex.mjs
//
// Facts are as of the AS_OF date and come from the sources listed on each
// page. Re-check OpenAI's pricing and changelog pages before editing numbers.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, esc, inline, nav, footer, head, POST_CSS } from '../blog/lib/site.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'codex');
const AS_OF = 'October 27, 2026';

const SRC = {
  docs: { title: 'OpenAI: Codex and ChatGPT Work docs', url: 'https://learn.chatgpt.com/docs' },
  pricing: { title: 'OpenAI: ChatGPT Work and Codex pricing', url: 'https://learn.chatgpt.com/docs/pricing' },
  changelog: { title: 'OpenAI Codex changelog', url: 'https://learn.chatgpt.com/docs/changelog' },
  cu: { title: 'OpenAI: Computer use in ChatGPT', url: 'https://learn.chatgpt.com/codex/computer-use' },
  terra: { title: 'OpenAI API docs: GPT-6.1 Terra', url: 'https://developers.openai.com/api/docs/models/gpt-6.1-terra' },
  claudeCu: { title: 'Anthropic: Dispatch and computer use', url: 'https://claude.com/blog/dispatch-and-computer-use' },
  chrome: { title: 'Anthropic: Piloting Claude for Chrome', url: 'https://claude.com/blog/claude-for-chrome' },
};

// Hub styling is shared with /claude-code/ so the two sections look like siblings.
const hubSrc = fs.readFileSync(path.join(ROOT, 'claude-code', 'index.html'), 'utf8');
const HUB_CSS = hubSrc.match(/<style>\n([\s\S]*?)\n  <\/style>/)[1] + `
    .price-table { width: 100%; border-collapse: collapse; margin-top: 8px; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; }
    .price-table th, .price-table td { text-align: left; padding: 14px 18px; border-bottom: 1px solid var(--border); font-size: 0.95rem; vertical-align: top; }
    .price-table th { font-size: 0.75rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-3); background: var(--bg-2); }
    .price-table td:first-child { font-weight: 600; white-space: nowrap; }
    .price-table td:last-child { color: var(--text-2); }
    .price-note { font-size: 0.85rem; color: var(--text-3); margin-top: 14px; }
    .price-note a, .sec-intro a { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }
    .table-wrap { overflow-x: auto; }`;

const FAQ_ICON = '<span class="faq-icon"><svg viewBox="0 0 12 12"><path d="M6 1v10M1 6h10"/></svg></span>';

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

function crumbs(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  };
}

// ---------------------------------------------------------------- hub

const HUB_FAQS = [
  ['Is Codex only for programmers?', 'Not anymore. Codex runs inside the ChatGPT desktop app next to Chat and Work, and OpenAI\'s own docs now lead with general work like handling files and building simple sites. The command-line and code editor versions are still there for developers.'],
  ['What does Codex cost?', 'It is included in every ChatGPT plan. As of October 2026, OpenAI lists Plus at US$20 a month and Business at US$20 per user a month billed yearly or US$25 month to month. Heavy users can step up to Pro at US$100, US$200 or US$500 a month.'],
  ['Which model should we use in Codex?', 'GPT-6.1 Sol is the default and the stronger model. GPT-6.1 Terra, added October 26, 2026, is cheaper and faster and is aimed at everyday office work and computer use. Most teams will use Terra for routine jobs and Sol for hard ones.'],
  ['Should we use Codex or Claude Code?', 'For most small businesses we lean Claude Code, because it is careful on long, messy business tasks. If your team already pays for ChatGPT, Codex is the better pick than adding a second subscription. We compare them in detail in [Claude Code vs Codex](/claude-code/vs-codex).'],
  ['Can Codex use other apps on my computer?', 'Yes. Computer use lets ChatGPT see and operate apps on Mac and Windows, with a permission prompt for each app. Read our [computer use guide](/codex/computer-use) before you turn it on.'],
  ['Is our data safe with Codex?', 'Business, Enterprise and Edu plans come with admin controls, and admins can restrict which apps computer use can touch. We set up separate logins with limited access for the AI and keep it away from banking, payroll and customer inboxes until your team is comfortable.'],
];

function hub() {
  const url = `${SITE}/codex/`;
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'OpenAI Codex Setup & Training',
      provider: { '@type': 'LocalBusiness', name: 'Maple AI', email: 'sales@mapleai.io', address: { '@type': 'PostalAddress', addressLocality: 'Orangeville', addressRegion: 'ON', addressCountry: 'CA' } },
      description: 'OpenAI Codex and ChatGPT Work setup, guardrails, workflows and training for small and medium businesses across Canada.',
      areaServed: 'Canada',
      serviceType: ['Codex Implementation', 'ChatGPT Work Setup', 'AI Training', 'AI Consulting'],
    },
    faqSchema(HUB_FAQS),
    crumbs([['Home', `${SITE}/`], ['Codex', url]]),
  ];

  return `${head({ title: 'OpenAI Codex for Small Business in Canada | Maple AI', description: 'OpenAI Codex setup and training for Canadian small business. What Codex is in 2026, what it costs, which model to use, and how we put it to work safely.', url, type: 'website', schemas, style: HUB_CSS })}
<body>
${nav()}

<section class="cc-hero">
  <div class="container">
    <div class="breadcrumb">
      <a href="/">Home</a> / <span>Codex</span>
    </div>
    <span class="section-label">OpenAI Codex for Small Business</span>
    <h1>OpenAI Codex, set up properly for your team. <em>Not just for coders anymore.</em></h1>
    <p class="lede">Codex is OpenAI's agent that does the work instead of talking about it. It now lives inside the ChatGPT desktop app, can work with your files and operate other apps, and comes with every ChatGPT plan. Plenty of teams that pay for ChatGPT have never opened it. We set it up, fence it in and train your people.</p>
    <div style="margin-top:28px;display:flex;gap:14px;flex-wrap:wrap;">
      <a href="/#contact" class="btn btn-primary">Book a Free Audit</a>
      <a href="/codex/getting-started" class="btn btn-ghost">Getting Started Guide</a>
    </div>
    <div class="meta-row">
      <span><span class="dot">&#x2713;</span> Included in every ChatGPT plan</span>
      <span><span class="dot">&#x2713;</span> Canadian, Ontario-based</span>
      <span><span class="dot">&#x2713;</span> Tool-agnostic advice</span>
      <span><span class="dot">&#x2713;</span> Updated ${AS_OF}</span>
    </div>
  </div>
</section>

<section class="cc-section">
  <div class="container">
    <span class="section-label">In Plain English</span>
    <h2>What is Codex, actually?</h2>
    <div class="pln-grid">
      <div>
        <p><strong>The short answer:</strong> Codex is OpenAI's AI agent. You give it a job, it works through the steps on its own, and it shows you the result. It started as a coding tool. It has grown into a general work assistant.</p>
        <p><strong>Where it lives:</strong> the ChatGPT desktop app has three modes side by side. <strong>Chat</strong> is the conversation you know. <strong>Work</strong> builds documents, spreadsheets and reports. <strong>Codex</strong> is the agent that can work with files, run tasks and operate apps.</p>
        <p>Developers can also run it from a command line, inside code editors, in the cloud or on mobile, and connect it to GitHub, Slack, Linear and GitLab (in beta), according to <a href="${SRC.docs.url}" target="_blank" rel="noopener" style="color:var(--accent);">OpenAI's docs</a>.</p>
      </div>
      <div>
        <p style="font-style:italic;border-left:3px solid var(--accent);padding-left:18px;color:var(--text);">"If your team already pays for ChatGPT, you already own Codex. The gap is not the software. It is knowing what to point it at and how to keep it on a short leash."</p>
        <p style="margin-top:18px;font-size:0.92rem;">We set up both Codex and <a href="/claude-code/" style="color:var(--accent);">Claude Code</a>. We will tell you honestly which one fits your business, and sometimes the answer is the one you already pay for.</p>
      </div>
    </div>
  </div>
</section>

<section class="cc-section alt">
  <div class="container">
    <span class="section-label">What It Can Do</span>
    <h2>Six things Codex does that a chat window does not</h2>
    <p class="sec-intro">A regular chat gives you an answer to copy and paste. Codex does the steps itself.</p>
    <div class="feature-grid">
      <div class="feature-card">
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>
        <h3>Works with your files</h3>
        <p>Point it at a folder of invoices, forms or notes and it reads, sorts and rewrites them into something useful.</p>
      </div>
      <div class="feature-card">
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><rect x="2" y="4" width="20" height="14" rx="2"/><line x1="8" y1="22" x2="16" y2="22"/><line x1="12" y1="18" x2="12" y2="22"/></svg></div>
        <h3>Operates your apps</h3>
        <p>With computer use, it can click and type through apps on Mac and Windows, asking permission for each one first.</p>
      </div>
      <div class="feature-card">
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg></div>
        <h3>Browses for you</h3>
        <p>It can work in a browser to gather information from supplier portals and websites that have no other way in.</p>
      </div>
      <div class="feature-card">
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="9" x2="15" y2="9"/><line x1="9" y1="15" x2="15" y2="15"/></svg></div>
        <h3>Builds small tools</h3>
        <p>A quote calculator, an internal checklist page, a script that tidies a weekly export. Sized to your business.</p>
      </div>
      <div class="feature-card">
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><circle cx="12" cy="12" r="3"/><path d="M12 1v6m0 10v6M4.22 4.22l4.24 4.24m7.07 7.07l4.24 4.24M1 12h6m10 0h6M4.22 19.78l4.24-4.24m7.07-7.07l4.24-4.24"/></svg></div>
        <h3>Connects to your stack</h3>
        <p>GitHub, Slack, Linear and GitLab connections are built in. Other systems can be wired in during setup.</p>
      </div>
      <div class="feature-card">
        <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
        <h3>Runs in the background</h3>
        <p>Cloud tasks keep going while you do something else, and you review the result when it is done.</p>
      </div>
    </div>
  </div>
</section>

<section class="cc-section">
  <div class="container">
    <span class="section-label">Pricing</span>
    <h2>What Codex costs</h2>
    <p class="sec-intro">Codex and ChatGPT Work are included in every ChatGPT plan, according to <a href="${SRC.pricing.url}" target="_blank" rel="noopener">OpenAI's pricing page</a>. Prices are in US dollars, as listed on ${AS_OF}.</p>
    <div class="table-wrap">
    <table class="price-table">
      <thead><tr><th>Plan</th><th>Price</th><th>Good for</th></tr></thead>
      <tbody>
        <tr><td>Free</td><td>$0</td><td>Trying it out</td></tr>
        <tr><td>Go</td><td>$8 / month</td><td>Light personal use</td></tr>
        <tr><td>Plus</td><td>$20 / month</td><td>A solo owner or one power user</td></tr>
        <tr><td>Business</td><td>$20 / user / month yearly, or $25 monthly (2+ users)</td><td>Most small teams. Admin controls and shared workspace</td></tr>
        <tr><td>Pro</td><td>$100, $200 or $500 / month</td><td>Heavy daily users. No five-hour usage limit at the moment</td></tr>
        <tr><td>Enterprise / Edu</td><td>Contact OpenAI</td><td>Larger organizations</td></tr>
      </tbody>
    </table>
    </div>
    <p class="price-note">Codex can also run on a pay-as-you-go API key, which skips cloud features like GitHub code review and Slack. We size the plan to your real usage during the audit.</p>
  </div>
</section>

<section class="cc-section alt">
  <div class="container">
    <span class="section-label">Models</span>
    <h2>Sol or Terra? Picking the model inside Codex</h2>
    <div class="pln-grid">
      <div>
        <p><strong>GPT-6.1 Sol</strong> is OpenAI's stronger model and became the default in Codex in early October, per the <a href="${SRC.changelog.url}" target="_blank" rel="noopener" style="color:var(--accent);">Codex changelog</a>. Use it for complex jobs: long documents, tricky analysis, anything where getting it right matters more than speed.</p>
        <p><strong>GPT-6.1 Terra</strong> arrived in Codex and ChatGPT Work on October 26, 2026. It is the cheaper, faster model, built for everyday office tasks and for operating apps. OpenAI says it finishes tasks more than three times faster than its bigger models (OpenAI's own testing).</p>
      </div>
      <div>
        <p><strong>Our default:</strong> start on Terra for routine, repetitive work and switch to Sol when a task needs more thought. On paid plans, usage limits stretch further on the lighter model.</p>
        <p>We broke down the Terra launch in plain English in <a href="/blog/gpt-6-1-terra-small-business" style="color:var(--accent);">GPT-6.1 Terra: what it means for your business</a>.</p>
      </div>
    </div>
  </div>
</section>

<section class="cc-section">
  <div class="container">
    <span class="section-label">Use Cases</span>
    <h2>What we set Codex up to do for small businesses</h2>
    <p class="sec-intro">Practical, low-risk jobs first. The kind of work someone on your team does by hand every week.</p>
    <div class="uc-grid">
      <div class="uc-card">
        <div class="who">Offices &amp; Admin</div>
        <h3>Paperwork into spreadsheets</h3>
        <p>A folder of invoices, receipts or intake forms becomes one clean spreadsheet, ready for a person to check and file.</p>
      </div>
      <div class="uc-card">
        <div class="who">Distributors</div>
        <h3>Supplier portal data pulls</h3>
        <p>Order status and pricing pulled from portals that have no integration, then tidied into your own format each morning.</p>
      </div>
      <div class="uc-card">
        <div class="who">Trades &amp; Contractors</div>
        <h3>Quick internal tools</h3>
        <p>A job checklist page, a materials calculator or a simple quote form, built without hiring a web developer.</p>
      </div>
      <div class="uc-card">
        <div class="who">Law &amp; Accounting</div>
        <h3>Document organization</h3>
        <p>Sort, rename and summarize document sets so a professional starts their review from an organized folder, not a pile.</p>
      </div>
    </div>
  </div>
</section>

<section class="cc-section alt">
  <div class="container">
    <span class="section-label">How We Engage</span>
    <h2>How a Codex setup runs with us</h2>
    <p class="sec-intro">One to four weeks depending on how many workflows you want running.</p>
    <div class="step-grid">
      <div class="step-card">
        <div class="num">01</div>
        <h3>Audit</h3>
        <p>Free 30-minute call. We find the two or three jobs where Codex saves the most time, and check whether Claude Code would fit better.</p>
      </div>
      <div class="step-card">
        <div class="num">02</div>
        <h3>Plan &amp; Guardrails</h3>
        <p>Right plan, admin settings, separate limited logins for the AI, and a clear list of what it is and is not allowed to touch.</p>
      </div>
      <div class="step-card">
        <div class="num">03</div>
        <h3>Build the Workflows</h3>
        <p>We write the reusable prompts and small tools so your team runs a job with one click instead of starting from a blank box.</p>
      </div>
      <div class="step-card">
        <div class="num">04</div>
        <h3>Train &amp; Hand Off</h3>
        <p>Live training on your real work, plain-English notes, and a 30-day support window.</p>
      </div>
    </div>
  </div>
</section>

<section class="cc-section">
  <div class="container">
    <span class="section-label">Go Deeper</span>
    <h2>More on Codex</h2>
    <div class="hub-links">
      <a href="/codex/getting-started" class="hub-link">
        <span class="pill">Guide</span>
        <h3>Getting Started with Codex</h3>
        <p>Plan, install, first task and guardrails. A step-by-step for business owners who have never used it.</p>
        <span class="arrow">Read more &rarr;</span>
      </a>
      <a href="/codex/computer-use" class="hub-link">
        <span class="pill">Guide</span>
        <h3>Codex Computer Use</h3>
        <p>How ChatGPT operates apps on your computer, what can go wrong, and the safe way to start.</p>
        <span class="arrow">Read more &rarr;</span>
      </a>
      <a href="/claude-code/vs-codex" class="hub-link">
        <span class="pill">Comparison</span>
        <h3>Claude Code vs Codex</h3>
        <p>Which one should your business use? An honest comparison. Most SMBs should pick one, and we will tell you which.</p>
        <span class="arrow">Read more &rarr;</span>
      </a>
    </div>
    <p class="price-note" style="margin-top:22px;">Latest Codex news lives on the <a href="/blog/">Maple AI blog</a>, updated weekly. Start with <a href="/blog/codex-october-2026-updates">every Codex update from October 2026</a>.</p>
  </div>
</section>

<section class="cc-section alt">
  <div class="container">
    <span class="section-label">Common Questions</span>
    <h2>Codex FAQ</h2>
    <div class="faq-list" style="margin-top:32px;max-width:820px;">
${faqHtml(HUB_FAQS)}
    </div>
  </div>
</section>

<section class="final-cta">
  <div class="container">
    <div class="inner">
      <span class="section-label">Get Started</span>
      <h2>Already paying for ChatGPT? Let's put Codex to work.</h2>
      <p>Book a free 30-minute audit. We will look at how your team works, tell you whether Codex or Claude Code is the better fit, and what we would set up first.</p>
      <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;">
        <a href="/#contact" class="btn btn-primary">Book Free Audit</a>
        <a href="/codex/getting-started" class="btn btn-ghost">Read the Getting Started Guide</a>
      </div>
    </div>
  </div>
</section>

${footer()}
</body>
</html>
`;
}

// ---------------------------------------------------------------- guides

function guide({ slug, title, short, description, label, lede, tldr, blocks, sources, faqs = [] }) {
  const url = `${SITE}/codex/${slug}`;
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description,
      dateModified: '2026-10-27',
      author: { '@type': 'Organization', name: 'Maple AI', url: SITE },
      publisher: { '@type': 'Organization', name: 'Maple AI', url: SITE },
      mainEntityOfPage: url,
      image: `${SITE}/images/og-image.png`,
      citation: sources.map((s) => s.url),
    },
    crumbs([['Home', `${SITE}/`], ['Codex', `${SITE}/codex/`], [short, url]]),
    ...(faqs.length ? [faqSchema(faqs)] : []),
  ];
  const body = blocks.map((b) => {
    if (b.h2) return `        <h2>${esc(b.h2)}</h2>`;
    if (b.ul) return `        <ul>\n${b.ul.map((i) => `          <li>${inline(i)}</li>`).join('\n')}\n        </ul>`;
    if (b.callout) return `        <div class="callout"><p>${inline(b.callout)}</p></div>`;
    return `        <p>${inline(b.p)}</p>`;
  }).join('\n');
  const faqBlock = faqs.length ? `
        <h2>Common questions</h2>
        <div class="faq-list" style="margin-top:18px;">
${faqHtml(faqs)}
        </div>` : '';

  return `${head({ title: `${title} | Maple AI`, ogTitle: title, description, url, schemas, style: POST_CSS })}
<body>
${nav()}

<section class="post-hero">
  <div class="container">
    <div class="breadcrumb">
      <a href="/">Home</a> / <a href="/codex/">Codex</a> / <span>${esc(short)}</span>
    </div>
    <span class="section-label">${esc(label)}</span>
    <h1>${esc(title)}</h1>
    <p class="lede">${inline(lede)}</p>
    <div class="post-meta"><span>Updated ${AS_OF}</span><span>By Maple AI</span></div>
    <div class="verdict">
      <div class="v-label">The short version</div>
      <h3>${esc(tldr[0])}</h3>
      <p>${inline(tldr[1])}</p>
    </div>
  </div>
</section>

<section class="post-body">
  <div class="container">
    <div class="post-layout">
      <article class="post-content">
${body}${faqBlock}
        <div class="sources">
          <h2>Sources</h2>
          <ol>
${sources.map((s) => `            <li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a></li>`).join('\n')}
          </ol>
        </div>
      </article>

      <aside class="side-cta">
        <h3>Want Codex set up for your team?</h3>
        <p>30-minute call. We look at how your team works and tell you what Codex should take off your plate first. No pitch.</p>
        <a href="/#contact" class="btn btn-primary" style="width:100%;justify-content:center;">Book Free Audit</a>
        <hr>
        <div class="tick"><span>&#x2713;</span><span>Plan sizing and guardrails</span></div>
        <div class="tick"><span>&#x2713;</span><span>Codex and Claude Code setups</span></div>
        <div class="tick"><span>&#x2713;</span><span>SMB-focused, Ontario-based</span></div>
      </aside>
    </div>
  </div>
</section>

<section class="rel-strip">
  <div class="container">
    <span class="section-label">Keep Reading</span>
    <h3>More on Codex</h3>
    <div class="rel-grid">
${RELATED.filter((r) => r.href !== `/codex/${slug}`).slice(0, 3).map((r) => `      <a href="${r.href}" class="rel-card">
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

const RELATED = [
  { href: '/codex/', when: 'Hub', title: 'OpenAI Codex for Small Business', description: 'What Codex is, what it costs, which model to use and how we set it up.' },
  { href: '/codex/getting-started', when: 'Guide', title: 'Getting Started with Codex', description: 'Plan, install, first task and guardrails, step by step.' },
  { href: '/codex/computer-use', when: 'Guide', title: 'Codex Computer Use', description: 'How ChatGPT operates apps on your computer and how to start safely.' },
  { href: '/claude-code/vs-codex', when: 'Comparison', title: 'Claude Code vs Codex', description: 'An honest comparison for small businesses.' },
];

const GETTING_STARTED = {
  slug: 'getting-started',
  short: 'Getting Started',
  label: 'Codex Guide',
  title: 'Getting started with OpenAI Codex: a guide for business owners',
  description: 'How a small business gets up and running with OpenAI Codex: picking a plan, installing the app, choosing a model, a first task and the guardrails to set.',
  lede: 'You do not need to be a developer to use Codex. This is the order we follow when we set it up for a small business, written so you can do it yourself.',
  tldr: ['Pick a plan, install the desktop app, start on one boring task', 'Most small teams start on ChatGPT Business. Use the desktop app, not the command line. Give Codex one low-risk, repetitive job and set clear limits before you widen its access.'],
  blocks: [
    { h2: 'Step 1: Pick the right plan' },
    { p: `Codex comes with every ChatGPT plan, per [OpenAI's pricing page](${SRC.pricing.url}). A solo owner can start on Plus (US$20 a month). A team of two or more should look at Business (US$20 per user a month billed yearly, or US$25 monthly), which adds admin controls and a shared workspace. Pro (US$100 to US$500 a month) only makes sense for someone using it hard every day.` },
    { p: 'Our advice: start everyone on the cheaper tier. Upgrade the one or two people who hit usage limits, not the whole team.' },
    { h2: 'Step 2: Use the desktop app' },
    { p: `OpenAI offers Codex in a lot of places: a desktop app, a command line tool, code editor extensions, the web, the cloud and mobile, according to [OpenAI's docs](${SRC.docs.url}). For a non-technical team, the **ChatGPT desktop app** is the one to use. It puts Chat, Work and Codex side by side, and it is the only place computer use runs.` },
    { p: 'Install it on the machines of the people who will use it, sign in with your company ChatGPT account, and open the Codex tab.' },
    { h2: 'Step 3: Choose a model' },
    { p: `Your plan will show one or more models. **GPT-6.1 Sol** is the default and the stronger of the two. **GPT-6.1 Terra**, added on October 26, 2026 per the [Codex changelog](${SRC.changelog.url}), is faster and lighter. Start routine jobs on Terra and move to Sol when the result needs more care.` },
    { h2: 'Step 4: Give it one boring task' },
    { p: 'The best first job is repetitive, easy to check, and harmless if it goes wrong. Some good ones:' },
    { ul: [
      'Turn a folder of PDF invoices into one spreadsheet with date, vendor and amount.',
      'Rename and sort a messy folder of job photos by address and date.',
      'Summarize last month\'s meeting notes into one page of decisions and to-dos.',
      'Build a simple checklist page for a process your team repeats every week.',
    ] },
    { p: 'Write the request the way you would brief a new hire: what the input is, what you want back, and what it should not touch. Then check the result line by line the first few times.' },
    { h2: 'Step 5: Set guardrails before you widen access' },
    { ul: [
      '**Separate logins.** Give the AI its own limited account in any system it works in, not an admin login.',
      '**No money, no customers, no passwords.** Keep banking, payroll and customer email off limits until your team trusts it.',
      `**Approve each app.** Computer use asks permission per app. Leave "Always allow" off at first. More in our [computer use guide](/codex/computer-use).`,
      '**Write it down.** Save the prompts that work as reusable presets so everyone runs a job the same way.',
    ] },
    { callout: '**Rule of thumb:** treat Codex like a capable new hire on day one. Clear instructions, limited keys, and you check the work until it earns more trust.' },
    { h2: 'Step 6: Decide if Codex is the right tool' },
    { p: 'Codex is a strong pick if your team already lives in ChatGPT. For long, careful business tasks, many of the small businesses we work with do better on [Claude Code](/claude-code/). Read our [Claude Code vs Codex comparison](/claude-code/vs-codex), or [ask us](/#contact) and we will tell you straight.' },
  ],
  faqs: [
    ['Do I need to know how to code to use Codex?', 'No. The ChatGPT desktop app lets you describe the job in plain English. The command line and code editor versions are optional and aimed at developers.'],
    ['Is Codex on the free ChatGPT plan?', 'Yes, OpenAI includes Codex in every plan from Free up. Usage limits are lower on cheaper plans, and GPT-6.1 Terra is only on paid plans.'],
    ['How long does setup take?', 'Installing and signing in takes minutes. Getting a team using it well, with guardrails and saved workflows, usually takes one to four weeks.'],
  ],
  sources: [SRC.pricing, SRC.docs, SRC.changelog],
};

const COMPUTER_USE = {
  slug: 'computer-use',
  short: 'Computer Use',
  label: 'Codex Guide',
  title: 'Codex computer use: letting ChatGPT operate your apps safely',
  description: 'How computer use in Codex and ChatGPT Work operates apps on Mac and Windows, how permissions work, the prompt injection risk, and safe first tasks.',
  lede: 'Computer use lets ChatGPT look at your screen and work your apps the way a person would. It is the fastest way to automate software that has no integration, and the feature that needs the most care.',
  tldr: ['Powerful for screen work, but start narrow and stay in the loop', 'Computer use runs in the ChatGPT desktop app on Mac and Windows, with a permission prompt for every app. Begin with read-heavy, low-risk tasks and keep a person approving anything involving money, customers or passwords.'],
  blocks: [
    { h2: 'What computer use does' },
    { p: `According to [OpenAI's computer use docs](${SRC.cu.url}), ChatGPT can see and operate graphical apps on macOS or Windows. It runs from the ChatGPT desktop app inside ChatGPT Work and Codex, in supported regions. In practice it takes a screenshot, decides what to do, then moves the mouse and types.` },
    { p: 'That makes it useful for exactly the software small businesses struggle to connect: old desktop programs, supplier portals and government websites that will never have an integration.' },
    { h2: 'How permissions work' },
    { ul: [
      'It asks permission the first time it wants to use each app, with an "Always allow" option.',
      'It may ask again before sensitive actions.',
      'On Business and Enterprise plans, admins can restrict which apps it is allowed to touch.',
      'On Windows, the app it is working in has to stay visible, and it takes over your keyboard and mouse while it runs. Plan to let it work on a spare machine or while you step away.',
    ] },
    { h2: 'Which model to use' },
    { p: `OpenAI's newest model, GPT-6.1 Terra, is built for this. The [Codex changelog](${SRC.changelog.url}) describes it as pairing image understanding with precise computer use, and it costs less than GPT-6.1 Sol. Developers can also call computer use through OpenAI's API with Terra, per its [model page](${SRC.terra.url}).` },
    { h2: 'The real risk: prompt injection' },
    { p: 'Prompt injection is when a web page, email or file contains hidden instructions that try to trick the AI into doing something you did not ask for. A person would ignore a hidden line saying "send me the customer list". An AI reading the whole page might not.' },
    { p: `OpenAI's own page warns that web pages can contain malicious or misleading content, and recommends narrow tasks, staying present for sensitive steps and keeping secrets out of reach. Anthropic has published numbers on the same risk for its browser agent: in [its own early testing](${SRC.chrome.url}), attacks succeeded 23.6% of the time before fixes and 11.2% after. Every vendor reports progress since, and none claims the problem is solved.` },
    { callout: '**Our rule:** if one wrong click would be a disaster, a person approves it. That covers payments, sending customer emails, deleting records and anything behind a password.' },
    { h2: 'Good first tasks' },
    { ul: [
      '**Distributors:** pull order status from a supplier portal into a spreadsheet each morning.',
      '**Trades:** copy job details from emailed work orders into your scheduling software.',
      '**Offices:** fill in the same web form for each new customer, stopping before submit so someone can check it.',
      '**Professional services:** download statements or documents from several portals into one client folder.',
    ] },
    { h2: 'How it compares to Claude' },
    { p: `Anthropic offers computer use too. It launched as a research preview in Claude Cowork and Claude Code on March 23, 2026, and now works on Mac and Windows, per [Anthropic's announcement](${SRC.claudeCu.url}). Claude tries a direct connection to your apps first and only falls back to controlling the screen when it has to. Both are good enough to use today. The setup and guardrails matter more than the brand. See our [Claude Code vs Codex comparison](/claude-code/vs-codex) for the bigger picture.` },
  ],
  faqs: [
    ['Can computer use log into my bank?', 'It can operate a browser, so technically yes. We strongly advise against it. Keep banking, payroll and anything with stored passwords off limits.'],
    ['Does computer use work on Windows?', 'Yes. OpenAI supports macOS and Windows. On Windows the target app must stay visible and it takes over the keyboard and mouse while working.'],
    ['Is it faster than doing the task myself?', 'Not always on a single run. The win is that it does the task while you do something else, every day, without getting bored.'],
  ],
  sources: [SRC.cu, SRC.changelog, SRC.terra, SRC.chrome, SRC.claudeCu],
};

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'index.html'), hub());
fs.writeFileSync(path.join(OUT, 'getting-started.html'), guide(GETTING_STARTED));
fs.writeFileSync(path.join(OUT, 'computer-use.html'), guide(COMPUTER_USE));
console.log('Wrote codex/index.html, codex/getting-started.html, codex/computer-use.html');
