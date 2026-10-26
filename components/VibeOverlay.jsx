'use client';

// Themed transition overlay — plays for ~4 seconds when the user picks a vibe.
// Sits at a high z-index but lets pointer events pass through so the site
// stays interactive underneath. Each "particle" is an emoji or short token
// drifting from top to bottom with a slight horizontal sway + rotation.

import * as React from 'react';

const VIBE_CONTENT = {
  siliconvalley: {
    accent: '#bef264',
    tint: 'rgba(190, 242, 100, 0.04)',
    items: [
      '🚀', '💸', '🦄', '🤖', '📈', '💎', '⚡', '🧠', '🌐', '📊',
      'YC W26', 'pivot', '$1B', 'PMF', 'ARR', 'pre-seed', 'series A',
      'middle-out', 'Pied Piper', 'Aviato', 'Hooli', 'tip-to-tip',
      'Weissman 5.2', 'compression', 'NOT MAGNETS', 'box',
      'Sand Hill', 'Stanford', 'always be closing', 'algorithm',
      'B2B SaaS', 'TAM', 'CAC < LTV', 'flywheel', 'moat', 'rev share',
      'GTM', 'launch week', '10x engineer', 'ship it', 'unicorn',
      'this is a SALES doc', 'not a tablet, a phone',
    ],
  },
  friends: {
    accent: '#f472b6',
    tint: 'rgba(244, 114, 182, 0.05)',
    items: [
      '☕', '🎸', '🛋️', '🦃', '🎵', '🦞', '👰', '🥁', '🪂', '🎬',
      'PIVOT!', "could I BE more?", "how YOU doin'?",
      'we were on a break', 'smelly cat', 'unagi', 'Central Perk',
      'apt #20', 'apt #19', 'Joey', 'Chandler', 'Monica', 'Ross',
      'Rachel', 'Phoebe', 'Gunther', 'oh. my. god.',
      "they don't know that we know", 'pheebs', 'janice', 'lobsters',
      "I'll be there for you", 'turkey on the head',
      'the one with the portfolio', 'WE WERE ON A BREAK',
    ],
  },
  nyc: {
    accent: '#fbbf24',
    tint: 'rgba(251, 191, 36, 0.04)',
    items: [
      '🚕', '🥯', '🌭', '🐀', '🗽', '🚇', '🍎', '🌃', '🥪', '🍕',
      '🎷', '🌉', '🚖', '🧤', '🎟️',
      'F train', '7 express', 'L train', 'A C E',
      '$5 slice', 'stand clear of the closing doors',
      'next stop:', "don't honk", 'walk faster', 'pls move in',
      '14th & Broadway', 'Williamsburg', 'Brooklyn', 'Queens',
      'Manhattan', 'Bronx', 'SoHo', 'meatpacking', 'LES',
      'street meat', 'halal cart', 'dollar slice', 'bodega',
      'mind the gap', 'showtime!', 'no service this weekend',
      'subway: delayed', '$1.50 hot dog',
    ],
  },
};

// Per-particle randomization so each particle is unique without huge bundles.
function rand(min, max) { return Math.random() * (max - min) + min; }
function pick(arr)      { return arr[Math.floor(Math.random() * arr.length)]; }

export function VibeOverlay({ vibe, onDone }) {
  const data = VIBE_CONTENT[vibe];
  const particles = React.useMemo(() => {
    if (!data) return [];
    const count = 56;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      text: pick(data.items),
      left: rand(-5, 100),       // vw — slight overshoot so they don't feel pinned to grid
      delay: rand(0, 1.8),       // s
      dur: rand(3.2, 5.6),       // s — fall duration
      size: rand(14, 28),        // px
      rotate: rand(-15, 15),     // deg final tilt
      sway: rand(-40, 40),       // px horizontal drift
      isEmoji: /^\p{Extended_Pictographic}+$/u.test(data.items[i % data.items.length]),
    }));
  }, [data]);

  // Auto-dismiss after the longest particle lifespan (delay+dur) + small buffer.
  React.useEffect(() => {
    if (!data) return;
    const id = setTimeout(onDone, 5200);
    return () => clearTimeout(id);
  }, [data, onDone]);

  if (!data) return null;

  return (
    <>
      <style>{styles}</style>
      <div className="vibe-overlay" aria-hidden="true"
           style={{ '--vibe-accent': data.accent, '--vibe-tint': data.tint }}>
        <div className="vibe-tint" />
        {particles.map((p) => (
          <span key={p.id} className={'vibe-particle' + (p.isEmoji ? ' is-emoji' : '')}
                style={{
                  left: p.left + 'vw',
                  fontSize: p.size + 'px',
                  animationDelay: p.delay + 's',
                  animationDuration: p.dur + 's',
                  '--rot': p.rotate + 'deg',
                  '--sway': p.sway + 'px',
                }}>{p.text}</span>
        ))}
      </div>
    </>
  );
}

const styles = `
  .vibe-overlay {
    position: fixed; inset: 0;
    z-index: 9999;
    pointer-events: none;
    overflow: hidden;
    /* the overlay container itself fades out at the end so nothing snaps */
    animation: vibeFade 5.2s ease forwards;
  }
  .vibe-tint {
    position: absolute; inset: 0;
    background:
      radial-gradient(ellipse at 50% 0%, var(--vibe-tint), transparent 70%),
      linear-gradient(180deg, var(--vibe-tint), transparent 50%);
    mix-blend-mode: screen;
  }
  .vibe-particle {
    position: absolute;
    top: -10vh;
    color: var(--vibe-accent);
    font-family: var(--font), ui-monospace, monospace;
    font-weight: 600;
    letter-spacing: 0.02em;
    white-space: nowrap;
    text-shadow:
      0 0 14px color-mix(in oklab, var(--vibe-accent) 60%, transparent),
      0 0 2px rgba(0, 0, 0, 0.6);
    will-change: transform, opacity;
    animation-name: vibeFall;
    animation-timing-function: cubic-bezier(.35, .15, .55, 1);
    animation-fill-mode: forwards;
    opacity: 0;
  }
  .vibe-particle.is-emoji {
    /* emojis don't need the glow halo; it can look weird on the unicode */
    text-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
    filter: saturate(1.1);
  }
  @keyframes vibeFall {
    0%   { transform: translate3d(0, 0, 0) rotate(0deg);            opacity: 0; }
    12%  { opacity: 1; }
    100% { transform: translate3d(var(--sway), 110vh, 0) rotate(var(--rot)); opacity: 0; }
  }
  @keyframes vibeFade {
    0%, 80% { opacity: 1; }
    100%    { opacity: 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    .vibe-particle { animation-duration: 0.5s !important; opacity: 0; }
  }
`;
