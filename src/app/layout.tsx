import '../styles/globals.css';
import type { Metadata } from 'next';
import { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Multi-Agent Chat',
  description: 'Chat tipo ChatGPT con múltiples agentes',
  icons: {
    icon: '/ccb-logo.png',
    shortcut: '/ccb-logo.png',
    apple: '/ccb-logo.png',
  },
  themeColor: '#E30613',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="min-h-dvh bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}


