'use client';

// Interactive playable terminal at the top of the site. Real command loop with
// history (↑/↓), tab completion, easter eggs.

import * as React from 'react';

const HOSTNAME = 'shreshth.dev';
const USER = 'shreshth';

// Bio + system prompt live server-side (see lib/bio.js + app/api/ask/route.js).
// The client just POSTs a question to /api/ask and renders the reply.

const FORTUNES = [
  'an agent that doesn\'t know what tools it can call is just a markov chain with anxiety.',
  'you can\'t grep your way out of a customer problem.',
  'all models are wrong; the useful ones have an SLA.',
  'the best feedback loop is a customer with your phone number.',
  'RTFM is just an invitation to write better docs.',
  'production is the staging environment for the next thing.',
  'every distributed system has at least one race condition you haven\'t named yet.',
  'the stack trace begins with you.',
  'a feature flag is just a promise with a kill switch.',
  'if your API takes more than five lines to demo, it has six lines too many.',
  'ship → learn → ship faster.',
  'code is cheap. knowing what to build is the job.',
  'the best spec is a customer on a call.',
  'observability is just hindsight you set up in advance.',
  'the road from prototype to production is paved with edge cases.',
  'every "temporary" solution is a permanent commitment in disguise.',
  'an agent is only as good as the eval that tells you it\'s stuck.',
  'the user is always right about the problem. rarely about the fix.',
  'shipping is the only feature that matters; everything else is implementation detail.',
];

function TermSpinner() {
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  const period = 1.4;
  return (
    <span className="term-spin" aria-label="thinking">
      <svg viewBox="0 0 24 24" width="22" height="22">
        <g>
          {angles.map((a, i) => (
            <line
              key={a}
              x1="12" y1="12" x2="12" y2="2"
              stroke="currentColor"
              strokeLinecap="round"
              transform={`rotate(${a} 12 12)`}
            >
              <animate attributeName="opacity"
                values="0.12;1;0.12"
                dur={`${period}s`}
                begin={`${(i * period) / angles.length}s`}
                repeatCount="indefinite" />
              <animate attributeName="stroke-width"
                values="0.8;2.6;0.8"
                dur={`${period}s`}
                begin={`${(i * period) / angles.length}s`}
                repeatCount="indefinite" />
            </line>
          ))}
          <circle cx="12" cy="12" r="2" fill="currentColor">
            <animate attributeName="r"
              values="1.2;2.4;1.2"
              dur={`${period}s`}
              repeatCount="indefinite" />
            <animate attributeName="opacity"
              values="0.5;1;0.5"
              dur={`${period}s`}
              repeatCount="indefinite" />
          </circle>
        </g>
      </svg>
    </span>
  );
}

const QUESTION_WORDS = new Set([
  'who', 'what', 'whats', "what's", 'why', 'how', 'when', 'where', 'which',
  'is', 'are', 'does', 'do', 'did', 'can', 'could', 'would', 'should', 'will',
  'has', 'have', 'tell', 'describe', 'explain',
]);
function looksLikeQuestion(raw) {
  const words = raw.trim().split(/\s+/);
  if (raw.trim().endsWith('?')) return true;
  return words.length >= 3 && QUESTION_WORDS.has(words[0].toLowerCase());
}

const VIBE_OPTS  = ['default', 'silicon-valley', 'friends', 'nyc'];
const ACCENT_OPTS = ['violet', 'teal', 'amber', 'magenta', 'pink', 'lime', 'sky'];
const BG_OPTS     = ['midnight', 'graphite', 'navy'];
const FONT_OPTS   = ['jetbrains', 'ibm', 'space', 'geist'];
const DENSITY_OPTS = ['compact', 'regular', 'comfy'];

// Vibe display name → internal key. The internal key (used in TWEAK state)
// has no dash because it doubles as an object key elsewhere; the user-facing
// names use a dash so `silicon-valley` is readable as a single token.
const VIBE_ALIAS = { 'silicon-valley': 'siliconvalley', siliconvalley: 'siliconvalley',
                     friends: 'friends', nyc: 'nyc', default: 'default' };

function makeCommands({ unlock, triggerMatrix, scrollTo, openLink, clear,
                        setTweak, setVibe, tweaksRef,
                        append, setLines, lastFortuneIdx }) {
  // Small helper — print "command not found" style usage with valid options.
  const usage = (cmd, opts, current) => [
    { t: 'dim',  s: `usage: ${cmd} <${opts.join('|')}>` },
    current != null
      ? { t: 'accent', s: `  current: ${current}` }
      : null,
  ].filter(Boolean);

  const helpRun = () => {
        const row = (c, d) => ({ t: 'line', s: `  ${c.padEnd(16, ' ')}${d}` });
        return [
          { t: 'heading', s: 'available commands' },
          { t: 'dim',     s: '── essentials ────────────────────────────────────────────' },
          row('whoami',      'a one-line story of me'),
          row('thesis',      'how i think engineering is changing'),
          row('about',       'jump to my origin story'),
          row('experience',  'jump to git log of my career'),
          row('career',      'jump to my career launches'),
          row('projects',    'jump to what i\'ve been building'),
          row('hackathons',  'jump to my hackathon trophy rack'),
          row('next',        'jump to working together'),
          row('contact',     'how to reach me'),
          row('resume',      'open my résumé'),
          row('stack',       'the tools i reach for'),
          row('coffee',      'open a mail draft — let\'s actually grab one'),
          row('hire',        'open a mail draft about working together'),
          row('ask <q>',     'ask anything · AI (or just type any question)'),
          { t: 'dim',     s: '── customize ─────────────────────────────────────────────' },
          row('vibe <name>',     `${VIBE_OPTS.join(' · ')}`),
          row('theme <color>',   `${ACCENT_OPTS.join(' · ')}`),
          row('bg <preset>',     `${BG_OPTS.join(' · ')}`),
          row('font <name>',     `${FONT_OPTS.join(' · ')}`),
          row('density <name>',  `${DENSITY_OPTS.join(' · ')}`),
          row('scanlines',       'toggle scanline effect (or scanlines on|off)'),
          row('hud',             'toggle cursor HUD overlay (or hud on|off)'),
          { t: 'dim',     s: '── easter eggs ───────────────────────────────────────────' },
          row('secrets',     'catalogue of every hidden command + shell sim'),
          row('matrix',      'follow the violet rabbit'),
          row('autopilot',   'auto-tour of my career, claude-code style'),
          row('sudo hire',   'unlock the hidden hire-me note'),
          row('fortune',     'a sharp one-liner about software'),
          row('cowsay <msg>','ask the cow'),
          row('man me',      'read my manpage'),
          row('top',         'what i\'m running on most cycles'),
          { t: 'dim',     s: '── keys ──────────────────────────────────────────────────' },
          { t: 'line',    s: '  tab — autocomplete · ↑/↓ — history · ⌘L / ctrl+L — clear' },
          { t: 'dim',     s: 'AI: type a question, or `ask <your question>`.' },
        ];
      };

  return {
    help:   { desc: 'show available commands', run: helpRun },
    manual: { desc: 'alias for help',          run: helpRun },
    '?':    { desc: 'alias for help',          run: helpRun },
    ask: {
      desc: 'ask anything about me — powered by AI',
      run: async (args) => {
        const q = args.join(' ').trim();
        if (!q) {
          return [
            { t: 'dim',    s: 'usage: ask <question>' },
            { t: 'dim',    s: 'examples:' },
            { t: 'dim',    s: '  ask why should i hire you' },
            { t: 'dim',    s: '  ask what are your biggest gaps' },
            { t: 'dim',    s: '  ask how did you measure contour' },
            { t: 'accent', s: 'rate limit: 25 ai calls per day per visitor.' },
          ];
        }
        const spinnerKey = '__askspin_' + Date.now();
        append([{ t: 'spinner', s: 'thinking — chatting with my bio', key: spinnerKey }]);
        try {
          const res = await fetch('/api/ask', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ question: q }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            throw new Error(data?.error || `HTTP ${res.status}`);
          }
          const reply = data?.reply || '';
          setLines((prev) => prev.filter((l) => !l || l.key !== spinnerKey));
          const fmt = (txt) => txt
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
            .replace(/`([^`]+)`/g, '<code class="term-code">$1</code>')
            // make cited links clickable (text is already HTML-escaped above)
            .replace(/(https:\/\/[^\s<)]+[^\s<).,])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
          const lines = String(reply || '').split('\n').map((s) => ({
            t: 'line',
            s: '  ' + fmt(s),
            html: true,
          }));
          const model = String(data?.model || '').replace(/^[^/]+\//, '').replace(/:free$/, '');
          const out = [
            { t: 'accent', s: '✦ ask:' },
            ...lines,
            { t: 'dim',    s: `  (answers come from my bio${model ? ` · ${model}, a free model` : ''} · follow-ups → shreshthkharbanda1@gmail.com)` },
          ];
          if (data?.warning) {
            out.push({ t: 'warn', s: '  ⚠ ' + data.warning });
          }
          return out;
        } catch (e) {
          setLines((prev) => prev.filter((l) => !l || l.key !== spinnerKey));
          return [
            { t: 'crit', s: '  AI call failed: ' + (e?.message || String(e)) },
            { t: 'dim',  s: '  fall back: shreshthkharbanda1@gmail.com' },
          ];
        }
      },
    },

    whoami: {
      desc: 'short intro',
      run: () => [
        { t: 'heading', s: 'shreshth kharbanda' },
        { t: 'line', s: '  product engineer @ litellm · ex-aws bedrock · ex-tesla' },
        { t: 'line', s: '  litellm: 30+ customer engagements · $1M+ in revenue · 140+ merged PRs in 10 weeks' },
        { t: 'line', s: '  aws: launched agentcore guardrails 0 → 1 with 50+ customers' },
        { t: 'line', s: '  aws: idea + design lead on stateful guardrails (re:invent)' },
        { t: 'line', s: '  contour: a long-running coding + ops agent · 25+ engineers used it' },
        { t: 'accent', s: '  AI made me a true product engineer.' },
      ],
    },
    thesis: {
      desc: 'how i think engineering is changing',
      run: () => { scrollTo('thesis'); return [{ t: 'dim', s: '→ scrolling to ./thesis' }]; },
    },
    about: {
      desc: 'jump to story',
      run: () => { scrollTo('story'); return [{ t: 'dim', s: '→ scrolling to ./about' }]; },
    },
    experience: {
      desc: 'jump to git log',
      run: () => { scrollTo('experience'); return [{ t: 'dim', s: '→ scrolling to ./experience' }]; },
    },
    projects: {
      desc: 'jump to projects',
      run: () => { scrollTo('projects'); return [{ t: 'dim', s: '→ scrolling to ./projects' }]; },
    },
    career: {
      desc: 'jump to career launches',
      run: () => { scrollTo('career'); return [{ t: 'dim', s: '→ scrolling to ./career' }]; },
    },
    hackathons: {
      desc: 'jump to hackathons',
      run: () => { scrollTo('hackathons'); return [{ t: 'dim', s: '→ scrolling to ./hackathons' }]; },
    },
    next: {
      desc: 'jump to what\'s next',
      run: () => { scrollTo('next'); return [{ t: 'dim', s: '→ scrolling to ./next' }]; },
    },
    contact: {
      desc: 'how to reach me',
      run: () => [
        { t: 'heading', s: 'contact' },
        { t: 'line', s: '  email     shreshthkharbanda1@gmail.com' },
        { t: 'line', s: '  phone     (404) 510-6272' },
        { t: 'line', s: '  linkedin  linkedin.com/in/skharbanda' },
        { t: 'line', s: '  github    github.com/shrey-berri' },
        { t: 'line', s: '  website   kharbandas.com' },
        { t: 'accent', s: '  prefer email. i reply fast.' },
      ],
    },
    resume: {
      desc: 'open résumé',
      run: () => {
        openLink('/resume');
        return [{ t: 'dim', s: '→ opening résumé.html in a new tab.' }];
      },
    },
    stack: {
      desc: 'tools',
      run: () => [
        { t: 'heading', s: 'the stack I reach for' },
        { t: 'line', s: '  langs    typescript · python · java · go · c/c++ · swift' },
        { t: 'line', s: '  ai/ml    pytorch · transformers · agent frameworks · vector dbs' },
        { t: 'line', s: '  cloud    aws (bedrock, glue, s3, dynamo) · gcp · terraform · docker' },
        { t: 'line', s: '  web      react · next · node · vue · react native' },
        { t: 'line', s: '  systems  distributed messaging · ETL @ millions of rows' },
      ],
    },
    coffee: {
      desc: 'caffeinated meeting',
      run: () => {
        window.dispatchEvent(new CustomEvent('__email_compose', { detail: {
          subject: 'coffee ☕',
          body: 'hey shreshth — here are 3 windows that work for me:\n\n1.\n2.\n3.\n\nwhere i\'m based:',
        }}));
        return [
          { t: 'heading', s: '☕ coffee with shreshth — accepted' },
          { t: 'line',    s: '  i\'m in seattle, but i fly often.' },
          { t: 'line',    s: '  → opening compose dialog · pick mail app or gmail.' },
          { t: 'accent',  s: '  i\'ll bring questions. you bring problems.' },
        ];
      },
    },
    clear: {
      desc: 'clear',
      run: () => { clear(); return []; },
    },
    cat: {
      desc: 'cat',
      run: (args) => {
        const file = args[0] || '';
        if (!file) return [{ t: 'crit', s: 'cat: missing file. try `cat about.md`' }];
        if (/about/.test(file)) {
          return [
            { t: 'heading', s: 'about.md' },
            { t: 'line', s: '  in march 2020 the world went indoors. i was 16, in seattle,' },
            { t: 'line', s: '  fresh off winning top-15 nationally in mobile app dev. i started' },
            { t: 'line', s: '  cold-calling local cafés and salons whose doors had just closed.' },
            { t: 'accent', s: '  "i\'ll build you a site for free. you keep the customers."' },
            { t: 'line', s: '  that hustle became JoDi Services — a digital agency that ran for' },
            { t: 'line', s: '  two years, shipped 25+ projects, and ended up serving global' },
            { t: 'line', s: '  clients like a luxury architecture firm designing flagship spaces' },
            { t: 'line', s: '  for Apple, Louis Vuitton, and Balenciaga.' },
            { t: 'dim', s: '  → keep scrolling for the long version.' },
          ];
        }
        if (/thesis/.test(file)) {
          return [
            { t: 'heading', s: 'thesis.md' },
            { t: 'line', s: '  code is getting cheap. the hard part was never typing.' },
            { t: 'line', s: '  it\'s knowing what to build, for whom, and whether it worked.' },
            { t: 'accent', s: '  AI made me a true product engineer: close to customers, shipping fast, bigger swings.' },
            { t: 'dim', s: '  → `thesis` to jump to the full version.' },
          ];
        }
        if (/(resume|cv)/.test(file)) {
          openLink('/resume');
          return [{ t: 'dim', s: '→ opening résumé.html in a new tab.' }];
        }
        if (/secret/.test(file)) {
          return [
            { t: 'crit', s: 'permission denied. (this folder doesn\'t cat.)' },
            { t: 'dim',  s: '  but try: `secrets` for the catalogue · or `sudo hire` to unlock the note.' },
          ];
        }
        return [{ t: 'crit', s: `cat: ${file}: no such file. try \`ls\`.` }];
      },
    },
    sudo: {
      desc: 'priv',
      run: (args) => {
        const sub = (args[0] || '').toLowerCase();
        if (['hire', 'hire-me', 'cofound', 'co-found', 'cofounder'].includes(sub)) {
          unlock();
          return [
            { t: 'warn',   s: '[sudo] authenticating intent ...' },
            { t: 'ok',     s: '[sudo] match found: product engineer.' },
            { t: 'accent', s: 'unlocking ./next/hire-me.md ...' },
          ];
        }
        return [{ t: 'crit', s: 'sudo: command unknown. try `sudo hire`.' }];
      },
    },
    secrets: {
      desc: 'list hidden commands',
      run: () => [
        { t: 'heading', s: 'hidden commands (the .secrets/ folder, decrypted)' },
        { t: 'dim',     s: '── meta ──────────────────────────────────────────────────' },
        { t: 'line',    s: '  fortune        — a sharp one-liner about software' },
        { t: 'line',    s: '  cowsay <msg>   — the cow says what you tell her to' },
        { t: 'line',    s: '  top            — what i\'m running on most cycles' },
        { t: 'line',    s: '  nvidia-smi     — check my gpus' },
        { t: 'line',    s: '  man me         — read the manpage' },
        { t: 'line',    s: '  matrix         — follow the violet rabbit' },
        { t: 'line',    s: '  autopilot      — claude-code style auto-tour' },
        { t: 'line',    s: '  sudo hire      — unlock the hidden hire-me note' },
        { t: 'dim',     s: '── shell sim ─────────────────────────────────────────────' },
        { t: 'line',    s: '  vim · :q · :wq · :q! · nano · emacs' },
        { t: 'line',    s: '  rm · rm-rf · sudo_rm · sandwich · cd · pwd · ls · date' },
        { t: 'line',    s: '  git blame · git push · git commit · git status' },
        { t: 'line',    s: '  npm install <pkg> · pip install <pkg> · kubectl get pods · ping' },
        { t: 'line',    s: '  hi · hello · hello world · 42 · hire · coffee' },
        { t: 'dim',     s: '── silicon valley vibe 🚀 ────────────────────────────────' },
        { t: 'line',    s: '  pivot · tam · arr · runway · yc · pmf' },
        { t: 'line',    s: '  pied-piper · aviato · hooli' },
        { t: 'dim',     s: '── friends vibe ☕ ───────────────────────────────────────' },
        { t: 'line',    s: '  pivot! · unagi · smelly-cat · lobsters · central-perk · we-were-on-a-break' },
        { t: 'dim',     s: '── nyc vibe 🗽 ───────────────────────────────────────────' },
        { t: 'line',    s: '  subway · mta · slice · bagel · bodega · showtime · f-train · l-train' },
        { t: 'dim',     s: '  also: ↑/↓ history · ⇥ tab-complete · ⌘L clear · AI is opt-in via `ask`' },
        { t: 'accent',  s: '  customize: vibe <name> · theme <color> · bg <preset> · font <name>' },
      ],
    },
    theme: {
      desc: 'change accent color',
      run: (args) => {
        const v = (args[0] || '').toLowerCase();
        if (!v) return usage('theme', ACCENT_OPTS, tweaksRef.current.accent);
        if (!ACCENT_OPTS.includes(v)) return [{ t: 'crit', s: `theme: '${v}' not found. try: ${ACCENT_OPTS.join(', ')}` }];
        setTweak('accent', v);
        return [{ t: 'ok', s: `theme set → ${v}` }];
      },
    },
    vibe: {
      desc: 'switch vibe',
      run: (args) => {
        const v = (args[0] || '').toLowerCase().replace(/_/g, '-');
        if (!v) return usage('vibe', VIBE_OPTS, tweaksRef.current.vibe);
        const key = VIBE_ALIAS[v];
        if (!key) return [{ t: 'crit', s: `vibe: '${v}' not found. try: ${VIBE_OPTS.join(', ')}` }];
        setVibe(key);
        if (key === 'default') return [{ t: 'ok', s: 'vibe reset → default' }];
        return [{ t: 'accent', s: `vibe set → ${v} · enjoy the storm.` }];
      },
    },
    bg: {
      desc: 'background preset',
      run: (args) => {
        const v = (args[0] || '').toLowerCase();
        if (!v) return usage('bg', BG_OPTS, tweaksRef.current.bgPreset);
        if (!BG_OPTS.includes(v)) return [{ t: 'crit', s: `bg: '${v}' not found. try: ${BG_OPTS.join(', ')}` }];
        setTweak('bgPreset', v);
        return [{ t: 'ok', s: `bg set → ${v}` }];
      },
    },
    font: {
      desc: 'font family',
      run: (args) => {
        const v = (args[0] || '').toLowerCase();
        if (!v) return usage('font', FONT_OPTS, tweaksRef.current.font);
        if (!FONT_OPTS.includes(v)) return [{ t: 'crit', s: `font: '${v}' not found. try: ${FONT_OPTS.join(', ')}` }];
        setTweak('font', v);
        return [{ t: 'ok', s: `font set → ${v}` }];
      },
    },
    density: {
      desc: 'text density',
      run: (args) => {
        const v = (args[0] || '').toLowerCase();
        if (!v) return usage('density', DENSITY_OPTS, tweaksRef.current.density);
        if (!DENSITY_OPTS.includes(v)) return [{ t: 'crit', s: `density: '${v}' not found. try: ${DENSITY_OPTS.join(', ')}` }];
        setTweak('density', v);
        return [{ t: 'ok', s: `density set → ${v}` }];
      },
    },
    scanlines: {
      desc: 'toggle scanline effect',
      run: (args) => {
        const cur = !!tweaksRef.current.scanlines;
        const arg = (args[0] || '').toLowerCase();
        const next = arg === 'on' ? true : arg === 'off' ? false : !cur;
        setTweak('scanlines', next);
        return [{ t: 'ok', s: `scanlines → ${next ? 'on' : 'off'}` }];
      },
    },
    hud: {
      desc: 'toggle cursor HUD',
      run: (args) => {
        const cur = !!tweaksRef.current.cursorHud;
        const arg = (args[0] || '').toLowerCase();
        const next = arg === 'on' ? true : arg === 'off' ? false : !cur;
        setTweak('cursorHud', next);
        return [{ t: 'ok', s: `cursor HUD → ${next ? 'on' : 'off'}` }];
      },
    },
    matrix: {
      desc: 'rain',
      run: () => { triggerMatrix(); return [{ t: 'accent', s: 'follow the violet rabbit.' }]; },
    },
    hi:    { desc: 'hi', run: () => [{ t: 'accent', s: 'hi 👋  type `help` for commands.' }] },
    hello: { desc: 'hi', run: () => [{ t: 'accent', s: 'hello 👋  type `help` to start.' }] },
    exit:  { desc: 'no', run: () => [{ t: 'dim', s: 'you can\'t leave. but you can scroll.' }] },
    quit:  { desc: 'no', run: () => [{ t: 'dim', s: 'you can\'t leave. but you can scroll.' }] },
    rm:    { desc: 'no', run: () => [{ t: 'crit', s: 'rm: i don\'t trust you with that.' }] },
    pwd:   { desc: 'pwd', run: () => [{ t: 'line', s: `/home/${USER}/portfolio` }] },
    date:  { desc: 'now', run: () => [{ t: 'line', s: new Date().toString() }] },

    autopilot: {
      desc: 'auto-summary of me, claude-code style',
      run: () => {
        window.dispatchEvent(new CustomEvent('__autopilot'));
        return [{ t: 'accent', s: '→ launching autopilot...' }];
      },
    },
    demo: {
      desc: '',
      run: () => {
        window.dispatchEvent(new CustomEvent('__autopilot'));
        return [{ t: 'accent', s: '→ launching autopilot demo...' }];
      },
    },
    tour: {
      desc: '',
      run: () => {
        window.dispatchEvent(new CustomEvent('__autopilot'));
        return [{ t: 'accent', s: '→ launching auto-tour...' }];
      },
    },

    vim: {
      desc: '',
      run: () => [
        { t: 'warn',   s: 'vim: entered.' },
        { t: 'dim',    s: 'press :q + enter to exit. or :wq to save. or just scroll.' },
        { t: 'accent', s: 'fun fact: this entire site is faster than vim startup.' },
      ],
    },
    ':q':  { desc: '', run: () => [{ t: 'ok', s: 'you escaped vim. one of life\'s great achievements.' }] },
    ':wq': { desc: '', run: () => [{ t: 'ok', s: 'saved nothing. exited cleanly. textbook.' }] },
    ':q!': { desc: '', run: () => [{ t: 'ok', s: 'rage-quit accepted.' }] },
    nano:  { desc: '', run: () => [{ t: 'dim', s: 'good. nano-users live longer.' }] },
    emacs: { desc: '', run: () => [{ t: 'warn', s: 'a great operating system, lacking only a decent editor.' }] },

    'rm-rf':    { desc: '', run: () => [{ t: 'crit', s: 'permission denied. (i like the chaos energy though.)' }] },
    sudo_rm:    { desc: '', run: () => [{ t: 'crit', s: 'sudo: i\'m not your accomplice.' }] },

    cowsay: {
      desc: '',
      run: (args) => {
        const msg = (args.join(' ') || 'hire me').slice(0, 60);
        const bar = '─'.repeat(msg.length + 2);
        return [
          { t: 'line', pre: true, s: ' ' + bar },
          { t: 'line', pre: true, s: '< ' + msg + ' >' },
          { t: 'line', pre: true, s: ' ' + bar },
          { t: 'line', pre: true, s: '        \\   ^__^' },
          { t: 'line', pre: true, s: '         \\  (oo)\\_______' },
          { t: 'line', pre: true, s: '            (__)\\       )\\/\\' },
          { t: 'line', pre: true, s: '                ||----w |' },
          { t: 'line', pre: true, s: '                ||     ||' },
        ];
      },
    },

    fortune: {
      desc: '',
      run: () => {
        let i = Math.floor(Math.random() * FORTUNES.length);
        // Don't repeat the last fortune. If we land on it, slide one over.
        if (i === lastFortuneIdx.current && FORTUNES.length > 1) {
          i = (i + 1) % FORTUNES.length;
        }
        lastFortuneIdx.current = i;
        return [{ t: 'accent', s: '⌬  ' + FORTUNES[i] }];
      },
    },

    top: {
      desc: '',
      run: () => [
        { t: 'heading', s: 'top — processes' },
        { t: 'dim',     pre: true, s: '  PID  USER       %CPU  %MEM  TIME+   COMMAND' },
        { t: 'line',    pre: true, s: '  001  shreshth   97.3  62.1  2y364d  ship_things' },
        { t: 'line',    pre: true, s: '  002  shreshth   88.4  44.0  2y180d  customer_obsession' },
        { t: 'line',    pre: true, s: '  003  shreshth   71.0  28.8  365d    contour-agent' },
        { t: 'line',    pre: true, s: '  004  shreshth   62.9  19.2  120d    next-role.search' },
        { t: 'line',    pre: true, s: '  005  caffeine   58.0   3.4    ∞     coffee --refill' },
        { t: 'dim',     s: '  ... 47 hidden processes' },
      ],
    },

    'nvidia-smi': {
      desc: '',
      run: () => [
        { t: 'dim',    pre: true, s: '+-----------------------------------------------------------------------------+' },
        { t: 'dim',    pre: true, s: '| Shreshth-SMI 9.99.99    Driver Version: hustle-stable     CUDA Version: ∞.0 |' },
        { t: 'dim',    pre: true, s: '|-----------------------------------------+-----------------------+--------------------+' },
        { t: 'line',   pre: true, s: '| GPU  Name                         | Bus-Id              | Memory-Usage       |' },
        { t: 'line',   pre: true, s: '|   0  Shreshth Brain RTX 9090      | 0000:01:00.0        | 13313MiB / 13313MiB |' },
        { t: 'line',   pre: true, s: '|   1  Customer-Empathy Tensor Core | 0000:02:00.0        | 8192MiB  / 8192MiB  |' },
        { t: 'dim',    pre: true, s: '|-----------------------------------------+-----------------------+--------------------+' },
        { t: 'accent', s: 'utilization: 100%. workload: shipping.' },
      ],
    },

    'ps':  { desc: '', run: () => [{ t: 'dim', s: 'use `top` for the real list.' }] },
    'man': {
      desc: '',
      run: (args) => {
        if ((args[0] || '').toLowerCase() === 'me' || (args[0] || '').toLowerCase() === 'shreshth') {
          return [
            { t: 'heading', pre: true, s: 'SHRESHTH(1)            User Commands           SHRESHTH(1)' },
            { t: 'line',    s: '' },
            { t: 'line',    s: 'NAME' },
            { t: 'line',    s: '       shreshth — product engineer; ships fast' },
            { t: 'line',    s: '' },
            { t: 'line',    s: 'SYNOPSIS' },
            { t: 'line',    pre: true, s: '       shreshth [--product-engineer] [--agents] [--customer <CUSTOMER>]' },
            { t: 'line',    s: '' },
            { t: 'line',    s: 'DESCRIPTION' },
            { t: 'line',    s: '       Product engineer at LiteLLM. Ex-AWS Bedrock. Ex-Tesla.' },
            { t: 'line',    s: '       Talks to users, ships the product, measures' },
            { t: 'line',    s: '       whether it worked. Launched AWS AgentCore Guardrails. Built' },
            { t: 'line',    s: '       Contour. Founded JoDi.' },
            { t: 'line',    s: '' },
            { t: 'line',    s: 'OPTIONS' },
            { t: 'line',    pre: true, s: '       -hire        the only option' },
            { t: 'line',    s: '' },
            { t: 'accent',  s: 'SEE ALSO  contact(7), next(5), atma.bot(1)' },
          ];
        }
        return [{ t: 'crit', s: `No manual entry for ${args[0] || '(nothing)'}. try: man me` }];
      },
    },

    '42':  { desc: '', run: () => [{ t: 'accent', s: 'the answer to life, the universe, and ./next.md.' }] },

    npm: {
      desc: '',
      run: (args) => {
        const sub = (args[0] || '').toLowerCase();
        const pkg = (args[1] || '').toLowerCase();
        if (sub !== 'install' && sub !== 'i') return [{ t: 'dim', s: 'try: npm install product-engineer' }];
        return [
          { t: 'dim',    s: 'npm WARN deprecated job-titles@1.x — use real-impact@latest instead' },
          { t: 'dim',    s: `npm install ${pkg || 'product-engineer'}` },
          { t: 'line',   s: 'added 1 package in 0.3s' },
          { t: 'accent', s: `+ ${pkg || 'product-engineer'}@1.0.0` },
          { t: 'dim',    s: 'audit: 0 vulnerabilities — but 1 strong opinion detected.' },
        ];
      },
    },

    pip: {
      desc: '',
      run: (args) => {
        const sub = (args[0] || '').toLowerCase();
        const pkg = (args[1] || '').toLowerCase();
        if (sub !== 'install') return [{ t: 'dim', s: 'try: pip install productivity' }];
        return [
          { t: 'line',  s: `Collecting ${pkg || 'productivity'}` },
          { t: 'dim',   s: `  Downloading ${pkg || 'productivity'}-1.0.0 (∞MB)` },
          { t: 'line',  s: `Installing collected packages: ${pkg || 'productivity'}` },
          { t: 'ok',    s: `Successfully installed ${pkg || 'productivity'}-1.0.0` },
          { t: 'dim',   s: '  → restart your career for changes to take effect.' },
        ];
      },
    },

    kubectl: {
      desc: '',
      run: (args) => {
        const sub = (args[0] || '').toLowerCase();
        if (sub === 'get' && args[1] === 'pods') {
          return [
            { t: 'dim',  pre: true, s: 'NAME                       READY   STATUS    RESTARTS   AGE' },
            { t: 'line', pre: true, s: 'shreshth-engineer-7d8f4    1/1     Running   2          2y364d' },
            { t: 'line', pre: true, s: 'contour-agent-9b22         1/1     Running   0          365d' },
            { t: 'line', pre: true, s: 'atma-bot-prod              1/1     Running   1          200d' },
            { t: 'line', pre: true, s: 'next-role                  0/1     Pending   0          NEW' },
          ];
        }
        return [{ t: 'dim', s: 'usage: kubectl get pods' }];
      },
    },

    'git': {
      desc: '',
      run: (args) => {
        const sub = (args[0] || '').toLowerCase();
        if (sub === 'blame') return [{ t: 'accent', s: 'on line 1: you. (you\'d blame yourself too.)' }];
        if (sub === 'push') return [{ t: 'warn', s: 'remote: this is your portfolio. i\'m not letting you ruin it.' }];
        if (sub === 'commit') return [{ t: 'ok', s: 'commit a7f2cd1 — feat(life): ship faster.' }];
        if (sub === 'status') return [{ t: 'line', s: 'on branch main · untracked: next-role/' }];
        return [{ t: 'dim', s: 'try: git blame · git push · git commit · git status' }];
      },
    },

    ping: {
      desc: '',
      run: (args) => {
        const host = args[0] || 'shreshth.dev';
        return [
          { t: 'line', s: `PING ${host} (127.0.0.1): 56 data bytes` },
          { t: 'line', s: `64 bytes from ${host}: icmp_seq=0 ttl=64 time=0.042 ms` },
          { t: 'line', s: `64 bytes from ${host}: icmp_seq=1 ttl=64 time=0.038 ms` },
          { t: 'accent', s: '--- always responsive ---' },
        ];
      },
    },

    sandwich: {
      desc: '',
      run: () => [{ t: 'crit', s: 'i\'m not your sudo. (https://xkcd.com/149)' }],
    },

    hire: {
      desc: '',
      run: () => {
        window.dispatchEvent(new CustomEvent('__email_compose', { detail: {
          subject: 'product engineer role',
          body: '',
        }}));
        return [
          { t: 'accent', s: '→ opened compose dialog. say hi. say why. say what you\'re building.' },
        ];
      },
    },

    'hello world': { desc: '', run: () => [{ t: 'accent', s: 'the universal incantation. you\'re a programmer now.' }] },

    // ── vibe-themed easter eggs (always available, no vibe required) ──────
    // silicon valley
    pivot: { desc: '', run: () => [
      { t: 'accent', s: '↻ PIVOTING.' },
      { t: 'line',   s: '  was: portfolio. now: B2B2C marketplace for portfolios.' },
      { t: 'dim',    s: '  TAM: ∞ · ARR: 0 → ? · runway: 18mo · burn: $40k/mo' },
      { t: 'accent', s: '  this is a sales doc. always be closing.' },
    ]},
    tam: { desc: '', run: () => [{ t: 'accent', s: 'TAM: ∞ · SAM: also ∞ · SOM: trust me bro' }] },
    arr: { desc: '', run: () => [{ t: 'accent', s: 'ARR: pre-revenue (but the curve is hockey-stick once we close round)' }] },
    runway: { desc: '', run: () => [{ t: 'accent', s: 'runway: 18 mo · plan: extend to 24 mo · backup plan: another seed' }] },
    yc: { desc: '', run: () => [{ t: 'accent', s: 'applied W26. interview pending. mochi was a good boy.' }] },
    pmf: { desc: '', run: () => [{ t: 'warn',   s: 'PMF: not quite. but our v3 cohort metrics are 🚀' }] },
    'pied-piper': { desc: '', run: () => [{ t: 'accent', s: 'middle-out compression v5.2 · weissman 5.2 · NOT MAGNETS, MUSIC' }] },
    aviato: { desc: '', run: () => [{ t: 'accent', s: 'erlich bachman would like a word.' }] },
    hooli: { desc: '', run: () => [{ t: 'crit',   s: 'sworn enemy detected. shall i call gavin?' }] },

    // friends
    'pivot!': { desc: '', run: () => [
      { t: 'accent', s: 'PIVOT!  PIVOT!  PIVOT!' },
      { t: 'line',   s: '  (ross is screaming. the couch isn\'t going up the stairs.)' },
    ]},
    unagi: { desc: '', run: () => [{ t: 'accent', s: 'unagi · a state of total awareness · only by achieving true unagi can you be prepared.' }] },
    'smelly-cat': { desc: '', run: () => [
      { t: 'accent', s: '🎵 smelly cat, smelly cat, what are they feeding you?' },
      { t: 'line',   s: '     smelly cat, smelly cat, it\'s not your faaaaault.' },
    ]},
    lobsters: { desc: '', run: () => [{ t: 'accent', s: 'we\'re each others\' lobsters. it\'s a known fact.' }] },
    'central-perk': { desc: '', run: () => [{ t: 'accent', s: 'gunther says no. the couch is taken.' }] },
    'we-were-on-a-break': { desc: '', run: () => [{ t: 'accent', s: 'WE WERE ON A BREAK.' }] },

    // nyc
    subway: { desc: '', run: () => [
      { t: 'heading', s: 'MTA service status' },
      { t: 'line',    pre: true, s: '  ① ② ③      good service (suspicious)' },
      { t: 'crit',    pre: true, s: '  ④ ⑤ ⑥      delays · sick passenger' },
      { t: 'warn',    pre: true, s: '  Ⓛ          no service this weekend (again)' },
      { t: 'crit',    pre: true, s: '  Ⓕ          significant delays (normal)' },
      { t: 'line',    pre: true, s: '  Ⓐ Ⓒ Ⓔ    showtime!' },
      { t: 'dim',     s: '  stand clear of the closing doors please.' },
    ]},
    mta: { desc: '', run: () => [{ t: 'crit', s: 'fare increased. service decreased. as advertised.' }] },
    slice: { desc: '', run: () => [{ t: 'accent', s: '$1.50 slice still exists if you know where to look. (you do.)' }] },
    bagel: { desc: '', run: () => [{ t: 'accent', s: 'everything bagel · scallion schmear · no toast · h&h before the rest.' }] },
    bodega: { desc: '', run: () => [{ t: 'accent', s: 'bacon egg & cheese on a roll · salt pepper ketchup · $5.50 cash.' }] },
    showtime: { desc: '', run: () => [
      { t: 'accent', s: '🎵 SHOWTIME SHOWTIME SHOWTIME — what time is it??' },
      { t: 'line',   s: '  (the train is taking off. please hold the pole.)' },
    ]},
    'f-train': { desc: '', run: () => [{ t: 'crit', s: 'F train: delayed. (this is the default state.)' }] },
    'l-train': { desc: '', run: () => [{ t: 'warn', s: 'L train: no service · take the J or M and pretend you didn\'t move to brooklyn.' }] },
    cd:  { desc: '', run: (args) => [{ t: 'dim', s: `'cd ${args.join(' ') || '~'}' → there's nowhere to go but forward.` }] },
    ls:  { desc: '', run: () => [
      { t: 'line', pre: true, s: '  thesis.md     about.md        story.txt       experience.log' },
      { t: 'line', pre: true, s: '  career/       projects/       hackathons/' },
      { t: 'line', pre: true, s: '  resume        contact.json    .secrets/  ' + '   ' + '# 👀' },
      { t: 'dim',  s: '  also try: fortune · top · vim · cowsay · man me' },
    ]},
  };
}

export function HeroTerminal({ tweaks, setTweak, onVibe, onMatrix, onUnlock, bootExtra }) {
  const [lines, setLines] = React.useState([]);
  const [input, setInput] = React.useState('');
  const [history, setHistory] = React.useState([]);
  const [hidx, setHidx] = React.useState(-1);
  const [booting, setBooting] = React.useState(true);
  const bodyRef = React.useRef(null);
  const inputRef = React.useRef(null);
  const lastFortuneIdx = React.useRef(-1);
  // Mutable ref so commands always read the latest tweak values for
  // toggle commands without invalidating the commands useMemo every render.
  const tweaksRef = React.useRef(tweaks);
  tweaksRef.current = tweaks;

  const append = React.useCallback((entries) => {
    if (!entries) return;
    const arr = Array.isArray(entries) ? entries : [entries];
    const clean = arr.filter((x) => x && typeof x === 'object');
    if (!clean.length) return;
    setLines((prev) => [...prev, ...clean]);
  }, []);

  const clear = React.useCallback(() => setLines([]), []);

  const scrollTo = React.useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const openLink = React.useCallback((href) => {
    // mailto: links should hand off to the user's mail client in the current
    // tab; setting target=_blank often leaves a stranded blank tab on macOS
    // browsers and silently fails to launch Mail/Gmail. Same-tab navigation
    // works reliably for any *: scheme.
    if (/^(mailto|tel|sms):/i.test(href)) {
      window.location.href = href;
      return;
    }
    const a = document.createElement('a');
    a.href = href; a.target = '_blank'; a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }, []);

  const commands = React.useMemo(
    () => makeCommands({
      unlock: onUnlock,
      triggerMatrix: onMatrix,
      scrollTo,
      openLink,
      clear,
      setTweak,
      setVibe: onVibe,
      tweaksRef,
      append,
      setLines,
      lastFortuneIdx,
    }),
    [onUnlock, onMatrix, scrollTo, openLink, clear, setTweak, onVibe, append, setLines]
  );

  React.useEffect(() => {
    const boot = [
      { t: 'dim', s: `[ok] mounting /home/${USER} ...` },
      { t: 'dim', s: '[ok] loading curiosity@v0 ... 100%' },
      { t: 'dim', s: '[ok] loading hustle@stable ... 100%' },
      { t: 'dim', s: '[ok] customer_obsession.service started.' },
      { t: 'dim', s: '[ok] product_sense.service started.' },
      { t: 'dim', s: '[ok] ship_things.service started.' },
      ...(Array.isArray(bootExtra) ? bootExtra : []),
      { t: 'ok',  s: '[ready] session active.' },
      { t: 'line', s: '' },
      { t: 'heading', s: `welcome to ${HOSTNAME} — an interactive résumé.` },
      { t: 'line', s: '' },
      { t: 'accent', s: '  ► new here? type `help` to see everything i can do.' },
      { t: 'accent', s: '  ► `secrets` lists every hidden command. there are many.' },
      { t: 'accent', s: '  ► ✦ AI mode: just type any question and hit enter.' },
      { t: 'line', s: '' },
    ];
    let i = 0;
    const tick = () => {
      if (i >= boot.length) { setBooting(false); return; }
      const entry = boot[i];
      if (entry) setLines((prev) => [...prev, entry]);
      i++;
      setTimeout(tick, i < 6 ? 80 : 140);
    };
    const start = setTimeout(tick, 240);
    return () => clearTimeout(start);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Focus the prompt once it exists. preventScroll so the page doesn't jump;
  // skipped on touch screens so the keyboard doesn't pop up on load.
  React.useEffect(() => {
    if (booting) return;
    if (window.matchMedia('(hover: none)').matches) return;
    inputRef.current?.focus({ preventScroll: true });
  }, [booting]);

  React.useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  React.useEffect(() => {
    // Nav commands scroll the page away from the terminal on purpose — don't
    // force-scroll the terminal back into view or we cancel their scroll.
    const NAV_CMDS = new Set([
      'thesis', 'about', 'story', 'experience', 'career',
      'projects', 'hackathons', 'next', 'contact',
    ]);
    const onRun = (e) => {
      const name = String(e.detail || '').trim().split(/\s+/)[0].toLowerCase();
      runCommand(e.detail);
      if (NAV_CMDS.has(name)) return;
      bodyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => inputRef.current?.focus(), 350);
    };
    const onAskPrompt = () => {
      setInput('ask ');
      bodyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => {
        const el = inputRef.current;
        if (el) {
          el.focus();
          try { el.setSelectionRange(el.value.length, el.value.length); } catch (_) {}
        }
      }, 350);
    };
    window.addEventListener('__runcmd', onRun);
    window.addEventListener('__askprompt', onAskPrompt);
    return () => {
      window.removeEventListener('__runcmd', onRun);
      window.removeEventListener('__askprompt', onAskPrompt);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [commands]);

  const runCommand = async (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    append([{ t: 'prompt', s: trimmed }]);
    setHistory((h) => [trimmed, ...h].slice(0, 50));
    setHidx(-1);
    const [name, ...args] = trimmed.split(/\s+/);
    const cmd = commands[name.toLowerCase()];
    if (cmd) {
      try {
        const out = cmd.run(args);
        const resolved = (out && typeof out.then === 'function') ? await out : out;
        append(resolved || []);
      } catch (e) {
        append([{ t: 'crit', s: 'error: ' + (e?.message || String(e)) }]);
      }
    } else if (looksLikeQuestion(trimmed)) {
      // The welcome text promises "just type any question". Questions go to
      // the AI; typos still get "command not found".
      append(await commands.ask.run(trimmed.split(/\s+/)));
    } else {
      append([
        { t: 'crit', s: `command not found: ${name}` },
        { t: 'dim',  s: '  try `help` to see what i can do. or `ask <your question>` to talk to the AI.' },
      ]);
    }
  };

  const onKey = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(history.length - 1, hidx + 1);
      if (next >= 0 && history[next] != null) {
        setHidx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = hidx - 1;
      if (next >= 0 && history[next] != null) {
        setHidx(next);
        setInput(history[next]);
      } else {
        setHidx(-1); setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const prefix = input.trim().toLowerCase();
      if (!prefix) return;
      const matches = Object.keys(commands).filter((c) => c.startsWith(prefix));
      if (matches.length === 1) setInput(matches[0]);
      else if (matches.length > 1) append([{ t: 'dim', s: '  ' + matches.join('  ') }]);
    } else if (e.key === 'l' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      clear();
    }
  };

  const renderLine = (l, i) => {
    if (!l || typeof l !== 'object') return null;
    if (l.t === 'prompt') {
      return (
        <div className="term-line" key={i}>
          <span className="prompt">{USER}@{HOSTNAME} ~ $</span>
          <span className="you">{l.s}</span>
        </div>
      );
    }
    if (l.t === 'spinner') {
      return (
        <div className="term-line term-line-spinner" key={i}>
          <TermSpinner />
          <span className="term-spin-label">{l.s || 'thinking…'}</span>
        </div>
      );
    }
    // Lines containing box-drawing or table-style ASCII art shouldn't soft-wrap;
    // they need to stay column-aligned. Two ways a line gets `pre`-formatted:
    //   - explicit `pre: true` on the line entry
    //   - heuristic: line contains common box-drawing chars
    const isArt = l.pre || (typeof l.s === 'string' && /[┌┐└┘├┤┬┴┼─│║╔╗╚╝╠╣═╭╮╯╰⎯╱╲]/.test(l.s));
    const cls = 'term-line ' + (
      { dim:'dim', warn:'warn', ok:'ok', crit:'crit', accent:'accent', heading:'heading' }[l.t] || ''
    ) + (isArt ? ' pre' : '');
    if (l.html) {
      return <div className={cls} key={i} dangerouslySetInnerHTML={{ __html: l.s || ' ' }} />;
    }
    return <div className={cls} key={i}>{l.s || ' '}</div>;
  };

  return (
    <div className="term" onClick={() => inputRef.current?.focus()}>
      <div className="term-head">
        <div className="lights"><i /><i /><i /></div>
        <div className="title">— {USER}@{HOSTNAME} : ~/portfolio —</div>
        <div className="tabs">
          <span className="on">zsh</span>
          <span>logs</span>
          <span>~</span>
        </div>
      </div>
      <div className="term-body" ref={bodyRef}>
        {lines.map(renderLine)}
        {!booting && (
          <div className="term-input-row">
            <span className="prompt">{USER}@{HOSTNAME} ~ $</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKey}
              spellCheck="false"
              autoComplete="off"
              aria-label="terminal input"
            />
          </div>
        )}
      </div>
      <div className="term-foot">
        <span className="hint"><b>tab</b> complete</span>
        <span className="hint"><b>↑↓</b> history</span>
        <span className="hint"><b>⌘L</b> clear</span>
        <span className="spacer" />
        <span className="hint">{booting ? 'booting...' : 'ready'}</span>
      </div>
    </div>
  );
}
