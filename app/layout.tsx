import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Geist_Mono, Raleway } from 'next/font/google';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { ThemeProvider } from '@/providers/theme-provider';
import './globals.css';

const raleway = Raleway({
  variable: '--font-raleway',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'BEXIS | Hiring beyond the resume',
  description: 'Evidence-based hiring intelligence for modern teams.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${raleway.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <ThemeToggle />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
