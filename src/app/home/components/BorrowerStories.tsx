'use client';

import React, { useEffect, useRef } from 'react';

interface Story {
  name: string;
  role: string;
  location: string;
  income: string;
  creditRange: string;
  previousDecision: string;
  program: string;
  outcome: string;
  quote: string;
  initials: string;
  color: string;
}

const STORIES: Story[] = [
  {
    name: 'Sarah K.',
    role: 'Emergency Room Physician',
    location: 'Denver, CO',
    income: '$68,000/yr',
    creditRange: 'Good (689)',
    previousDecision: 'Rejected by Wells Fargo — high debt-to-income',
    program: 'Colorado Housing Finance Agency + FHA',
    outcome: 'Funded in 16 days · $3,500 down payment',
    quote: 'I applied during my night shift and had an approval before sunrise. Pathway made it possible.',
    initials: 'SK',
    color: 'bg-emerald-light text-emerald-dark',
  },
  {
    name: 'James & Maria L.',
    role: 'Software Engineer & Marketing',
    location: 'Ann Arbor, MI',
    income: '$72,000/yr combined',
    creditRange: 'Excellent (742)',
    previousDecision: 'Required 15% down ($31,500)',
    program: 'USDA Rural Development',
    outcome: '$0 down payment · $210,000 home · rate 5.1%',
    quote: 'We went from renters to homeowners without touching our savings. Life-changing.',
    initials: 'JL',
    color: 'bg-amber-light text-amber-dark',
  },
  {
    name: 'David R.',
    role: 'Veteran, IT Specialist',
    location: 'Austin, TX',
    income: '$45,000/yr',
    creditRange: 'Fair (603)',
    previousDecision: 'Denied by Navy Federal — insufficient credit history',
    program: 'Texas State Affordable Housing + VA Loan',
    outcome: '$8,500 grant · $1,200 total closing costs',
    quote: 'Pathway found VA programs my own bank didn\'t tell me about. I finally own my first home.',
    initials: 'DR',
    color: 'bg-emerald-pale text-emerald',
  },
];

export default function BorrowerStories() {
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
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stories" className="py-32 lg:py-40 bg-slate-dark overflow-hidden" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        {/* Header */}
        <div className="mb-20 reveal">
          <span className="inline-block px-5 py-2 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-emerald font-body uppercase tracking-wide mb-6">
            Success Stories
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <h2 className="font-heading font-bold text-display text-white">
              The keys are real.<br />
              <span className="text-emerald">So are the possibilities.</span>
            </h2>
            <p className="font-body text-white/50 text-base max-w-sm lg:text-right">
              Real people, real outcomes. These are actual Pathway clients and their results.
            </p>
          </div>
        </div>

        {/* Story cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STORIES.map((story, idx) => (
            <div
              key={story.name}
              className={`reveal bg-white/5 border border-white/10 rounded-5xl p-8 flex flex-col hover:bg-white/8 transition-all duration-300 ${
                idx === 0 ? 'delay-100' : idx === 1 ? 'delay-200' : 'delay-300'
              }`}
            >
              {/* Profile */}
              <div className="flex items-center gap-4 mb-6">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center font-heading font-bold text-sm shrink-0 ${story.color}`}
                >
                  {story.initials}
                </div>
                <div>
                  <p className="font-heading font-semibold text-white text-sm">{story.name}</p>
                  <p className="font-body text-xs text-white/50">{story.role} · {story.location}</p>
                </div>
              </div>

              {/* Quote */}
              <blockquote className="font-body text-white/80 text-sm leading-relaxed italic mb-8 flex-1">
                "{story.quote}"
              </blockquote>

              {/* Data grid */}
              <div className="space-y-3 border-t border-white/10 pt-6">
                {[
                  { label: 'Income', value: story.income },
                  { label: 'Credit', value: story.creditRange },
                  { label: 'Previously', value: story.previousDecision },
                  { label: 'Program', value: story.program },
                  { label: 'Result', value: story.outcome },
                ].map((row) => (
                  <div key={row.label} className="flex gap-2">
                    <span className="text-xs font-semibold text-white/40 font-body w-20 shrink-0 pt-0.5">
                      {row.label}
                    </span>
                    <span
                      className={`text-xs font-body leading-relaxed ${
                        row.label === 'Result' ?'text-emerald font-semibold'
                          : row.label === 'Previously' ?'text-white/40 line-through' :'text-white/80'
                      }`}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Aggregate stat */}
        <div className="mt-16 p-10 lg:p-12 bg-white/5 border border-white/10 rounded-5xl text-center reveal">
          <p className="font-heading font-black text-5xl lg:text-7xl text-emerald tracking-tight mb-4 stat-number">
            5,800+
          </p>
          <p className="font-heading font-bold text-xl text-white mb-3">families helped since 2021</p>
          <p className="font-body text-white/50 text-sm max-w-2xl mx-auto">
            Average income of approved clients: $51,200/year. Average down payment: $2,800. 
            Average time from application to keys: 21 days.
          </p>
        </div>
      </div>
    </section>
  );
}