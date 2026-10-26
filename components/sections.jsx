'use client';

// Non-terminal content sections + scroll/reveal helpers.

import * as React from 'react';
import { useVibe } from './vibe';

// reveal-on-scroll — uses data-in (not className) because React's className prop
// is replaced on every render, which would wipe a classList.add('in') on parent
// re-render. data-* attributes survive.
export function useReveal(ref) {
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    document.body.setAttribute('data-reveal-ready', '');
    const targets = Array.from(el.querySelectorAll('.reveal'));
    const isInView = (n) => {
      const r = n.getBoundingClientRect();
      return r.top < window.innerHeight + 80 && r.bottom > -80;
    };
    const mark = (n) => n.setAttribute('data-in', '');
    targets.forEach((n) => { if (isInView(n)) mark(n); });
    const pending = () => targets.filter((n) => !n.hasAttribute('data-in'));
    let io;
    try {
      io = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          mark(e.target);
          io.unobserve(e.target);
        }
      }), { threshold: 0.05, rootMargin: '0px 0px -10% 0px' });
      pending().forEach((n) => io.observe(n));
    } catch (_) { /* no IO → fail open */ }
    const onScroll = () => pending().forEach((n) => { if (isInView(n)) mark(n); });
    window.addEventListener('scroll', onScroll, { passive: true });
    const safety = setTimeout(() => targets.forEach(mark), 2400);
    return () => {
      io?.disconnect();
      window.removeEventListener('scroll', onScroll);
      clearTimeout(safety);
    };
  }, [ref]);
}

export function Counter({ to, suffix = '', prefix = '', dur = 1400 }) {
  const [v, setV] = React.useState(0);
  const ref = React.useRef(null);
  const seen = React.useRef(false);
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !seen.current) {
          seen.current = true;
          const t0 = performance.now();
          const step = (t) => {
            const p = Math.min(1, (t - t0) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setV(Math.round(to * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, dur]);
  return <span ref={ref}>{prefix}{v.toLocaleString()}{suffix}</span>;
}

export function SectionHead({ num, sigil, title, meta, sectionId }) {
  const { flavor } = useVibe();
  const override = sectionId && flavor?.sectionMetas?.[sectionId];
  const displayMeta = override || meta;
  return (
    <div className="section-head">
      <span className="sigil">{sigil}</span>
      <h2>{title}</h2>
      <span className="num">§ {num}</span>
      {displayMeta && (
        <span className={'meta' + (override ? ' meta-vibe' : '')}>
          {displayMeta}
        </span>
      )}
    </div>
  );
}

export function OriginStory() {
  const wrapRef = React.useRef(null);
  useReveal(wrapRef);
  const { flavor } = useVibe();
  const tick = flavor?.storyTick || '2019 → 2026';
  const stampSuffix = (i) => flavor?.storyStamps?.[i] || '';
  return (
    <section className="section" id="story" data-screen-label="story" ref={wrapRef}>
      <SectionHead sectionId="story" num="01" sigil="$ cat" title="story.txt" meta="origin · 2019—now" />
      <div className="story">
        <div className="story-tick">
          <div className="yr reveal">{tick}</div>
        </div>
        <div>
          <div className="story-block reveal">
            <div className="pin" />
            <div className="stamp">2019 · seattle <span className="stamp-vibe">{stampSuffix(0)}</span></div>
            <h3>before any of this, a <em>code-day badge</em>.</h3>
            <p>
              i’m 16. a friend drags me to a hackathon. we ship a mobile app
              that connects orphanages with foster parents. it wins <b>Best in
              Show at Code Day Seattle 2019</b>. months later i place <b>top-15
              nationally</b> in mobile app development.
            </p>
            <p>
              i learn the lesson that will run my life for the next decade:
              <em> the gap between an idea and a working thing in someone’s
              hands is much smaller than people think.</em>
            </p>
          </div>

          <div className="story-block reveal">
            <div className="pin" />
            <div className="stamp">march 2020 · the world goes inside <span className="stamp-vibe">{stampSuffix(1)}</span></div>
            <h3>COVID hits. the café down the block has a phone but <em>no website</em>.</h3>
            <p>
              the world goes online overnight. my city’s small businesses
              do not. brick-and-mortar shops that had never typed
              “domain registrar” into a search bar suddenly need an
              internet presence to survive.
            </p>
            <div className="quote">
              “i’ll build you a site. free. you keep the customers.”
            </div>
            <p>
              i start cold-calling. cafés. salons. a yoga studio. nobody knows
              who i am. i don’t have an agency, a team, or a clue —
              just a laptop, a design eye, and a tolerance for getting hung
              up on. one yes is all i need.
            </p>
          </div>

          <div className="story-block reveal">
            <div className="pin" />
            <div className="stamp">summer 2020 · the agency <span className="stamp-vibe">{stampSuffix(2)}</span></div>
            <h3>one yes turns into <em>JoDi Services</em>.</h3>
            <p>
              i’m 17, doing 1am customer support calls between math
              homework. i write copy, ship websites, debug payment flows,
              learn what “net-30” means. by month six i’ve
              shipped a dozen sites and learned how to talk like a business
              owner before i’ve ever had a business card.
            </p>
            <p>
              then bigger fish bite: <b>COAR</b>, a political-risk consultancy
              working in conflict-affected regions. a luxury architecture firm
              designing flagship spaces for <b>Apple, Louis Vuitton, and
              Balenciaga</b>. i’m a teenager from Seattle running invoices
              to a firm with Apple as a client. it doesn’t feel real, so
              i just keep shipping.
            </p>
            <div className="story-stats">
              <div>
                <div className="n"><Counter to={25} suffix="+" /></div>
                <div className="l">projects shipped</div>
              </div>
              <div>
                <div className="n"><Counter to={2} /> yrs</div>
                <div className="l">running solo</div>
              </div>
              <div>
                <div className="n">0 → 1</div>
                <div className="l">first real business</div>
              </div>
            </div>
          </div>

          <div className="story-block reveal">
            <div className="pin" />
            <div className="stamp">2021 → 2024 · the apprenticeships <span className="stamp-vibe">{stampSuffix(3)}</span></div>
            <h3>i collect the <em>hard skills</em> on purpose.</h3>
            <p>
              i go to <b>UW for computer science</b>, but i don’t stop
              building. i intern at <b>Chewy</b> (300% load-speed wins on a
              site serving 20M customers), at <b>Tesla</b> (rebuild the solar
              configurator; ship a national installer-finder used in 25+
              markets), then land at <b>AWS</b> shipping features on
              frontier-AI safety systems and quietly building an autonomous
              engineering agent that 25+ engineers across 3 AWS teams now use
              to ship faster.
            </p>
            <p>
              i wanted to know what “good” looked like across the
              spectrum: 10-person startup, 5-person product team, 5,000-person
              org. i now know.
            </p>
          </div>

          <div className="story-block reveal">
            <div className="pin" />
            <div className="stamp">today · aws bedrock · responsible ai <span className="stamp-vibe">{stampSuffix(4)}</span></div>
            <h3>i’ve been the <em>customer’s engineer</em> at frontier AI.</h3>
            <p>
              the role on paper says “software engineer.” the role in
              practice has been the closest thing AWS has to a
              <em> forward-deployed engineer</em>. for two-plus years at
              <b> Bedrock Guardrails</b> i’ve been the engineer in the room
              with <b>50+ enterprise customers</b> — day-0 conversations
              about what Responsible AI even means for their product, design
              sessions to fit guardrails into their production systems,
              hands-on integration with their engineers, and ongoing
              point-of-contact long after launch. customers like a top US
              investment bank, a leading market-data &amp; financial-information
              company, a global asset manager, a 100M-user consumer fitness
              platform, and regulated enterprises.
            </p>
            <p>
              my most recent launch is a <b>new public API — a guardrail
              for AI agents</b>. i owned it end-to-end: scoping, design partners,
              cross-team alignment with science, PMs, security, and a half-dozen
              adjacent service teams, and the launch. earlier, i co-led the
              <b> Standard Tier</b> launch with two other engineers + research +
              product (+30% accuracy, +25% GPU utilization via cross-region
              inference, 60+ languages), and helped design + build the framework
              that onboards new foundation models so customers can use
              guardrails with them on Bedrock — cutting onboarding from
              <b>17 days down to 1</b> and enabling <b>40+ model launches at
              re:Invent</b>.
            </p>
            <p>
              on the side i built <b>Contour</b>, an autonomous engineering
              agent now used by <b>25+ engineers across 3 AWS teams</b>
              — ~25 hours of work a week saved per user. it started as
              a personal itch and turned into shared infrastructure.
            </p>
            <p>
              but i miss the part where you cold-call a café. the part where
              there’s no playbook and no headcount, just a customer and
              a problem and you. i’m looking for that again —
              as a <em>forward-deployed engineer</em> or <em>technical
              co-founder</em>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const COMMITS = [
  {
    hash: 'a7f2cd1', ref: 'HEAD → main', refMuted: false, head: true,
    msg: 'feat(bedrock): launched a new API — guardrails for AI agents',
    author: 'aws bedrock · responsible ai', when: 'jun 2023 → present',
    where: 'Seattle, WA',
    body: [
      'I’ve spent two-plus years at **Bedrock Guardrails** where the role practically functioned like an "FDE" — though my actual title is Software Engineer II. I’ve been the engineer in the room with **50+ enterprise customers** — day-0 scoping conversations on what Responsible AI even means for their product, design sessions to fit guardrails into their production systems, hands-on integration support with their engineers, and ongoing point-of-contact for multiple enterprises post-launch. Customers like Fortune-100 financial institutions, a Fortune-50 consumer platform, and other heavily-regulated enterprises.',
      'My most recent launch is a **new public API on Bedrock Guardrails — a guardrail for AI agents**. I owned it end-to-end: scoping, design partners, cross-team alignment with science / PMs / security / adjacent service teams, and the launch.',
      'Earlier, I co-led the **Bedrock Guardrails Standard Tier** launch alongside two other engineers, in partnership with research and product — 30%+ accuracy gains, 25% higher GPU utilization via cross-region inference, 60+ languages — unlocking massive improvements for customers. I also drove part of the design + implementation of a **model-agnostic integration framework** for Bedrock Guardrails — the system that onboards a new foundation model so customers can use guardrails with it on Bedrock — which cut onboarding from 17 days → 1 day and enabled 40+ model launches at re:Invent.',
      'On the side I built **Contour**, an autonomous engineering agent now used by **25+ engineers across 3 AWS teams** — saving ~25 hours of work a week per user. Started as my own itch, turned into shared infrastructure.',
    ],
    bullets: [
      '**50+ enterprise customers** worked with end-to-end — Fortune-100 financial institutions, Fortune-50 consumer apps, regulated enterprises',
      'launched a **0→1 public API**: a new guardrail for AI agents',
      'co-led **Bedrock Guardrails Standard Tier** w/ 2 engineers + research + product: +30% accuracy, +25% GPU utilization (cross-region inference), 60+ languages',
      'drove part of the **model-agnostic integration framework** for Bedrock Guardrails: foundation-model onboarding 17 days → 1 day; 40+ launches at re:Invent',
      're-architected stream buffering + evaluation → **67% faster time-to-first-token** with equivalent accuracy',
      'tier-aware admission control with Redis + Lua → **15% higher availability** under burst load',
      'built **Contour** — autonomous agent used by 25+ engineers across 3 AWS teams; 85% root-cause accuracy on triage',
    ],
    stack: ['python', 'typescript', 'aws bedrock', 'responsible ai', 'api design', 'customer dev', 'distributed systems'],
  },
  {
    hash: '4e09a3b', ref: 'tag: tesla-energy', refMuted: true,
    msg: 'feat(tesla): rebuild energy configurator + ship installer finder',
    author: 'tesla', authorHref: 'https://www.tesla.com/energy', when: 'jan 2023 → jun 2023',
    where: 'Palo Alto, CA',
    body: [
      'Rebuilt core flows of the **Energy Product Configurator** — the tool customers use to design and buy solar panels and Powerwalls — in React/Next/Node/C# for 60,000+ weekly users.',
      'Midway through, I owned end-to-end development of a new **certified-installer finder** web app now live in 25+ markets, used by 20,000+ people a week.',
      'Got feedback I was performing at a mid-level engineer standard six months in. Tesla moved fast, and so did I.',
    ],
    bullets: [
      '60k+ weekly users on the configurator I rebuilt',
      '20k+ weekly users on the installer-finder I owned end-to-end',
      'shipped mobile features in React Native + Node for the energy fulfillment journey',
    ],
    stack: ['react', 'next.js', 'react native', 'node', 'c#', 'sql'],
  },
  {
    hash: 'c1f72a0', ref: '', refMuted: true,
    msg: 'feat(uw): lead engineer @ interACT Lab',
    author: 'university of washington', when: 'apr 2022 → jun 2024',
    where: 'Seattle, WA',
    body: [
      'Joined as a research assistant; stayed two years and became lead engineer.',
      'Led the international + Spanish-language rollout of **Social Media Test Drive (SMTD)**, an educational platform helping adolescents learn how to use social media safely. Reached classrooms around the world.',
      'Automated an anonymized data pipeline (Java/MongoDB) and built ML analysis (PyTorch) so researchers could see how kids were actually using the platform.',
    ],
    bullets: [
      '500k+ visitors on the platform I helped internationalize',
      'custom PyTorch analysis surfacing engagement patterns researchers couldn’t see manually',
    ],
    stack: ['javascript', 'pytorch', 'aws', 'd3.js', 'mongodb', 'java'],
  },
  {
    hash: '38bd5e9', ref: '', refMuted: true,
    msg: 'feat(chewy): cache strategy → 300% load-speed win',
    author: 'chewy', authorHref: 'https://www.chewy.com/', when: 'jun 2022 → aug 2022',
    where: 'Boston, MA',
    body: [
      'Joined a fast-moving team supporting tens of millions of customers. Worked on the frontend perf stack — caching strategies in React/Next that improved micro-frontend load speeds by **300%**.',
      'Also tracked down and patched a backend bug quietly affecting 300+ internal users a week (Node, Jenkins, Docker, Terraform).',
    ],
    bullets: [
      'first real exposure to scale: 20M+ users, tight feedback loops, production ownership',
    ],
    stack: ['react', 'next.js', 'node', 'docker', 'terraform', 'jenkins'],
  },
  {
    hash: '7b2810c', ref: '', refMuted: true,
    msg: 'feat(codelabs): bias-detection model + opposing-news app',
    author: 'codelabs (microsoft mentor)', when: 'jun 2020 → aug 2020',
    where: 'remote',
    body: [
      'Eight weeks. Four high-schoolers. A Microsoft mentor. We shipped an Android app that surfaced opposing news perspectives so users could see both sides of a headline.',
      'I owned both frontend (Java/XML) and a TensorFlow bias-detection model that hit ~80% accuracy. First time I shipped with a team. Learned how to take a backseat when it made the product better.',
    ],
    bullets: [],
    stack: ['java', 'android', 'tensorflow', 'python'],
  },
  {
    hash: 'b0a1d24', ref: 'tag: founder', refMuted: false,
    msg: 'init(jodi-services): cold-call → digital agency → global clients',
    author: 'founder · jodi services', when: 'apr 2020 → may 2022',
    where: 'Seattle, WA',
    body: [
      'Started during the early days of COVID, when brick-and-mortar shops scrambled to stay afloat. No team, no experience — just a laptop and an eye for design.',
      'Cold-called local cafés and salons. Built sites at 1am. Picked up momentum and eventually worked with **COAR** (political-risk consultancy in conflict regions) and a **luxury architecture firm** designing flagship spaces for Apple, Louis Vuitton, and Balenciaga.',
      'My first startup. I just didn’t know to call it that yet.',
    ],
    bullets: [
      '25+ digital transformation projects shipped',
      'built an events recommendation system (PyTorch, DynamoDB) at 80% accuracy',
      'managed 10+ React/React Native apps with 35% better engagement',
    ],
    stack: ['react', 'react native', 'node', 'python', 'aws', 'gcp'],
  },
];

export function Experience() {
  const [open, setOpen] = React.useState({ 0: true });
  const wrapRef = React.useRef(null);
  useReveal(wrapRef);
  const { flavor } = useVibe();
  return (
    <section className="section" id="experience" data-screen-label="experience" ref={wrapRef}>
      <SectionHead sectionId="experience" num="02" sigil="$ git log" title="experience.log" meta="--oneline --graph" />
      <div className="gitlog">
        {COMMITS.map((c, i) => {
          const refLabel = flavor?.commitRefs?.[c.hash] || c.ref;
          const refMuted = c.refMuted && !flavor?.commitRefs?.[c.hash];
          return (
          <div
            key={c.hash}
            className={`commit reveal ${c.head ? 'head' : ''} ${open[i] ? 'open' : ''}`}
            onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
          >
            <div className="graph"><div className="node" /></div>
            <div className="hash">{c.hash}</div>
            <div className="meat">
              <div className="row1">
                <span className="msg">{c.msg}</span>
                {refLabel && <span className={`ref ${refMuted ? 'muted' : ''}`}>{refLabel}</span>}
              </div>
              <div className="row2">
                <b>
                  {c.authorHref
                    ? <a href={c.authorHref} target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()} style={{color:'inherit',textDecoration:'none',borderBottom:'1px dashed var(--line-3)'}}>{c.author} ↗</a>
                    : c.author}
                </b>
                <span className="sep">·</span>
                {c.when}
                <span className="sep">·</span>
                {c.where}
              </div>
              <div className="body">
                <div className="body-inner-wrap">
                  <div className="body-inner">
                    {c.body.map((p, j) => (
                      <p key={j} dangerouslySetInnerHTML={{ __html: p.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>') }} />
                    ))}
                    {c.stack.length > 0 && (
                      <div className="stack">
                        {c.stack.map((s) => <span key={s} className="tag">{s}</span>)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          );
        })}
      </div>
    </section>
  );
}
