'use client';

// Top-level shell. Top bar, side rail, hero + sections, easter eggs.
// All customization (theme/vibe/font/density/effects) is driven from the
// terminal — there is no settings panel.

import * as React from 'react';
import { HeroTerminal } from './terminal';
import { useTweaks } from './tweaks-panel';
import { Thesis, OriginStory, Experience } from './sections';
import {
  Career, Projects, Hackathons, NextChapter, Contact,
  MatrixRain, UnlockedManifesto,
} from './extras';
import { AutopilotPortal } from './autopilot';
import { VibeOverlay } from './VibeOverlay';
import { VibeProvider, useVibe, VIBE_FLAVOR } from './vibe';
import { EmailDialog } from './EmailDialog';
import { GITHUB_PRS, AWS_AGENTCORE_GA } from './links';

const ACCENTS = {
  violet:   { primary: '#a78bfa', name: 'violet' },
  teal:     { primary: '#5eead4', name: 'teal' },
  amber:    { primary: '#fbbf24', name: 'amber' },
  magenta:  { primary: '#f0abfc', name: 'magenta' },
  pink:     { primary: '#f472b6', name: 'pink' },
  lime:     { primary: '#bef264', name: 'lime' },
  sky:      { primary: '#7dd3fc', name: 'sky' },
};

const BG_PRESETS = {
  midnight: { bg: '#050810', bg1: '#0a0f1c', bg2: '#111a2e', bg3: '#18223a' },
  graphite: { bg: '#0b0c0e', bg1: '#121317', bg2: '#1a1c22', bg3: '#23262e' },
  navy:     { bg: '#02071a', bg1: '#071029', bg2: '#0b1838', bg3: '#142655' },
};

const FONT_STACKS = {
  jetbrains: `'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace`,
  ibm:       `'IBM Plex Mono', ui-monospace, 'SF Mono', Menlo, monospace`,
  space:     `'Space Mono', ui-monospace, 'SF Mono', Menlo, monospace`,
  geist:     `'Geist Mono', 'JetBrains Mono', ui-monospace, Menlo, monospace`,
};

// Vibe themes — bundle a color + background + flavor text overrides for the
// topbar / footer / status pill. Picking a vibe batch-updates accent + bg, but
// the user can still tweak those independently after.
const VIBES = {
  default: {
    label: 'default',
    accent: 'violet',
    bg: 'midnight',
    pillUser: 'shreshth@kharbanda',
    pillPath: '~/portfolio',
    pillBranch: 'main',
    topbarCenter: '// PORTFOLIO · v2026.12',
    uptimeLabel: 'uptime',
    uptimeValue: '5y 364d',
    footerHint: '// 25+ hidden commands · try fortune, cowsay hi, or autopilot',
  },
  siliconvalley: {
    label: 'silicon valley',
    accent: 'lime',
    bg: 'graphite',
    pillUser: 'richard@piedpiper',
    pillPath: '~/pied-piper',
    pillBranch: 'compression',
    topbarCenter: '// PIED PIPER · MIDDLE-OUT · WEISSMAN 5.2',
    uptimeLabel: 'runway',
    uptimeValue: '18 mo',
    footerHint: '// not a tablet, a phone · always be closing · this is a sales document',
  },
  friends: {
    label: 'friends',
    accent: 'pink',
    bg: 'navy',
    pillUser: 'chandler@bing',
    pillPath: '~/central-perk',
    pillBranch: 'we-were-on-a-break',
    topbarCenter: '// CENTRAL PERK · est. 1994 · the one with the portfolio',
    uptimeLabel: 'since',
    uptimeValue: 'sept 22, 1994',
    footerHint: '// PIVOT · pivot · PIVOT! · could i BE any more available · how YOU doin?',
  },
  nyc: {
    label: 'nyc',
    accent: 'amber',
    bg: 'midnight',
    pillUser: 'shreshth@brooklyn',
    pillPath: '~/L-train',
    pillBranch: 'no-service-this-weekend',
    topbarCenter: '// NYC · 4am pizza · 7am bagel · 11pm uber surge',
    uptimeLabel: 'next train',
    uptimeValue: '12 min (delayed)',
    footerHint: '// F train: delays · don\'t honk · walk faster · the rat has the right of way',
  },
};

const TWEAK_DEFAULTS = {
  vibe: 'default',
  accent: 'violet',
  bgPreset: 'midnight',
  font: 'jetbrains',
  scanlines: true,
  cursorHud: true,
  density: 'regular',
};

function toRgbaParts(hex) {
  const h = hex.replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, (c) => c + c) : h;
  const n = parseInt(x, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function useThemeVars(t) {
  React.useEffect(() => {
    const r = document.documentElement;
    const accent = (ACCENTS[t.accent] || ACCENTS.teal).primary;
    const [R, G, B] = toRgbaParts(accent);
    r.style.setProperty('--accent', accent);
    r.style.setProperty('--accent-d', `rgba(${R}, ${G}, ${B}, 0.55)`);
    r.style.setProperty('--accent-dd', `rgba(${R}, ${G}, ${B}, 0.18)`);

    const bg = BG_PRESETS[t.bgPreset] || BG_PRESETS.midnight;
    r.style.setProperty('--bg', bg.bg);
    r.style.setProperty('--bg-1', bg.bg1);
    r.style.setProperty('--bg-2', bg.bg2);
    r.style.setProperty('--bg-3', bg.bg3);

    r.style.setProperty('--font', FONT_STACKS[t.font] || FONT_STACKS.jetbrains);
    r.style.setProperty('--font-display', FONT_STACKS[t.font] || FONT_STACKS.jetbrains);

    document.body.dataset.scanlines = t.scanlines ? 'on' : 'off';

    if (t.density === 'compact') {
      r.style.setProperty('--leading', '1.45');
    } else if (t.density === 'comfy') {
      r.style.setProperty('--leading', '1.7');
    } else {
      r.style.setProperty('--leading', '1.55');
    }
  }, [t]);
}

function TopBar({ vibe }) {
  const v = VIBES[vibe] || VIBES.default;
  const [user, host] = (v.pillUser || 'shreshth@kharbanda').split('@');
  const [time, setTime] = React.useState(null);
  React.useEffect(() => {
    setTime(new Date());
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  if (!time) {
    return (
      <div className="topbar">
        <div className="left">
          <span className="pill"><span className="dot" /> {user}@<b>{host}</b></span>
          <span style={{ color: 'var(--fg-3)' }}>{v.pillPath}</span>
          <span style={{ color: 'var(--fg-3)' }}>{v.pillBranch}</span>
        </div>
        <div className="center">{v.topbarCenter}</div>
        <div className="right">
          <span>{v.uptimeLabel} <b style={{color:'var(--fg-1)'}}>{v.uptimeValue}</b></span>
        </div>
      </div>
    );
  }
  const t = time.toLocaleTimeString('en-US', { hour12: false });
  const d = time.toLocaleDateString('en-CA');
  return (
    <div className="topbar">
      <div className="left">
        <span className="pill"><span className="dot" /> {user}@<b>{host}</b></span>
        <span style={{ color: 'var(--fg-3)' }}>{v.pillPath}</span>
        <span style={{ color: 'var(--fg-3)' }}>{v.pillBranch}</span>
      </div>
      <div className="center">{v.topbarCenter}</div>
      <div className="right">
        <span>{v.uptimeLabel} <b style={{color:'var(--fg-1)'}}>{v.uptimeValue}</b></span>
        <span>{d}</span>
        <span style={{ color: 'var(--fg-1)' }}>{t}</span>
      </div>
    </div>
  );
}

const RAIL_SECTIONS = [
  { id: 'hero',       label: '00' },
  { id: 'thesis',     label: '01' },
  { id: 'story',      label: '02' },
  { id: 'experience', label: '03' },
  { id: 'career',     label: '04' },
  { id: 'projects',   label: '05' },
  { id: 'hackathons', label: '06' },
  { id: 'next',       label: '07' },
  { id: 'contact',    label: '08' },
];

function SideRail() {
  const [active, setActive] = React.useState('hero');
  React.useEffect(() => {
    const onScroll = () => {
      const threshold = window.innerHeight * 0.20;
      let current = 'hero';
      for (const s of RAIL_SECTIONS) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top - threshold <= 0) current = s.id;
        else break;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  const go = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <nav className="rail" aria-label="sections">
      {RAIL_SECTIONS.map((s) => (
        <button
          type="button"
          key={s.id}
          className={'rail-item' + (active === s.id ? ' active' : '')}
          onClick={() => go(s.id)}
          title={s.id}
          aria-label={s.id}
          aria-current={active === s.id ? 'true' : undefined}
        >{s.label}</button>
      ))}
      <div className="rail-spacer" />
      <div className="rail-foot">SK · 2026</div>
    </nav>
  );
}

function CursorGlow() {
  React.useEffect(() => {
    let raf = 0, tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    let x = tx, y = ty;
    const onMove = (e) => { tx = e.clientX; ty = e.clientY; };
    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      document.body.style.setProperty('--cx', x + 'px');
      document.body.style.setProperty('--cy', y + 'px');
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div className="cursor-glow" aria-hidden="true" />;
}

function CursorHud({ on }) {
  const { flavor } = useVibe();
  const [{ x, y }, setXY] = React.useState({ x: 0, y: 0 });
  // Session seconds start at 0 on both server and client, then tick after
  // mount. Reading performance.now() during render made the server HTML and
  // the client disagree (React hydration error #418).
  const [secs, setSecs] = React.useState(0);
  React.useEffect(() => {
    if (!on) return;
    const onMove = (e) => setXY({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove);
    const id = setInterval(() => setSecs(Math.round(performance.now() / 1000)), 1000);
    return () => {
      window.removeEventListener('mousemove', onMove);
      clearInterval(id);
    };
  }, [on]);
  if (!on) return null;
  const fmt = (n) => String(n).padStart(4, '0');
  const lbl = flavor?.cursorHudLabels || { primary: 'cursor', secondary: 'session' };
  return (
    <div className="hud" aria-hidden="true">
      <div>{lbl.primary} [<b>{fmt(x)}</b>, <b>{fmt(y)}</b>]</div>
      <div>{lbl.secondary} · <b>{secs}s</b></div>
    </div>
  );
}

function HeroIdentity() {
  const { flavor } = useVibe();
  return (
    <div className="hero-id">
      <div>
        <h1>
          shreshth<br />
          kharbanda<span className="accent">.</span>
        </h1>
        {flavor.heroSub && (
          <div className="hero-vibe-tag">{flavor.heroSub}</div>
        )}
        <p className="sub">
          <span style={{color:'var(--fg)'}}>product engineer @ LiteLLM.</span> {'ex‑AWS Bedrock. ex‑Tesla.'}
          <br /><br />
          AI made me a true product engineer. i work right next to customers, ship fast, and take bigger swings than i could alone.
        </p>
        <ul className="shipped" aria-label="shipped">
          <li><b>contour</b>: a long-running coding + ops agent i built at AWS. 25+ engineers used it.</li>
          <li><a href={AWS_AGENTCORE_GA} target="_blank" rel="noopener"><b>agentcore guardrails ↗</b></a>: safety for AI agents in production. {'0 → 1'} with 50+ customers.</li>
          <li><a href={GITHUB_PRS} target="_blank" rel="noopener"><b>litellm ↗</b></a>: 140+ merged PRs in 10 weeks. agent identity, MCP auth, guardrails on tool calls.</li>
        </ul>
      </div>
      <div className="meta">
        <b>status</b><span className="v">open to product engineer roles</span>
        <b>based</b><span className="v">Seattle, WA</span>
        <b>email</b><span className="v">shreshthkharbanda1@gmail.com</span>
        <b>cell</b><span className="v">(404) 510-6272</span>
        <b>github</b><span className="v"><a href={GITHUB_PRS} target="_blank" rel="noopener" style={{color:'var(--accent)',textDecoration:'none',borderBottom:'1px dashed var(--accent-d)'}}>140+ merged PRs ↗</a></span>
        <b>résumé</b><span className="v"><a href="/resume" style={{color:'var(--accent)',textDecoration:'none',borderBottom:'1px dashed var(--accent-d)'}}>view ↗</a></span>
        {flavor.heroByline && (
          <>
            <b>vibe</b><span className="v" style={{color:'var(--accent)'}}>{flavor.icon} {flavor.heroByline}</span>
          </>
        )}
      </div>
    </div>
  );
}

// Small floating chip in the bottom-right that surfaces the current vibe and
// lets people peace out back to default. Only visible when a vibe is active.
function VibeRibbon({ vibe, onReset }) {
  const flavor = VIBE_FLAVOR[vibe];
  if (!flavor || vibe === 'default') return null;
  return (
    <div className="vibe-ribbon" role="status" aria-label={`current vibe: ${flavor.label}`}>
      <span className="vibe-ribbon-icon">{flavor.icon}</span>
      <span className="vibe-ribbon-label">vibe: <b>{flavor.label}</b></span>
      {flavor.ribbonText && (
        <span className="vibe-ribbon-tag">// {flavor.ribbonText}</span>
      )}
      <button className="vibe-ribbon-x" onClick={onReset} aria-label="reset to default vibe" title="reset vibe">✕</button>
    </div>
  );
}

export default function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  useThemeVars(t);

  const [matrix, setMatrix] = React.useState(false);
  const [unlocked, setUnlocked] = React.useState(false);
  const [autopilot, setAutopilot] = React.useState(false);
  const [vibeOverlay, setVibeOverlay] = React.useState(null);

  const onVibe = React.useCallback((next) => {
    const preset = VIBES[next];
    if (!preset) return;
    setTweak({ vibe: next, accent: preset.accent, bgPreset: preset.bg });
    if (next !== 'default') setVibeOverlay(next);
  }, [setTweak]);

  React.useEffect(() => {
    const trigger = () => setMatrix(true);
    window.addEventListener('__matrix', trigger);
    const triggerAuto = () => setAutopilot(true);
    window.addEventListener('__autopilot', triggerAuto);
    return () => {
      window.removeEventListener('__matrix', trigger);
      window.removeEventListener('__autopilot', triggerAuto);
    };
  }, []);

  const flavor = VIBE_FLAVOR[t.vibe] || VIBE_FLAVOR.default;
  const chips = [
    { c: 'ask anything',  k: '✦', primary: true, hint: 'AI · talk to my bio' },
    { c: 'autopilot',  k: '$', primary: true, hint: '▶ run the auto-tour' },
    { c: 'whoami',     k: '$' },
    { c: 'thesis',     k: '$' },
    { c: 'about',      k: '$' },
    { c: 'experience', k: '$' },
    { c: 'career',     k: '$' },
    { c: 'projects',   k: '$' },
    { c: 'resume',     k: '$' },
    { c: 'contact',    k: '$' },
    { c: 'sudo hire', k: '#' },
    ...(flavor.cmdChipsExtra || []),
  ];

  return (
    <VibeProvider vibe={t.vibe}>
      <div className="stars" aria-hidden="true" />
      <CursorGlow />
      <TopBar vibe={t.vibe} />
      <SideRail />
      <main className="page">
        <section id="hero" data-screen-label="hero" className="hero">
          <HeroIdentity />
          <HeroTerminal
            tweaks={t}
            setTweak={setTweak}
            onVibe={onVibe}
            onMatrix={() => setMatrix(true)}
            onUnlock={() => setUnlocked(true)}
            bootExtra={flavor.bootExtra}
          />
          <div className="cmd-chips">
            {chips.map((x) => (
              <button key={x.c} className={'cmd-chip' + (x.primary ? ' primary' : '')}
                      onClick={() => {
                        if (x.c === 'ask anything') {
                          window.dispatchEvent(new CustomEvent('__askprompt'));
                          return;
                        }
                        const ev = new CustomEvent('__runcmd', { detail: x.c });
                        window.dispatchEvent(ev);
                      }}>
                <span className="k">{x.k}</span>{x.c}
                {x.primary && <span className="cmd-chip-hint">{x.hint}</span>}
              </button>
            ))}
          </div>
        </section>

        <Thesis />
        <OriginStory />
        <Experience />
        <Career />
        <Projects />
        <Hackathons />
        <NextChapter />
        <Contact />

        <footer className="footer">
          <span>© 2026 <b>Shreshth Kharbanda</b></span>
          <span>built with the same hands that wrote this résumé</span>
          <span className="spacer" />
          <span style={{ color: 'var(--fg-3)' }}>
            {(VIBES[t.vibe] || VIBES.default).footerHint}
          </span>
        </footer>
      </main>

      <CursorHud on={t.cursorHud} />
      <VibeRibbon vibe={t.vibe} onReset={() => onVibe('default')} />
      <EmailDialog />
      {matrix && <MatrixRain onClose={() => setMatrix(false)} />}
      {unlocked && <UnlockedManifesto onClose={() => setUnlocked(false)} />}
      {autopilot && <AutopilotPortal onClose={() => setAutopilot(false)} />}
      {vibeOverlay && <VibeOverlay vibe={vibeOverlay} onDone={() => setVibeOverlay(null)} />}
    </VibeProvider>
  );
}
