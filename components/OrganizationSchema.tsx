import React from 'react';

export default function OrganizationSchema() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "SilberArrows",
    "alternateName": "SilberArrows Mercedes-Benz Service",
    "description": "Independent Mercedes-Benz service center in London specializing in expert maintenance, repair, and diagnostics since 2011.",
    "url": "https://mercedes-benz.silberarrows.com",
    "logo": {
      "@type": "ImageObject",
      "url": "https://mercedes-benz.silberarrows.com/assets/icons/logo.svg",
      "width": "200",
      "height": "60"
    },
    "image": "https://mercedes-benz.silberarrows.com/assets/images/covent-garden-location.webp",
        "telephone": "+44 2045091163",
    "email": "info@silberarrows.co.uk",
    "address": {
      "@type": "PostalAddress", 
      "streetAddress": "71-75, Shelton Street",
      "addressLocality": "Covent Garden",
      "addressRegion": "London",
      "postalCode": "WC2H 9JQ",
      "addressCountry": "GB"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "51.5074",
      "longitude": "-0.1278"
    },
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+44 2045091163",
        "contactType": "customer service",
        "availableLanguage": ["English", "Arabic"],
        "hoursAvailable": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday", 
            "Thursday",
            "Friday",
            "Saturday"
          ],
          "opens": "08:00",
          "closes": "18:00"
        }
      },
      {
        "@type": "ContactPoint",
        "url": "https://wa.me/442045091163",
        "contactType": "customer service",
        "availableLanguage": ["English", "Arabic"]
      }
    ],
    "foundingDate": "2011",
    "numberOfEmployees": {
      "@type": "QuantitativeValue",
      "value": "10"
    },
    "serviceArea": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": "51.5074",
        "longitude": "-0.1278"
      },
      "geoRadius": "50000"
    },
    "knowsAbout": [
      "Mercedes-Benz Maintenance",
      "Mercedes-Benz Repair", 
      "Mercedes-Benz Diagnostics",
      "XENTRY Diagnosis",
      "Mercedes-Benz Service",
      "Automotive Service"
    ],
    "sameAs": [
      "https://wa.me/442045091163"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationSchema, null, 2)
      }}
    />
  );
} 