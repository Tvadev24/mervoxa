'use client';


import React from 'react';
import Link from 'next/link';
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
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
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
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
                </Link>
              </MotionCard>
            );
          })}
        </MotionCardGrid>

        {/* Bottom CTA Button matching Mockup */}
        <div className="mt-8 text-center">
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
