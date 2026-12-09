import React from 'react';
import { Recycle } from 'lucide-react';

/**
 * Full-bleed parallax band. The photo is a fixed-attachment background, so it
 * stays pinned to the viewport while this band — and then the next section —
 * scroll over it, sliding the image out of view.
 *
 * `bg-fixed` is applied from md up only: iOS Safari ignores fixed attachment
 * and mobile browsers repaint the whole background on every scroll frame.
 */
export default function ScrapPledgeBand() {
  return (
    <section
      className="relative bg-scroll md:bg-fixed bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/scrapyard-parallax.jpg')" }}
    >
      {/* light left-side readability wash so the background image stays clear */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#02231b]/70 via-[#03342a]/25 to-transparent" />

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
