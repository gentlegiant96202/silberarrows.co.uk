import React from 'react';

interface ServiceSchemaProps {
  serviceName: string;
  serviceDescription: string;
  serviceSlug: string;
  category?: string;
}

export default function ServiceSchema({ 
  serviceName, 
  serviceDescription, 
  serviceSlug,
  category = "AutomotiveService"
}: ServiceSchemaProps) {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": serviceName,
    "description": serviceDescription,
    "url": `https://mercedes-benz.silberarrows.com/services/${serviceSlug}`,
    "category": category,
    "provider": {
      "@type": "AutomotiveServiceCenter",
      "name": "SilberArrows",
      "telephone": "+44 2045091163",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "71-75, Shelton Street",
        "addressLocality": "Covent Garden", 
        "addressRegion": "London",
        "addressCountry": "GB",
        "postalCode": "WC2H 9JQ"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "51.5074",
        "longitude": "-0.1278"
      }
    },
    "serviceType": "Mercedes-Benz Service",
    "areaServed": {
      "@type": "City",
      "name": "London",
      "containedInPlace": {
        "@type": "Country",
        "name": "United Kingdom"
      }
    },
    "brand": {
      "@type": "Brand",
      "name": "Mercedes-Benz"
    },
    "offers": {
      "@type": "Offer",
      "name": serviceName,
      "description": serviceDescription,
      "seller": {
        "@type": "AutomotiveServiceCenter",
        "name": "SilberArrows"
      },
      "areaServed": {
        "@type": "City", 
        "name": "London"
      }
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(serviceSchema, null, 2)
      }}
    />
  );
} 