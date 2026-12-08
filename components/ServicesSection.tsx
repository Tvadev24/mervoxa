'use client';


import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MotionCardGrid, MotionCard, MotionReveal } from '@/components/MotionCard';
import {
  Gavel,
  Car,
  Landmark,
  Truck,
  ShieldCheck,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';

interface ServicesProps {
  onSelectService?: (serviceName: string) => void;
}

export default function ServicesSection({ onSelectService }: ServicesProps) {
  const serviceCards = [
    {
      id: 'indemnity',
      title: '100% Legal Indemnity',
      description: 'Complete protection for vehicle owners',
      icon: Gavel,
      href: '/services#indemnity',
    },
    {
      id: 'vahan',
      title: 'Direct VAHAN CoD & CVS',
      description: 'Get instant certificates online',
      icon: Car,
      href: '/certificates',
    },
    {
      id: 'payout',
      title: 'Upfront Bank Transfer',
      description: 'Fast & secure payment',
      icon: Landmark,
      href: '/calculator',
    },
    {
      id: 'towing',
      title: 'Free Doorstep Towing',
      description: 'At your convenience',
      icon: Truck,
      href: '/contact-us',
    },
    {
      id: 'transparency',
      title: 'Trusted & Transparent',
      description: 'No hidden charges',
      icon: ShieldCheck,
      href: '/about-us',
    },
  ];

  return (
    <section id="services" className="py-16 md:py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <MotionReveal className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight mb-2 uppercase">
            Our Services
          </h2>
          <p className="text-xs sm:text-sm text-slate-800 font-medium">
            Comprehensive vehicle scrappage and recycling services
          </p>
        </MotionReveal>

        {/* 5 Cards Row matching Mockup */}
        <MotionCardGrid className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {serviceCards.map((card) => {
            const Icon = card.icon;
            return (
              <MotionCard key={card.id} className="h-full">
                <Link
                  href={card.href}
                  className="group h-full bg-white border border-slate-200/90 hover:border-emerald-500 p-5 rounded-lg flex flex-col justify-between transition-[border-color,box-shadow] duration-300 hover:shadow-md cursor-pointer relative"
                >
                {/* Top Row: Icon Container + Small Chevron Arrow in Top-Right */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 rounded-md bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 transition-colors mt-1" />
                </div>

                {/* Card Title & Description */}
                <div>
                  <h3 className="font-heading font-extrabold text-sm sm:text-base text-slate-900 mb-1 group-hover:text-emerald-700 transition-colors leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-800 leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
                </Link>
              </MotionCard>
            );
          })}
        </MotionCardGrid>

        {/* Vehicle Categories Photographic Strip */}
        <div className="mt-14 pt-12 border-t border-slate-100">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700 mb-1">
                Vehicle Categories Covered
              </div>
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight">
                Certified Recycling Across Every Vehicle Class
              </h3>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 transition-colors"
            >
              <span>Explore All Vehicle Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <MotionCardGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Cars, Sedans & SUVs',
                tag: '25% Road Tax Rebate',
                desc: '15-yr petrol & 10-yr diesel passenger cars with doorstep flatbed pickup.',
                image: '/images/scrap-crane-crush.jpg',
                href: '/services#car',
              },
              {
                title: 'Bikes & Electric Scooters',
                tag: 'Zero RC Hassle',
                desc: 'Commuter motorcycles, scooters & EV two-wheelers via ramp carriers.',
                image: '/images/scrap-bike-dismantle.jpg',
                href: '/services#bike',
              },
              {
                title: 'Taxis & Commercial LCVs',
                tag: '15% Tax Concession',
                desc: 'Yellow-plate cabs & intra-city fleet vans with permit surrender aid.',
                image: '/images/scrap-flatbed-suv.jpg',
                href: '/services#commercial',
              },
              {
                title: 'Heavy Trucks & Buses',
                tag: 'Weighbridge Certified',
                desc: 'Multi-axle haulers, tippers & institutional buses with bulk VAHAN closure.',
                image: '/images/scrap-steel-bales.jpg',
                href: '/services#heavy',
              },
            ].map((cat) => (
              <MotionCard key={cat.title} className="h-full">
                <Link
                  href={cat.href}
                  className="group h-full bg-white border border-slate-200/90 hover:border-emerald-500 rounded-xl overflow-hidden flex flex-col justify-between transition-all hover:shadow-md"
                >
                  <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={cat.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-emerald-600/95 text-[10px] font-bold text-white uppercase tracking-wider">
                      {cat.tag}
                    </span>
                    <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                      <h4 className="font-heading font-bold text-sm sm:text-base leading-snug">
                        {cat.title}
                      </h4>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2 bg-white">
                    <p className="text-xs text-slate-800 leading-relaxed line-clamp-2">
                      {cat.desc}
                    </p>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 flex-shrink-0 transition-colors" />
                  </div>
                </Link>
              </MotionCard>
            ))}
          </MotionCardGrid>
        </div>

        {/* Bottom CTA Button matching Mockup */}
        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full text-xs font-bold text-white bg-[#059669] hover:bg-[#047857] transition-all cursor-pointer shadow-none"
          >
            <span>View All Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
