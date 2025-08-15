import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from '@/components/Providers';
import { ThemeRegistry } from '@/components/ThemeRegistry';
import { AuthInitializer } from '@/components/AuthInitializer';
import { FirebaseChecker } from '@/components/FirebaseChecker';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Test Task Blog',
  description: 'A modern blog application built with Next.js, TypeScript, and Firebase',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <ThemeRegistry>
            <FirebaseChecker />
            <AuthInitializer />
            {children}
          </ThemeRegistry>
        </Providers>
      </body>
    </html>
  );
}
