'use client';

// Reusable email dialog — opens when any code dispatches a `__email_compose`
// event with { subject, body }. Solves the "mailto: opens about:blank" problem
// on machines without a registered mail handler by always offering Gmail web +
// copy-address fallbacks in addition to the system mail app.

import * as React from 'react';

const EMAIL = 'shreshthkharbanda1@gmail.com';

export function emailDispatch(subject = '', body = '') {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('__email_compose', { detail: { subject, body } }));
}

export function EmailDialog() {
  const [state, setState] = React.useState({ open: false, subject: '', body: '' });
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    const onOpen = (e) => {
      setCopied(false);
      setState({ open: true, subject: e.detail?.subject || '', body: e.detail?.body || '' });
    };
    const onKey = (e) => { if (e.key === 'Escape') setState((s) => ({ ...s, open: false })); };
    window.addEventListener('__email_compose', onOpen);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('__email_compose', onOpen);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  if (!state.open) return null;

  const subj = state.subject;
  const body = state.body;
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
  const gmail =
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}` +
    `&su=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;

  const close = () => setState((s) => ({ ...s, open: false }));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(close, 900);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="email-dialog" onClick={close} role="dialog" aria-modal="true" aria-label="compose email">
      <div className="email-dialog-card" onClick={(e) => e.stopPropagation()}>
        <button className="email-dialog-x" onClick={close} aria-label="close">✕</button>
        <div className="email-dialog-stamp">// compose email · pick your flow</div>
        <h3>let's talk.</h3>
        <p>
          email <b>{EMAIL}</b>{subj ? <> · subject prefilled with <b>"{subj}"</b></> : null}.
        </p>
        <div className="email-dialog-actions">
          <a className="email-dialog-btn primary" href={mailto}>
            <span className="ic">📧</span>
            <span>
              <b>open in your mail app</b>
              <small>uses your system default (Mail / Outlook / etc.)</small>
            </span>
          </a>
          <a className="email-dialog-btn" href={gmail} target="_blank" rel="noopener" onClick={close}>
            <span className="ic">🅖</span>
            <span>
              <b>compose in Gmail</b>
              <small>opens gmail.com in a new tab with the draft</small>
            </span>
          </a>
          <button className="email-dialog-btn" onClick={copy}>
            <span className="ic">{copied ? '✓' : '📋'}</span>
            <span>
              <b>{copied ? 'copied!' : 'copy email address'}</b>
              <small>{copied ? EMAIL + ' is on your clipboard' : 'paste it anywhere'}</small>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

// Drop-in replacement for an <a href="mailto:..."> link. Renders any node and
// dispatches the compose event on click.
export function EmailLink({ subject = '', body = '', className, style, children }) {
  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={(e) => { e.preventDefault(); emailDispatch(subject, body); }}
    >
      {children}
    </button>
  );
}
