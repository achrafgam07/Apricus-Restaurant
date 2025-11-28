import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import CoverManagerWidget from './CoverManagerWidget';
import { Info } from 'lucide-react';

const Booking = () => {
  const { t, language } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="booking" className="py-20 bg-background relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-accent/20 to-primary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        {/* Enhanced Header */}
        <div className={`text-center mb-12 md:mb-20 transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-playfair font-bold text-foreground mb-4 md:mb-6 leading-tight">
            {t('booking.title')}
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed">
            {language === 'es' 
              ? 'Reserva tu mesa en Apricus GastroBar y disfruta de una experiencia gastronómica única junto al Mediterráneo'
              : 'Book your table at Apricus GastroBar and enjoy a unique gastronomic experience by the Mediterranean'
            }
          </p>
          <div className="w-24 md:w-32 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full shadow-lg"></div>
        </div>

        {/* Enhanced Booking Widget Container */}
        <div className={`relative transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`} style={{ transitionDelay: '200ms' }}>
          {/* Decorative wrapper */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-background/50 to-secondary/30 border-2 border-primary/20 shadow-2xl">
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-primary/20"></div>
              <div className="absolute bottom-4 left-4 w-16 h-16 rounded-full bg-accent/20"></div>
            </div>
            <div className="relative z-10 p-4 md:p-8">
              <CoverManagerWidget 
                height={600}
                title={language === 'es' ? 'Reservas — Apricus Gastrobar' : 'Reservations — Apricus Gastrobar'}
                className="max-w-4xl mx-auto"
              />
            </div>
          </div>
        </div>

        {/* Enhanced Info Notice */}
        <div className={`mt-8 md:mt-12 relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary/10 to-accent/10 border-2 border-primary/20 p-4 md:p-8 max-w-4xl mx-auto transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`} style={{ transitionDelay: '400ms' }}>
          <div className="flex items-start space-x-4 md:space-x-6">
            <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center shadow-lg">
              <Info className="w-6 h-6 md:w-8 md:h-8 text-primary" />
            </div>
            <div className="flex-grow">
              <h3 className="text-lg md:text-xl font-bold text-foreground mb-2 md:mb-3">
                {language === 'es' ? 'Confirmación Instantánea' : 'Instant Confirmation'}
              </h3>
              <p className="text-sm md:text-lg text-muted-foreground leading-relaxed">
                {language === 'es' 
                  ? 'Reserva tu mesa directamente con confirmación inmediata y pago seguro cuando sea necesario. Nuestro sistema te garantiza una experiencia de reserva fluida y confiable.'
                  : 'Book your table directly with instant confirmation and secure payment when required. Our system guarantees you a smooth and reliable booking experience.'
                }
              </p>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute top-4 right-4 w-6 h-6 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full"></div>
          <div className="absolute bottom-4 left-4 w-4 h-4 bg-primary/20 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Booking;