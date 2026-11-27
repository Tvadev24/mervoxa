'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  FileCheck2,
  ScrollText,
  IdCard,
  Home,
  Banknote,
  Landmark,
  FileSearch,
  FileSignature,
  ArrowRight,
  Info,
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
    ({
      transitionDelay: inView ? `${i * 70}ms` : '0ms',
    }) as React.CSSProperties;

  return (
    <section
      id="documents-required"
      className="relative overflow-hidden py-16 md:py-24 bg-gradient-to-b from-[#f8faf9] via-white to-white border-t border-slate-200"
    >
      {/* no-JS safety: never leave the content invisible */}
      <noscript>
        <style>{`.doc-reveal{opacity:1!important;transform:none!important}`}</style>
      </noscript>

      <div className="pointer-events-none absolute -top-24 -right-20 w-[480px] h-[480px] rounded-full bg-gradient-to-bl from-emerald-200/40 via-emerald-100/25 to-transparent blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div
          className={`doc-reveal max-w-3xl mx-auto text-center mb-12 transition-all duration-700 ease-out motion-reduce:transition-none ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-emerald-100 text-xs font-semibold text-emerald-800 tracking-wide uppercase mb-3">
            <FileCheck2 className="w-3.5 h-3.5" />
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

        {/* Document cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DOCUMENTS.map((doc, i) => {
            const Icon = doc.icon;
            const mandatory = doc.tag === 'Mandatory';
            return (
              <div
                key={doc.title}
                style={reveal(i + 1)}
                className={`doc-reveal group relative bg-white border border-slate-200 rounded-md p-5 flex flex-col
                  transition-all duration-700 ease-out motion-reduce:transition-none
                  hover:-translate-y-1 hover:border-emerald-500 hover:shadow-[0_18px_40px_-24px_rgba(2,44,34,0.55)]
                  ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              >
                {/* top accent that grows on hover */}
                <span className="absolute inset-x-0 top-0 h-0.5 bg-emerald-500 rounded-t-md scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 motion-reduce:transition-none" />

                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 motion-reduce:transition-none">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${
                      mandatory
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    {doc.tag}
                  </span>
                </div>

                <h3 className="font-heading font-extrabold text-sm sm:text-base text-slate-900 leading-snug mb-1.5 group-hover:text-emerald-700 transition-colors motion-reduce:transition-none">
                  {doc.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{doc.note}</p>
              </div>
            );
          })}
        </div>

        {/* Form 2B strip */}
        <div
          style={reveal(DOCUMENTS.length + 1)}
          className={`doc-reveal mt-6 rounded-md bg-gradient-to-br from-[#053c2c] via-[#065f46] to-[#047857] text-white p-6 sm:p-7
            flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-8
            transition-all duration-700 ease-out motion-reduce:transition-none
            ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <div className="w-12 h-12 rounded-xl bg-white/10 border border-emerald-300/40 flex items-center justify-center text-emerald-200 flex-shrink-0">
            <FileSignature className="w-6 h-6" />
          </div>

          <div className="flex-1">
            <h3 className="font-heading font-extrabold text-lg sm:text-xl tracking-tight">
              Form 2B is on us &mdash; nothing for you to download.
            </h3>
            <p className="mt-1.5 text-sm text-emerald-50/85 leading-relaxed max-w-2xl">
              The statutory owner undertaking under MV Rules 2021 is printed and signed at your
              doorstep by our officer, together with the Certificate of Deposit. That single
              signature transfers all civil and criminal liability away from you.
            </p>
          </div>

          <Link
            href="/guides"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold text-[#053c2c] bg-white hover:bg-emerald-50 transition-colors flex-shrink-0 group/cta"
          >
            <span>Read the paperwork guides</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
        </div>

        {/* Fleet footnote */}
        <div
          style={reveal(DOCUMENTS.length + 2)}
          className={`doc-reveal mt-4 flex items-start gap-2.5 text-xs text-slate-500 leading-relaxed
            transition-all duration-700 ease-out motion-reduce:transition-none
            ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <Info className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-px" />
          <p>
            Company-owned and fleet vehicles additionally need the GST certificate and an
            authorisation letter on company letterhead. Unsure about a missing paper? Call our RTO
            desk &mdash; we have cleared it before.
          </p>
        </div>

      </div>
    </section>
  );
}
