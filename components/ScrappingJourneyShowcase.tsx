'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Plus } from 'lucide-react';

interface JourneyStage {
  num: string;
  shortTitle: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  href: string;
  cta: string;
}

const STAGES: JourneyStage[] = [
  {
    num: '01',
    shortTitle: 'RC & Valuation',
    tag: 'Instant Audit',
    title: 'RC Verification & Scrap Appraisal',
    description:
      'Enter your registration number for live VAHAN status verification, hypothecation & challan checks, and a transparent steel-weight scrap valuation.',
    image: '/images/scrap-technician-hood.jpg',
    href: '/rc-status',
    cta: 'Check Paper Status',
  },
  {
    num: '02',
    shortTitle: 'Flatbed Pickup',
    tag: 'Doorstep Logistics',
    title: 'Zero-Cost Flatbed Vehicle Recovery',
    description:
      'Scheduled hydraulic flatbed dispatch directly from your home or workplace with verified pickup officers and signed Form 2B legal indemnity.',
    image: '/images/scrap-flatbed-suv.jpg',
    href: '/contact-us',
    cta: 'Schedule Pickup',
  },
  {
    num: '03',
    shortTitle: 'Upfront Payout',
    tag: 'Direct Credit',
    title: '100% Upfront IMPS / NEFT Bank Payout',
    description:
      'Verified fair-market scrap proceeds transferred straight to the registered owner’s bank account prior to vehicle loading — zero hidden deductions.',
    image: '/images/scrap-cta-facility.jpg',
    href: '/services',
    cta: 'View Valuation Terms',
  },
  {
    num: '04',
    shortTitle: 'Depollution',
    tag: 'CPCB Standard',
    title: 'Scientific Fluid & Battery Depollution',
    description:
      'Sealed vacuum extraction of motor oils, coolants, refrigerants, fuel, and battery packs inside compliant RVSF bays with zero groundwater leakage.',
    image: '/images/depollution-tech.jpg',
    href: '/vehicle-scrapping-process',
    cta: 'See Process Steps',
  },
  {
    num: '05',
    shortTitle: 'Crane & Baling',
    tag: 'Chassis Destruction',
    title: 'Hydraulic Crushing & Material Recovery',
    description:
      'Heavy-duty grapple cranes and shredders dismantle frames cleanly, permanently retiring the chassis number and recovering high-grade steel.',
    image: '/images/scrap-crane-crush.jpg',
    href: '/services#car',
    cta: 'Explore Scrapping Ops',
  },
  {
    num: '06',
    shortTitle: 'CoD & VAHAN',
    tag: 'Legal Closure',
    title: 'VAHAN 4.0 CoD & CVS Certificates',
    description:
      'Receive official digital Certificate of Deposit (CoD) for up to 25% new-vehicle road tax rebate and Certificate of Vehicle Scrapping (CVS).',
    image: '/images/scrap-steel-bales.jpg',
    href: '/certificates',
    cta: 'Explore Certificates',
  },
];

export default function ScrappingJourneyShowcase() {
  const [activeIndex, setActiveIndex] = useState<number>(5);

  return (
    <section className="py-14 md:py-20 bg-white border-t border-b border-slate-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column editorial header matching reference layout */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9 md:mb-11">
          <div className="max-w-xl">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
              What We Execute
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 tracking-tight leading-[1.15]">
              Solutions for every stage
              <br className="hidden sm:inline" /> of your scrapping journey
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-slate-800 leading-relaxed max-w-sm">
            From your initial RC paper check to VAHAN 4.0 deregistration &mdash; hover or select any stage to explore how our RVSF works.
          </p>
        </div>

        {/* Expanding Horizontal Accordion Cards (Desktop) / Vertical Accordion (Mobile) */}
        <div className="flex flex-col md:flex-row gap-2.5 sm:gap-3 md:h-[440px] lg:h-[470px]">
          {STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;

            return (
              <div
                key={stage.num}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={`group relative rounded-md overflow-hidden border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                  isActive
                    ? 'h-[300px] sm:h-[320px] md:h-full md:flex-[4.6] border-emerald-600/80'
                    : 'h-[72px] md:h-full md:flex-[0.8] md:min-w-[66px] border-slate-300 hover:border-emerald-500'
                }`}
              >
                {/* Background Photograph */}
                <Image
                  src={stage.image}
                  alt={stage.title}
                  fill
                  className={`object-cover object-center transition-transform duration-700 ease-out motion-reduce:transition-none ${
                    isActive ? 'scale-105' : 'scale-100 group-hover:scale-105'
                  }`}
                  sizes="(min-width: 768px) 45vw, 100vw"
                />

                {/* Readability Gradient Overlay */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/15'
                      : 'bg-slate-950/60 group-hover:bg-slate-950/45'
                  }`}
                />

                {/* Desktop Collapsed Strip Content (Vertical Rotated Label) */}
                {!isActive && (
                  <div className="hidden md:flex relative z-10 h-full w-full flex-col items-center justify-end pb-6 px-2 select-none">
                    <span className="text-[11px] font-mono font-bold text-emerald-300 mb-3">
                      {stage.num}
                    </span>
                    <span
                      className="text-white font-heading font-bold text-sm tracking-wide whitespace-nowrap"
                      style={{
                        writingMode: 'vertical-rl',
                        transform: 'rotate(180deg)',
                      }}
                    >
                      {stage.shortTitle}
                    </span>
                  </div>
                )}

                {/* Mobile Collapsed Bar Content */}
                {!isActive && (
                  <div className="flex md:hidden relative z-10 h-full w-full items-center justify-between px-4 text-white">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xs font-mono font-bold text-emerald-300 flex-shrink-0">
                        {stage.num}
                      </span>
                      <span className="font-heading font-bold text-sm truncate">
                        {stage.title}
                      </span>
                    </div>
                    <Plus className="w-4 h-4 text-emerald-300 flex-shrink-0" />
                  </div>
                )}

                {/* Expanded Panel Content */}
                <div
                  className={`relative z-10 h-full w-full p-5 sm:p-7 flex flex-col justify-end transition-all duration-300 ${
                    isActive
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-3 pointer-events-none hidden'
                  }`}
                >
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-emerald-500/25 border border-emerald-300/40 text-[11px] font-mono font-bold text-emerald-200 uppercase tracking-wider w-fit mb-2.5">
                    <span>{stage.num}</span>
                    <span>&bull;</span>
                    <span>{stage.tag}</span>
                  </div>

                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl lg:text-[26px] text-white leading-tight max-w-lg">
                    {stage.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-100 leading-relaxed max-w-lg">
                    {stage.description}
                  </p>

                  <div className="mt-4">
                    <Link
                      href={stage.href}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white bg-[#059669] hover:bg-[#047857] transition-colors shadow-none"
                    >
                      <span>{stage.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
