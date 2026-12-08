
import React from 'react';
import Image from 'next/image';
import { MotionCardGrid, MotionCard, MotionReveal } from '@/components/MotionCard';
import AnimatedCounter from '@/components/AnimatedCounter';
import {
  RotateCcw,
  CheckCircle2,
  Droplets,
  Wrench,
  Magnet,
  Recycle,
} from 'lucide-react';

function BharatSloganLogo() {
  return (
    <div className="inline-flex flex-wrap items-center gap-3 bg-white rounded-md px-3.5 py-2.5 w-fit mb-5 border border-emerald-200/80">
      {/* 24-Spoke Ashoka Chakra Emblem */}
      <svg
        viewBox="0 0 48 48"
        className="w-9 h-9 flex-shrink-0"
        aria-label="Ashoka Chakra"
      >
        <circle cx="24" cy="24" r="21" fill="none" stroke="#FF9933" strokeWidth="1.5" strokeDasharray="32 34" strokeDashoffset="8" />
        <circle cx="24" cy="24" r="21" fill="none" stroke="#138808" strokeWidth="1.5" strokeDasharray="32 34" strokeDashoffset="-26" />
        <circle cx="24" cy="24" r="16.5" fill="none" stroke="#06038D" strokeWidth="2.2" />
        <circle cx="24" cy="24" r="3.2" fill="#06038D" />
        {Array.from({ length: 24 }).map((_, i) => (
          <line
            key={i}
            x1="24"
            y1="24"
            x2="24"
            y2="7.8"
            stroke="#06038D"
            strokeWidth="1.15"
            transform={`rotate(${i * 15} 24 24)`}
          />
        ))}
      </svg>

      <div className="h-7 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />

      {/* Swachh Bharat Mission Spectacles Logo */}
      <svg
        viewBox="0 0 132 46"
        className="w-[96px] h-9 flex-shrink-0"
        aria-label="Swachh Bharat Abhiyan Logo"
      >
        {/* Tricolor temple arms */}
        <path d="M4 22 H14" stroke="#FF9933" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M118 22 H128" stroke="#138808" strokeWidth="3.5" strokeLinecap="round" />
        {/* Spectacle bridge */}
        <path
          d="M54 20 Q66 11 78 20"
          fill="none"
          stroke="#06038D"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Left lens */}
        <circle cx="34" cy="23" r="18.5" fill="#FFF7ED" stroke="#FF9933" strokeWidth="2.8" />
        <circle cx="34" cy="23" r="15.5" fill="none" stroke="#06038D" strokeWidth="1" strokeOpacity="0.35" />
        <text
          x="34"
          y="26.5"
          textAnchor="middle"
          fill="#06038D"
          fontSize="10.5"
          fontWeight="800"
          fontFamily="Noto Sans Devanagari, sans-serif"
        >
          स्वच्छ
        </text>
        {/* Right lens */}
        <circle cx="98" cy="23" r="18.5" fill="#ECFDF5" stroke="#138808" strokeWidth="2.8" />
        <circle cx="98" cy="23" r="15.5" fill="none" stroke="#06038D" strokeWidth="1" strokeOpacity="0.35" />
        <text
          x="98"
          y="26.5"
          textAnchor="middle"
          fill="#06038D"
          fontSize="10.5"
          fontWeight="800"
          fontFamily="Noto Sans Devanagari, sans-serif"
        >
          भारत
        </text>
      </svg>

      <div className="border-l border-slate-200 pl-3 leading-tight">
        <div className="font-devanagari text-[11px] font-bold text-[#06038D]">
          भारत सरकार वाहन स्क्रैप नीति (MoRTH)
        </div>
        <div className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-wider mt-0.5">
          Swachh Bharat &bull; Authorised RVSF
        </div>
      </div>
    </div>
  );
}

export default function CircularEconomySection() {
  const steps = [
    {
      title: 'Scientific Depollution',
      icon: Droplets,
      description:
        'Before any mechanical cut, sealed vacuum systems evacuate 100% of motor oils, brake fluids, refrigerants, and coolants, preventing toxic seepage into ground water.',
      stat: 'Fluid Recovery Protocol',
    },
    {
      title: 'Precision Component Salvage',
      icon: Wrench,
      description:
        'Certified technicians extract catalytic converters, copper wiring harnesses, starter motors, and electric battery packs for specialized high-yield metallurgical recycling.',
      stat: 'Zero Landfill Standard',
    },
    {
      title: 'Industrial Heavy Shredding',
      icon: Magnet,
      description:
        'The depolluted chassis enters our high-torque hydraulic shredder and magnetic separation drum, dividing pure ferrous steel from aluminum and plastics in seconds.',
      stat: 'Automated Magnetic Sorting',
    },
    {
      title: 'Circular Green Steel',
      icon: Recycle,
      description:
        'Recovered scrap metal is melted in electric arc furnaces with 65% less energy than virgin iron ore, returning as secondary steel for Indian railways and infrastructure.',
      stat: 'Electric Arc Furnace Reclaim',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white border-t border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <MotionReveal className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-emerald-100 text-xs font-semibold text-emerald-800 tracking-wide uppercase mb-3">
            <RotateCcw className="w-3.5 h-3.5" />
            Sustainable Industrial Circularity
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 tracking-tight">
            Your old car doesn’t disappear. It builds a cleaner India.
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            By recycling an unfit vehicle through an authorized RVSF instead of an unregulated scrapyard,
            you eradicate harmful tailpipe emissions and channel tons of clean industrial steel back into the economy.
          </p>
        </MotionReveal>

        {/* 4 Steps Grid */}
        <MotionCardGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, idx) => (
            <MotionCard
              key={idx}
              className="group h-full bg-white border border-slate-200 p-5 rounded-md flex flex-col justify-between
                shadow-[0_6px_18px_-14px_rgba(2,44,34,0.3)]
                hover:border-emerald-500 hover:shadow-[0_16px_34px_-18px_rgba(2,44,34,0.34)]
                transition-[border-color,box-shadow] duration-300"
            >
              <div>
                <div className="w-11 h-11 rounded-md bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-4 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:border-emerald-600 group-hover:text-white">
                  <step.icon className="w-5 h-5" />
                </div>

                <h3 className="font-heading font-bold text-base text-slate-900 mb-2 transition-colors duration-300 group-hover:text-emerald-700">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-slate-200">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                  {step.stat}
                </span>
              </div>
            </MotionCard>
          ))}
        </MotionCardGrid>

        {/* Real Industrial Photography Banner - Minimal radius */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative h-60 rounded-md overflow-hidden border border-slate-200">
            <Image
              src="/images/scrap-yard-stacks.jpg"
              alt="Automotive Material Baling & Scrapping Yard"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 text-white">
              <div className="text-xs font-mono font-bold text-emerald-300 uppercase">Controlled Yard Baling</div>
              <div className="text-sm font-bold">Mechanical Sorting &amp; Material Recovery Facility</div>
            </div>
          </div>

          <div className="relative h-60 rounded-md overflow-hidden border border-slate-200">
            <Image
              src="/images/scrap-steel-bales.jpg"
              alt="Secondary Steel Circularity & Scrap Bales"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 text-white">
              <div className="text-xs font-mono font-bold text-emerald-300 uppercase">Secondary Metallurgy</div>
              <div className="text-sm font-bold">Steel Circularity for Rail &amp; EV Infrastructure</div>
            </div>
          </div>
        </div>

        {/* Impact Bar - Minimal radius */}
        <div className="mt-8 bg-slate-900 text-white rounded-md p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="border-r border-slate-800 pr-3">
            <div className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-emerald-400">
              <AnimatedCounter target={500} suffix="+" durationMs={1400} />
            </div>
            <div className="text-xs font-semibold text-white mt-1">Vehicles Legally Scrapped</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Zero legal disputes, 100% VAHAN closures</div>
          </div>

          <div className="lg:border-r border-slate-800 lg:pr-3">
            <div className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-emerald-400">
              <AnimatedCounter target={900} suffix="+ MT" durationMs={1600} />
            </div>
            <div className="text-xs font-semibold text-white mt-1">CO₂ Emissions Avoided</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Equivalent to planting 16,000 mature trees</div>
          </div>

          <div className="border-r border-slate-800 pr-3">
            <div className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-emerald-400">
              <AnimatedCounter target={75} prefix="₹" suffix="+ Lakh" durationMs={1400} />
            </div>
            <div className="text-xs font-semibold text-white mt-1">Scrap Revenue Disbursed</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Direct fair-market value paid to owners</div>
          </div>

          <div>
            <div className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-emerald-400">
              <AnimatedCounter target={100} suffix="%" durationMs={1500} />
            </div>
            <div className="text-xs font-semibold text-white mt-1">Upfront Bank Payouts</div>
            <div className="text-[11px] text-slate-400 mt-0.5">IMPS transfers completed prior to towing</div>
          </div>
        </div>

        {/* Clean & Green India Banner */}
        <div className="mt-8 rounded-md overflow-hidden border border-emerald-200">
          {/* Indian Tricolor Top Ribbon */}
          <div className="grid grid-cols-3 h-1.5 w-full" aria-hidden="true">
            <div className="bg-[#FF9933]" />
            <div className="bg-white" />
            <div className="bg-[#138808]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5">
            {/* Message panel */}
            <div className="lg:col-span-3 bg-gradient-to-br from-[#053c2c] via-[#065f46] to-[#047857] text-white p-7 sm:p-9 flex flex-col justify-center order-2 lg:order-1">
              <BharatSloganLogo />

              <h3 className="font-devanagari font-bold text-[26px] sm:text-4xl leading-tight tracking-tight">
                स्वच्छ भारत <span className="text-[#FF9933]">&middot;</span> हरित भारत
              </h3>
              <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="font-devanagari font-bold text-sm sm:text-base text-[#FFCC80]">
                  &ldquo;एक कदम स्वच्छता एवं हरित भविष्य की ओर&rdquo;
                </span>
                <span className="text-emerald-300/70">&bull;</span>
                <span className="font-heading font-extrabold text-sm sm:text-base text-emerald-200 tracking-tight">
                  Clean India &middot; Green India
                </span>
              </p>

              <p className="mt-4 text-sm text-emerald-50/85 leading-relaxed max-w-xl">
                Every unfit vehicle retired through an authorised RVSF &mdash; instead of an illegal
                roadside scrapyard &mdash; means less tailpipe smog over our cities, no toxic oil or
                coolant seeping into groundwater, and clean recycled steel going straight back into
                Indian infrastructure.
              </p>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-semibold text-emerald-100">
                {['Zero landfill standard', 'CPCB-compliant depollution', '900+ MT CO₂ avoided'].map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 flex-shrink-0" />
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-white/15 flex items-center gap-2.5 text-[11px] text-emerald-100/90 leading-relaxed">
                <span
                  className="inline-flex w-1 h-4 rounded-full bg-gradient-to-b from-[#FF9933] via-white to-[#138808] flex-shrink-0"
                  aria-hidden="true"
                />
                <span className="font-devanagari">
                  भारत सरकार के सड़क परिवहन एवं राजमार्ग मंत्रालय (MoRTH MV Rules 2021) के अनुरूप अधिकृत RVSF अभियान।
                </span>
              </div>
            </div>

            {/* Greenery */}
            <div className="lg:col-span-2 relative min-h-[200px] sm:min-h-[240px] lg:min-h-full order-1 lg:order-2">
              <Image
                src="/images/green-india-canopy.jpg"
                alt="Dense green tree canopy representing cleaner, greener Indian cities"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
