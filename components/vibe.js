'use client';

// Vibe context — the deep flavor pack.
// Each vibe carries a wide bag of overrides so picking a vibe doesn't just
// swap colors — it reflavors text in many surfaces across the portfolio.
// Components reach in for the bits they care about via useVibe().

import * as React from 'react';

export const VIBE_FLAVOR = {
  default: {
    label: 'default',
    icon: '·',
    ribbonText: '',
    bootExtra: [],
    heroSub: null,
    heroByline: null,
    sectionMetas: {},
    cmdChipsExtra: [],
    storyTick: null,
    storyStamps: {},
    commitRefs: {},
    careerFilePrefix: null,
    careerFileSuffix: null,
    projectFiles: {},
    hackathonSuffix: null,
    cursorHudLabels: null,
  },

  siliconvalley: {
    label: 'silicon valley',
    icon: '🚀',
    ribbonText: 'this is a SALES doc · not magnets, music',
    bootExtra: [
      { t: 'dim', s: '[ok] pivoting product/market fit ... done' },
      { t: 'dim', s: '[ok] burning runway @ 18mo ... healthy' },
      { t: 'dim', s: '[ok] middle-out compression v5.2 loaded' },
      { t: 'dim', s: '[ok] anti-hooli measures: engaged' },
      { t: 'dim', s: '[ok] sales-driven engineering culture: enabled' },
    ],
    heroSub: '// pivoting this portfolio every 6 months · TAM: ∞ · pre-seed → series Z',
    heroByline: 'always be closing',
    sectionMetas: {
      thesis:     'the founder memo',
      story:      'seed → series Z',
      experience: '--graph --tip-to-tip',
      career:     'ARR > 0 highlights',
      projects:   'side bets · pre-PMF',
      hackathons: 'YC rejections turned wins',
      next:       'raising · YC W26',
      contact:    'pre-IPO inquiries only',
    },
    cmdChipsExtra: [
      { c: 'pivot', k: '#', primary: true, hint: '↻ always be closing' },
    ],
    // Story year tick (the big "2019 → 2026" label on the left of story).
    storyTick: 'seed → series Z',
    // Per-block "stamp" footnotes (appended in italics to the existing stamp).
    storyStamps: {
      0: '· founder mode',
      1: '· TAM expanding',
      2: '· first $ARR',
      3: '· apprenticeship round',
      4: '· launching weekly',
    },
    // Override git refs in the experience timeline (keyed by commit hash).
    commitRefs: {
      e5c18f3: 'HEAD → unicorn-track',  // current gig (LiteLLM)
      a7f2cd1: 'tag: hooli-arc',        // AWS
      '4e09a3b': 'tag: series-A',          // Tesla
      '38bd5e9': 'tag: scale-arc',         // Chewy
      b0a1d24: 'tag: pre-pmf',           // JoDi
    },
    // Transform career file labels (e.g. `$ cat guardrails-for-ai-agents.md`).
    // Returns the line to render instead.
    careerFilePrefix: '$ pitch',           // "$ pitch <title>.deck"
    careerFileSuffix: '.deck',
    // Per-project file path overrides (keyed by current `file` value).
    projectFiles: {
      'projects/contour.ts':   'projects/pied-piper.ts',
      'projects/atma.bot':     'projects/aviato.bot',
      'projects/curiosity.c':  'projects/hooli-xyz.c',
    },
    // Suffix for hackathon "where" lines.
    hackathonSuffix: ' · est. before runway',
    // Cursor HUD relabels.
    cursorHudLabels: { primary: 'burn rate', secondary: 'runway' },
  },

  friends: {
    label: 'friends',
    icon: '☕',
    ribbonText: 'we were on a break · how YOU doin?',
    bootExtra: [
      { t: 'dim', s: '[ok] booting central perk ... open till midnight' },
      { t: 'dim', s: '[ok] smelly cat service started' },
      { t: 'dim', s: '[ok] pivot · PIVOT · pivot · loaded' },
      { t: 'dim', s: '[ok] unagi: state of total awareness' },
      { t: 'dim', s: '[ok] joey doesn\'t share food.service mounted' },
    ],
    heroSub: '// could this portfolio BE any more available? · the one with the engineer',
    heroByline: 'how YOU doin?',
    sectionMetas: {
      thesis:     'the one with the opinion',
      story:      'the one with the origin',
      experience: 'the one with the git log',
      career:     'the one with the launches',
      projects:   'the one with the side bets',
      hackathons: 'the one with the trophies',
      next:       'the one with the pivot',
      contact:    'the one where we get coffee',
    },
    cmdChipsExtra: [
      { c: 'pivot!', k: '✦', primary: true, hint: 'PIVOT! PIVOT! PIVOT!' },
    ],
    storyTick: 'season 1 → 10',
    storyStamps: {
      0: '· the one with the badge',
      1: '· the one with the closed café',
      2: '· the one with the agency',
      3: '· the one with the apprenticeships',
      4: '· the one with the customer',
    },
    commitRefs: {
      e5c18f3: 'HEAD → could-i-BE',
      a7f2cd1: 'tag: the-one-in-vegas',
      '4e09a3b': 'tag: we-were-on-a-break',
      '38bd5e9': 'tag: smelly-cache',
      b0a1d24: 'tag: pivot',
    },
    careerFilePrefix: '$ play',              // "$ play the-one-with-...md"
    careerFileSuffix: '.md',
    careerTitlePrefix: 'the-one-with-',        // "the-one-with-<slug>.md"
    projectFiles: {
      'projects/contour.ts':   'projects/smelly-cat.ts',
      'projects/atma.bot':     'projects/unagi.bot',
      'projects/curiosity.c':  'projects/pivot.c',
    },
    hackathonSuffix: ' · the one with the trophy',
    cursorHudLabels: { primary: 'couch', secondary: 'episode' },
  },

  nyc: {
    label: 'nyc',
    icon: '🗽',
    ribbonText: 'mind the gap · stand clear of the closing doors',
    bootExtra: [
      { t: 'dim', s: '[ok] standing clear of the closing doors ...' },
      { t: 'dim', s: '[ok] $5 bodega coffee acquired (no receipt)' },
      { t: 'dim', s: '[ok] F train: delayed (normal)' },
      { t: 'dim', s: '[ok] don\'t make eye contact ... done.' },
      { t: 'dim', s: '[ok] tipped 20%.service.mounted' },
    ],
    heroSub: '// based in NYC of the soul · F train delayed since 2003 · pizza > everything',
    heroByline: 'walk faster',
    sectionMetas: {
      thesis:     'unsolicited advice',
      story:      'this stop: origin',
      experience: 'express train',
      career:     '$5 slice highlights',
      projects:   'street meat · halal cart',
      hackathons: 'subway showtime!',
      next:       'showtime! looking for work',
      contact:    'no service this weekend',
    },
    cmdChipsExtra: [
      { c: 'subway', k: '$', primary: true, hint: '🚇 check the trains' },
    ],
    storyTick: 'stop 01 → stop 07',
    storyStamps: {
      0: '· uptown local',
      1: '· g train delayed',
      2: '· express service',
      3: '· transfer at 14th',
      4: '· this stop is brooklyn',
    },
    commitRefs: {
      e5c18f3: 'HEAD → 7-express',
      a7f2cd1: 'tag: transfer-at-14th',
      '4e09a3b': 'tag: f-train-delayed',
      '38bd5e9': 'tag: l-train-shutdown',
      b0a1d24: 'tag: bodega-grind',
    },
    careerFilePrefix: '$ cat',
    careerFileSuffix: '.subway',           // "$ cat <slug>.subway"
    projectFiles: {
      'projects/contour.ts':   'projects/halal-cart.ts',
      'projects/atma.bot':     'projects/bodega.bot',
      'projects/curiosity.c':  'projects/dollar-slice.c',
    },
    hackathonSuffix: ' · next stop: brooklyn',
    cursorHudLabels: { primary: 'subway', secondary: 'next train' },
  },
};

const VibeContext = React.createContext({
  vibe: 'default',
  flavor: VIBE_FLAVOR.default,
});

export function VibeProvider({ vibe, children }) {
  const value = React.useMemo(
    () => ({ vibe, flavor: VIBE_FLAVOR[vibe] || VIBE_FLAVOR.default }),
    [vibe],
  );
  return <VibeContext.Provider value={value}>{children}</VibeContext.Provider>;
}

export function useVibe() {
  return React.useContext(VibeContext);
}
