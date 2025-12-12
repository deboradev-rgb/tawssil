// src/components/Layout.tsx
import Navbar from './Navbar';
import Footer from './Footer';
import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  activePage: 'home' | 'about' | 'services' | 'contact';
  onNavigate: (page: 'home' | 'about' | 'services' | 'contact') => void;
  onTrack: () => void;
}

export default function Layout({ children, activePage, onNavigate, onTrack }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activePage={activePage} onNavigate={onNavigate} onTrack={onTrack} />
      <main className="flex-1 pt-16">{children}</main>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}