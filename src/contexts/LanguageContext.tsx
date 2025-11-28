import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'es' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.about': 'Sobre nosotros',
    'nav.menu': 'Menú',
    'nav.gallery': 'Galería',
    'nav.videos': 'Videos',
    'nav.booking': 'Reservas',
    'nav.events': 'Eventos',
    'nav.contact': 'Contacto',
    
    // Hero
    'hero.title': 'Apricus GastroBar',
    'hero.subtitle': 'Donde cada plato es un rayo de sol',
    'hero.cta': 'Reservar mesa',
    'hero.slogan': 'Donde cada plato es un rayo de sol',
    
    // About
    'about.title': 'Sobre nosotros',
    'about.content': 'Apricus GastroBar es mucho más que un lugar para comer: es un punto de encuentro donde la creatividad culinaria y un ambiente acogedor se combinan para ofrecer experiencias memorables. Nuestro nombre, inspirado en el sol y la calidez ("Apricus" significa "bañado por el sol"), refleja la esencia de nuestro concepto: sabores luminosos, frescos y llenos de vida.',
    'about.quality': 'Cocina fusión',
    'about.cocktails': 'Bonitas vistas al puerto',
    'about.location': 'Ubicación privilegiada',
    
    // Menu
    'menu.title': 'Nuestro Menú',
    'menu.starters': 'Entrantes',
    'menu.mains': 'Principales',
    'menu.desserts': 'Postres',
    'menu.cocktails': 'Cócteles',
    'menu.sunday.title': 'Domingo Asado',
    'menu.sunday.time': '13:00 - 17:00',
    'menu.sunday.course1': '1 plato',
    'menu.sunday.course2': '2 platos',
    'menu.sunday.course3': '3 platos',
    'menu.seasonal': 'Menú Estacional',
    'menu.valentine.price': '35,00 € p.p.',
    'menu.view.full': 'Ver menú completo',
    'menu.download': 'Descargar menú',
    
    // Sample dishes
    'dish.hake': 'Lomo de merluza asada con patatas y hojaldre de bacon, verduras, salsa de vino blanco',
    'dish.pork': 'Lomo de cerdo asado con puré de patatas, verduras, salsa de pimienta rosa',
    'dish.camembert': 'Camembert fritos con mermelada de frutos rojos',
    'dish.cheesecake': 'Cheesecake de chocolate blanco y frambuesa',
    'dish.pavlova': 'Pavlova con frutos rojos',
    
    // Booking
    'booking.title': 'Reservas',
    'booking.date': 'Fecha',
    'booking.guests': 'Comensales',
    'booking.time': 'Hora',
    'booking.name': 'Nombre',
    'booking.phone': 'Teléfono',
    'booking.notes': 'Notas especiales',
    'booking.submit': 'Solicitar reserva',
    'booking.success': 'Gracias, su solicitud de reserva ha sido recibida (Demo).',
    'booking.integration': 'Integración real con CoverManager / SevenRooms disponible en la versión final.',
    
    // Events
    'events.title': 'Eventos privados',
    'events.private': 'Cenas privadas y celebraciones junto al mar',
    'events.seasonal': 'Eventos estacionales (Domingo Asado, Menú de San Valentín, etc.)',
    'events.cta': 'Consultar disponibilidad',
    
    // Contact
    'contact.title': 'Ubicación y contacto',
    'contact.hours': 'Horarios de apertura',
    'contact.phone': 'Teléfono',
    'contact.email': 'Email',
    'contact.instagram': 'Instagram',
    'contact.address': 'Plaza Chanquete 1, Local 2, Puerto de la Duquesa, Manilva, 29692',
    'contact.whatsapp': 'WhatsApp - 0034 643 791 679',
    'contact.facebook': 'Facebook / Messenger - Apricus GastroBar',
    'contact.instagram_handle': 'Instagram - apricus.gastrobar',
    'contact.phone_number': 'Teléfono - 0034 643 791 679',
    'contact.hours_detail': 'Horarios 9am - 11pm, los martes cerrado',
    
    // Footer
    'footer.rights': 'Todos los derechos reservados',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.menu': 'Menu',
    'nav.gallery': 'Gallery',
    'nav.videos': 'Videos',
    'nav.booking': 'Booking',
    'nav.events': 'Events',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.title': 'Apricus GastroBar',
    'hero.subtitle': 'Where every dish is a ray of sunshine',
    'hero.cta': 'Book a table',
    'hero.slogan': 'Where every dish is a ray of sunshine',
    
    // About
    'about.title': 'About us',
    'about.content': 'Apricus GastroBar is much more than a place to eat: it is a meeting point where culinary creativity and a welcoming atmosphere combine to offer memorable experiences. Our name, inspired by the sun and warmth ("Apricus" means "bathed by the sun"), reflects the essence of our concept: luminous, fresh and full of life flavors.',
    'about.quality': 'Fusion cuisine',
    'about.cocktails': 'Beautiful views of the port',
    'about.location': 'Privileged location',
    
    // Menu
    'menu.title': 'Our Menu',
    'menu.starters': 'Starters',
    'menu.mains': 'Mains',
    'menu.desserts': 'Desserts',
    'menu.cocktails': 'Cocktails',
    'menu.sunday.title': 'Sunday Roast',
    'menu.sunday.time': '1:00 PM - 5:00 PM',
    'menu.sunday.course1': '1 course',
    'menu.sunday.course2': '2 courses',
    'menu.sunday.course3': '3 courses',
    'menu.seasonal': 'Seasonal Menu',
    'menu.valentine.price': '35,00 € p.p.',
    'menu.view.full': 'View full menu',
    'menu.download': 'Download menu',
    
    // Sample dishes
    'dish.hake': 'Roast hake loin with potatoes & bacon puff pastry, vegetables, white wine sauce',
    'dish.pork': 'Roast pork loin with mashed potatoes, vegetables, pink pepper sauce',
    'dish.camembert': 'Camembert fritos con mermelada de frutos rojos',
    'dish.cheesecake': 'White chocolate and raspberry cheesecake',
    'dish.pavlova': 'Pavlova with red fruits',
    
    // Booking
    'booking.title': 'Reservations',
    'booking.date': 'Date',
    'booking.guests': 'Guests',
    'booking.time': 'Time',
    'booking.name': 'Name',
    'booking.phone': 'Phone',
    'booking.notes': 'Special requests',
    'booking.submit': 'Request reservation',
    'booking.success': 'Thank you, your reservation request has been received (Demo).',
    'booking.integration': 'Real integration with CoverManager / SevenRooms available in final version.',
    
    // Events
    'events.title': 'Private events',
    'events.private': 'Private dinners & celebrations by the sea',
    'events.seasonal': 'Seasonal events (Sunday Roast, Valentine\'s Menu, etc.)',
    'events.cta': 'Check availability',
    
    // Contact
    'contact.title': 'Location & Contact',
    'contact.hours': 'Opening hours',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.instagram': 'Instagram',
    'contact.address': 'Plaza Chanquete 1, Local 2, Puerto de la Duquesa, Manilva, 29692',
    'contact.whatsapp': 'WhatsApp - 0034 643 791 679',
    'contact.facebook': 'Facebook / Messenger - Apricus GastroBar',
    'contact.instagram_handle': 'Instagram - apricus.gastrobar',
    'contact.phone_number': 'Phone - 0034 643 791 679',
    'contact.hours_detail': 'Hours 9am - 11pm, closed on Tuesdays',
    
    // Footer
    'footer.rights': 'All rights reserved',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('es');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};