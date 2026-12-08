// Shared outbound links.
export const GITHUB_PROFILE = 'https://github.com/shrey-berri';
// Merged PRs into LiteLLM. Better proof than the profile page, which only
// shows a fork.
export const GITHUB_PRS =
  'https://github.com/BerriAI/litellm/pulls?q=is%3Apr+author%3Ashrey-berri+is%3Amerged';
export const LINKEDIN = 'https://linkedin.com/in/skharbanda';

// AWS "What's New" posts for launches I led.
export const AWS_AGENTCORE_GA =
  'https://aws.amazon.com/about-aws/whats-new/2026/06/amazon-bedrock-agentcore-policy-guardrails-generally-available/';
export const AWS_STATEFUL_PREVIEW =
  'https://aws.amazon.com/about-aws/whats-new/2026/11/bedrock-guardrails-stateful-guardrails-preview/';

// Five merged LiteLLM PRs that show the work. Descriptions come from each
// PR's own write-up.
export const SELECTED_PRS = [
  { n: 56439, title: 'agent identity', what: 'Okta client-credentials tokens resolve to a managed autonomous agent, checked for issuer, scopes, and enabled status.' },
  { n: 54808, title: 'OAuth refresh across servers', what: 'two servers refreshing one MCP token no longer invalidate each other. the lock moved into Redis.' },
  { n: 56104, title: 'guardrails per MCP server', what: 'admins attach guardrails to one MCP server. they check every tool list and tool call for it.' },
  { n: 51160, title: 'MCP tool-list caching', what: 'agents stopped waiting on upstream servers at the start of every session.' },
  { n: 49281, title: 'voice billing over WebSockets', what: 'bill a voice session when the upstream never reports usage.' },
].map((p) => ({ ...p, href: `https://github.com/BerriAI/litellm/pull/${p.n}` }));
