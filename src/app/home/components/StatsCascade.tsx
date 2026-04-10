'use client';

import React, { useEffect, useRef } from 'react';

interface StatBlock {
  number: string;
  unit?: string;
  label: string;
  context: string;
  subContext?: string;
  accent: 'emerald' | 'amber' | 'slate';
}

const STATS: StatBlock[] = [
  {
    number: '21',
    unit: 'days',
    label: 'Average funding timeline',
    context: 'Compared to the industry standard of 45 days, our streamlined process and pre-vetted lender network accelerate approvals. Government-backed programs move through dedicated channels, bypassing traditional bottlenecks.',
    subContext: 'Sarah K., emergency room physician in Denver, secured financing in 16 days for her first condo through a Colorado Housing Finance Agency program.',
    accent: 'emerald',
  },
  {
    number: '$2,800',
    label: 'Typical down payment',
    context: 'State and federal assistance programs bridge the gap between your savings and requirements. These funds come as grants or forgivable loans — essentially free money that builds equity while you build your future.',
    subContext: 'James and Maria L. purchased a $210,000 home in suburban Michigan with zero down payment through a USDA Rural Development initiative.',
    accent: 'amber',
  },
  {
    number: '15',
    unit: 'programs',
    label: 'Available options per state',
    context: 'Most states offer 15+ distinct homebuying assistance programs, yet the average applicant knows only 2-3. Our platform matches your profile against every eligible program simultaneously, revealing opportunities you never knew existed.',
    subContext: 'Veteran David R. in Texas discovered three additional VA complement programs after being initially approved for just one.',
    accent: 'emerald',
  },
];

export default function StatsCascade() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" className="py-32 lg:py-40 bg-white overflow-hidden" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        {/* Section header */}
        <div className="text-center mb-20 reveal">
          <span className="inline-block px-5 py-2 rounded-full bg-emerald-light border border-emerald/20 text-xs font-semibold text-emerald-dark font-body uppercase tracking-wide mb-6">
            By The Numbers
          </span>
          <h2 className="font-heading font-bold text-display text-slate">
            Success speaks for itself.
          </h2>
          <p className="font-body text-slate-fog text-lg mt-4 max-w-2xl mx-auto">
            These aren't statistics — they're real outcomes for families who thought homeownership was out of reach. The opportunities exist. We help you find them.
          </p>
        </div>

        {/* Stats rows */}
        <div className="space-y-32 lg:space-y-40">
          {STATS.map((stat, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={stat.number}
                className={`grid lg:grid-cols-2 gap-16 lg:gap-24 items-center ${
                  isEven ? '' : 'lg:grid-flow-dense'
                }`}
              >
                {/* Stat number side */}
                <div className={`${isEven ? 'reveal-left' : 'reveal-right lg:col-start-2'}`}>
                  <div className="relative">
                    {/* Background accent */}
                    <div
                      className={`absolute -top-10 -left-10 w-56 h-56 rounded-full blur-[70px] pointer-events-none ${
                        stat.accent === 'emerald' ? 'bg-emerald/12' : stat.accent === 'amber' ? 'bg-amber/15' : 'bg-slate/8'
                      }`}
                    />
                    <div className="relative">
                      <div
                        className={`font-heading font-black text-stat tracking-tight leading-none mb-3 stat-number`}
                      >
                        {stat.number}
                        {stat.unit && (
                          <span
                            className={`text-3xl lg:text-5xl ml-2 font-bold ${
                              stat.accent === 'emerald' ? 'text-emerald' : stat.accent === 'amber' ? 'text-amber' : 'text-slate-light'
                            }`}
                          >
                            {stat.unit}
                          </span>
                        )}
                      </div>
                      <p className="font-heading font-bold text-xl lg:text-2xl text-slate tracking-tight">
                        {stat.label}
                      </p>
                      {/* Divider */}
                      <div
                        className={`mt-4 w-20 h-1 rounded-full ${
                          stat.accent === 'emerald' ? 'bg-emerald' : stat.accent === 'amber' ? 'bg-amber' : 'bg-slate-light'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Context side */}
                <div className={`${isEven ? 'reveal-right' : 'reveal-left lg:col-start-1 lg:row-start-1'}`}>
                  <p className="font-body text-slate-light text-lg leading-relaxed mb-8">
                    {stat.context}
                  </p>
                  {stat.subContext && (
                    <div className="border-l-2 border-emerald pl-6 py-2">
                      <p className="font-body text-sm text-slate-fog italic leading-relaxed">
                        {stat.subContext}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}