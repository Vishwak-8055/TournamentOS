import type { Metadata } from 'next';
import '../styles/globals.css';
import { RootLayout } from '@/components/layout/RootLayout';

export const metadata: Metadata = {
  title: 'TournamentOS - Autonomous Tournament Intelligence Platform',
  description: 'The World\'s First Autonomous Tournament Intelligence & Operations Platform',
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0a0e27',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0e27" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
        <RootLayout>
          {children}
        </RootLayout>
      </body>
    </html>
  );
}
