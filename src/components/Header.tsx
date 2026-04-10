'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = () => {
    document.getElementById('pathway-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-card border-b border-slate-mist/40'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <AppLogo
            text="Pathway"
            iconName="HomeModernIcon"
            size={36}
            className="text-slate"
          />
        </div>

        {/* Nav links - desktop */}
        <nav className="hidden lg:flex items-center gap-10">
          {[
            { label: 'Programs', href: '#programs' },
            { label: 'How It Works', href: '#how-it-works' },
            { label: 'Stories', href: '#stories' },
          ]?.map((item) => (
            <a
              key={item?.label}
              href={item?.href}
              className="text-sm font-medium text-slate-fog hover:text-slate transition-colors duration-300 font-body"
            >
              {item?.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <button
          onClick={scrollToForm}
          className="flex items-center gap-2 px-6 py-3 bg-emerald text-white rounded-xl text-sm font-semibold font-body hover:bg-emerald-dark transition-all duration-300 shadow-emerald/25 shadow-lg"
        >
          <span className="hidden sm:inline">Discover Your Options</span>
          <span className="sm:hidden">Get Started</span>
          <Icon name="ArrowRightIcon" size={15} />
        </button>
      </div>
    </header>
  );
}