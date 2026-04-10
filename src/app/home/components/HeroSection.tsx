'use client';

import React, { useEffect, useRef } from 'react';
import QualifyForm from './QualifyForm';

export default function HeroSection() {
  const leftRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Stagger the left-side elements
    const els = leftRef.current?.querySelectorAll('[data-animate]');
    els?.forEach((el, i) => {
      (el as HTMLElement).style.animationDelay = `${i * 150}ms`;
      el.classList.add('animate-enter');
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row overflow-hidden pt-20">
      {/* ── LEFT HALF: Stat + Proof ── */}
      <div
        className="relative flex-1 lg:w-1/2 grid-atmosphere noise-overlay flex flex-col justify-center px-10 lg:px-20 xl:px-24 py-24 lg:py-0 overflow-hidden"
        ref={leftRef}
      >
        {/* Atmospheric glow */}
        <div className="absolute inset-0 bg-glow-emerald pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald/8 rounded-full blur-[100px] pointer-events-none" />

        {/* Divider line on desktop */}
        <div className="hidden lg:block absolute right-0 top-20 bottom-20 w-px bg-gradient-to-b from-transparent via-slate-mist to-transparent" />

        <div className="relative z-10 max-w-xl">
          {/* Eyebrow */}
          <div
            data-animate
            className="opacity-0 inline-flex items-center gap-3 px-5 py-3 rounded-full bg-emerald-light border border-emerald/30 mb-10"
          >
            <span className="w-2 h-2 rounded-full bg-amber animate-pulse" />
            <span className="text-xs font-semibold text-emerald-dark font-body tracking-wide uppercase">
              FHA · VA · State Housing Programs
            </span>
          </div>

          {/* The big number */}
          <div data-animate className="opacity-0 mb-2">
            <span className="font-heading font-black text-hero text-slate leading-none tracking-tight block stat-number select-none">
              82%
            </span>
          </div>

          {/* Primary line */}
          <p
            data-animate
            className="opacity-0 font-heading font-bold text-2xl lg:text-4xl text-slate leading-snug tracking-tight mb-4"
          >
            of applicants were rejected by<br className="hidden sm:block" /> traditional lenders.
          </p>

          {/* Resolution line */}
          <p
            data-animate
            className="opacity-0 font-body text-xl lg:text-3xl text-emerald font-medium mb-12"
          >
            We opened doors they thought were closed.
          </p>

          {/* Supporting proof points */}
          <div data-animate className="opacity-0 space-y-3">
            {[
              { icon: 'ClockIcon', text: 'Average funding: 21 days' },
              { icon: 'CurrencyDollarIcon', text: '$2,800 typical down payment' },
              { icon: 'MapPinIcon', text: '15 programs available per state' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-light flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-amber-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-slate-light font-body">{item.text}</span>
              </div>
            ))}
          </div>

          {/* Trust seal */}
          <div
            data-animate
            className="opacity-0 mt-12 flex items-center gap-4 p-4 rounded-2xl bg-white/80 border border-slate-mist/40 w-fit"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-light flex items-center justify-center shrink-0">
              <svg className="w-5 h-5 text-emerald" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate font-body leading-tight">Government-Authorized</p>
              <p className="text-xs text-slate-fog font-body">No credit impact to explore options</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── RIGHT HALF: Application Form ── */}
      <div className="flex-1 lg:w-1/2 bg-white flex items-center justify-center px-8 lg:px-16 xl:px-20 py-20 lg:py-16 relative">
        {/* Subtle background */}
        <div className="absolute inset-0 bg-glow-emerald opacity-30 pointer-events-none" />
        <div className="relative z-10 w-full max-w-lg">
          <QualifyForm />
        </div>
      </div>
    </section>
  );
}