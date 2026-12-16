import React from 'react';
import Image from 'next/image';
import { Recycle } from 'lucide-react';

/**
 * Full-bleed parallax band that works uniformly across desktop and mobile
 * (including iOS Safari and Android browsers where background-attachment: fixed
 * is ignored). `clip-path: inset(0)` clips the viewport-fixed background layer
 * strictly to this section's bounds while the page scrolls over it.
 */
export default function ScrapPledgeBand() {
  return (
    <section
      className="relative overflow-hidden isolate"
      style={{ clipPath: 'inset(0)', WebkitClipPath: 'inset(0)' }}
    >
      {/* Viewport-pinned background image clipped to this section */}
      <div
        className="fixed top-0 left-0 w-full h-[100lvh] min-h-screen z-0 pointer-events-none select-none"
        aria-hidden="true"
      >
        <Image
          src="/images/scrapyard-parallax.webp"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />
      </div>

      {/* light left-side readability wash so the background image stays clear */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#02231b]/70 via-[#03342a]/25 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
        <div className="max-w-2xl text-white">

          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#02231b]/75 border border-emerald-300/50 text-xs font-semibold text-emerald-100 tracking-wide uppercase mb-4">
            <Recycle className="w-3.5 h-3.5" />
            Zero Landfill &bull; Zero Liability
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl tracking-tight leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
            Your vehicle&rsquo;s last journey should be a legal one.
          </h2>

        </div>
      </div>
    </section>
  );
}
