'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Program {
  id: string;
  name: string;
  badge: string;
  headline: string;
  minDown: string;
  minCredit: string;
  incomeLimit: string;
  keyBenefit: string;
  tags: string[];
  span?: 'wide' | 'normal';
}

const PROGRAMS: Program[] = [
  {
    id: 'fha',
    name: 'FHA Financing',
    badge: 'Federal Housing Program',
    headline: 'Low down payment. Flexible credit requirements.',
    minDown: '3.5%',
    minCredit: '580+',
    incomeLimit: 'No limit',
    keyBenefit: 'Designed for first-time buyers and those rebuilding credit. More lenient qualification criteria than conventional loans.',
    tags: ['First-time friendly', 'Credit flexible', 'Nationwide'],
    span: 'wide',
  },
  {
    id: 'usda',
    name: 'Rural Development',
    badge: 'Housing Initiative',
    headline: 'Zero down payment. Suburban eligible.',
    minDown: '0%',
    minCredit: '640+',
    incomeLimit: '≤115% AMI',
    keyBenefit: 'Competitive rates below conventional options. No down payment required in designated areas.',
    tags: ['No down payment', 'Area-based', 'Great rates'],
  },
  {
    id: 'state-bond',
    name: 'State Assistance',
    badge: 'Regional Programs',
    headline: 'Up to $20,000 in support funds.',
    minDown: '0–3%',
    minCredit: '620+',
    incomeLimit: 'State specific',
    keyBenefit: 'Grant and forgivable loan programs that eliminate upfront costs. No repayment required with 5-year residency.',
    tags: ['Grant funding', 'Local focus', 'Broad availability'],
  },
  {
    id: 'homeready',
    name: 'Conventional Plus',
    badge: 'Enhanced Programs',
    headline: '3% down. Reduced mortgage insurance.',
    minDown: '3%',
    minCredit: '620+',
    incomeLimit: '≤80% AMI',
    keyBenefit: 'Count alternative income sources including rental payments, family contributions, and boarder income.',
    tags: ['Flexible income', 'Lower costs', 'Conventional path'],
    span: 'wide',
  },
];

export default function ProgramsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToForm = () => {
    document.getElementById('pathway-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="programs" className="py-32 lg:py-40 bg-cloud overflow-hidden" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20 reveal">
          <div>
            <span className="inline-block px-5 py-2 rounded-full bg-emerald-light border border-emerald/20 text-xs font-semibold text-emerald-dark font-body uppercase tracking-wide mb-6">
              Financing Options
            </span>
            <h2 className="font-heading font-bold text-display text-slate">
              Multiple paths to ownership.<br />
              <span className="text-emerald">We match you to the right one.</span>
            </h2>
          </div>
          <p className="font-body text-slate-fog text-base max-w-sm lg:text-right">
            We evaluate your profile against all available programs to find your best path forward.
          </p>
        </div>

        {/* Asymmetric bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-min">
          {PROGRAMS.map((prog, idx) => {
            const isWide = prog.span === 'wide';
            const accentColors: Record<string, { bg: string; text: string; border: string; tag: string }> = {
              fha: { bg: 'bg-emerald-light', text: 'text-emerald-dark', border: 'border-emerald/30', tag: 'bg-emerald/10 text-emerald-dark' },
              usda: { bg: 'bg-amber-light', text: 'text-amber-dark', border: 'border-amber/30', tag: 'bg-amber/10 text-amber-dark' },
              'state-bond': { bg: 'bg-emerald-pale', text: 'text-emerald', border: 'border-emerald/20', tag: 'bg-emerald-light text-emerald-dark' },
              homeready: { bg: 'bg-amber-pale', text: 'text-amber', border: 'border-amber/20', tag: 'bg-amber-light text-amber-dark' },
            };
            const colors = accentColors[prog.id];

            return (
              <div
                key={prog.id}
                className={`program-card bg-white rounded-5xl p-8 lg:p-9 border border-slate-mist/40 shadow-card flex flex-col justify-between reveal ${
                  isWide ? 'md:col-span-2' : ''
                } ${
                  idx === 0 ? 'delay-100' : idx === 1 ? 'delay-200' : idx === 2 ? 'delay-300' : 'delay-400'
                }`}
              >
                {/* Badge */}
                <div className="mb-6">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold font-body uppercase tracking-wide ${colors.bg} ${colors.text} border ${colors.border} mb-4`}
                  >
                    {prog.badge}
                  </span>
                  <h3 className="font-heading font-bold text-xl lg:text-2xl text-slate mb-2 tracking-tight">
                    {prog.name}
                  </h3>
                  <p className={`font-body font-semibold text-base ${colors.text}`}>
                    {prog.headline}
                  </p>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[
                    { label: 'Min. Down', value: prog.minDown },
                    { label: 'Min. Credit', value: prog.minCredit },
                    { label: 'Income Limit', value: prog.incomeLimit },
                  ].map((s) => (
                    <div key={s.label} className="bg-cloud rounded-2xl p-3 text-center">
                      <p className="font-heading font-bold text-slate text-sm lg:text-base">{s.value}</p>
                      <p className="font-body text-xs text-slate-fog mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>

                {/* Key benefit */}
                <p className="font-body text-sm text-slate-light leading-relaxed mb-5">
                  {prog.keyBenefit}
                </p>

                {/* Tags + CTA */}
                <div className="flex items-end justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {prog.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-xs px-2.5 py-1 rounded-full font-body font-medium ${colors.tag}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={scrollToForm}
                    className="shrink-0 flex items-center gap-1.5 text-xs font-semibold text-sky hover:text-sky-dark font-body transition-colors group"
                  >
                    Check eligibility
                    <Icon name="ArrowRightIcon" size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="mt-10 text-center reveal">
          <p className="font-body text-sm text-slate-fog">
            Not sure which applies to you?{' '}
            <button onClick={scrollToForm} className="text-sky font-semibold hover:underline">
              The form figures it out in 90 seconds.
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}