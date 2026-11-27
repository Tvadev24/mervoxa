'use client';

import React from 'react';
import Link from 'next/link';
import { Recycle, ArrowRight, ShieldCheck } from 'lucide-react';

interface ScrapPledgeBandProps {
  onOpenQuoteModal?: () => void;
}

/**
 * Full-bleed parallax band. The photo is a fixed-attachment background, so it
 * stays pinned to the viewport while this band — and then the next section —
 * scroll over it, sliding the image out of view.
 *
 * `bg-fixed` is applied from md up only: iOS Safari ignores fixed attachment
 * and mobile browsers repaint the whole background on every scroll frame.
 */
export default function ScrapPledgeBand({ onOpenQuoteModal }: ScrapPledgeBandProps) {
  return (
    <section
      className="relative bg-scroll md:bg-fixed bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/scrapyard-parallax.jpg')" }}
    >
      {/* readability wash */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#02231b]/95 via-[#03342a]/85 to-[#02231b]/55" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
        <div className="max-w-2xl text-white">

          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-white/10 border border-emerald-300/40 text-xs font-semibold text-emerald-200 tracking-wide uppercase mb-4">
            <Recycle className="w-3.5 h-3.5" />
            Zero Landfill &bull; Zero Liability
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl tracking-tight leading-tight">
            Your vehicle&rsquo;s last journey should be a legal one.
          </h2>

          <p className="mt-4 text-sm sm:text-base text-emerald-50/85 leading-relaxed">
            An unfit vehicle handed to an unregistered scrapyard can resurface in a challan, a toll
            evasion or a police case &mdash; still registered in your name. Through an authorised
            RVSF it is depolluted, shredded and closed on VAHAN, with the certificates to prove it.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full text-xs font-bold text-white bg-[#10b981] hover:bg-[#059669] transition-colors cursor-pointer group/cta"
            >
              <span>Get Your Scrap Value</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5 motion-reduce:transition-none" />
            </button>

            <Link
              href="/vehicle-scrapping-process"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full text-xs font-bold text-white border border-white/35 hover:border-emerald-300 hover:text-emerald-200 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>See the 5-step process</span>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
