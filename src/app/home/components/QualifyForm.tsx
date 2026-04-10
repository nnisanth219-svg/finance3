'use client';

import React, { useState, useCallback } from 'react';
import Icon from '@/components/ui/AppIcon';

type Step = 1 | 2 | 3;

interface FormData {
  income: number;
  creditRange: string;
  zipCode: string;
  firstName: string;
  phone: string;
}

const CREDIT_OPTIONS = [
  { value: 'poor', label: 'Poor (below 580)', desc: 'FHA with 10% down may apply' },
  { value: 'fair', label: 'Fair (580–669)', desc: 'FHA 3.5% down programs available' },
  { value: 'good', label: 'Good (670–739)', desc: 'USDA, FHA & state bonds open' },
  { value: 'very_good', label: 'Very Good (740+)', desc: 'All programs + best rates' },
];

function formatIncome(val: number): string {
  if (val >= 1000000) return '$1M+';
  return `$${val.toLocaleString()}`;
}

function getIncomeLabel(val: number): string {
  if (val < 35000) return 'Very Low Income — multiple programs available';
  if (val < 55000) return 'Low Income — strong program eligibility';
  if (val < 80000) return 'Moderate Income — USDA & state bonds available';
  if (val < 120000) return 'Middle Income — HomeReady & state programs';
  return 'Higher Income — conventional + some state programs';
}

export default function QualifyForm() {
  const [step, setStep] = useState<Step>(1);
  const [submitted, setSubmitted] = useState(false);
  const [data, setData] = useState<FormData>({
    income: 45000,
    creditRange: '',
    zipCode: '',
    firstName: '',
    phone: '',
  });

  const sliderPct = Math.round(((data.income - 25000) / (200000 - 25000)) * 100);

  const handleIncomeChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setData((prev) => ({ ...prev, income: Number(e.target.value) }));
  }, []);

  const canProceedStep1 = true; // slider always has a value
  const canProceedStep2 = data.creditRange !== '' && data.zipCode.length === 5;
  const canProceedStep3 = data.firstName.trim().length > 0 && data.phone.replace(/\D/g, '').length === 10;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Backend integration point — submit lead data to CRM/API
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-12 px-6 animate-enter">
        <div className="w-16 h-16 rounded-full bg-sage-light flex items-center justify-center mx-auto mb-6 shadow-sage">
          <svg className="w-8 h-8 text-sage-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="font-heading font-bold text-2xl text-slate mb-3">You're approved to see your options.</h2>
        <p className="font-body text-slate-fog mb-2">
          Based on your income of <strong className="text-slate">{formatIncome(data.income)}</strong> and {data.creditRange} credit,
          we've identified programs in your area.
        </p>
        <p className="font-body text-sm text-slate-fog mb-8">
          A Qualify advisor will call <strong className="text-slate">{data.firstName}</strong> at{' '}
          <strong className="text-slate">{data.phone}</strong> within 2 hours.
        </p>
        <div className="approval-badge rounded-2xl p-5 text-left">
          <p className="text-xs font-semibold text-sage-dark font-body uppercase tracking-wide mb-3">Programs likely available for {data.zipCode}</p>
          {[
            { name: 'FHA Loan', detail: '3.5% down · credit 580+' },
            { name: 'USDA Guaranteed', detail: '0% down · rural/suburban eligible' },
            { name: 'State Bond Program', detail: 'Up to $15,000 assistance' },
          ].map((p) => (
            <div key={p.name} className="flex items-center gap-2 py-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-sage shrink-0" />
              <span className="text-sm font-medium text-slate font-body">{p.name}</span>
              <span className="text-xs text-slate-fog font-body ml-auto">{p.detail}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-pale border border-sky/20 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-sky" />
          <span className="text-xs font-semibold text-sky-dark font-body">No credit check required</span>
        </div>
        <h2 className="font-heading font-bold text-2xl lg:text-3xl text-slate leading-tight mb-2">
          See What You Qualify For
        </h2>
        <p className="font-body text-sm text-slate-fog">
          Takes 90 seconds · Programs for every income bracket
        </p>
      </div>

      {/* Step indicators */}
      <div className="flex items-center gap-0 mb-8">
        {([1, 2, 3] as Step[]).map((s, idx) => {
          const labels = ['Income', 'Credit Range', 'Your Rate'];
          const isDone = step > s;
          const isActive = step === s;
          return (
            <React.Fragment key={s}>
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-body transition-all duration-300 ${
                    isDone
                      ? 'bg-sage text-white shadow-sage/40 shadow-md'
                      : isActive
                      ? 'bg-sky text-white shadow-sky/40 shadow-md'
                      : 'bg-slate-mist text-slate-fog'
                  }`}
                >
                  {isDone ? (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : s}
                </div>
                <span
                  className={`text-xs font-medium font-body whitespace-nowrap ${
                    isActive ? 'text-sky' : isDone ? 'text-sage-dark' : 'text-slate-fog'
                  }`}
                >
                  {labels[idx]}
                </span>
              </div>
              {idx < 2 && (
                <div
                  className={`step-connector mx-2 mb-4 ${isDone || (isActive && idx < 1) ? 'complete' : ''}`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        {/* ── STEP 1: Income ── */}
        {step === 1 && (
          <div className="space-y-6 animate-enter">
            <div>
              <label className="block font-heading font-semibold text-slate text-sm mb-1">
                Annual Household Income
              </label>
              <p className="text-xs text-slate-fog font-body mb-5">
                Include all earners in your household
              </p>

              {/* Income display */}
              <div className="text-center mb-6">
                <span className="font-heading font-black text-5xl text-slate tracking-tight">
                  {formatIncome(data.income)}
                </span>
                <p className="text-xs text-sky font-body mt-2 font-medium">
                  {getIncomeLabel(data.income)}
                </p>
              </div>

              {/* Slider */}
              <input
                type="range"
                min={25000}
                max={200000}
                step={1000}
                value={data.income}
                onChange={handleIncomeChange}
                className="income-slider w-full"
                style={{ '--slider-pct': `${sliderPct}%` } as React.CSSProperties}
                aria-label="Annual household income"
              />
              <div className="flex justify-between text-xs text-slate-fog font-body mt-2">
                <span>$25,000</span>
                <span>$200,000+</span>
              </div>
            </div>

            {/* Income brackets hint */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              {[
                { range: 'Under $35K', tag: 'USDA Direct' },
                { range: '$35K–$55K', tag: 'FHA 3.5%' },
                { range: '$55K–$80K', tag: 'State Bond' },
                { range: '$80K–$120K', tag: 'HomeReady' },
              ].map((b) => (
                <button
                  key={b.range}
                  type="button"
                  onClick={() => {
                    const vals: Record<string, number> = {
                      'Under $35K': 30000,
                      '$35K–$55K': 45000,
                      '$55K–$80K': 65000,
                      '$80K–$120K': 95000,
                    };
                    setData((prev) => ({ ...prev, income: vals[b.range] }));
                  }}
                  className="flex items-center justify-between px-3 py-2 rounded-xl border border-slate-mist hover:border-sky/40 hover:bg-sky-pale transition-all text-left group"
                >
                  <span className="text-xs font-medium text-slate font-body">{b.range}</span>
                  <span className="text-xs text-sky font-body opacity-0 group-hover:opacity-100 transition-opacity">{b.tag}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full py-4 bg-sky hover:bg-sky-dark text-white font-heading font-bold rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 shadow-sky btn-pulse text-base mt-2"
            >
              Continue to Credit Range
              <Icon name="ArrowRightIcon" size={18} />
            </button>

            <p className="text-center text-xs text-slate-fog font-body">
              No hard credit pull · Your info is never sold
            </p>
          </div>
        )}

        {/* ── STEP 2: Credit + ZIP ── */}
        {step === 2 && (
          <div className="space-y-5 animate-enter">
            <div>
              <label className="block font-heading font-semibold text-slate text-sm mb-3">
                Estimated Credit Score Range
              </label>
              <div className="space-y-2">
                {CREDIT_OPTIONS.map((opt) => (
                  <label
                    key={opt.value}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                      data.creditRange === opt.value
                        ? 'border-sky bg-sky-pale' :'border-slate-mist hover:border-sky/40 bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="credit"
                      value={opt.value}
                      checked={data.creditRange === opt.value}
                      onChange={(e) => setData((prev) => ({ ...prev, creditRange: e.target.value }))}
                      className="sr-only"
                    />
                    <div
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                        data.creditRange === opt.value ? 'border-sky' : 'border-slate-mist'
                      }`}
                    >
                      {data.creditRange === opt.value && (
                        <div className="w-2 h-2 rounded-full bg-sky" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate font-body">{opt.label}</p>
                      <p className="text-xs text-slate-fog font-body">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-heading font-semibold text-slate text-sm mb-2">
                ZIP Code
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={5}
                placeholder="Enter your ZIP code"
                value={data.zipCode}
                onChange={(e) => {
                  const v = e.target.value.replace(/\D/g, '').slice(0, 5);
                  setData((prev) => ({ ...prev, zipCode: v }));
                }}
                className="w-full px-4 py-3.5 rounded-xl border border-slate-mist bg-white text-slate font-body text-sm focus:outline-none focus:border-sky focus:ring-2 focus:ring-sky/20 transition-all placeholder:text-slate-fog"
              />
              {data.zipCode.length === 5 && (
                <p className="text-xs text-sage-dark font-body mt-1.5 flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Checking programs in your area…
                </p>
              )}
            </div>

            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 py-3.5 border border-slate-mist text-slate font-heading font-semibold rounded-2xl hover:bg-cloud transition-all text-sm"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => { if (canProceedStep2) setStep(3); }}
                disabled={!canProceedStep2}
                className={`flex-[2] py-3.5 font-heading font-bold rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 text-sm ${
                  canProceedStep2
                    ? 'bg-sky hover:bg-sky-dark text-white shadow-sky'
                    : 'bg-slate-mist text-slate-fog cursor-not-allowed'
                }`}
              >
                Check My Rate
                <Icon name="ArrowRightIcon" size={16} />
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 3: Contact ── */}
        {step === 3 && (
          <div className="space-y-4 animate-enter">
            {/* Summary card */}
            <div className="approval-badge rounded-2xl p-4 mb-2">
              <p className="text-xs font-semibold text-sage-dark font-body uppercase tracking-wide mb-2">Based on your profile</p>
              <div className="flex flex-wrap gap-2">
                {[
                  formatIncome(data.income) + '/yr',
                  CREDIT_OPTIONS.find(o => o.value === data.creditRange)?.label.split(' ')[0] + ' credit',
                  'ZIP ' + data.zipCode,
                ].map((tag) => (
                  <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-white border border-sage/30 text-slate font-body font-medium">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-xs text-sage-dark font-body font-semibold mt-3">
                ✓ Up to 3 programs likely available in your area
              </p>
            </div>

            <p className="text-sm text-slate font-body font-medium">
              Where should we send your pre-qualification results?
            </p>

            <div>
              <label className="block text-xs font-semibold text-slate font-body mb-1.5">First Name</label>
              <input
                type="text"
                placeholder="Your first name"
                value={data.firstName}
                onChange={(e) => setData((prev) => ({ ...prev, firstName: e.target.value }))}
                className="w-full px-4 py-3.5 rounded-xl border border-slate-mist bg-white text-slate font-body text-sm focus:outline-none focus:border-sky focus:ring-2 focus:ring-sky/20 transition-all placeholder:text-slate-fog"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate font-body mb-1.5">Phone Number</label>
              <input
                type="tel"
                inputMode="tel"
                placeholder="(555) 000-0000"
                value={data.phone}
                onChange={(e) => {
                  const raw = e.target.value.replace(/\D/g, '').slice(0, 10);
                  let formatted = raw;
                  if (raw.length >= 7) {
                    formatted = `(${raw.slice(0,3)}) ${raw.slice(3,6)}-${raw.slice(6)}`;
                  } else if (raw.length >= 4) {
                    formatted = `(${raw.slice(0,3)}) ${raw.slice(3)}`;
                  } else if (raw.length >= 1) {
                    formatted = `(${raw}`;
                  }
                  setData((prev) => ({ ...prev, phone: formatted }));
                }}
                className="w-full px-4 py-3.5 rounded-xl border border-slate-mist bg-white text-slate font-body text-sm focus:outline-none focus:border-sky focus:ring-2 focus:ring-sky/20 transition-all placeholder:text-slate-fog"
              />
            </div>

            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex-1 py-3.5 border border-slate-mist text-slate font-heading font-semibold rounded-2xl hover:bg-cloud transition-all text-sm"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={!canProceedStep3}
                className={`flex-[2] py-3.5 font-heading font-bold rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 text-sm ${
                  canProceedStep3
                    ? 'bg-sky hover:bg-sky-dark text-white shadow-sky btn-pulse'
                    : 'bg-slate-mist text-slate-fog cursor-not-allowed'
                }`}
              >
                See My Programs
                <Icon name="ArrowRightIcon" size={16} />
              </button>
            </div>

            <p className="text-center text-xs text-slate-fog font-body leading-relaxed">
              By submitting, you agree to be contacted by a Qualify advisor. No spam, no hard pull. 
              <a href="#" className="text-sky hover:underline ml-1">Privacy Policy</a>
            </p>
          </div>
        )}
      </form>
    </div>
  );
}