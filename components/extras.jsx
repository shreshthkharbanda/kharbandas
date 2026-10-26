'use client';

// Career launches, projects, hackathons, what's next, contact, and easter-egg overlays.

import * as React from 'react';
import { SectionHead, useReveal } from './sections';
import { useVibe } from './vibe';
import { EmailLink } from './EmailDialog';

const CAREER = [
  {
    employer: 'AWS Bedrock',
    year: '2025',
    title: 'Guardrails for AI Agents',
    subtitle: 'new public API · most recent ship',
    blurb:
      'A brand-new public API on Bedrock Guardrails — a safety layer specifically for AI agents, so enterprises can deploy them responsibly in production. I owned it end-to-end: scoping, design partners, cross-team alignment with science / PMs / security / adjacent services, and launch.',
    stats: [
      { n: '0→1', l: 'API launched' },
      { n: 'GA', l: 'shipped' },
      { n: 'agents', l: 'the wedge: safe agents in prod' },
    ],
    stack: ['python', 'typescript', 'api design', 'agent safety', 'cross-team'],
    span: true,
  },
  {
    employer: 'AWS Bedrock',
    year: '2024',
    title: 'Bedrock Guardrails — Standard Tier',
    href: 'https://aws.amazon.com/blogs/machine-learning/tailor-responsible-ai-with-new-safeguard-tiers-in-amazon-bedrock-guardrails/',
    subtitle: 'co-led the launch — engineering + research + product',
    blurb:
      'Co-led the Standard Tier launch across Bedrock Guardrails alongside two other engineers, in partnership with research and product — unlocked massive improvements for customers. Per the public launch post: +15% harmful-content filtering recall, +30% recall on prompt-attack detection, +32% recall on denied topics, and 33–49% recall improvement vs. other commonly available solutions. Multilingual support across 14+ commonly used languages with 78%+ recall.',
    stats: [
      { n: '+30%', l: 'recall · prompt attacks' },
      { n: '+32%', l: 'recall · denied topics' },
      { n: '14+', l: 'languages w/ 78%+ recall' },
    ],
    stack: ['ml inference', 'cross-region', 'research × product', 'multilingual'],
  },
  {
    employer: 'AWS Bedrock',
    year: '2024',
    title: 'Model-agnostic integration framework',
    subtitle: 'foundation-model onboarding for Bedrock Guardrails: 17 days → 1',
    blurb:
      'Drove part of the design and implementation of a model-agnostic integration framework for Bedrock Guardrails — the system that onboards a new foundation model so customers can use guardrails with it on Bedrock. Onboarding used to take 17 days; the framework cut it to 1, which unlocked 40+ model launches at re:Invent.',
    stats: [
      { n: '17→1', l: 'days to onboard a new model' },
      { n: '40+', l: 'launches @ re:Invent' },
    ],
    stack: ['platform', 'framework design', 're:invent', 'dev velocity'],
  },
  {
    employer: 'Tesla Energy',
    year: '2023',
    title: 'Certified Installer Finder',
    href: 'https://www.tesla.com/support/certified-installers',
    subtitle: 'national web app — owned end-to-end',
    blurb:
      'Led development of a new web app helping Tesla customers find certified solar / Powerwall installers near them. Owned end-to-end: backend through production launch. Live in 25+ markets, used by 25,000+ people a week.',
    stats: [
      { n: '25K+', l: 'weekly active users' },
      { n: '25+', l: 'markets' },
      { n: 'E2E', l: 'owned backend → launch' },
    ],
    stack: ['react', 'next.js', 'node', 'c#', 'sql'],
  },
  {
    employer: 'Tesla Energy',
    year: '2023',
    title: 'Energy Product Configurator',
    href: 'https://www.tesla.com/energy/design',
    subtitle: 'the tool customers use to design + buy Tesla solar',
    blurb:
      'Rebuilt core flows of the Energy Product Configurator — the customer-facing tool for designing and buying solar panels + Powerwalls — in React / Next / Node / C#. Used by 60,000+ people a week.',
    stats: [
      { n: '60K+', l: 'weekly users' },
      { n: 'core', l: 'flows rebuilt' },
    ],
    stack: ['react', 'next.js', 'node', 'c#'],
  },
  {
    employer: 'Tesla Energy',
    year: '2023',
    title: 'Post-order fulfillment backend',
    subtitle: 'the system that runs after a customer hits buy',
    blurb:
      'Built backend systems that drive the energy post-order fulfillment journey — because buying a solar system is a lot more complex than "add to cart." Also shipped supporting features in the Tesla mobile app via React Native + Node / REST so customers could track their orders end-to-end.',
    stats: [],
    stack: ['node', 'c#', 'rest', 'react native'],
  },
];

export function Career() {
  const wrapRef = React.useRef(null);
  useReveal(wrapRef);
  const { flavor } = useVibe();
  const filePrefix = flavor?.careerFilePrefix || '$ cat';
  const fileSuffix = flavor?.careerFileSuffix || '.md';
  const titlePrefix = flavor?.careerTitlePrefix || '';
  const groups = React.useMemo(() => {
    const out = [];
    const byKey = {};
    for (const item of CAREER) {
      const key = item.employer;
      if (!byKey[key]) {
        byKey[key] = { employer: key, items: [] };
        out.push(byKey[key]);
      }
      byKey[key].items.push(item);
    }
    for (const g of out) {
      const years = g.items.map((i) => i.year).filter(Boolean);
      g.range = years.length > 1
        ? `${years[years.length - 1]} → ${years[0]}`
        : (years[0] || '');
    }
    return out;
  }, []);

  return (
    <section className="section" id="career" data-screen-label="career" ref={wrapRef}>
      <SectionHead sectionId="career" num="03" sigil="$ ls" title="career/launches/" meta={`${CAREER.length} highlights · ${groups.length} roles`} />
      {groups.map((g) => (
        <div key={g.employer} className="career-group reveal">
          <div className="career-group-head">
            <span className="career-group-sigil">@</span>
            <span className="career-group-name">{g.employer}</span>
            {g.range && <span className="career-group-range">· {g.range}</span>}
            <span className="career-group-count">{g.items.length} launch{g.items.length > 1 ? 'es' : ''}</span>
          </div>
          <div className="career-rows">
            {g.items.map((p, i) => (
              <div key={p.title} className={'career-row' + (i === 0 ? ' lead' : '')}>
                <div className="career-row-left">
                  <div className="career-row-meta">
                    <span className="career-row-file">{filePrefix} {titlePrefix}{p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}{fileSuffix}</span>
                    <span className="career-row-year">{p.year}</span>
                  </div>
                  <h3>
                    {p.href
                      ? <a href={p.href} target="_blank" rel="noopener">{p.title} ↗</a>
                      : p.title}
                  </h3>
                  <b className="career-row-sub">{p.subtitle}</b>
                  <p className="career-row-blurb">{p.blurb}</p>
                  <div className="stack">
                    {p.stack.map((s) => <span key={s} className="tag">{s}</span>)}
                  </div>
                </div>
                <div className="career-row-right">
                  {p.stats && p.stats.length > 0 && (
                    <div className="career-row-stats">
                      {p.stats.map((s) => (
                        <div className="stat" key={s.l}>
                          <div className="n">{s.n}</div>
                          <div className="l">{s.l}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  {p.href && (
                    <a className="proj-visit" href={p.href} target="_blank" rel="noopener">
                      <span className="kbd">↗</span>
                      <span>visit {p.href.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

const PROJECTS = [
  {
    file: 'projects/contour.ts',
    title: 'Contour',
    subtitle: 'autonomous engineering agent · built on the side at AWS',
    blurb:
      'A long-running AI agent I built on the side that operates continuously across dev + ops workflows — planning, implementing, reviewing, and investigating with persistent memory and structured code context. Started as a personal itch, now shared infrastructure used by 25+ engineers across 3 AWS teams.',
    stats: [
      { n: '25+', l: 'engineers · 3 AWS teams' },
      { n: '~25h', l: 'per week saved per user' },
      { n: '30→7m', l: 'on-call triage' },
      { n: '85%', l: 'root-cause accuracy' },
    ],
    stack: ['typescript', 'agents', 'aws bedrock', 'persistent memory', 'mcp'],
    span: true,
  },
  {
    file: 'projects/atma.bot',
    title: 'atma.bot',
    href: 'https://atma.bot/',
    subtitle: 'an AI assistant who already knows you — through iMessage',
    blurb:
      'An agentic personal assistant that lives in iMessage. Handles your inbox, calendar, finances. Becomes your knowledge base — text it anything (image, video, link, voice). Suggests actions it can execute when you give permission. Everyone deserves a personal assistant.',
    stack: ['typescript', 'llm agents', 'imessage', 'vector db'],
  },
  {
    file: 'projects/curiosity.c',
    title: 'Curiosity',
    subtitle: 'multi-threaded search engine in C / C++',
    blurb:
      'A from-scratch search engine with dynamic indexing across 10,000+ documents. Multithreading, big-endian handling, and architecture-neutral data marshalling. Cut server response time by 30% via concurrent request handling with Boost and the STL.',
    stack: ['c', 'c++', 'boost', 'multithreading', 'systems'],
  },
];

export function Projects() {
  const wrapRef = React.useRef(null);
  useReveal(wrapRef);
  const { flavor } = useVibe();
  const fileFor = (orig) => flavor?.projectFiles?.[orig] || orig;
  return (
    <section className="section" id="projects" data-screen-label="projects" ref={wrapRef}>
      <SectionHead sectionId="projects" num="04" sigil="$ ls" title="projects/" meta={`${PROJECTS.length} side bets · 2019—now`} />
      <div className="proj-grid">
        {PROJECTS.map((p) => (
          <div key={p.title} className={`proj reveal ${p.span ? 'span-2' : ''}`}>
            <div className="file">
              <span className="accent">$ cat</span>{' '}{fileFor(p.file)}
            </div>
            <h3>
              {p.href
                ? <a href={p.href} target="_blank" rel="noopener">{p.title} ↗</a>
                : p.title}
            </h3>
            <div className="blurb">
              <b style={{color:'var(--fg)'}}>{p.subtitle}</b>
              <div style={{marginTop:8}}>{p.blurb}</div>
            </div>
            {p.stats && p.stats.length > 0 && (
              <div className="stats">
                {p.stats.map((s) => (
                  <div className="stat" key={s.l}>
                    <div className="n">{s.n}</div>
                    <div className="l">{s.l}</div>
                  </div>
                ))}
              </div>
            )}
            <div className="stack">
              {p.stack.map((s) => <span key={s} className="tag">{s}</span>)}
            </div>
            {p.href && (
              <a className="proj-visit" href={p.href} target="_blank" rel="noopener">
                <span className="kbd">↗</span>
                <span>visit {p.href.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

const TROPHIES = [
  {
    award: 'Meta — Best Hack for Social Good',
    title: 'a mentorship app for under-represented students',
    blurb:
      'Built at a UW hackathon. Connected students from under-represented backgrounds with mentors in their target industries who shared their identity. Meta picked us for social good.',
    where: 'UW · Hackathon · 2023',
  },
  {
    award: 'Google — Best Use of Cloud',
    title: 'Together — communities for the identities you carry',
    blurb:
      'Identity is part of us; it’s hard to find communities that speak to who we are. Together connects users to affinity communities and the members in them — chat, schedule meetings, find your people. Google picked it for Best Use of Cloud.',
    where: 'UW · Hackathon · 2022',
  },
  {
    award: 'NeuralHacks — 3rd place',
    title: 'COVID-19 detection through lung X-rays',
    blurb:
      'Trained a model to detect COVID-19 from lung X-rays during the first months of the pandemic. Built it in high school while my world was, like everyone’s, falling sideways.',
    where: 'NeuralHacks · 2020',
  },
  {
    award: 'Code Day Seattle — Best in Show',
    title: 'a mobile app connecting orphanages with foster parents',
    blurb:
      'Six high-schoolers and a weekend. We built an Android app that streamlined the adoption process between orphanages and foster parents. Won Best in Show. Hooked me on shipping forever.',
    where: 'Code Day Seattle · 2019',
  },
];

export function Hackathons() {
  const wrapRef = React.useRef(null);
  useReveal(wrapRef);
  const { flavor } = useVibe();
  const suffix = flavor?.hackathonSuffix || '';
  return (
    <section className="section" id="hackathons" data-screen-label="hackathons" ref={wrapRef}>
      <SectionHead sectionId="hackathons" num="05" sigil="$ ls" title="hackathons/" meta="4 wins · 2019—2023" />
      <div className="hack-rack">
        {TROPHIES.map((t, i) => (
          <div key={t.title} className="trophy reveal">
            <div className="trophy-head">
              <span className="trophy-num">#{String(i + 1).padStart(3, '0')}</span>
              <span className="trophy-award">{t.award}</span>
            </div>
            <h4>{t.title}</h4>
            <p>{t.blurb}</p>
            <div className="trophy-where">{t.where}{suffix}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function NextChapter() {
  const wrapRef = React.useRef(null);
  useReveal(wrapRef);
  return (
    <section className="section" id="next" data-screen-label="next" ref={wrapRef}>
      <SectionHead sectionId="next" num="06" sigil="$ cat" title="next.md" meta="forward-deployed · co-founder" />
      <div className="pitch reveal">
        <div className="stamp">// NOW HIRING ME</div>
        <h2>looking for <em>the next thing</em>.</h2>
        <p className="lead">
          for two-plus years at <b>Bedrock Guardrails</b> i’ve been the
          engineer in the room with <b>50+ enterprise customers</b> —
          day-0 scoping, designing solutions that fit Responsible AI into their
          production systems, helping their engineers integrate, and staying
          point-of-contact long after the launch. it’s the closest thing
          AWS has to a forward-deployed engineering role, and i’m looking
          to do it full-time outside the cloud.
        </p>
        <ul>
          <li><b>forward-deployed engineer</b> at a fast-moving AI / agents / infra company — i’ll embed with your top customers and ship the integration their CTO will brag about</li>
          <li><b>technical co-founder</b> for a founder with a deep wedge — i’ll build the product, the data flywheel, and the early team</li>
          <li><b>founding engineer</b> at a seed-/series-A team where the first ten hires set the company’s taste</li>
          <li><b>any role with these properties</b>: real customer contact, ownership end-to-end, distance-to-impact &lt; 1 week, AI-leveraged</li>
        </ul>
        <div className="row">
          <EmailLink className="cta" subject="let's talk">📨 let’s talk</EmailLink>
          <a className="cta ghost" href="/resume">view résumé ↗</a>
          <a className="cta ghost" href="https://linkedin.com/in/skharbanda" target="_blank" rel="noopener">linkedin ↗</a>
          <span style={{ marginLeft: 'auto', color: 'var(--fg-2)', fontSize: 12 }}>
            currently in Seattle · open to relocation
          </span>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const wrapRef = React.useRef(null);
  useReveal(wrapRef);
  return (
    <section className="section" id="contact" data-screen-label="contact" ref={wrapRef}>
      <SectionHead sectionId="contact" num="07" sigil="$ cat" title="contact.json" meta="reply within 24h" />
      <div className="contact reveal">
        <div>
          <h3>direct lines</h3>
          <dl className="links">
            <dt>email</dt>
            <dd><a href="mailto:shreshthkharbanda1@gmail.com">shreshthkharbanda1@gmail.com</a></dd>
            <dt>résumé</dt>
            <dd><a href="/resume">resume ↗</a></dd>
            <dt>linkedin</dt>
            <dd><a href="https://linkedin.com/in/skharbanda" target="_blank" rel="noopener">linkedin.com/in/skharbanda ↗</a></dd>
            <dt>web</dt>
            <dd><a href="https://kharbandas.com" target="_blank" rel="noopener">kharbandas.com ↗</a></dd>
            <dt>location</dt>
            <dd>Seattle, WA · open to relocation</dd>
          </dl>
        </div>
        <div>
          <h3>say hi</h3>
          <div className="signal">
            <p style={{margin:'0 0 12px'}}>
              just hit me up. no template, no filter. tell me what you’re building, or what you wish someone would build, or just send a meme.
            </p>
            <p style={{margin:0,color:'var(--fg-2)',fontSize:13}}>
              i reply fast.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MatrixRain({ onClose }) {
  const canvasRef = React.useRef(null);
  React.useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext('2d');
    let w = c.width = window.innerWidth;
    let h = c.height = window.innerHeight;
    const cols = Math.floor(w / 16);
    const ys = Array(cols).fill(0).map(() => Math.random() * h);
    const chars = '01abcdefghijklmnopqrstuvwxyz{}<>/$#@!*+';
    let raf;
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#5eead4';
    const draw = () => {
      ctx.fillStyle = 'rgba(2, 6, 12, 0.18)';
      ctx.fillRect(0, 0, w, h);
      ctx.font = '14px JetBrains Mono, monospace';
      ctx.fillStyle = accent;
      for (let i = 0; i < cols; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(ch, i * 16, ys[i]);
        ys[i] += 18;
        if (ys[i] > h && Math.random() > 0.975) ys[i] = 0;
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { w = c.width = window.innerWidth; h = c.height = window.innerHeight; };
    window.addEventListener('resize', onResize);
    const timer = setTimeout(onClose, 5000);
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKey);
      clearTimeout(timer);
    };
  }, [onClose]);
  return (
    <div className="matrix" onClick={onClose}>
      <canvas ref={canvasRef} />
      <div className="msg">
        the customer is closer than you think.<br />
        <span style={{ color: 'var(--fg)' }}>go say hi.</span>
        <small>shreshthkharbanda1@gmail.com  ·  click or press esc</small>
      </div>
    </div>
  );
}

export function UnlockedManifesto({ onClose }) {
  return (
    <div className="unlocked" onClick={onClose}>
      <div className="unlocked-card" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="close">✕</button>
        <div className="stamp">// CLASSIFIED · ./next/co-founder.md</div>
        <h3>here’s the truth.</h3>
        <p>
          i’ve been operating like a founder since i was 17 — cold-calling
          customers, shipping under deadline, eating the email at 1am. the
          job titles since then have just been very well-paid apprenticeships.
        </p>
        <p>
          if you’re building something where the customer is hard to win,
          the technical bar is high, and the team is small enough to taste
          — i want to know about it. cold email is great. so is 1am DM.
        </p>
        <p style={{ color: 'var(--accent)' }}>
          you have unlocked the hidden hire-me button.
        </p>
        <EmailLink className="cta" subject="co-founder"
                   style={{ display:'inline-block', marginTop: 6 }}>
          📨 reach out
        </EmailLink>
      </div>
    </div>
  );
}
