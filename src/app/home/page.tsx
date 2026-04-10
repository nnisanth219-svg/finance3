import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import StatsCascade from './components/StatsCascade';
import ProgramsSection from './components/ProgramsSection';
import BorrowerStories from './components/BorrowerStories';
import StateLookupCTA from './components/StateLookupCTA';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-cloud overflow-x-hidden" id="pathway-form">
      <Header />
      <HeroSection />
      <StatsCascade />
      <ProgramsSection />
      <BorrowerStories />
      <StateLookupCTA />
      <Footer />
    </main>
  );
}