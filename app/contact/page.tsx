import React from 'react';
import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Icon from '../../components/Icon';
import LocalBusinessSchema from '../../components/LocalBusinessSchema';

export const metadata: Metadata = {
  title: 'Contact SilberArrows | Mercedes-Benz Service London | Shelton Street',
  description: 'Visit SilberArrows Mercedes-Benz service center in Covent Garden, London. Professional Mercedes repair & maintenance. Call +44 2045091163 or WhatsApp for expert service.',
  keywords: 'SilberArrows contact, Mercedes service London contact, Shelton Street garage, Mercedes repair Covent Garden, London Mercedes specialist contact',
  openGraph: {
    title: 'Contact SilberArrows | Mercedes-Benz Service London',
    description: 'Visit our Mercedes-Benz service center in Covent Garden, London. Expert repair & maintenance services.',
    url: 'https://mercedes-benz.silberarrows.com/contact',
  },
};

export default function ContactPage() {
  return (
    <>
      <LocalBusinessSchema />
      <Header />
      <main>
        {/* Contact Hero Section */}
        <section className="contact-hero">
          <div className="contact-hero-content">
            <h1 className="contact-hero-title">CONTACT US</h1>
            <p className="contact-hero-subtitle">Get in touch with London&apos;s trusted Mercedes-Benz specialists</p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="contact-section" id="contact">
          <div className="contact-content">
            <div className="contact-grid">
              {/* Contact Methods */}
              <div className="contact-methods">
                <div className="contact-cards-grid">
                  <div className="contact-card phone-card">
                    <div className="card-icon"><Icon name="phone" size={24} variant="gold" /></div>
                    <h3>Call Us Today</h3>
                    <p>For immediate assistance</p>
                    <div className="card-action">
                      <a href="tel:+442045091163" className="action-link">
                        <Icon name="phone" size={16} variant="gold" />
                        +44 2045091163
                      </a>
                    </div>
                  </div>

                  <div className="contact-card whatsapp-card">
                    <div className="card-icon"><Icon name="whatsapp" size={24} variant="gold" /></div>
                    <h3>WhatsApp</h3>
                    <p>Quick service enquiries</p>
                    <div className="card-action">
                      <a href="https://wa.me/442045091163" target="_blank" className="action-link">
                                                  <Icon name="whatsapp" size={16} variant="gold" />
                        Start Chat
                      </a>
                    </div>
                  </div>
                </div>

                <div className="hours-card">
                  <div className="hours-header"><Icon name="clock" size={20} variant="gold" /><h3>Working Hours</h3></div>
                  <div className="hours-grid">
                    <div className="hours-item"><span className="day">Monday - Saturday</span><span className="time">8:00 AM - 6:00 PM</span></div>
                    <div className="hours-item weekend"><span className="day">Sunday</span><span className="time">Closed</span></div>
                  </div>
                </div>
              </div>

              {/* Map Column */}
              <div className="contact-map">
                <div className="map-container">
                  <img
                    src="/assets/images/covent-garden-location.webp"
                    alt="SilberArrows Mercedes-Benz Service Location - 71-75, Shelton Street, Covent Garden, London, WC2H 9JQ"
                    width="800"
                    height="600"
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover',
                      border: 0 
                    }}
                    loading="lazy"
                  />
                  <div className="map-info-overlay">
                    <div className="overlay-content">
                      <div className="location-icon"><Icon name="location-dot" size={24} variant="gold" /></div>
                      <h4>Visit Our Workshop</h4>
                      <p>71-75, Shelton Street<br />Covent Garden, London, WC2H 9JQ</p>
                      <div className="overlay-actions">
                        <a href="https://maps.app.goo.gl/wWEGEukBTrD6WC3KA?g_st=ipc" target="_blank" className="map-action primary"><Icon name="directions" size={16} variant="dark" />Get Directions</a>
                        <a href="tel:+442045091163" className="map-action"><Icon name="phone" size={16} variant="gold" />Call</a>
                        <a href="https://wa.me/442045091163" target="_blank" className="map-action"><Icon name="whatsapp" size={16} variant="gold" />WhatsApp</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
} 