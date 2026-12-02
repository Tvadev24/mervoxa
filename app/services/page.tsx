'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InstantQuoteModal from '@/components/InstantQuoteModal';
import { MotionCardGrid, MotionCard, MotionReveal } from '@/components/MotionCard';
import {
  Car,
  Bike,
  Truck,
  Bus,
  Building2,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Phone,
  Clock,
  Banknote,
  Award,
} from 'lucide-react';

interface ServiceCategory {
  id: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
  tag: string;
  rebate: string;
  turnaround: string;
  description: string;
  process: string[];
  suitable: string;
}

const SERVICES: ServiceCategory[] = [
  {
    id: 'car',
    shortTitle: 'Private Cars',
    title: 'Private Passenger Car Scrapping',
    subtitle: '15-Year Petrol & 10-Year Diesel Vehicles (NGT Mandate)',
    image: '/images/scrap-crane-crush.jpg',
    icon: Car,
    tag: 'Personal Vehicles',
    rebate: 'Up to 25% Road Tax Rebate',
    turnaround: '12-Hr Doorstep Flatbed',
    description:
      'Complete legal scrappage for family sedans, hatchbacks, and SUVs facing the 10-year diesel or 15-year petrol ban across Delhi-NCR, Maharashtra, and pan-India. Includes doorstep flatbed pickup, upfront IMPS payment, and official VAHAN CoD & CVS generation.',
    process: [
      'Doorstep flatbed recovery (zero driving, zero toll risk)',
      'Upfront IMPS/NEFT payment credited directly before handover',
      'Execution of statutory Form 2B legal undertaking',
      'Official CoD generated on MoRTH VAHAN 4.0 portal within 24 hours',
    ],
    suitable: 'Maruti Suzuki, Hyundai, Honda, Toyota, Tata, Mahindra, Ford, Volkswagen, Skoda',
  },
  {
    id: 'bike',
    shortTitle: 'Two-Wheelers',
    title: 'Two-Wheeler & Scooter Scrapping',
    subtitle: 'Commuter Bikes, Scooters & Electric Two-Wheelers',
    image: '/images/scrap-bike-dismantle.jpg',
    icon: Bike,
    tag: 'Two-Wheelers',
    rebate: 'Registration Fee Waiver',
    turnaround: 'Same-Day Ramp Carrier',
    description:
      'Certified vehicle scrappage for end-of-life commuter motorcycles, geared scooters, and modern electric two-wheelers. Electric batteries (Lithium-ion & Lead-acid) are safely depolluted and channeled into certified metallurgical recycling.',
    process: [
      'Collection with ramp-equipped two-wheeler transport carriers',
      'Engine casing and frame structural chassis excision under CCTV',
      'De-registration on Parivahan VAHAN database without RC hassle',
      'CoD issued for registration fee concessions on new two-wheelers',
    ],
    suitable: 'Hero, Bajaj, TVS, Honda Activa, Royal Enfield, Yamaha, Suzuki, Electric Scooters',
  },
  {
    id: 'commercial',
    shortTitle: 'Taxis & LCVs',
    title: 'Commercial Taxis & Light Fleet Vehicles',
    subtitle: 'Yellow-Plate Cabs & Intra-City Logistics LCVs',
    image: '/images/scrap-flatbed-suv.jpg',
    icon: Truck,
    tag: 'Commercial & LCV',
    rebate: '15% Tax Concession',
    turnaround: 'Priority Fleet Clearance',
    description:
      'Dedicated de-registration solutions for ride-hailing drivers, yellow-plate taxis, and delivery fleet vans reaching state age limits or failing fitness renewals. We assist with permit surrender, electronic weighbridge certification, and fast CoD issuance.',
    process: [
      'Permit surrender & fitness ledger clearance guidance',
      'Weighbridge certification on verified industrial scales',
      '15% Motor Vehicle Tax Concession voucher on new commercial chassis',
      'Fast-track 48-hour CoD generation for swift permit transfer',
    ],
    suitable: 'Maruti Dzire Tour, Toyota Etios, Mahindra Bolero Maxi, Tata Ace, Ashok Leyland Dost',
  },
  {
    id: 'heavy',
    shortTitle: 'Heavy Trucks',
    title: 'Heavy Commercial Trucks & Buses',
    subtitle: 'Rigid Multi-Axle Trucks, Tippers & Fleet Buses',
    image: '/images/scrap-steel-bales.jpg',
    icon: Bus,
    tag: 'Heavy Transport',
    rebate: '15% Commercial Rebate',
    turnaround: 'Heavy Hydraulic Recovery',
    description:
      'High-capacity industrial shearing and automated compaction for end-of-life haulage trucks, multi-axle trailers, school buses, and state transport corporation fleets. Backed by calibrated electronic weighbridge receipts and corporate liability indemnity.',
    process: [
      'Hydraulic shearing of heavy chassis rails and multi-axle bogies',
      'Zero-landfill fluid evacuation for heavy industrial oils and coolants',
      'Form 2B corporate indemnity releasing fleet operators from liabilities',
      'Issuance of official VAHAN Certificate of Vehicle Scrapping (CVS)',
    ],
    suitable: 'Tata Prima / Signa, Ashok Leyland, BharatBenz, Eicher, Volvo, Institutional Buses',
  },
  {
    id: 'corporate',
    shortTitle: 'Corporate Fleets',
    title: 'Corporate & Government Fleet Decommissioning',
    subtitle: 'PSUs, Multinational Corporations & Institutional Fleets',
    image: '/images/scrap-yard-stacks.jpg',
    icon: Building2,
    tag: 'Enterprise & PSUs',
    rebate: 'ESG & GST Compliant',
    turnaround: 'Turnkey Batch Disposal',
    description:
      'End-to-end fleet retirement and transparent valuation for corporate fleets, banking institutions, and public-sector undertakings. Includes batch VIN audits, direct RTGS settlement, bulk VAHAN 4.0 closures, and auditable carbon-offset ESG certificates.',
    process: [
      'On-site batch inspection and chassis serial reconciliation',
      'Zero-cash, direct corporate RTGS bank settlement',
      'Bulk VAHAN 4.0 deregistration ledger with signed certificates',
      'Comprehensive carbon-offset & secondary steel recycling certification',
    ],
    suitable: 'Corporate Sedans, Executive Fleets, Utility Vans, Field Logistics Fleets',
  },
];

const STANDARDS = [
  {
    title: 'Doorstep VIN & Form 2B Indemnity',
    tag: 'Zero Legal Risk',
    image: '/images/scrap-technician-hood.jpg',
    desc: 'Field officers match your stamped VIN against VAHAN records and sign Form 2B on-site to terminate your liability immediately.',
  },
  {
    title: 'Precision Engine & Fluid Evacuation',
    tag: 'CPCB Norms',
    image: '/images/scrap-engine-dismantle.jpg',
    desc: 'Every drop of engine oil, coolant, brake fluid, and AC refrigerant is safely extracted alongside powertrain metal recovery.',
  },
  {
    title: 'Dismantled Body Panel Inventory',
    tag: 'Sorted Salvage',
    image: '/images/scrap-doors-warehouse.jpg',
    desc: 'Authorized dismantling separates clean steel body shells, doors, and recyclable alloy parts into barcoded warehouse racks.',
  },
  {
    title: 'Sorted Spare & Metal Recovery',
    tag: '95%+ Circularity',
    image: '/images/scrap-parts-flatlay.jpg',
    desc: 'Recovered alloy hubs, suspension springs, steel frames, and copper components feed clean secondary manufacturing.',
  },
];

export default function ServicesPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('car');

  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];
  const ActiveIcon = activeService.icon;

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col selection:bg-emerald-500 selection:text-white">
      <Navbar onOpenQuoteModal={() => setModalOpen(true)} />

      {/* ========================================================
          1. EXECUTIVE DARK HERO WITH 3-PHOTO BENTO MOSAIC
         ======================================================== */}
      <section className="relative pt-32 pb-16 md:pt-36 md:pb-24 bg-[#03261f] text-white overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Executive Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-xs font-bold text-emerald-300 uppercase tracking-wide">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>MoRTH MV Rules 2021 &bull; All Vehicle Classes</span>
              </div>

              <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.12]">
                Clean, Legal Scrappage Built for{' '}
                <span className="text-[#34d399]">Every Vehicle Type</span>.
              </h1>

              <p className="text-sm sm:text-base text-emerald-100/80 leading-relaxed font-normal max-w-xl">
                Whether you own a 15-year-old family car, a two-wheeler, a commercial taxi, or an enterprise haulage fleet,
                Mervoxa delivers 12-hour doorstep flatbed pickup, upfront bank credit, and verified VAHAN closure.
              </p>

              {/* CTA Actions */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-slate-900 bg-[#34d399] hover:bg-[#10b981] hover:text-white transition-colors flex items-center gap-2 cursor-pointer shadow-none"
                >
                  <span>Check Scrap Value Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="tel:+919873528080"
                  className="px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-emerald-300" />
                  <span>+91 9873 528 080</span>
                </a>
              </div>

              {/* Metrics Strip */}
              <div className="pt-6 mt-4 border-t border-emerald-900/80 grid grid-cols-3 gap-4">
                <div>
                  <div className="font-heading font-extrabold text-xl sm:text-2xl text-[#34d399]">
                    12 Hrs
                  </div>
                  <div className="text-[11px] text-emerald-100/75 font-medium mt-0.5">
                    Doorstep Flatbed Tow
                  </div>
                </div>
                <div>
                  <div className="font-heading font-extrabold text-xl sm:text-2xl text-[#34d399]">
                    100%
                  </div>
                  <div className="text-[11px] text-emerald-100/75 font-medium mt-0.5">
                    Upfront IMPS Payout
                  </div>
                </div>
                <div>
                  <div className="font-heading font-extrabold text-xl sm:text-2xl text-[#34d399]">
                    Up to 25%
                  </div>
                  <div className="text-[11px] text-emerald-100/75 font-medium mt-0.5">
                    Road Tax Rebate (CoD)
                  </div>
                </div>
              </div>
            </div>

            {/* Right Asymmetric 3-Photo Bento Collage */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-3.5 h-[360px] sm:h-[420px]">
              <div className="col-span-7 relative rounded-2xl overflow-hidden border border-emerald-700/40 bg-slate-900">
                <Image
                  src="/images/scrap-crane-crush.jpg"
                  alt="Hydraulic Grapple Crane Lifting Crushed End-of-Life Car"
                  fill
                  className="object-cover"
                  priority
                  sizes="(min-width: 1024px) 28vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4">
                  <div className="text-[10px] font-mono font-bold text-emerald-300 uppercase tracking-wider">
                    Certified Yard Operations
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-white">
                    Industrial Grapple &amp; Crushing Yards
                  </div>
                </div>
              </div>

              <div className="col-span-5 grid grid-rows-2 gap-3.5">
                <div className="relative rounded-2xl overflow-hidden border border-emerald-700/40 bg-slate-900">
                  <Image
                    src="/images/scrap-flatbed-suv.jpg"
                    alt="Doorstep Flatbed SUV Pickup"
                    fill
                    className="object-cover"
                    priority
                    sizes="(min-width: 1024px) 20vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5">
                    <div className="text-[10px] font-mono font-bold text-emerald-300 uppercase">
                      Doorstep Pickup
                    </div>
                    <div className="text-xs font-bold text-white">
                      12-Hr Hydraulic Flatbed
                    </div>
                  </div>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-emerald-700/40 bg-slate-900">
                  <Image
                    src="/images/scrap-parts-flatlay.jpg"
                    alt="Sorted Recycled Automotive Components"
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 20vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5">
                    <div className="text-[10px] font-mono font-bold text-emerald-300 uppercase">
                      Resource Recovery
                    </div>
                    <div className="text-xs font-bold text-white">
                      95%+ Sorted Parts &amp; Metals
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. INTERACTIVE SERVICE SPOTLIGHT EXPLORER
         ======================================================== */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-wider mb-1.5">
                Interactive Service Finder
              </div>
              <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 tracking-tight">
                Select Your Vehicle Category
              </h2>
            </div>

            {/* Category Pill Selector */}
            <div className="flex flex-wrap gap-2">
              {SERVICES.map((svc) => {
                const Icon = svc.icon;
                const isActive = svc.id === activeId;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setActiveId(svc.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer border shadow-none ${
                      isActive
                        ? 'bg-[#034435] border-[#034435] text-white'
                        : 'bg-[#f8faf9] border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-800'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{svc.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Spotlight Card */}
          <div className="bg-[#f8faf9] border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm">
            {/* Left Feature Photography */}
            <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-[420px] bg-slate-900">
              <Image
                src={activeService.image}
                alt={activeService.title}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 42vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />

              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-600 text-[11px] font-bold text-white uppercase tracking-wider">
                  {activeService.tag}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/95 text-[11px] font-bold text-slate-900">
                  {activeService.rebate}
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="text-[10px] font-mono font-bold text-emerald-300 uppercase tracking-wider mb-1">
                  Supported Makes &amp; Models
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {activeService.suitable}
                </p>
              </div>
            </div>

            {/* Right Editorial Breakdown */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between bg-white">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                      <ActiveIcon className="w-4 h-4 text-emerald-700" />
                    </div>
                    <span>{activeService.subtitle}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    {activeService.turnaround}
                  </span>
                </div>

                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                  {activeService.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {activeService.description}
                </p>

                <div className="pt-2">
                  <div className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-wider mb-3">
                    Included Statutory Deliverables
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeService.process.map((step, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-[#f8faf9] border border-slate-200/80 flex items-start gap-2.5 text-xs font-medium text-slate-800"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <Banknote className="w-4 h-4 text-emerald-600" />
                  <span>100% IMPS Transfer Before Vehicle Dispatch</span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-[#059669] hover:bg-[#047857] transition-colors flex items-center gap-1.5 cursor-pointer shadow-none"
                  >
                    <span>Book Free Pickup</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <Link
                    href="/calculator"
                    className="px-5 py-2.5 rounded-full text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                  >
                    Estimate Value
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. ALL VEHICLE CATEGORIES — BENTO PHOTOGRAPHY GRID
         ======================================================== */}
      <section className="py-16 md:py-20 bg-[#f8faf9] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-xs font-bold text-emerald-800 uppercase tracking-wide mb-3">
              <Award className="w-3.5 h-3.5" />
              <span>Complete Service Directory</span>
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 tracking-tight">
              Every Vehicle Category Covered Under One Desk
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Dedicated logistics carriers, calibrated weighbridges, and transparent digital certification across personal and commercial fleets.
            </p>
          </MotionReveal>

          {/* Top 2 Wide Feature Cards (Private Cars + Two-Wheelers) */}
          <MotionCardGrid className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {SERVICES.slice(0, 2).map((svc) => {
              const Icon = svc.icon;
              return (
                <MotionCard
                  key={svc.id}
                  id={svc.id}
                  className="scroll-mt-28 bg-white border border-slate-200/90 hover:border-emerald-500 rounded-2xl overflow-hidden shadow-sm transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-60 w-full bg-slate-100 overflow-hidden">
                      <Image
                        src={svc.image}
                        alt={svc.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(min-width: 1024px) 48vw, 100vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-emerald-600 text-[11px] font-bold text-white uppercase tracking-wider">
                          {svc.tag}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/95 text-[11px] font-bold text-slate-900">
                          {svc.rebate}
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-5 right-5 text-white">
                        <div className="text-[11px] font-mono text-emerald-300 font-bold">
                          {svc.subtitle}
                        </div>
                        <h3 className="font-heading font-extrabold text-xl sm:text-2xl mt-0.5">
                          {svc.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {svc.description}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        {svc.process.map((item, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-[#f8faf9] border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                      <Icon className="w-4 h-4 text-emerald-600" />
                      <span>{svc.turnaround}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalOpen(true)}
                      className="px-5 py-2 rounded-full text-xs font-bold text-white bg-[#059669] hover:bg-[#047857] transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-none"
                    >
                      <span>Get Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </MotionCard>
              );
            })}
          </MotionCardGrid>

          {/* Bottom 3 Cards (Commercial Taxis, Heavy Trucks, Corporate Fleets) */}
          <MotionCardGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.slice(2).map((svc) => {
              const Icon = svc.icon;
              return (
                <MotionCard
                  key={svc.id}
                  id={svc.id}
                  className="scroll-mt-28 bg-white border border-slate-200/90 hover:border-emerald-500 rounded-2xl overflow-hidden shadow-sm transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                      <Image
                        src={svc.image}
                        alt={svc.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(min-width: 768px) 32vw, 100vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-[10px] font-bold text-white uppercase tracking-wider">
                          {svc.tag}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-4 right-4 text-white">
                        <div className="text-[10px] font-mono text-emerald-300 font-bold uppercase">
                          {svc.rebate}
                        </div>
                        <h3 className="font-heading font-bold text-base sm:text-lg leading-snug">
                          {svc.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-5 space-y-3">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {svc.description}
                      </p>
                      <div className="space-y-1.5 pt-1">
                        {svc.process.slice(0, 3).map((item, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 bg-[#f8faf9] border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                      <Icon className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{svc.turnaround}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalOpen(true)}
                      className="px-4 py-1.5 rounded-full text-xs font-bold text-white bg-[#059669] hover:bg-[#047857] transition-colors inline-flex items-center gap-1 cursor-pointer shadow-none"
                    >
                      <span>Book Pickup</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </MotionCard>
              );
            })}
          </MotionCardGrid>
        </div>
      </section>

      {/* ========================================================
          4. LEGAL INDEMNITY & PROCESSING INFRASTRUCTURE (#indemnity)
         ======================================================== */}
      <section id="indemnity" className="scroll-mt-28 py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-xs font-bold text-emerald-800 uppercase tracking-wide mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>100% Legal Indemnity &amp; Clean Dismantling</span>
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 tracking-tight">
              What Happens After Your Vehicle Leaves Your Gate
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every service tier follows strict MoRTH &amp; CPCB protocols — shielding registered owners permanently from chassis misuse or RTO penalties.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STANDARDS.map((item) => (
              <div
                key={item.title}
                className="group bg-[#f8faf9] border border-slate-200/90 hover:border-emerald-500 rounded-2xl overflow-hidden transition-all hover:shadow-md flex flex-col"
              >
                <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#034435]/95 text-[10px] font-mono font-bold text-emerald-300 uppercase tracking-wider">
                    {item.tag}
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <h3 className="font-heading font-bold text-base text-slate-900 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. BOTTOM CTA BAND
         ======================================================== */}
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
            Ready to scrap your vehicle legally?
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/90 max-w-2xl mx-auto leading-relaxed">
            Enter your vehicle registration number to get an instant appraisal, upfront IMPS payout before loading, and free doorstep flatbed pickup.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="w-full sm:w-auto px-7 py-3 rounded-full text-xs sm:text-sm font-bold text-slate-900 bg-white hover:bg-emerald-50 transition-colors cursor-pointer shadow-none"
            >
              Check Scrap Valuation Online &rarr;
            </button>
            <a
              href="tel:+919873528080"
              className="w-full sm:w-auto px-7 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-[#059669] hover:bg-[#10b981] transition-colors shadow-none"
            >
              Call 24/7 Desk: +91 9873 528 080
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <InstantQuoteModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
