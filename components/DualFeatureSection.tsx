'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface DualFeatureSectionProps {
  onCheckVehicle?: (regNo: string) => void;
  onOpenQuoteModal?: () => void;
}

function FloatingLeaf({
  className,
  flip = false,
}: {
  className: string;
  flip?: boolean;
}) {
  const gradId = React.useId();
  return (
    <svg
      viewBox="0 0 64 48"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#bef264" />
          <stop offset="45%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
      </defs>
      <path
        d="M6 40 C12 16, 36 4, 58 8 C52 30, 32 44, 6 40 Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M8 38 C24 28, 39 18, 55 10"
        fill="none"
        stroke="#ecfccb"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
    </svg>
  );
}

function AnimatedRecyclingVisual() {
  return (
    <div
      className="relative w-full h-full min-h-[300px] sm:min-h-[340px] rounded-xl overflow-hidden border border-emerald-200/80 shadow-sm bg-gradient-to-b from-[#bae6fd] via-[#e0f2fe] to-[#dcfce7] select-none flex items-center justify-center"
      aria-label="Animated Earth and Vehicle Recycling Visual"
    >
      {/* Left Scrapyard Photo Blended Seamlessly into Atmospheric Sky */}
      <div
        className="absolute inset-y-0 left-0 w-[68%] sm:w-[62%] pointer-events-none"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.65) 48%, rgba(0,0,0,0) 92%)',
          maskImage:
            'linear-gradient(to right, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.65) 48%, rgba(0,0,0,0) 92%)',
        }}
      >
        <Image
          src="/images/scrap-yard-stacks.jpg"
          alt="Vehicle scrapyard metal recycling backdrop"
          fill
          className="object-cover object-left-bottom opacity-90"
          sizes="(max-width: 1024px) 100vw, 35vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/35 via-transparent to-sky-100/45" />
      </div>

      {/* Right Eco-City Skyline Silhouette */}
      <svg
        viewBox="0 0 260 180"
        className="absolute bottom-6 right-0 w-56 sm:w-64 h-40 text-emerald-700/20 pointer-events-none"
        fill="currentColor"
        aria-hidden="true"
      >
        <rect x="40" y="95" width="22" height="85" rx="2" />
        <rect x="68" y="65" width="26" height="115" rx="2" />
        <rect x="100" y="45" width="30" height="135" rx="2" />
        <rect x="136" y="75" width="24" height="105" rx="2" />
        <rect x="166" y="32" width="32" height="148" rx="2" />
        <rect x="204" y="58" width="24" height="122" rx="2" />
        <rect x="234" y="88" width="22" height="92" rx="2" />
      </svg>

      {/* Soft Sky Clouds */}
      <div className="absolute top-5 right-8 w-24 h-7 rounded-full bg-white/75 blur-[1px] pointer-events-none" />
      <div className="absolute top-3 right-16 w-14 h-7 rounded-full bg-white/85 blur-[1px] pointer-events-none" />
      <div className="absolute top-8 left-1/3 w-20 h-6 rounded-full bg-white/60 blur-[1px] pointer-events-none" />

      {/* Center Ambient Glow */}
      <div className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-emerald-300/35 blur-2xl pointer-events-none" />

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

        {/* Center 3D Earth Globe */}
        <svg
          viewBox="0 0 160 160"
          className="relative z-10 w-[114px] h-[114px] sm:w-[132px] sm:h-[132px] drop-shadow-[0_10px_22px_rgba(6,78,59,0.35)]"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="oceanGrad" cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="45%" stopColor="#0284c7" />
              <stop offset="85%" stopColor="#075985" />
              <stop offset="100%" stopColor="#082f49" />
            </radialGradient>
            <linearGradient id="landGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a3e635" />
              <stop offset="55%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
            <radialGradient id="globeShade" cx="32%" cy="28%" r="70%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#000000" stopOpacity="0" />
              <stop offset="100%" stopColor="#022c22" stopOpacity="0.45" />
            </radialGradient>
            <clipPath id="earthSphereClip">
              <circle cx="80" cy="80" r="66" />
            </clipPath>
          </defs>

          {/* Atmosphere Halo */}
          <circle cx="80" cy="80" r="71" fill="#38bdf8" fillOpacity="0.22" />
          {/* Ocean Sphere */}
          <circle cx="80" cy="80" r="66" fill="url(#oceanGrad)" />

          {/* Slowly Panning Continents */}
          <g clipPath="url(#earthSphereClip)">
            <g className="animate-earth-pan">
              {/* First set of continents */}
              <path
                d="M28 42 C38 30, 56 28, 66 38 C74 46, 68 60, 58 64 C52 66, 56 76, 66 82 C74 88, 70 110, 56 120 C44 126, 36 112, 34 98 C32 82, 20 68, 22 54 Z"
                fill="url(#landGrad)"
              />
              <path
                d="M84 30 C98 24, 118 32, 124 46 C128 58, 114 66, 108 74 C104 82, 120 90, 116 106 C112 120, 96 124, 88 112 C82 102, 92 86, 84 74 C76 62, 74 36, 84 30 Z"
                fill="url(#landGrad)"
              />
              {/* Seamless repeat shifted +84px */}
              <path
                d="M112 42 C122 30, 140 28, 150 38 C158 46, 152 60, 142 64 C136 66, 140 76, 150 82 C158 88, 154 110, 140 120 C128 126, 120 112, 118 98 C116 82, 104 68, 106 54 Z"
                fill="url(#landGrad)"
              />
              <path
                d="M168 30 C182 24, 202 32, 208 46 C212 58, 198 66, 192 74 C188 82, 204 90, 200 106 C196 120, 180 124, 172 112 C166 102, 176 86, 168 74 C160 62, 158 36, 168 30 Z"
                fill="url(#landGrad)"
              />
            </g>
          </g>

          {/* 3D Spherical Shading & Glossy Specular Highlight */}
          <circle cx="80" cy="80" r="66" fill="url(#globeShade)" />
          <ellipse
            cx="56"
            cy="46"
            rx="22"
            ry="11"
            transform="rotate(-28 56 46)"
            fill="#ffffff"
            fillOpacity="0.28"
          />
          <circle
            cx="80"
            cy="80"
            r="66"
            fill="none"
            stroke="#a7f3d0"
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />
        </svg>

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

        {/* Orbiting / Floating Green Leaves Around the Recycling Symbol */}
        <div className="absolute -top-2 left-4 z-30 animate-float-leaf pointer-events-none">
          <FloatingLeaf className="w-10 h-8 sm:w-12 sm:h-9 drop-shadow-md" />
        </div>
        <div
          className="absolute top-6 -right-4 z-30 animate-float-leaf-alt pointer-events-none"
          style={{ animationDelay: '0.6s' }}
        >
          <FloatingLeaf className="w-9 h-7 sm:w-11 sm:h-8 drop-shadow-md rotate-12" flip />
        </div>
        <div
          className="absolute top-1/2 -left-6 z-30 animate-float-leaf-alt pointer-events-none"
          style={{ animationDelay: '1.1s' }}
        >
          <FloatingLeaf className="w-8 h-6 sm:w-10 sm:h-7 drop-shadow-md -rotate-12" />
        </div>
        <div
          className="absolute bottom-6 -right-3 z-30 animate-float-leaf pointer-events-none"
          style={{ animationDelay: '1.6s' }}
        >
          <FloatingLeaf className="w-9 h-7 sm:w-11 sm:h-8 drop-shadow-md rotate-[25deg]" />
        </div>
        <div
          className="absolute -bottom-2 left-8 z-30 animate-float-leaf pointer-events-none"
          style={{ animationDelay: '0.9s' }}
        >
          <FloatingLeaf className="w-8 h-6 sm:w-9 sm:h-7 drop-shadow-md -rotate-[18deg]" flip />
        </div>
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

      {/* Clean Corner Micro-Badge */}
      <div className="absolute top-3.5 left-3.5 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-emerald-200 text-[10px] font-bold text-emerald-900 tracking-wide uppercase">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        Circular Vehicle Recycling
      </div>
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
          <div className="bg-white border border-slate-200/90 rounded-xl overflow-hidden relative shadow-sm flex flex-col justify-between">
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
                  src="/images/final_eco_car_large.png"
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
