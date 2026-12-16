'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ServicesSection from '@/components/ServicesSection';
import DualFeatureSection from '@/components/DualFeatureSection';
import ScrappingJourneyShowcase from '@/components/ScrappingJourneyShowcase';
import HandoverVerificationSection from '@/components/HandoverVerificationSection';
import TraceabilityBar from '@/components/TraceabilityBar';
import DocumentsRequiredSection from '@/components/DocumentsRequiredSection';
import CircularEconomySection from '@/components/CircularEconomySection';
import ScrapPledgeBand from '@/components/ScrapPledgeBand';
import FaqSection from '@/components/FaqSection';
import QuoteFormSection from '@/components/QuoteFormSection';
import Footer from '@/components/Footer';
import InstantQuoteModal from '@/components/InstantQuoteModal';

export default function Home() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedReg, setSelectedReg] = useState('');

  const handleOpenQuoteModal = () => {
    setIsModalOpen(true);
  };

  const handleCheckVehicle = (regNo: string) => {
    const clean = regNo.trim().toUpperCase();
    if (clean) {
      router.push(`/rc-status?reg=${encodeURIComponent(clean)}`);
      return;
    }
    setSelectedReg('');
    setIsModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* 1. Header & Navigation matching Mockup */}
      <Navbar onOpenQuoteModal={handleOpenQuoteModal} />

      {/* 2. Hero Section matching Mockup */}
      <Hero
        onCheckVehicle={handleCheckVehicle}
        onOpenQuoteModal={handleOpenQuoteModal}
      />

      {/* 3. Our Services Section matching Mockup */}
      <ServicesSection />

      {/* 4. Dual Feature Section: Animated Recycling + About Mervoxa */}
      <DualFeatureSection
        onCheckVehicle={handleCheckVehicle}
        onOpenQuoteModal={handleOpenQuoteModal}
      />

      {/* 5. Interactive Expanding Stages Showcase */}
      <ScrappingJourneyShowcase />

      {/* 5. Identity & Handover Verification Card matching Mockup */}
      <HandoverVerificationSection />

      {/* 6. Traceability Checkpoints Full-Width Bar matching Mockup */}
      <TraceabilityBar />

      {/* 7. Documents the owner needs to keep ready */}
      <DocumentsRequiredSection />

      {/* 8. Sustainable Circular Economy Impact */}
      <CircularEconomySection />

      {/* 9. Parallax pledge band */}
      <ScrapPledgeBand />

      {/* 10. Doorstep Pickup & Quotation Booking Form */}
      <QuoteFormSection />

      {/* 11. Frequently Asked Questions */}
      <FaqSection />

      {/* 12. Footer matching Mockup */}
      <Footer />

      {/* Instant Valuation & Pickup Modal */}
      <InstantQuoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialRegNo={selectedReg}
      />
    </main>
  );
}
