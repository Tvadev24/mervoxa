'use client';

import React, { Suspense, useState } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InstantQuoteModal from '@/components/InstantQuoteModal';
import RcStatusReport from '@/components/RcStatusReport';
import { ShieldCheck, FileSearch, CheckCircle2, ArrowRight, Phone } from 'lucide-react';

function RcStatusContent() {
  const searchParams = useSearchParams();
  const initialReg = searchParams.get('reg') || '';

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedReg, setSelectedReg] = useState(initialReg);

  const handleOpenQuoteWithReg = (regNo: string) => {
    setSelectedReg(regNo);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar
        onOpenQuoteModal={() => {
          setSelectedReg('');
          setModalOpen(true);
        }}
      />

      {/* Hero Header */}
      <section className="relative pt-36 pb-14 md:pt-40 md:pb-16 bg-gradient-to-b from-[#f0fdf4]/75 via-white to-white overflow-hidden border-b border-slate-100">
        <div className="absolute top-10 right-0 w-96 h-96 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-xs font-bold text-emerald-800 uppercase tracking-wide mb-4">
                <FileSearch className="w-4 h-4 text-emerald-600" />
                <span>RTO &amp; Parivahan VAHAN Paper Verification</span>
              </div>

              <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight leading-tight">
                Check vehicle <span className="text-[#059669]">RC &amp; all paper status</span> online.
              </h1>

              <p className="mt-4 text-sm sm:text-base text-slate-800 leading-relaxed font-normal max-w-2xl">
                Enter your car, bike, or commercial vehicle registration number to inspect RC validity, Fitness (FC),
                Insurance, PUCC, Road Tax, Bank Hypothecation, e-Challan clearance, and MoRTH scrappage eligibility.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  RC &amp; Fitness Status
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Insurance &amp; PUCC Validity
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Loan NOC &amp; 25% Tax Rebate Check
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-60 sm:h-72 w-full rounded-2xl overflow-hidden border-2 border-emerald-100 shadow-md bg-slate-100">
                <Image
                  src="/images/scrap-technician-hood.jpg"
                  alt="Vehicle RC and Chassis Inspection"
                  fill
                  className="object-cover"
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-[10px] font-mono font-bold text-emerald-300 uppercase">
                    Instant Document Audit
                  </div>
                  <div className="text-sm font-bold">
                    Verify Vehicle Papers Before Scrapping or Deregistration
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Vehicle Paper Status Tool */}
      <section className="py-12 md:py-16 bg-[#f8faf9] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RcStatusReport
            initialReg={initialReg}
            onOpenQuoteWithReg={handleOpenQuoteWithReg}
          />
        </div>
      </section>

      {/* Why Paper Status Check Matters */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900">
              Why Check Vehicle Papers Before Scrapping?
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-800">
              Clearing small RTO flags beforehand guarantees same-day Certificate of Deposit (CoD) issuance and zero payout delays.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'NGT 10/15-Year Compliance',
                desc: 'Verify exact registration age and fuel classification to avoid ₹10,000 impounding penalties in NCR and metro enforcement zones.',
              },
              {
                title: 'Hypothecation (Form 35) Check',
                desc: 'Ensure legacy bank loans marked active on VAHAN are cleared with a Bank NOC so your CoD voucher issues smoothly.',
              },
              {
                title: 'e-Challan & Blacklist Clearance',
                desc: 'Identify pending virtual court challans or blacklist remarks upfront so Mervoxa’s RTO desk can clear them prior to deregistration.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[#f8faf9] border border-slate-200/90 rounded-xl p-6 space-y-2"
              >
                <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-base text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-800 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="relative py-20 bg-[#042f2e] text-white overflow-hidden border-b border-emerald-900/60">
        <Image
          src="/images/scrap-cta-facility.jpg"
          alt="Mervoxa Modern Vehicle Scrapping Facility Yard"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#02231b]/90 via-[#03342a]/82 to-[#02231b]/90" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white">
            Need Help Clearing Pending RTO Papers?
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/90 max-w-2xl mx-auto leading-relaxed">
            Whether your RC is lost, hypothecation is still pending, or fitness expired years ago, Mervoxa handles Form 2B &amp; VAHAN closure end-to-end.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleOpenQuoteWithReg(selectedReg)}
              className="w-full sm:w-auto px-7 py-3 rounded-full text-xs sm:text-sm font-bold text-slate-900 bg-white hover:bg-emerald-50 transition-colors cursor-pointer inline-flex items-center justify-center gap-2 shadow-none"
            >
              <span>Check Scrap Cash Value</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="tel:+919873528080"
              className="w-full sm:w-auto px-7 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-[#059669] hover:bg-[#10b981] transition-colors inline-flex items-center justify-center gap-2 shadow-none"
            >
              <Phone className="w-4 h-4" />
              <span>Call RTO Desk: +91 9873 528 080</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <InstantQuoteModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialRegNo={selectedReg}
      />
    </div>
  );
}

export default function RcStatusPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <RcStatusContent />
    </Suspense>
  );
}
