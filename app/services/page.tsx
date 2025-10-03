import React from 'react';
import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ServicesSection from '../../components/ServicesSection';

export const metadata: Metadata = {
  title: 'Mercedes-Benz Services London | SilberArrows Covent Garden | Expert Maintenance',
  description: 'Complete Mercedes-Benz services in London - maintenance, diagnostics, brake service, A/C repair, engine service, suspension & more. Professional Mercedes specialists at Covent Garden.',
  keywords: 'Mercedes-Benz services London, Mercedes maintenance London, Mercedes diagnostics, Mercedes brake service London, Mercedes A/C repair, engine service Covent Garden, suspension repair',
  openGraph: {
    title: 'Mercedes-Benz Services London | SilberArrows Covent Garden',
    description: 'Complete Mercedes-Benz services in London - maintenance, diagnostics, repairs by expert specialists.',
    url: 'https://mercedes-benz.silberarrows.com/services',
  },
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <ServicesSection />
      </main>
      <Footer />
    </>
  );
} 