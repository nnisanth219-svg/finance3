'use client';

import React, { useState, useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

interface ProgramResult {
  name: string;
  benefit: string;
  eligibility: string;
  type: 'federal' | 'state' | 'local';
}

const MOCK_PROGRAMS: ProgramResult[] = [
  { name: 'FHA 3.5% Down Loan', benefit: '3.5% down, credit from 580', eligibility: 'All states · No income limit', type: 'federal' },
  { name: 'USDA Guaranteed Loan', benefit: '0% down payment', eligibility: 'Rural/suburban ZIP codes', type: 'federal' },
  { name: 'State Housing Bond', benefit: 'Up to $15,000 grant', eligibility: 'First-time buyers ≤120% AMI', type: 'state' },
  { name: 'Down Payment Assistance', benefit: '$5,000–$25,000 forgivable', eligibility: 'Income-qualified households', type: 'local' },
];

export default function StateLookupCTA() {
  const [zip, setZip] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ProgramResult[] | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active');
        });
      },
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (zip.length !== 5) return;
    setLoading(true);
    // Mock async lookup — backend integration point
    setTimeout(() => {
      setLoading(false);
      setResults(MOCK_PROGRAMS);
    }, 1200);
  };

  const scrollToForm = () => {
    document.getElementById('qualify-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const typeColors = {
    federal: 'bg-sky-light text-sky-dark border-sky/30',
    state: 'bg-sage-light text-sage-dark border-sage/30',
    local: 'bg-amber-50 text-amber-700 border-amber-200',
  };

  return (
    <section className="py-24 lg:py-32 bg-cloud relative overflow-hidden" ref={sectionRef}>
      {/* Background glow */}
      <div className="absolute inset-0 bg-glow-sky pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Headline + trust */}
          <div className="reveal-left">
            <span className="inline-block px-4 py-1.5 rounded-full bg-sky-light border border-sky/20 text-xs font-semibold text-sky-dark font-body uppercase tracking-wide mb-6">
              Lower Friction Path
            </span>
            <h2 className="font-heading font-bold text-display text-slate mb-5 leading-tight">
              Check programs<br />
              in your state.<br />
              <span className="text-sky">Just your ZIP code.</span>
            </h2>
            <p className="font-body text-slate-fog text-lg leading-relaxed mb-8">
              Not ready to share your name? Start here. Enter your ZIP and see every program available in your area — no personal information required.
            </p>

            {/* Trust signals */}
            <div className="space-y-3">
              {[
                'No name, phone, or credit check to see programs',
                'Results in under 5 seconds',
                'Data from HUD, USDA, and 48 state housing agencies',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-sage-light flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-sage-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-slate-light font-body">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: ZIP lookup card */}
          <div className="reveal-right">
            <div className="bg-white rounded-4xl p-8 lg:p-10 shadow-form border border-slate-mist/30">
              <h3 className="font-heading font-bold text-xl text-slate mb-2">
                Programs in Your Area
              </h3>
              <p className="font-body text-sm text-slate-fog mb-6">
                Enter your ZIP code to see available assistance programs
              </p>

              <form onSubmit={handleLookup} className="flex gap-3 mb-6">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  placeholder="ZIP Code"
                  value={zip}
                  onChange={(e) => {
                    setZip(e.target.value.replace(/\D/g, '').slice(0, 5));
                    setResults(null);
                  }}
                  className="flex-1 px-4 py-3.5 rounded-xl border border-slate-mist bg-cloud text-slate font-body text-sm focus:outline-none focus:border-sky focus:ring-2 focus:ring-sky/20 transition-all placeholder:text-slate-fog"
                  aria-label="ZIP code for program lookup"
                />
                <button
                  type="submit"
                  disabled={zip.length !== 5 || loading}
                  className={`px-6 py-3.5 rounded-xl font-heading font-bold text-sm transition-all duration-200 flex items-center gap-2 ${
                    zip.length === 5 && !loading
                      ? 'bg-sky hover:bg-sky-dark text-white shadow-sky'
                      : 'bg-slate-mist text-slate-fog cursor-not-allowed'
                  }`}
                >
                  {loading ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Checking
                    </>
                  ) : (
                    <>
                      Search
                      <Icon name="MagnifyingGlassIcon" size={16} />
                    </>
                  )}
                </button>
              </form>

              {/* Results */}
              {results && (
                <div className="space-y-3 animate-enter">
                  <p className="text-xs font-semibold text-sage-dark font-body uppercase tracking-wide flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {results.length} programs found for ZIP {zip}
                  </p>
                  {results.map((prog) => (
                    <div
                      key={prog.name}
                      className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-cloud border border-slate-mist/40"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full border font-body font-medium ${typeColors[prog.type]}`}
                          >
                            {prog.type}
                          </span>
                        </div>
                        <p className="font-body font-semibold text-sm text-slate">{prog.name}</p>
                        <p className="font-body text-xs text-sky font-medium">{prog.benefit}</p>
                        <p className="font-body text-xs text-slate-fog mt-0.5">{prog.eligibility}</p>
                      </div>
                    </div>
                  ))}

                  {/* Upgrade CTA */}
                  <div className="mt-4 p-4 bg-sky-pale rounded-xl border border-sky/20 text-center">
                    <p className="font-body text-sm text-slate font-medium mb-3">
                      See exactly which programs <strong>you personally qualify for</strong>
                    </p>
                    <button
                      onClick={scrollToForm}
                      className="w-full py-3 bg-sky hover:bg-sky-dark text-white font-heading font-bold text-sm rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-sky btn-pulse"
                    >
                      Get My Personal Results
                      <Icon name="ArrowRightIcon" size={15} />
                    </button>
                  </div>
                </div>
              )}

              {/* No results state — just show prompt */}
              {!results && !loading && (
                <div className="text-center py-4">
                  <p className="font-body text-xs text-slate-fog">
                    Results typically show 3–6 programs per ZIP code
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}