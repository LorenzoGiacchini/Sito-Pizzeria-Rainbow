/**
 * Configurazione centralizzata dei domini, metadati e dati aziendali di Pizzeria Rainbow.
 */

export const SITE_CONFIG = {
  name: 'Pizzeria Rainbow',
  legalName: 'GI.LA. S.A.S. DI GIACCHINI GIANLUCA',
  vatNumber: '01737971000',
  fiscalCode: '07278610584',
  rea: 'RM - 604158',
  pec: 'societagila@pec.it',
  
  // Dati di contatto
  telephone: '+390766370162',
  displayPhone: '0766 370162',
  
  // Indirizzo fisico dell'attività a Civitavecchia
  address: {
    streetAddress: 'Via Luigi Sabatini, 2',
    addressLocality: 'Civitavecchia',
    addressRegion: 'RM',
    postalCode: '00053',
    addressCountry: 'IT',
  },
  
  // Coordinate geografiche esatte (Via Luigi Sabatini, 2 - Civitavecchia)
  geo: {
    latitude: 42.0877,
    longitude: 11.8053,
  },
  
  // Dominio di produzione ufficiale previsto
  officialDomain: 'https://pizzeriarainbowcivitavecchia.it',
  
  // Google Maps link diretto
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Via+Luigi+Sabatini+2+00053+Civitavecchia+RM',
  
  // Orari di apertura per Schema.org e consultazione
  openingHoursSpecification: [
    {
      dayOfWeek: ['Monday', 'Tuesday', 'Thursday', 'Friday', 'Sunday'],
      opens: '18:30',
      closes: '22:30',
    },
    {
      dayOfWeek: ['Saturday'],
      opens: '18:30',
      closes: '23:00',
    },
  ],
  
  servesCuisine: ['Pizza', 'Piadizze', 'Fritti Artigianali', 'Panini Artigianali', 'Cucina Romana'],
  priceRange: '€€',
} as const;
