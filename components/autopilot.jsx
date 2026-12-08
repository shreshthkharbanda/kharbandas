'use client';

// Full-screen Claude-Code-style TUI that auto-runs through the story.
// Triggered by `autopilot` (or `demo`, `tour`) in the terminal, or the hero CTA.

import * as React from 'react';
import { EmailLink } from './EmailDialog';

const AUTOPILOT_SCRIPT = [
  { kind: 'sys',   text: '╭───────────────────────────────────────╮', delay: 60 },
  { kind: 'sys',   text: '│ ✻ Welcome to Autopilot for Shreshth!  │', delay: 60 },
  { kind: 'sys',   text: '│   /help for help, /status for status  │', delay: 60 },
  { kind: 'sys',   text: '╰───────────────────────────────────────╯', delay: 100 },
  { kind: 'dim',   text: '  cwd: ~/shreshth.dev   model: claude-shreshth-v2026   plan-mode: on', delay: 110 },
  { kind: 'dim',   text: '  --dangerously-skip-permissions: enabled (it\'s a portfolio, calm down)', delay: 120 },
  { kind: 'blank' },
  { kind: 'user',  text: '> summarize shreshth for me. who is he, what has he shipped, what does he want?', delay: 140 },
  { kind: 'blank' },

  { kind: 'task-start', id: 1, label: 'who is shreshth?', delay: 90 },
  { kind: 'thinking', dur: 605 },
  { kind: 'tool',  text: '● Read(./about.md)', delay: 120 },
  { kind: 'sub',   text: '  ⎿ Read 47 lines', delay: 70 },
  { kind: 'log',   text: '    ↳ product engineer for AI agents · senior ai engineer @ litellm · ex-aws bedrock', delay: 120 },
  { kind: 'log',   text: '    ↳ ex-tesla · ex-chewy · uw cs · ex-founder', delay: 120 },
  { kind: 'log',   text: '    ↳ talks to users · ships the product · measures whether it worked', delay: 120 },
  { kind: 'task-end', id: 1 },
  { kind: 'blank' },

  { kind: 'task-start', id: 2, label: 'trace his career — roles + ships', delay: 100 },
  { kind: 'thinking', dur: 743 },
  { kind: 'tool',  text: '● Bash(ls ./career/)', delay: 120 },
  { kind: 'sub',   text: '  ⎿ Found 7 roles · 2020 → present', delay: 70 },
  { kind: 'blank' },
  { kind: 'log',   text: '    @ LiteLLM · senior ai engineer · sep 2026 → now', delay: 110 },
  { kind: 'log',   text: '      ⎿ 30+ customer engagements → $1M+ in revenue (multi-auth MCP infra)', delay: 100 },
  { kind: 'log',   text: '      ⎿ spend analytics 35× faster · MCP gateway caching 8× faster tool discovery', delay: 100 },
  { kind: 'log',   text: '      ⎿ agent identity w/ Okta + OAuth 2.0 · real-time voice AI over WebSockets', delay: 100 },
  { kind: 'log',   text: '      ⎿ 140+ merged PRs in 10 weeks · coding agents write, he owns intent + review + merge', delay: 100 },
  { kind: 'blank' },
  { kind: 'log',   text: '    @ AWS Bedrock · Responsible AI · jun 2023 → sep 2026', delay: 110 },
  { kind: 'log',   text: '      ⎿ launched AWS AgentCore Guardrails: safe AI agents in production (50+ customers)', delay: 100 },
  { kind: 'log',   text: '      ⎿ idea + design lead: stateful guardrails (announced at re:Invent)', delay: 100 },
  { kind: 'log',   text: '      ⎿ co-led Bedrock Guardrails Standard Tier launch (w/ 2 engineers + research + product)', delay: 100 },
  { kind: 'log',   text: '         ⎿ +30% recall · prompt attacks', delay: 80 },
  { kind: 'log',   text: '         ⎿ +32% recall · denied topics', delay: 80 },
  { kind: 'log',   text: '         ⎿ 60+ languages · 78%+ recall across 14+ common ones', delay: 80 },
  { kind: 'log',   text: '      ⎿ defined + owned the model-agnostic integration framework for Bedrock Guardrails', delay: 100 },
  { kind: 'log',   text: '         ⎿ foundation-model onboarding: 17 days → 1 day · 40+ launches @ re:Invent', delay: 100 },
  { kind: 'log',   text: '      ⎿ built Contour on his own: a long-running coding + ops agent (25+ engineers · 3 teams · 85% root-cause accuracy)', delay: 110 },
  { kind: 'blank' },
  { kind: 'log',   text: '    @ Tesla Energy · jan 2023 → jun 2023', delay: 110 },
  { kind: 'log',   text: '      ⎿ rebuilt Energy Product Configurator (60K weekly users)', delay: 100 },
  { kind: 'log',   text: '      ⎿ led Certified Installer Finder (20K weekly · 25+ markets)', delay: 100 },
  { kind: 'log',   text: '      ⎿ post-order fulfillment backend (Node, C#)', delay: 100 },
  { kind: 'blank' },
  { kind: 'log',   text: '    @ UW · interACT Lab · apr 2022 → jun 2024', delay: 110 },
  { kind: 'log',   text: '      ⎿ lead engineer · internationalized Social Media Test Drive (500K+ visitors)', delay: 100 },
  { kind: 'blank' },
  { kind: 'log',   text: '    @ Chewy · summer 2022', delay: 110 },
  { kind: 'log',   text: '      ⎿ 300% load-speed wins on a site serving 20M+ users', delay: 100 },
  { kind: 'blank' },
  { kind: 'log',   text: '    @ CodeLabs (Microsoft mentor) · summer 2020', delay: 110 },
  { kind: 'log',   text: '      ⎿ Android app surfacing opposing news perspectives, paired with a TensorFlow bias-detection model (77% accuracy)', delay: 100 },
  { kind: 'blank' },
  { kind: 'log',   text: '    @ JoDi Services · founder · apr 2020 → may 2022', delay: 110 },
  { kind: 'log',   text: '      ⎿ 25+ digital transformation projects shipped solo', delay: 100 },
  { kind: 'log',   text: '      ⎿ clients incl. COAR + luxury architecture firm (Apple, LV, Balenciaga)', delay: 110 },
  { kind: 'task-end', id: 2 },
  { kind: 'blank' },

  { kind: 'task-start', id: 3, label: 'find the through-line', delay: 90 },
  { kind: 'thinking', dur: 825 },
  { kind: 'tool',  text: '● Grep(pattern="customer", path="./career/")', delay: 120 },
  { kind: 'sub',   text: '  ⎿ 80+ matches across 7 files', delay: 70 },
  { kind: 'tool',  text: '● Read(./story.txt)', delay: 100 },
  { kind: 'sub',   text: '  ⎿ Read 142 lines', delay: 70 },
  { kind: 'log',   text: '    2019 · code day seattle best in show — first ship', delay: 100 },
  { kind: 'log',   text: '    2020 · covid cold-calls → jodi services (first business)', delay: 100 },
  { kind: 'log',   text: '    2023 · tesla solar configurator + installer finder', delay: 100 },
  { kind: 'log',   text: '    2024 · aws bedrock standard tier (+30% acc, 60+ langs)', delay: 100 },
  { kind: 'log',   text: '    2025 · aws agentcore guardrails: safe ai agents in production', delay: 120 },
  { kind: 'log',   text: '    2026 · litellm: 30+ customer engagements, $1M+ in revenue', delay: 120 },
  { kind: 'ok',    text: '● Pattern detected:', delay: 140 },
  { kind: 'accent',text: '    always the engineer in the room with the customer.', delay: 140 },
  { kind: 'accent',text: '    always pulling what he hears back into the product.', delay: 140 },
  { kind: 'accent',text: '    always shipping the first version.', delay: 140 },
  { kind: 'task-end', id: 3 },
  { kind: 'blank' },

  { kind: 'task-start', id: 4, label: 'what is he looking for?', delay: 90 },
  { kind: 'thinking', dur: 539 },
  { kind: 'tool',  text: '● Read(./next.md)', delay: 110 },
  { kind: 'sub',   text: '  ⎿ Read 22 lines', delay: 70 },
  { kind: 'log',   text: '    → product engineer on AI agents: long-running work, real users', delay: 120 },
  { kind: 'log',   text: '    → close to research: what users hit should make the model better', delay: 120 },
  { kind: 'log',   text: '    believes: the engineer\'s role must evolve past code', delay: 130 },
  { kind: 'log',   text: '    required: direct user contact · end-to-end ownership', delay: 130 },
  { kind: 'task-end', id: 4 },
  { kind: 'blank' },

  { kind: 'task-start', id: 5, label: 'emit recommendation', delay: 90 },
  { kind: 'thinking', dur: 429 },
  { kind: 'log',   text: 'if you are: building agents people rely on', delay: 150 },
  { kind: 'log',   text: 'the action is:', delay: 100 },
  { kind: 'accent',text: '  → email   shreshthkharbanda1@gmail.com', delay: 100 },
  { kind: 'accent',text: '  → subject anything. seriously. just hit reply.', delay: 110 },
  { kind: 'task-end', id: 5 },
  { kind: 'blank' },

  { kind: 'ok',    text: '● Session complete. exit code: 0', delay: 180 },
  { kind: 'dim',   text: '  $ELAPSED · 5 turns · ↑$TOKENS tokens · context: 4% used · cache: 100%', delay: 160 },
  { kind: 'blank' },
  { kind: 'cta' },
];

const THINKING_VERBS = [
  'Dillydallying', 'Whatchamacallit', 'Cogitating', 'Pondering', 'Ruminating',
  'Brewing', 'Marinating', 'Percolating', 'Conjecturing', 'Befuddling',
  'Noodling', 'Doodling', 'Considering', 'Mulling', 'Spinning Wheels',
  'Galaxy-braining', 'Plotting', 'Scheming', 'Synthesizing', 'Inkling',
];

function useTypewriter(text, speed = 18, onDone) {
  const [out, setOut] = React.useState('');
  React.useEffect(() => {
    if (!text) { setOut(''); onDone && onDone(); return; }
    let i = 0;
    setOut('');
    const id = setInterval(() => {
      i++;
      setOut(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(id);
        onDone && onDone();
      }
    }, speed);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speed]);
  return out;
}

function StarSpinner() {
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  const period = 1.4;
  return (
    <span className="tui-star" aria-hidden="true">
      <svg viewBox="0 0 16 16" width="14" height="14">
        <g>
          {angles.map((a, i) => (
            <line
              key={a}
              x1="8" y1="8"
              x2="8" y2="2"
              stroke="currentColor"
              strokeLinecap="round"
              transform={`rotate(${a} 8 8)`}
            >
              <animate attributeName="opacity"
                values="0.15;1;0.15"
                dur={`${period}s`}
                begin={`${(i * period) / angles.length}s`}
                repeatCount="indefinite" />
              <animate attributeName="stroke-width"
                values="0.7;2.2;0.7"
                dur={`${period}s`}
                begin={`${(i * period) / angles.length}s`}
                repeatCount="indefinite" />
            </line>
          ))}
          <circle cx="8" cy="8" r="1.4" fill="currentColor">
            <animate attributeName="opacity"
              values="0.5;1;0.5"
              dur={`${period}s`}
              repeatCount="indefinite" />
            <animate attributeName="r"
              values="0.8;1.6;0.8"
              dur={`${period}s`}
              repeatCount="indefinite" />
          </circle>
        </g>
      </svg>
    </span>
  );
}

function ThinkingLine({ text, dur, onDone }) {
  const [done, setDone] = React.useState(false);
  const [verb] = React.useState(() => THINKING_VERBS[Math.floor(Math.random() * THINKING_VERBS.length)]);
  const [elapsed, setElapsed] = React.useState(0);
  const [tokens] = React.useState(() => Math.floor(Math.random() * 240) + 60);
  const t0 = React.useRef(performance.now());
  React.useEffect(() => {
    const tt = setInterval(() => setElapsed((performance.now() - t0.current) / 1000), 100);
    const t = setTimeout(() => {
      clearInterval(tt);
      setDone(true);
      onDone && onDone();
    }, dur);
    return () => { clearInterval(tt); clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (done) {
    return (
      <div className="tui-line thinking-done">
        <span className="tui-sp tui-sp-done">✦</span>
        <span><span className="tui-thinking-verb">{verb}…</span> <span className="tui-thinking-meta">done · {(dur/1000).toFixed(1)}s · ↑{tokens} tokens</span></span>
      </div>
    );
  }
  return (
    <div className="tui-line thinking">
      <span className="tui-sp"><StarSpinner /></span>
      <span>
        <span className="tui-thinking-verb">{verb}…</span>{' '}
        <span className="tui-thinking-meta">
          ({elapsed.toFixed(1)}s · ↑{tokens} tokens · <span className="tui-thinking-esc">esc to interrupt</span>)
        </span>
      </span>
    </div>
  );
}

function TypedLine({ text, kind, speed = 14, onDone }) {
  const out = useTypewriter(text, speed, onDone);
  const showCaret = out.length < (text || '').length;
  return (
    <div className={'tui-line ' + (kind || '')}>
      <span>{out}</span>
      {showCaret && <span className="tui-caret" />}
    </div>
  );
}

function AutopilotTUI({ onClose, phase = 'live' }) {
  const [idx, setIdx] = React.useState(0);
  const [doneIds, setDoneIds] = React.useState({});
  const [startTime] = React.useState(() => performance.now());
  const [elapsedStr, setElapsedStr] = React.useState('0.0s');
  const frozenRef = React.useRef({});
  const logRef = React.useRef(null);
  const pinnedRef = React.useRef(true);
  const items = AUTOPILOT_SCRIPT;

  const next = React.useCallback(() => {
    setIdx((i) => Math.min(items.length, i + 1));
  }, [items.length]);

  React.useEffect(() => {
    const item = items[idx];
    if (!item) return;
    if (item.kind === 'thinking') return;
    if (['log','sys','ok','accent','tool'].includes(item.kind)) {
      return;
    }
    if (item.kind === 'task-start') {
      const t = setTimeout(next, item.delay || 200);
      return () => clearTimeout(t);
    }
    if (item.kind === 'task-end') {
      setDoneIds((d) => ({ ...d, [item.id]: true }));
      const t = setTimeout(next, 220);
      return () => clearTimeout(t);
    }
    if (item.kind === 'blank') {
      const t = setTimeout(next, 160);
      return () => clearTimeout(t);
    }
    if (item.kind === 'cta') return;
  }, [idx, items, next]);

  React.useEffect(() => {
    const el = logRef.current;
    if (!el || !pinnedRef.current) return;
    el.scrollTop = el.scrollHeight;
  });

  React.useEffect(() => {
    const el = logRef.current;
    if (!el) return;
    const onScroll = () => {
      const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 16;
      pinnedRef.current = atBottom;
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  React.useEffect(() => {
    const id = setInterval(() => {
      const sec = (performance.now() - startTime) / 1000;
      setElapsedStr(sec.toFixed(1) + 's');
    }, 100);
    return () => clearInterval(id);
  }, [startTime]);

  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'q') {
        e.preventDefault();
        onClose();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIdx(items.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [items.length, onClose]);

  const rendered = items.slice(0, idx + 1).map((item, i) => {
    const isCurrent = i === idx;
    if (item.kind === 'blank') return <div key={i} className="tui-blank">&nbsp;</div>;
    if (item.kind === 'thinking') {
      return <ThinkingLine key={i} text={item.text} dur={item.dur || 800}
                           onDone={isCurrent ? () => setTimeout(next, 180) : undefined} />;
    }
    if (item.kind === 'task-start') {
      return (
        <div key={i} className="tui-task">
          <span className="tui-checkbox">{doneIds[item.id] ? '☒' : '☐'}</span>
          <span className="tui-task-label">task {item.id}: {item.label}</span>
        </div>
      );
    }
    if (item.kind === 'task-end') return null;
    if (item.kind === 'cta') {
      return (
        <div key={i} className="tui-cta">
          <div className="tui-cta-row">
            <EmailLink className="tui-cta-btn primary" subject="hi">📨 email me</EmailLink>
            <a className="tui-cta-btn"        href="/resume" target="_blank" rel="noopener">view résumé ↗</a>
            <a className="tui-cta-btn"        href="https://linkedin.com/in/skharbanda" target="_blank" rel="noopener">linkedin ↗</a>
            <button className="tui-cta-btn ghost" onClick={onClose}>← back to site</button>
          </div>
        </div>
      );
    }
    let text = frozenRef.current[i];
    if (text === undefined) {
      text = (item.text || '')
        .replace('$ELAPSED', elapsedStr)
        .replace('$TOKENS', '1,247');
      frozenRef.current[i] = text;
    }
    return (
      <TypedLine
        key={i}
        text={text}
        kind={item.kind}
        speed={item.kind === 'sys' || item.kind === 'log' || item.kind === 'sub' || item.kind === 'dim' ? 6 : 9}
        onDone={isCurrent ? () => setTimeout(next, item.delay || 200) : undefined}
      />
    );
  });

  return (
    <div className={`tui-overlay phase-${phase}`} role="dialog" aria-label="autopilot session">
      <div className="tui-frame">
        <div className="tui-chrome">
          <div className="tui-chrome-l">
            <span className="tui-dot crit" /><span className="tui-dot warn" /><span className="tui-dot ok" />
            <span className="tui-title">autopilot · ./summary-of-shreshth.session</span>
          </div>
          <div className="tui-chrome-r">
            <span>elapsed <b>{elapsedStr}</b></span>
            <span>·</span>
            <button className="tui-close" onClick={onClose} aria-label="close">esc</button>
          </div>
        </div>

        <div className="tui-body">
          <aside className="tui-tasks">
            <div className="tui-tasks-hd">TASKS</div>
            {[
              { id: 1, label: 'who is shreshth?' },
              { id: 2, label: 'trace his career' },
              { id: 3, label: 'find the through-line' },
              { id: 4, label: 'what is he looking for?' },
              { id: 5, label: 'emit recommendation' },
            ].map((t) => (
              <div key={t.id} className={'tui-task-row ' + (doneIds[t.id] ? 'done' : '')}>
                <span className="tui-checkbox">{doneIds[t.id] ? '☒' : '☐'}</span>
                <span>{t.label}</span>
              </div>
            ))}
          </aside>

          <main className="tui-log" ref={logRef}>
            {rendered}
          </main>
        </div>

        <div className="tui-foot">
          <span><span className="kbd">space</span> skip to end</span>
          <span><span className="kbd">esc</span> / <span className="kbd">q</span> close</span>
          <span className="tui-foot-r">no humans were inconvenienced in the running of this agent.</span>
        </div>
      </div>
    </div>
  );
}

export function AutopilotPortal({ onClose }) {
  const [phase, setPhase] = React.useState('entering');
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  React.useEffect(() => {
    if (phase !== 'entering') return;
    const t = setTimeout(() => setPhase('live'), 350);
    return () => clearTimeout(t);
  }, [phase]);

  const startExit = React.useCallback(() => {
    setPhase('exiting');
    setVisible(false);
    setTimeout(onClose, 700);
  }, [onClose]);

  React.useEffect(() => {
    const root = document.querySelector('main.page');
    const topbar = document.querySelector('.topbar');
    const rail = document.querySelector('.rail');
    const hud = document.querySelector('.hud');
    const targets = [root, topbar, rail, hud].filter(Boolean);
    targets.forEach((el) => el.classList.add('apt-blurred'));
    return () => targets.forEach((el) => el.classList.remove('apt-blurred'));
  }, []);

  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'q') {
        e.preventDefault();
        startExit();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [startExit]);

  return (
    <div className={'apt-portal' + (visible ? ' apt-portal-visible' : '')}>
      <div className="apt-backdrop" aria-hidden="true" />
      {phase !== 'entering' && <AutopilotTUI phase={phase} onClose={startExit} />}
    </div>
  );
}
