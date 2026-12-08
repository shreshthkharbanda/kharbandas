import './globals.css';

const TITLE = 'shreshth kharbanda — product engineer for AI agents';
const DESCRIPTION =
  'Product engineer for AI agents. Senior AI engineer at LiteLLM, ex-AWS Bedrock. Built Contour, a long-running coding agent 25+ engineers used. Launched AWS AgentCore Guardrails.';

export const metadata = {
  metadataBase: new URL('https://kharbandas.com'),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://kharbandas.com',
    siteName: 'kharbandas.com',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,300..700;1,400..600&family=IBM+Plex+Mono:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&family=Geist+Mono:wght@300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
