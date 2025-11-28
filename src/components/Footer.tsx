import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Instagram, Mail, Phone, MapPin, Heart, Facebook } from 'lucide-react';
import apricusLogo from '@/assets/apricus-logo.png';

const Footer = () => {
  const { t, language } = useLanguage();

  const quickLinks = [
    { key: 'nav.home', href: '#home' },
    { key: 'nav.about', href: '#about' },
    { key: 'nav.menu', href: '#menu' },
    { key: 'nav.gallery', href: '#gallery' },
    { key: 'nav.videos', href: '#videos' },
    { key: 'nav.booking', href: '#booking' },
    { key: 'nav.events', href: '#events' },
    { key: 'nav.contact', href: '#contact' },
  ];

  const socialLinks = [
    {
      icon: Instagram,
      href: 'https://instagram.com/apricus.gastrobar',
      label: 'Instagram',
      color: 'hover:text-pink-600'
    },
    {
      icon: Facebook,
      href: 'https://www.facebook.com/apricus.gastrobar',
      label: 'Facebook',
      color: 'hover:text-blue-600'
    },
    {
      icon: Mail,
      href: 'mailto:apricus.duquesa@gmail.com',
      label: 'Email',
      color: 'hover:text-primary'
    },
    {
      icon: Phone,
      href: 'https://wa.me/34643791679',
      label: 'WhatsApp',
      color: 'hover:text-green-600'
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-charcoal text-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-primary/30 to-accent/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-accent/30 to-primary/30 rounded-full blur-3xl"></div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 md:py-20 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Enhanced Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 md:space-x-4 group cursor-pointer" onClick={scrollToTop}>
              <div className="relative">
                <img
                  src={apricusLogo}
                  alt="Apricus Gastrobar"
                  className="relative h-12 w-12 md:h-16 md:w-16 lg:h-20 lg:w-20 object-cover shadow-2xl group-hover:scale-110 transition-all duration-500 rounded-2xl border-2 border-white/20"
                />
                <div className="absolute -top-2 -right-2 w-4 h-4 md:w-6 md:h-6 bg-gradient-to-r from-primary to-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-playfair font-bold text-white group-hover:text-primary transition-colors duration-300">
                  Apricus
                </h3>
                <p className="text-white/80 text-xs md:text-sm -mt-1 tracking-wider font-semibold">
                  GASTROBAR
                </p>
              </div>
            </div>
            <p className="text-white/90 text-sm md:text-base leading-relaxed">
              {language === 'es' 
                ? 'Alta cocina junto al mar. Ven por la comida, quédate por las vistas.'
                : 'Fine dining by the sea. Come for the food, stay for the view.'
              }
            </p>
            <div className="flex items-center space-x-2 md:space-x-3 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl p-3 md:p-4 border border-primary/30">
              <Heart className="w-4 h-4 md:w-5 md:h-5 text-primary animate-pulse" />
              <span className="text-xs md:text-sm font-semibold italic text-white">
                "{t('hero.slogan')}"
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base md:text-lg font-playfair font-semibold mb-4 md:mb-6 text-white">
              {language === 'es' ? 'Enlaces rápidos' : 'Quick Links'}
            </h4>
            <nav className="space-y-2 md:space-y-3">
              {quickLinks.map((link) => (
                <button
                  key={link.key}
                  onClick={() => scrollToSection(link.href)}
                  className="block text-white/70 hover:text-primary transition-colors duration-200 text-sm"
                >
                  {t(link.key)}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-base md:text-lg font-playfair font-semibold mb-4 md:mb-6 text-white">
              {language === 'es' ? 'Contacto' : 'Contact'}
            </h4>
            <div className="space-y-2 md:space-y-3">
              <div className="flex items-center space-x-2 md:space-x-3 text-white/70">
                <Phone className="w-3 h-3 md:w-4 md:h-4 text-primary" />
                <span className="text-xs md:text-sm">+34 643 791 679</span>
              </div>
              <div className="flex items-center space-x-2 md:space-x-3 text-white/70">
                <Mail className="w-3 h-3 md:w-4 md:h-4 text-primary" />
                <span className="text-xs md:text-sm">apricus.duquesa@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2 md:space-x-3 text-white/70">
                <Instagram className="w-3 h-3 md:w-4 md:h-4 text-primary" />
                <span className="text-xs md:text-sm">@apricus.gastrobar</span>
              </div>
              <div className="flex items-center space-x-2 md:space-x-3 text-white/70">
                <Facebook className="w-3 h-3 md:w-4 md:h-4 text-primary" />
                <span className="text-xs md:text-sm">apricus.gastrobar</span>
              </div>
              <div className="flex items-center space-x-2 md:space-x-3 text-white/70">
                <MapPin className="w-3 h-3 md:w-4 md:h-4 text-primary" />
                <span className="text-xs md:text-sm">
                  {language === 'es' ? 'Terraza frente al mar' : 'Seaside terrace'}
                </span>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-base md:text-lg font-playfair font-semibold mb-4 md:mb-6 text-white">
              {language === 'es' ? 'Horarios' : 'Hours'}
            </h4>
            <div className="space-y-1 md:space-y-2 text-xs md:text-sm">
              <div className="flex justify-between">
                <span className="text-white/70">
                  {language === 'es' ? 'Lun-Jue' : 'Mon-Thu'}
                </span>
                <span className="text-white">18:00-24:00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">
                  {language === 'es' ? 'Vie-Sáb' : 'Fri-Sat'}
                </span>
                <span className="text-white">18:00-01:00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">
                  {language === 'es' ? 'Domingo' : 'Sunday'}
                </span>
                <span className="text-white">13:00-17:00</span>
              </div>
              <div className="mt-2 md:mt-3 p-2 bg-primary/20 rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <span className="text-primary text-xs font-medium">
                    {language === 'es' ? 'Domingo Asado 13:00-17:00' : 'Sunday Roast 1:00-5:00 PM'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-4 md:py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-white/60 text-xs md:text-sm">
                © 2025 Apricus Gastrobar. {t('footer.rights')}.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-3 md:space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-full bg-white/10 text-white/70 ${social.color} hover:bg-white/20 transition-all duration-300 hover:scale-110`}
                  aria-label={social.label}
                >
                  <social.icon className="w-3 h-3 md:w-4 md:h-4" />
                </a>
              ))}
            </div>

            {/* Schema.org JSON-LD for SEO */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "Restaurant",
                  "name": "Apricus Gastrobar",
                  "description": "Fine dining by the sea - Alta cocina junto al mar",
                  "image": "https://apricus-gastrobar.com/logo.jpg",
                  "telephone": "+34643791679",
                  "email": "apricus.duquesa@gmail.com",
                  "url": "https://apricus-gastrobar.com",
                  "sameAs": [
                    "https://instagram.com/apricus.gastrobar",
                    "https://www.facebook.com/apricus.gastrobar"
                  ],
                  "servesCuisine": "Mediterranean",
                  "priceRange": "€€€",
                  "openingHours": [
                    "Mo-Th 18:00-24:00",
                    "Fr-Sa 18:00-01:00",
                    "Su 13:00-17:00",
                    "Su 18:00-24:00"
                  ],
                  "specialOpeningHoursSpecification": {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": "Sunday",
                    "opens": "13:00",
                    "closes": "17:00",
                    "validFrom": "2024-01-01",
                    "validThrough": "2024-12-31"
                  }
                })
              }}
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;