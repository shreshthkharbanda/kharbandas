import Link from 'next/link';

export const metadata = {
  title: 'shreshth kharbanda — résumé',
  description:
    'Résumé of Shreshth Kharbanda — Software Engineer II at AWS Bedrock. Same content, both HTML and PDF.',
};

const SKILLS = [
  { label: 'Core Languages', items: ['Java', 'Python', 'C++'] },
  { label: 'ML & Inference', items: ['PyTorch', 'TensorFlow', 'vLLM', 'FlashAttention', 'SageMaker', 'Triton', 'Transformers'] },
  { label: 'Cloud & Infrastructure', items: ['AWS (ECS, Fargate, API Gateway, Lambda, SageMaker, Bedrock, CDK)', 'Docker', 'Terraform'] },
];

const ROLES = [
  {
    title: 'Software Engineer 2',
    org: 'Amazon Web Services',
    when: 'June 2023 — Present',
    bullets: [
      'Launched a new API introducing **guardrails for agents** with a tool adherence policy. Interacted with **50+ customers** to scope and drive integrations enabling safe production usage of agentic AI.',
      'Launched **Bedrock Guardrails Standard Tier** in partnership with research and product driving **30%+ accuracy gains**, **25% higher GPU utilization** via cross-region inference, expansion to **60+ languages**.',
      'Defined and owned a **model-agnostic integration framework** reducing model onboarding from **17 days → 1 day** and enabling **40+ model launches** at re:Invent.',
      'Re-architected stream buffering and evaluation improving **time-to-first-token by 67%** with equivalent accuracy.',
      'Architected tier-aware admission control to mitigate noisy-neighbor effects during burst traffic, **improving service availability by 15%** under load shedding leveraging Redis + Lua.',
      'Designed and implemented multi-endpoint slot-pooling architecture and dynamic batching for inference improving **throughput by 3x** and **reducing p95 latency by 50%**.',
    ],
  },
  {
    title: 'Software Engineer Intern',
    org: 'Tesla',
    when: 'January 2023 — June 2023',
    bullets: [
      'Implemented features for Tesla’s mobile app **serving 60k+ weekly users**, partnering with product and design.',
      'Led development and launch of a customer-facing **installer discovery service supporting 20k+ weekly users**.',
      'Implemented Redis-based caching for the backend-for-frontend, **reducing page load latency by 65%**.',
    ],
  },
  {
    title: 'Research Assistant',
    org: 'University of Washington',
    when: 'April 2022 — June 2023',
    bullets: [
      'Internationalized a research-backed educational social media platform with **500,000+ users** enabling scalable, privacy-compliant data collection.',
      'Built distributed data pipelines and supervised learning models (regression + classification) to identify engagement bottlenecks and predict high-friction modules, **reducing manual analysis by 1,000+ hours**.',
    ],
  },
  {
    title: 'Software Engineer Intern',
    org: 'Chewy',
    when: 'June 2022 — August 2022',
    bullets: [
      'Applied incremental static regeneration for a micro-frontend to **reduce load speeds by 300%** for 20M+ users.',
    ],
  },
  {
    title: 'Software Engineer Intern',
    org: 'CodeLabs',
    when: 'June 2020 — August 2020',
    bullets: [
      'Developed an Android misinformation-detection app using Java and REST APIs, tested with 30+ beta users.',
      'Designed and trained a TensorFlow NLP model for bias detection achieving 77% accuracy on labeled news article data.',
    ],
  },
  {
    title: 'Founder',
    org: 'JoDi Services',
    when: 'April 2020 — June 2022',
    bullets: [
      '**Drove 25+ digital transformation projects** using React.js, React Native, Java, Node.js, Python, AWS, GCP.',
    ],
  },
];

const PROJECTS = [
  {
    name: 'Atma',
    blurb: 'Personal Assistant on iMessage',
    href: 'https://atma.bot',
    bullets: [
      'Built a personal agent that acts as an executive assistant interfacing through iMessage using Java SpringBoot + MCP.',
    ],
  },
  {
    name: 'Contour',
    blurb: 'Autonomous Engineering Agent',
    bullets: [
      'Built a long-running AI agent that operates continuously across development and operational workflows, autonomously planning work, implementing changes, reviewing code, and investigating using persistent memory and structured code context.',
      '**Automates 25+ hours/week** and reduces on-call triage from **30 → 7 minutes** with **85% root cause accuracy**.',
      'Produces PRs that are **40% mergeable on first revision** and converge within ~3 iterations on average.',
    ],
  },
  {
    name: 'Curiosity',
    blurb: 'Multi-Threaded Search Engine',
    bullets: [
      'Built a search engine in C, C++ with dynamic indexing processing **10,000+ documents**.',
      'Optimized tool using multithreading, big-endian handling, and architecture-neutral data marshalling.',
      'Enabled secure and concurrent request handling using Boost, STL to **reduce server response time by 30%**.',
    ],
  },
];

const EDUCATION = {
  degree: 'B.S. Computer Science',
  school: 'University of Washington — Seattle',
  bullets: [
    'Coursework: Distributed Systems, Hardware Systems, Deep Learning, AI, ML, Data Structures & Algorithms, Software Design, Databases.',
    'Organizations/Clubs: Algorithmic Trading Club, DubHacks, Computing Community.',
  ],
};

function fmt(s) {
  // very small markdown: **bold**
  return s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
}

export default function ResumePage() {
  return (
    <>
      <div className="stars" aria-hidden="true" />
      <main className="resume-page">
        <div className="resume-bar">
          <Link href="/" className="resume-back">← back to portfolio</Link>
          <span className="resume-bar-spacer" />
          <a href="/resume.pdf" target="_blank" rel="noopener" className="resume-pdf">
            <span className="k">↗</span> view PDF
          </a>
          <a href="/resume.pdf" download="Shreshth-Kharbanda-Resume.pdf" className="resume-pdf ghost">
            <span className="k">⇣</span> download
          </a>
        </div>

        <header className="resume-header">
          <h1>shreshth kharbanda<span className="accent">.</span></h1>
          <div className="resume-contact">
            <a href="mailto:shreshthkharbanda1@gmail.com">shreshthkharbanda1@gmail.com</a>
            <span className="sep">·</span>
            <span>(404) 510-6272</span>
            <span className="sep">·</span>
            <a href="https://kharbandas.com" target="_blank" rel="noopener">kharbandas.com</a>
            <span className="sep">·</span>
            <a href="https://linkedin.com/in/skharbanda" target="_blank" rel="noopener">linkedin.com/in/skharbanda</a>
          </div>
        </header>

        <section className="resume-section">
          <div className="resume-section-head">
            <span className="sigil">$ cat</span>
            <h2>skills.txt</h2>
          </div>
          <dl className="resume-skills">
            {SKILLS.map((s) => (
              <div className="resume-skill-row" key={s.label}>
                <dt>{s.label}</dt>
                <dd>
                  <div className="stack">
                    {s.items.map((it) => (
                      <span key={it} className="tag">{it}</span>
                    ))}
                  </div>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="resume-section">
          <div className="resume-section-head">
            <span className="sigil">$ git log</span>
            <h2>experience.log</h2>
            <span className="meta">{ROLES.length} roles</span>
          </div>
          <div className="resume-roles">
            {ROLES.map((r, i) => (
              <article className="resume-role" key={i}>
                <header>
                  <h3>
                    <b>{r.title}</b>
                    <span className="sep">·</span>
                    <span className="resume-role-org">{r.org}</span>
                  </h3>
                  <span className="resume-role-when">{r.when}</span>
                </header>
                <ul>
                  {r.bullets.map((b, j) => (
                    <li key={j} dangerouslySetInnerHTML={{ __html: fmt(b) }} />
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <div className="resume-section-head">
            <span className="sigil">$ ls</span>
            <h2>projects/</h2>
            <span className="meta">{PROJECTS.length} side bets</span>
          </div>
          <div className="resume-projects">
            {PROJECTS.map((p) => (
              <article className="resume-project" key={p.name}>
                <h3>
                  <b>{p.name}</b>
                  <span className="sep">·</span>
                  {p.href
                    ? <a href={p.href} target="_blank" rel="noopener">{p.blurb} ↗</a>
                    : <span className="resume-project-blurb">{p.blurb}</span>}
                </h3>
                <ul>
                  {p.bullets.map((b, j) => (
                    <li key={j} dangerouslySetInnerHTML={{ __html: fmt(b) }} />
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <div className="resume-section-head">
            <span className="sigil">$ cat</span>
            <h2>education.md</h2>
          </div>
          <article className="resume-role">
            <header>
              <h3>
                <b>{EDUCATION.degree}</b>
                <span className="sep">·</span>
                <span className="resume-role-org">{EDUCATION.school}</span>
              </h3>
            </header>
            <ul>
              {EDUCATION.bullets.map((b, j) => (
                <li key={j} dangerouslySetInnerHTML={{ __html: fmt(b) }} />
              ))}
            </ul>
          </article>
        </section>

        <footer className="resume-foot">
          <span>// the same content lives in <a href="/resume.pdf" target="_blank" rel="noopener">resume.pdf</a></span>
          <span className="sep">·</span>
          <Link href="/">← back to portfolio</Link>
        </footer>
      </main>
    </>
  );
}
