'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

/* Background slideshow: the scrapping journey, in order. Only the backdrop
   changes — the globe, recycling arrows and grass wave sit on top untouched. */
const PROCESS_SLIDES = [
  '/images/scrap-flatbed-suv.webp',      // 1. doorstep flatbed pickup
  '/images/scrap-yard-stacks.webp',      // 2. RVSF yard intake
  '/images/scrap-technician-hood.webp',  // 3. depollution & inspection
  '/images/scrap-engine-dismantle.webp', // 4. component salvage
  '/images/scrap-crane-crush.webp',      // 5. crushing & shredding
  '/images/scrap-steel-bales.webp',      // 6. baled steel recovery
];

interface DualFeatureSectionProps {
  onCheckVehicle?: (regNo: string) => void;
  onOpenQuoteModal?: () => void;
}

function AnimatedRecyclingVisual() {
  const [slide, setSlide] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(
      () => setSlide((i) => (i + 1) % PROCESS_SLIDES.length),
      4200,
    );
    return () => clearInterval(id);
  }, [reduceMotion]);

  return (
    <div
      className="relative w-full h-full min-h-[300px] sm:min-h-[340px] rounded-md overflow-hidden border border-emerald-200/80 shadow-sm bg-slate-900 select-none flex items-center justify-center"
      role="img"
      aria-label="Vehicle scrapping process: doorstep flatbed pickup, RVSF yard intake, depollution and inspection, component salvage, shredding, and baled steel recovery"
    >
      {/* Full-Card Background Slideshow of the Scrapping Process */}
      {PROCESS_SLIDES.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          aria-hidden="true"
          fill
          className={`object-cover object-center transition-opacity duration-[1200ms] ease-in-out motion-reduce:transition-none ${
            i === slide ? 'opacity-100' : 'opacity-0'
          }`}
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority={i === 0}
        />
      ))}

      {/* Subtle Center Halo Only Behind Globe & Recycling Arrows for Crisp Readability */}
      <div className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-emerald-950/30 blur-2xl pointer-events-none" />

      {/* Centerpiece: Earth + Counter-Rotating Energy Arcs + Rotating 3D Recycling Ring + Floating Leaves */}
      <div className="relative z-10 w-[236px] h-[236px] sm:w-[272px] sm:h-[272px] flex items-center justify-center -mt-3">
        {/* Counter-Rotating Glowing Orbital Rings */}
        <svg
          viewBox="0 0 260 260"
          className="absolute inset-0 w-full h-full animate-spin-reverse-slow pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="swooshGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#86efac" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle
            cx="130"
            cy="130"
            r="116"
            fill="none"
            stroke="url(#swooshGrad)"
            strokeWidth="3.5"
            strokeDasharray="135 220"
            strokeLinecap="round"
          />
          <circle
            cx="130"
            cy="130"
            r="104"
            fill="none"
            stroke="url(#swooshGrad)"
            strokeWidth="2.5"
            strokeDasharray="95 240"
            strokeDashoffset="140"
            strokeLinecap="round"
          />
        </svg>

        {/* Center Photorealistic 3D Earth Globe */}
        <div className="relative z-10 w-[116px] h-[116px] sm:w-[136px] sm:h-[136px] rounded-full overflow-hidden shadow-[0_12px_28px_rgba(6,78,59,0.42)] ring-2 ring-sky-200/75 animate-globe-float pointer-events-none">
          <Image
            src="/images/real-earth-globe.webp"
            alt="Planet Earth"
            fill
            className="object-cover scale-[1.03]"
            sizes="(max-width: 640px) 116px, 136px"
            priority
          />
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-950/20 via-transparent to-white/20 pointer-events-none" />
        </div>

        {/* Smoothly Rotating 3D Green Recycling Arrows Ring */}
        <svg
          viewBox="0 0 240 240"
          className="absolute inset-0 z-20 w-full h-full animate-spin-slow drop-shadow-[0_8px_16px_rgba(20,83,45,0.35)] pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="recycleArrowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a3e635" />
              <stop offset="45%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
          </defs>
          {[0, 120, 240].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 120 120)`}>
              {/* Chunky 3D Recycling Arrow */}
              <path
                d="M 47.2 54.4 A 98 98 0 0 1 166.0 33.5 L 171.6 22.9 L 185.1 65.4 L 148.2 67.0 L 153.8 56.4 A 72 72 0 0 0 66.5 71.8 Z"
                fill="url(#recycleArrowGrad)"
                stroke="#14532d"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* 3D Top Gloss Highlight */}
              <path
                d="M 52 57 A 93 93 0 0 1 161 37"
                fill="none"
                stroke="#ecfccb"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeOpacity="0.85"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Foreground Green Hills & Flowing Grass Wave Ribbon at Bottom */}
      <svg
        viewBox="0 0 600 110"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 right-0 w-full h-16 sm:h-20 z-20 pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hillBack" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#65a30d" />
            <stop offset="50%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#16a34a" />
          </linearGradient>
          <linearGradient id="hillFront" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#84cc16" />
            <stop offset="45%" stopColor="#16a34a" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
        </defs>
        <path
          d="M0,42 C140,88 320,82 465,44 C525,28 568,26 600,34 L600,110 L0,110 Z"
          fill="url(#hillBack)"
          fillOpacity="0.88"
        />
        <path
          d="M0,62 C135,104 340,94 495,62 C545,52 578,52 600,58 L600,110 L0,110 Z"
          fill="url(#hillFront)"
        />
        <path
          d="M0,62 C135,104 340,94 495,62 C545,52 578,52 600,58"
          fill="none"
          stroke="#dcfce7"
          strokeWidth="2"
          strokeOpacity="0.85"
        />
      </svg>
    </div>
  );
}

export default function DualFeatureSection(_props: DualFeatureSectionProps) {
  return (
    <section className="py-10 md:py-14 bg-[#f8faf9] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: Left Animated Recycling Visual + Right White Card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          
          {/* ========================================================
              LEFT CARD: Large Animated 3D Recycling + Earth Visual
             ======================================================== */}
          <AnimatedRecyclingVisual />

          {/* ========================================================
              RIGHT CARD: White Card + About Mervoxa + Eco Car Artwork
             ======================================================== */}
          <div className="bg-white border border-slate-400 rounded-md overflow-hidden relative shadow-sm flex flex-col justify-between">
            <div className="flex flex-col md:flex-row items-stretch h-full min-h-[300px]">
              
              {/* Left Column: Text, Badge & Checkpoints */}
              <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between space-y-4 z-10">
                <div className="space-y-2.5">
                  {/* Top Pill Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e6f4ea] text-[11px] font-bold text-[#0f5132] tracking-wide">
                    About Mervoxa
                  </div>

                  {/* Headline: Your Trusted Partner in Vehicle Recycling */}
                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight leading-snug">
                    Your Trusted Partner<br />
                    <span className="text-slate-900">in </span>
                    <span className="text-[#059669]">Vehicle Recycling</span>
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-[13px] text-slate-800 leading-relaxed font-normal">
                    At Mervoxa, we are committed to building a cleaner, greener India by promoting responsible vehicle recycling. Our RVSF network ensures a seamless, transparent and legally compliant scrapping process.
                  </p>
                </div>

                {/* 3 Green Checkpoints */}
                <div className="space-y-1.5 pt-0.5 text-xs text-slate-800 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00c060] fill-[#00c060]/20 flex-shrink-0" />
                    <span>Environment Friendly</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00c060] fill-[#00c060]/20 flex-shrink-0" />
                    <span>Compliant with MoRTH Rules</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00c060] fill-[#00c060]/20 flex-shrink-0" />
                    <span>Nationwide Network</span>
                  </div>
                </div>

                {/* CTA Button: Learn More → */}
                <div className="pt-1">
                  <Link
                    href="/about-us"
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-bold text-white bg-[#059669] hover:bg-[#047857] transition-all cursor-pointer shadow-none"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Seamless Eco Car Artwork with Leaves & Skyline */}
              <div className="w-full md:w-48 lg:w-56 relative min-h-[220px] md:min-h-full flex-shrink-0 flex items-center justify-center overflow-hidden p-2">
                <Image
                  src="/images/final_eco_car_large.webp"
                  alt="Eco Friendly Vehicle Recycling"
                  fill
                  className="object-contain object-center scale-150"
                  priority
                />
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
