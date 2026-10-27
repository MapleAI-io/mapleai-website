# Fact sheet: GPT-6.1 Terra, Codex, computer use (verified 2026-10-27)

**Tags**
- VERIFIED-PRIMARY: read directly on a vendor page (OpenAI, Anthropic, GitHub release).
- CORROBORATED-SECONDARY: reported by at least one major outlet (often also visible in a search excerpt of a vendor page that blocked direct fetch). No vendor page was read in full.
- UNCONFIRMED: secondary only, or sources disagree.

**Access note:** openai.com and help.openai.com returned HTTP 403 to the fetch tool. OpenAI's own docs at learn.chatgpt.com (where developers.openai.com/codex now redirects), developers.openai.com/api, deploymentsafety.openai.com and the openai/codex GitHub repo were readable and are used as primary sources. Re-check the openai.com announcement in a browser before publishing any benchmark number.

---

## 1. GPT-6.1 Terra

**What it is**
- GPT-6.1 Terra is OpenAI's mid-tier model in a four-tier lineup (Luna, Terra, Sol, Astra, lowest to highest). OpenAI calls it "a fast, efficient model that combines detailed visual reasoning and precise computer use." CORROBORATED-SECONDARY
  - https://openai.com/index/introducing-gpt-6-1-terra/ (search excerpt)
  - https://9to5mac.com/2026/10/26/openai-upgrades-chatgpt-and-codex-with-new-gpt-6-1-terra-model/
- The safety addendum describes it as "a fast, efficient model for high-volume professional work" with strong image analysis and computer use. VERIFIED-PRIMARY
  - https://deploymentsafety.openai.com/gpt-6-1-terra/addendum-to-gpt-6-astra-system-card-gpt-6.1-terra
- Pitched for office work: OpenAI says it "excels at the communication and computer-based tasks that fill the workday" (OpenAI quote via 9to5Mac). CORROBORATED-SECONDARY
  - https://9to5mac.com/2026/10/26/openai-upgrades-chatgpt-and-codex-with-new-gpt-6-1-terra-model/

**Release date**
- Announced and rolled out October 26, 2026. VERIFIED-PRIMARY
  - https://learn.chatgpt.com/docs/changelog (entry "2026-10-26: GPT-6.1 Terra in Work and Codex")
  - https://deploymentsafety.openai.com/gpt-6-1-terra/addendum-to-gpt-6-astra-system-card-gpt-6.1-terra (dated October 26, 2026)
- CONFLICT (minor): some coverage is dated October 27 (e.g. Help Net Security). Use October 26.

**Who gets it**
- ChatGPT Work and Codex on "Plus, Pro, Business, Enterprise, and Edu plans." Not available in regular Chat. Not available with UAE inference residency. VERIFIED-PRIMARY
  - https://learn.chatgpt.com/docs/changelog
- CONFLICT: OpenAI's announcement post (search excerpt), its developer forum post, and BleepingComputer list "Plus, Pro, Enterprise, and Edu" and leave out Business. The Codex changelog includes Business. Safe wording: "paid ChatGPT plans, inside ChatGPT Work and Codex."
  - https://community.openai.com/t/gpt-6-1-terra-delivering-fast-and-capable-computer-use-at-a-lower-price/1409900
  - https://www.bleepingcomputer.com/news/artificial-intelligence/openai-launches-gpt-61-terra-with-3x-faster-ai-agents-50-percent-lower-pricing/
- Not on Free or Go per the Terra entry (they are not named). The Codex pricing page shows Plus usage estimates of 35 to 285 local messages per five hours for Terra. VERIFIED-PRIMARY
  - https://learn.chatgpt.com/docs/pricing
- API model id `gpt-6.1-terra` (only snapshot listed). VERIFIED-PRIMARY
  - https://developers.openai.com/api/docs/models/gpt-6.1-terra
- Added to Codex CLI model catalogs in CLI 0.165.0 (October 27, 2026). VERIFIED-PRIMARY
  - https://learn.chatgpt.com/docs/changelog

**API pricing and specs**
- $1.00 per 1M input tokens, $0.05 cached input, $5.00 output. Prompts over 272K input tokens cost 2x input and 1.5x output for the whole request. VERIFIED-PRIMARY
  - https://developers.openai.com/api/docs/models/gpt-6.1-terra
- Context window 1,050,000 tokens (922,000 max input), 128,000 max output, knowledge cutoff June 1, 2026, reasoning effort none/low/medium (default)/high/xhigh/max, `computer_use` tool supported via the Responses API. VERIFIED-PRIMARY
  - https://developers.openai.com/api/docs/models/gpt-6.1-terra
- For comparison: GPT-5.6 Terra is $2 input / $0.20 cached / $12 output. GPT-6.1 Sol is $2 / $0.10 / $10. VERIFIED-PRIMARY
  - https://developers.openai.com/api/docs/models/gpt-5.6-terra
  - https://developers.openai.com/api/docs/models/gpt-6.1-sol
- OpenAI says standard API prices are "50% lower" than GPT-5.6 Terra and GPT-6.1 Sol. Our math from the price pages: input is exactly half of both, output is half of Sol and about 58% below GPT-5.6 Terra. So "about half the price" is accurate. CORROBORATED-SECONDARY (claim), VERIFIED-PRIMARY (math)

**OpenAI's own benchmark claims (vendor figures, not independently verified)**
- Internal error-inducing prompts: error rate at low reasoning effort 16.7%, down from 53.6% for GPT-5.6 Terra. At max effort, 4.3%. OpenAI's own figures. CORROBORATED-SECONDARY
  - https://openai.com/index/introducing-gpt-6-1-terra/ (search excerpt)
  - https://9to5mac.com/2026/10/26/openai-upgrades-chatgpt-and-codex-with-new-gpt-6-1-terra-model/
- Terminal-Bench 4.0 (coding) at max effort: 50.3% of tasks vs 21.5% published for GPT-5.6 Terra. OpenAI's own figures. CORROBORATED-SECONDARY
  - https://www.bleepingcomputer.com/news/artificial-intelligence/openai-launches-gpt-61-terra-with-3x-faster-ai-agents-50-percent-lower-pricing/
  - https://www.helpnetsecurity.com/2026/10/27/gpt-6-1-terra-released/
- Agents' Last Exam: 15 points higher than GPT-5.6 Terra at medium effort at about one-third the cost, and on par with GPT-6 Astra at one-tenth the price per token. OpenAI's own figures. CORROBORATED-SECONDARY
  - https://www.bleepingcomputer.com/news/artificial-intelligence/openai-launches-gpt-61-terra-with-3x-faster-ai-agents-50-percent-lower-pricing/
  - https://community.openai.com/t/gpt-6-1-terra-delivering-fast-and-capable-computer-use-at-a-lower-price/1409900
- Speed: finishes tasks "over 3x faster on average" than GPT-6 Astra and GPT-6.1 Sol. OpenAI's own figures. CORROBORATED-SECONDARY (same sources)
- No OSWorld score appeared in any source we could read. Do not cite one.
- OpenAI still recommends GPT-6.1 Sol or GPT-6 Astra for the hardest coding and in-depth research. CORROBORATED-SECONDARY
  - https://community.openai.com/t/gpt-6-1-terra-delivering-fast-and-capable-computer-use-at-a-lower-price/1409900

**Preparedness classification**
- OpenAI treats GPT-6.1 Terra as "Critical in cybersecurity and High for Biological and Chemical capability," and below High on AI Self-Improvement. VERIFIED-PRIMARY
  - https://deploymentsafety.openai.com/gpt-6-1-terra/addendum-to-gpt-6-astra-system-card-gpt-6.1-terra
- Safeguards: same stack as GPT-6.1 Sol and GPT-6 Astra, plus Trusted Access for Cyber. OpenAI leadership judged them sufficient for launch. VERIFIED-PRIMARY (same URL)
- Prompt injection: on direct instruction-hierarchy attacks Terra "performs similarly" to Astra and Sol, which OpenAI says are saturated at 99.99% (no Terra-specific number given). Indirect injection called "substantially robust" but numbers are only in a chart. In an internal deployment simulation, inbound prompt-injection flags were HIGHER for Terra than for Sol and Astra. VERIFIED-PRIMARY (same URL)

**What it replaced**
- Direct successor to GPT-5.6 Terra ("a significant step up"). CORROBORATED-SECONDARY (OpenAI developer forum, Announcements category, author role unverified, plus 9to5Mac).
- NOT a retirement: the GPT-5.6 Terra API page shows no deprecation notice as of today. Say "succeeds," not "retires." VERIFIED-PRIMARY
  - https://developers.openai.com/api/docs/models/gpt-5.6-terra

**GPT-6.1 family context**
- GPT-6.1 Sol launched September 29, 2026 at OpenAI DevDay, in ChatGPT Work and Codex for Plus, Pro, Business, Enterprise, and Edu, not in Chat. OpenAI says it nearly matches GPT-6 Astra. CORROBORATED-SECONDARY
  - https://techcrunch.com/2026/09/29/openai-launches-gpt-6-1-sol-says-it-nearly-matches-gpt-6-astra-and-costs-less/
- CONFLICT: Gizmodo Japan dates the keynote September 30 (time zone), one aggregator says October 1. Use September 29.
- GPT-6.1 Sol API: $2 / $0.10 cached / $10 output, knowledge cutoff April 30, 2026. VERIFIED-PRIMARY
  - https://developers.openai.com/api/docs/models/gpt-6.1-sol
- GPT-6.1 Sol became the default model in the Codex CLI catalog (CLI 0.161.0, October 7). "GPT-6.1 Sol Ultrafast" added October 8 for Pro $500 and eligible Enterprise/Edu. VERIFIED-PRIMARY
  - https://learn.chatgpt.com/docs/changelog
- OpenAI did not ship GPT-6.1 Astra. The Wall Street Journal (via TechCrunch and The Register) reported it was held back over safety concerns. CORROBORATED-SECONDARY
  - https://techcrunch.com/2026/09/29/openai-launches-gpt-6-1-sol-says-it-nearly-matches-gpt-6-astra-and-costs-less/
  - https://www.theregister.com/ai-and-ml/2026/09/29/openai-benches-gpt-61-astra-for-overstepping-the-mark/5299743

**"ChatGPT 6.1"**
- No OpenAI source uses "ChatGPT 6.1." The product is ChatGPT (with Chat, Work and Codex modes). The models are GPT-6.1 Sol and GPT-6.1 Terra. There is no model called plain "GPT-6.1." VERIFIED-PRIMARY (by absence across changelog, model docs, safety hub)
- "ChatGPT Work" IS a real OpenAI product name. OpenAI's pricing page and changelog both use it ("ChatGPT Work and Codex are included in your ChatGPT ... plan"). VERIFIED-PRIMARY
  - https://learn.chatgpt.com/docs/pricing

**Reception (quotes for color)**
- The Register: "budget-priced mid-tier," "not a bombshell," rivals pricier models on some tasks at a tenth of Astra's API price. CORROBORATED-SECONDARY
  - https://www.theregister.com/ai-and-ml/2026/10/26/openai-rolls-out-budget-priced-mid-tier-gpt-61-terra/5305574
- Decrypt headline (reception color only, outside the preferred outlet list): "Half-Good AI Model at Half the Price." CORROBORATED-SECONDARY
  - https://decrypt.co/381883/openai-launches-gpt-6-1-terra-half-good-half-price

---

## 2. OpenAI Codex (October 2026)

**What it is today**
- Codex is OpenAI's agent for code and, increasingly, general work. Surfaces listed in OpenAI's docs: ChatGPT desktop app (Mac, Windows, Linux pages), Codex CLI, Codex IDE extension, ChatGPT web and Codex Cloud, ChatGPT mobile, code review, and integrations with GitHub, Slack, GitLab (beta) and Linear, plus a GitHub Action. VERIFIED-PRIMARY
  - https://learn.chatgpt.com/docs
- Capabilities listed include Browser, Computer use, a Browser extension, and "Work with files." VERIFIED-PRIMARY (same URL)
- The ChatGPT desktop app combines Chat, Work and Codex. This launched alongside ChatGPT Work on July 9, 2026. CORROBORATED-SECONDARY
  - https://www.bnnbloomberg.ca/business/artificial-intelligence/2026/07/09/openai-launches-chatgpt-work/

**Plans and pricing**
- "ChatGPT Work and Codex are included in your ChatGPT Free, Go, Plus, Pro, Business, Edu, or Enterprise plan." VERIFIED-PRIMARY
  - https://learn.chatgpt.com/docs/pricing
- Listed prices (USD): Free $0, Go $8/mo, Plus $20/mo, Pro "at $100, $200, or $500" per month, Business $20/user/mo annual (2+ users) or $25 monthly, Enterprise/Edu contact sales. API key use is pay-as-you-go at API rates and excludes cloud features like GitHub code review and Slack. VERIFIED-PRIMARY (same URL)
- Pro plans "currently have no five-hour limit." Plus and Business can extend usage with ChatGPT credits. VERIFIED-PRIMARY (same URL)

**Recent changes (dates from OpenAI's changelog)**
- 2026-10-06: Expanded OpenAI and Atlassian partnership. Atlassian launched an extension bringing Jira work items, Confluence content and people into ChatGPT and Codex prompts. OpenAI says 3,000+ Atlassian developers use Codex. UNCONFIRMED (openai.com page blocked, seen only via a Somali-language search excerpt and Neoteo). Not in the Codex changelog.
  - https://openai.com/so-DJ/index/atlassian-partnership/
  - https://www.neoteo.com/en/openai-and-atlassian-expand-their-ai-partnership
- 2026-10-07: CLI 0.161.0 makes GPT-6.1 Sol the default model. VERIFIED-PRIMARY
- 2026-10-08: GPT-6.1 Sol Ultrafast in Codex and ChatGPT Work (Pro $500, eligible Enterprise/Edu, off by default for Enterprise). VERIFIED-PRIMARY
- 2026-10-09: Composer predictions (beta) in the Codex desktop app. Suggests a follow-up prompt, Tab accepts it as an editable draft, never auto-sends. Beta for users 18+ on personal ChatGPT Pro plans in supported regions. VERIFIED-PRIMARY
- 2026-10-14: GPT-5.5 retired in Codex for ChatGPT sign-in at noon PDT (19:00 UTC). API-key sessions unaffected. Users pointed to GPT-6.1 Sol. VERIFIED-PRIMARY
  - https://learn.chatgpt.com/docs/pricing (also states the date)
- 2026-10-15: CLI 0.163.0. VERIFIED-PRIMARY
- CLI 0.164.0: reusable prompts in /presets, inline /model and /permissions arguments, enterprise MCP auth, Bedrock setup wizard on by default. VERIFIED-PRIMARY
  - CONFLICT on date: OpenAI's changelog says 2026-10-23. GitHub shows the release created 2026-10-23 03:15 UTC, which is the evening of October 22 Pacific. Both are defensible. Use "October 22-23" or "the week of October 19."
  - https://github.com/openai/codex/releases/tag/rust-v0.164.0
- 2026-10-26: GPT-6.1 Terra in Work and Codex. VERIFIED-PRIMARY
- 2026-10-27: CLI 0.165.0 adds GPT-6.1 Terra to model catalogs and a built-in Google Cloud Vertex AI provider. GitHub publish time 2026-10-27 20:09 UTC. VERIFIED-PRIMARY
- All entries above: https://learn.chatgpt.com/docs/changelog (redirect target of developers.openai.com/codex/changelog)

**Non-developer use**
- OpenAI's docs push general work: a "Do anything" starting point, "Work with files," Sites, ChatGPT Work, and "Example workflows and tasks teams can take on with ChatGPT or Codex." VERIFIED-PRIMARY
  - https://learn.chatgpt.com/docs
- ChatGPT Work (July 9, 2026) is an agent mode inside ChatGPT that produces documents, spreadsheets, presentations, reports and websites from your apps and files. It launched for Pro, Enterprise and Edu, then Plus and Business over following days. CORROBORATED-SECONDARY
  - https://www.bnnbloomberg.ca/business/artificial-intelligence/2026/07/09/openai-launches-chatgpt-work/
- "5 million weekly Codex users, 1 million+ outside software development" (attributed to OpenAI at the Work launch). UNCONFIRMED (search summary only, not on a page we read). Do not use.

**Computer use inside Codex**
- "With Computer Use, ChatGPT can see and operate graphical user interfaces on macOS or Windows." Available in the ChatGPT desktop app with ChatGPT Work and Codex, in supported regions. Asks permission per app ("Always allow" option), may ask before sensitive actions, admins can restrict apps. On Windows the target app must stay visible and Computer Use takes over foreground input. VERIFIED-PRIMARY
  - https://learn.chatgpt.com/codex/computer-use
- The page warns "web pages can contain malicious or misleading content" and advises narrow tasks, staying present for sensitive flows, and avoiding secrets. It gives no launch date. VERIFIED-PRIMARY (same URL)

---

## 3. Computer use: state of play, October 2026

**OpenAI**
- Computer use now lives inside the ChatGPT desktop app (Work and Codex) on Mac and Windows, and in the API as the `computer_use` tool (Responses API) for GPT-6.1 Terra and GPT-6.1 Sol. VERIFIED-PRIMARY
  - https://learn.chatgpt.com/codex/computer-use
  - https://developers.openai.com/api/docs/models/gpt-6.1-terra
- GPT-6.1 Terra is OpenAI's cheaper model aimed squarely at computer use (forum post title: "delivering fast and capable computer use at a lower price"). CORROBORATED-SECONDARY (OpenAI developer forum, Announcements category, author role unverified). OpenAI's changelog also describes Terra as pairing image understanding with "precise computer use" (VERIFIED-PRIMARY, https://learn.chatgpt.com/docs/changelog).
  - https://community.openai.com/t/gpt-6-1-terra-delivering-fast-and-capable-computer-use-at-a-lower-price/1409900
- Operator (Jan 2025) was reportedly folded into ChatGPT "agent mode" in mid-2025. UNCONFIRMED (search summaries only). Its 2026 status relative to ChatGPT Work is also UNCONFIRMED. Sources conflict on the shutdown date (July vs August 31, 2025). Do not mention Operator as a current product.

**Anthropic (Claude)**
- March 23, 2026: computer use launched as a research preview in Claude Cowork and Claude Code for Pro and Max. Claude tries connectors first, then "directly control[s] your browser, mouse, keyboard, and screen." Asks permission before acting and before new apps. Desktop app must be open and the computer awake. VERIFIED-PRIMARY
  - https://claude.com/blog/dispatch-and-computer-use
  - https://support.claude.com/en/articles/12138966-release-notes
- The blog now says "Computer use is supported on macOS and Windows." CONFLICT on when Windows arrived: Anthropic's release notes have no separate Windows computer-use entry, secondary sources say April 3, 2026 or September 3, 2026. Say "available on Mac and Windows today" and avoid a Windows date.
- Cowork itself: research preview January 12, 2026 (Max, macOS), Pro January 16, generally available on macOS and Windows April 9, 2026, web and mobile July 7, 2026. VERIFIED-PRIMARY
  - https://support.claude.com/en/articles/12138966-release-notes
- Claude in Chrome (browser extension): beta for all paid plans including Pro, Team and Enterprise since December 18, 2025. VERIFIED-PRIMARY (same URL)

**Google**
- Gemini 2.5 Computer Use model released to developers via the Gemini API in October 2025. UNCONFIRMED (Seeking Alpha only, blog.google not read)
  - https://seekingalpha.com/news/4502492-googles-gemini-25-computer-use-model-powers-ai-agents-to-interact-with-uis
- June 24, 2026: computer use reportedly built into Gemini 3.5 Flash. UNCONFIRMED (aggregator summary of Forbes). Not verified on blog.google. Leave Google out or keep it to one hedged line.

**Security: prompt injection (sourced numbers)**
- Plain-English definition: hidden instructions on a web page, email or file that trick the AI into doing something you did not ask for.
- Anthropic, Claude in Chrome pilot (August 2025). CONFLICT: blog dated August 25, 2025, release notes say August 26, 2025. 123 test cases across 29 attack scenarios. Attack success 23.6% without mitigations, 11.2% with them. Browser-specific attack set dropped from 35.7% to 0%. Anthropic's own figures. VERIFIED-PRIMARY
  - https://claude.com/blog/claude-for-chrome
- Anthropic, Claude Opus 4.8 system card (May 28, 2026): browser attack success 31.5% per attempt without safeguards across 129 environments, 0.5% with safeguards. Coding 7.03% without, 2.09% with. Anthropic's own figures. CORROBORATED-SECONDARY (VentureBeat reading of Table 5.2.2.4.A, p.81)
  - https://venturebeat.com/security/anthropic-browser-agent-hijacked-31-percent-before-safeguards-engaged
  - https://www.anthropic.com/claude-opus-4-8-system-card
  - CONFLICT: ThreatCluster says about 1% with safeguards, not 0.5%.
- Anthropic, Claude Opus 5 system card (July 24, 2026): Gray Swan indirect prompt injection 2.0% within 15 attempts (Opus 4.8: 5.5%), 0.2% single attempt. UNCONFIRMED (secondary only, the PDF was too large to read and the Opus 5 announcement post gives no injection numbers).
  - https://www.anthropic.com/news/claude-opus-5 (checked, no injection figures)
  - https://letsdatascience.com/news/claude-opus-5-posts-2-indirect-prompt-injection-rate-in-anth-3042f0ca
- Cloud Security Alliance research note (September 8, 2026) reports a working attack chain against Claude Code auto mode on Opus 5 with 60 to 80% success in repeated trials. UNCONFIRMED (seen only in search summary)
  - https://labs.cloudsecurityalliance.org/wp-content/uploads/2026/09/CSA_research_note_claude_code_automode_prompt_injection_20260908-csa-styled.pdf
- OpenAI, GPT-6.1 Terra: on direct attacks it "performs similarly" to Sol and Astra (which are saturated at 99.99%), indirect described as "substantially robust" with no number in text, and more inbound injection flags than Sol and Astra in an internal simulation. OpenAI's own figures. VERIFIED-PRIMARY
  - https://deploymentsafety.openai.com/gpt-6-1-terra/addendum-to-gpt-6-astra-system-card-gpt-6.1-terra
- Vendors measure this differently (OpenAI publishes robustness scores, Anthropic publishes attack success rates by surface), so cross-vendor comparisons are not apples to apples. CORROBORATED-SECONDARY
  - https://venturebeat.com/security/anthropic-browser-agent-hijacked-31-percent-before-safeguards-engaged

---

## Safe to say / don't say (non-technical small business audience)

**Safe to say**
- OpenAI released GPT-6.1 Terra on October 26, 2026. It is the mid-priced model in the GPT-6.1 family, built for everyday office work and for operating apps on your computer.
- It is available inside ChatGPT's Work mode and Codex on paid plans, not in regular chat.
- For developers it costs about half what the previous Terra cost ($1 in, $5 out per million tokens).
- OpenAI says it is much more accurate and faster than the last version. Always frame benchmark numbers as "OpenAI says" or "according to OpenAI's own testing."
- OpenAI itself rates the model "Critical" for cybersecurity capability under its Preparedness Framework, and launched it with the same safeguards as its larger GPT-6 models plus a vetted-access program for cyber work.
- Codex is no longer just for programmers. It runs in the ChatGPT desktop app, a command line tool, code editors and the cloud, and is included in every ChatGPT plan from Free up.
- Both OpenAI (ChatGPT desktop app) and Anthropic (Claude Cowork and Claude Code) can now click, type and navigate apps on Mac and Windows, with permission prompts.
- Prompt injection is a real, measured risk. In August 2025, Anthropic's own tests found attacks worked 23.6% of the time on its early Chrome browser agent before fixes, and 11.2% after. Vendors report big improvements since, but those newer numbers come from their own testing.
- Start agents on low-risk tasks, keep a human approving anything that sends money, emails customers or touches passwords.

**Don't say**
- "ChatGPT 6.1" or "GPT-6.1" as a single model. Say GPT-6.1 Terra or GPT-6.1 Sol.
- That GPT-5.6 Terra was retired or shut off. It was succeeded, not retired.
- That Terra is in regular ChatGPT chat, or on the Free plan.
- Any OSWorld score for Terra. None was published in what we could read.
- Benchmark numbers as independent facts. They are OpenAI's own figures.
- That prompt injection is "solved," or quote the 0% or 0.5% figures without "with safeguards, in Anthropic's own testing."
- A specific date for Claude computer use arriving on Windows.
- Operator as a current product, or Google's 2026 computer-use claims, until verified on blog.google.
- The "5 million weekly Codex users" stat. We could not trace it to a page.
- The Atlassian partnership details, unless re-checked on openai.com or atlassian.com first.
