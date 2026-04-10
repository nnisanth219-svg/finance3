import React from 'react';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

export default function Footer() {
  return (
    <footer className="border-t border-slate-mist/40 bg-white">
      <div className="max-w-7xl mx-auto px-8 lg:px-12 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo + links */}
          <div className="flex flex-wrap items-center gap-6">
            <AppLogo text="Pathway" iconName="HomeModernIcon" size={32} className="text-slate" />
            <div className="flex items-center gap-5">
              {['Solutions', 'Process', 'Privacy', 'Terms'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-sm font-medium text-slate-fog hover:text-slate transition-colors font-body"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Social + copyright */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              {[
                { name: 'facebook', icon: 'GlobeAltIcon' },
                { name: 'twitter', icon: 'ChatBubbleLeftRightIcon' },
              ].map((s) => (
                <a
                  key={s.name}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-cloud flex items-center justify-center text-slate-fog hover:text-emerald hover:bg-emerald-light transition-all"
                  aria-label={s.name}
                >
                  <Icon name={s.icon as any} size={15} />
                </a>
              ))}
            </div>
            <span className="text-sm text-slate-fog font-body">© 2026 Pathway</span>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-6 pt-6 border-t border-slate-mist/30 text-xs text-slate-fog font-body leading-relaxed max-w-3xl">
          Pathway is not a lender. We connect homebuyers with eligible federal and state mortgage assistance programs. 
          All loan terms subject to lender approval. Licensing information available upon request.
        </p>
      </div>
    </footer>
  );
}