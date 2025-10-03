import React from 'react';
import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ServiceContracts from '../../components/ServiceContracts';
import ContactSection from '../../components/ContactSection';

export const metadata: Metadata = {
  title: 'Mercedes-Benz Service Contracts London | SilberArrows Maintenance Plans',
  description: 'Affordable Mercedes-Benz service contracts in London. Comprehensive maintenance plans for A, B, C, E, S-Class & more. Save money with SilberArrows service packages in Covent Garden.',
  keywords: 'Mercedes service contracts London, Mercedes maintenance plans, Mercedes service packages London, A-Class service plan, C-Class maintenance contract, E-Class service London',
  openGraph: {
    title: 'Mercedes-Benz Service Contracts London | SilberArrows Maintenance Plans',
    description: 'Affordable Mercedes-Benz service contracts and maintenance plans in London. Save money with professional service packages.',
    url: 'https://mercedes-benz.silberarrows.com/service-contracts',
  },
};

export default function ServiceContractsPage() {
  return (
    <>
      <Header />
      <main>
                    {/* Service Contracts Section - React Component */}
            <ServiceContracts />

            {/* Contact Section - React Component */}
        <ContactSection />
      </main>
      <Footer />
    </>
  );
} 