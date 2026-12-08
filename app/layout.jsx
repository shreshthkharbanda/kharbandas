import './globals.css';

export const metadata = {
  title: 'shreshth kharbanda — product engineer · ai infrastructure · co-founder',
  description:
    'Shreshth Kharbanda — senior AI engineer at LiteLLM, ex-AWS Bedrock. Product engineer: talks to customers directly and brings their feedback into the core product.',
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
