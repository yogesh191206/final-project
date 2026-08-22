import type { ReactNode } from 'react';
import { Outlet } from '@tanstack/react-router';
import { Header } from './Header';
import { Footer } from './Footer';
import { AiAssistant } from './AiAssistant';
import { MobileNav } from './MobileNav';

export function Layout({ children }: { children?: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pb-20 md:pb-0">{children ?? <Outlet />}</main>
      <Footer />
      <AiAssistant />
      <MobileNav />
    </div>
  );
}
