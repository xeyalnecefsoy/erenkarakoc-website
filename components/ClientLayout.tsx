'use client';

import { ThemeProvider } from '@/contexts/ThemeContext';
import Header from './Header';
import Footer from './Footer';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </ThemeProvider>
  );
}
