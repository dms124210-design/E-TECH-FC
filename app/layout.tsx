import type { ReactNode } from 'react';

export const metadata = {
  title: 'E TECH OFC',
  description: 'E TECH OFC — WhatsApp bot hosting, tools and API.',
};

/**
 * The visible pages are the static documents in ./public (index.html +
 * <route>/index.html) served through the rewrite in middleware.ts.  This root
 * layout only exists so the App Router has a shell for API routes / 404s.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
