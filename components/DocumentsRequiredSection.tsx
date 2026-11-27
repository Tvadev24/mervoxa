'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  ScrollText,
  IdCard,
  Home,
  Banknote,
  Landmark,
  FileSearch,
} from 'lucide-react';

/* Reveal-on-scroll without pulling in an animation library. Fires once. */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

/* Faint city silhouette tucked behind the closing wave. */
const SKYLINE =
  'M0 150L0 84 L30 84 L30 150L36 150L36 114 L86 114 L86 150L86 150L86 84 L136 84 L136 150L136 150L136 84 L162 84 L162 150L166 150L166 106 L200 106 L200 150L200 150L200 120 L250 120 L250 150L256 150L256 88 L278 88 L278 150L278 150L278 106 L328 106 L328 150L328 150L328 114 L354 114 L354 150L354 150L354 122 L404 122 L404 150L410 150L410 84 L452 84 L452 150L452 150L452 114 L502 114 L502 150L506 150L506 122 L536 122 L536 150L536 150L536 72 L566 72 L566 150L572 150L572 106 L622 106 L622 150L626 150L626 114 L668 114 L668 150L672 150L672 106 L698 106 L698 150L698 150L698 106 L728 106 L728 150L732 150L732 106 L762 106 L762 150L762 150L762 122 L784 122 L784 150L784 150L784 122 L818 122 L818 150L824 150L824 120 L854 120 L854 150L860 150L860 114 L886 114 L886 150L890 150L890 106 L932 106 L932 150L936 150L936 122 L978 122 L978 150L984 150L984 88 L1010 88 L1010 150L1010 150L1010 106 L1032 106 L1032 150L1032 150L1032 84 L1058 84 L1058 150L1064 150L1064 114 L1098 114 L1098 150L1104 150L1104 114 L1154 114 L1154 150L1154 150L1154 120 L1184 120 L1184 150L1184 150L1184 120 L1214 120 L1214 150L1214 150L1214 72 L1240 72 L1240 150L1244 150L1244 114 L1270 114 L1270 150L1270 150L1270 106 L1300 106 L1300 150L1300 150L1300 114 L1334 114 L1334 150L1340 150L1340 122 L1382 122 L1382 150L1386 150L1386 120 L1428 120 L1428 150L1428 150L1428 106 L1440 106 L1440 150L1440 150 Z';

const DOCUMENTS = [
  {
    icon: ScrollText,
    title: 'Original Registration Certificate (RC)',
    note: 'The RC book or smart card issued by your RTO — the only vehicle document we need to begin.',
    tag: 'Mandatory',
  },
  {
    icon: IdCard,
    title: 'Owner’s Photo ID',
    note: 'Aadhaar, PAN, Passport, Voter ID or Driving Licence of the person named on the RC.',
    tag: 'Mandatory',
  },
  {
    icon: Home,
    title: 'Current Address Proof',
    note: 'Aadhaar, passport or a recent electricity / telephone bill matching the owner’s address.',
    tag: 'Mandatory',
  },
  {
    icon: Banknote,
    title: 'Bank Account Details',
    note: 'A cancelled cheque or passbook copy, so your payout reaches you by IMPS/NEFT before the vehicle is towed.',
    tag: 'Mandatory',
  },
  {
    icon: Landmark,
    title: 'Loan Closure NOC & Form 35',
    note: 'Needed only if your RC still shows hypothecation (HP). Our RTO desk helps you obtain it from the financier.',
    tag: 'If applicable',
  },
  {
    icon: FileSearch,
    title: 'Police Loss Report for a Missing RC',
    note: 'Lost or damaged RC? An FIR/NCR copy with an affidavit lets us verify ownership on the VAHAN ledger instead.',
    tag: 'If RC is lost',
  },
] as const;

export default function DocumentsRequiredSection() {
  const { ref, inView } = useInView<HTMLDivElement>();

  const reveal = (i: number) =>
    ({ transitionDelay: inView ? `${i * 70}ms` : '0ms' }) as React.CSSProperties;

  const show = (hidden: string) =>
    inView ? 'opacity-100 translate-y-0' : `opacity-0 ${hidden}`;

  return (
    <section
      id="documents-required"
      className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-36 bg-gradient-to-b from-[#e9f4fb] via-[#f7fcfb] to-white"
    >
      {/* no-JS safety: never leave the content invisible */}
      <noscript>
        <style>{`.doc-reveal{opacity:1!important;transform:none!important}`}</style>
      </noscript>

      {/* --- Photographic edges, washed out so the content stays readable --- */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[30%] hidden lg:block">
        <Image
          src="/images/docs-bg-van.jpg"
          alt=""
          aria-hidden="true"
          fill
          className="object-cover"
          sizes="30vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/45 via-white/85 to-white" />
      </div>

      <div className="pointer-events-none absolute inset-y-0 right-0 w-[26%] hidden lg:block">
        <Image
          src="/images/docs-bg-binders.jpg"
          alt=""
          aria-hidden="true"
          fill
          className="object-cover"
          sizes="26vw"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-white/45 via-white/85 to-white" />
      </div>

      {/* --- Top-right green ribbons --- */}
      <svg
        viewBox="0 0 300 300"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 right-0 w-[190px] sm:w-[260px] lg:w-[330px]"
      >
        <path d="M30 -30 Q 225 5 330 215" stroke="#bbf7d0" strokeWidth="46" strokeLinecap="round" />
        <path d="M95 -30 Q 258 15 338 175" stroke="#22c55e" strokeWidth="32" strokeLinecap="round" />
        <path d="M158 -35 Q 282 20 342 128" stroke="#15803d" strokeWidth="17" strokeLinecap="round" />
      </svg>

      {/* --- Closing wave with city silhouette --- */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-full h-[110px] sm:h-[150px]"
      >
        <path d={SKYLINE} fill="#bbf7d0" opacity="0.6" transform="translate(0,2)" />
        <path
          d="M0,130 C240,70 480,180 720,140 C960,100 1200,172 1440,122 L1440,220 L0,220 Z"
          fill="#d1fae5"
        />
        <path
          d="M0,168 C260,120 520,206 780,172 C1020,140 1240,196 1440,158 L1440,220 L0,220 Z"
          fill="#16a34a"
        />
      </svg>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ---------------- Header (site-standard pattern) ---------------- */}
        <div
          className={`doc-reveal max-w-3xl mx-auto text-center mb-12 transition-all duration-700 ease-out motion-reduce:transition-none ${show('translate-y-5')}`}
        >
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-emerald-100 text-xs font-semibold text-emerald-800 tracking-wide uppercase mb-3">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Paperwork Checklist
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 tracking-tight">
            Keep these ready. We handle the rest.
          </h2>

          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Scrapping a vehicle under MoRTH MV Rules 2021 needs far less paperwork than most owners
            expect. Here is the complete list &mdash; our RTO desk files everything else on your behalf.
          </p>
        </div>

        {/* ---------------- Document cards ---------------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {DOCUMENTS.map((doc, i) => {
            const Icon = doc.icon;
            const mandatory = doc.tag === 'Mandatory';
            return (
              <div
                key={doc.title}
                style={reveal(i + 1)}
                className={`doc-reveal group relative overflow-hidden bg-white rounded-2xl p-5 sm:p-6 pb-7
                  border border-slate-200 shadow-[0_8px_22px_-16px_rgba(2,44,34,0.28)]
                  transition-all duration-500 ease-out motion-reduce:transition-none
                  hover:-translate-y-1.5 hover:border-emerald-500 hover:shadow-[0_20px_42px_-20px_rgba(2,44,34,0.32)]
                  ${show('translate-y-6')}`}
              >
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0
                      transition-colors duration-300 motion-reduce:transition-none group-hover:text-white
                      ${mandatory
                        ? 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600'
                        : 'bg-amber-50 text-amber-600 group-hover:bg-amber-500'}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full flex-shrink-0 ${
                      mandatory ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {doc.tag}
                  </span>
                </div>

                <h3 className="font-heading font-extrabold text-base sm:text-[17px] text-slate-900 leading-snug mb-2 group-hover:text-emerald-700 transition-colors motion-reduce:transition-none">
                  {doc.title}
                </h3>
                <p className="text-[13px] text-slate-600 leading-relaxed">{doc.note}</p>

                {/* bottom accent bar, widens on hover */}
                <span
                  className={`absolute bottom-0 left-5 right-5 h-[3px] rounded-full transition-all duration-300 motion-reduce:transition-none
                    group-hover:left-0 group-hover:right-0
                    ${mandatory ? 'bg-emerald-500' : 'bg-amber-400'}`}
                />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
