import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Instagram, Clock, ExternalLink, Facebook } from 'lucide-react';

const Contact = () => {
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

  const contactInfo = [
    {
      icon: Phone,
      title: t('contact.whatsapp'),
      value: '0034 643 791 679',
      href: 'https://wa.me/34643791679',
      label: 'WhatsApp',
      color: 'text-green-600'
    },
    {
      icon: Phone,
      title: t('contact.phone_number'),
      value: '0034 643 791 679',
      href: 'tel:+34643791679',
      label: 'Phone',
      color: 'text-primary'
    },
    {
      icon: Instagram,
      title: t('contact.instagram_handle'),
      value: 'apricus.gastrobar',
      href: 'https://instagram.com/apricus.gastrobar',
      label: 'Instagram',
      color: 'text-pink-600'
    },
    {
      icon: Facebook,
      title: t('contact.facebook'),
      value: 'apricus.gastrobar',
      href: 'https://www.facebook.com/apricus.gastrobar',
      label: 'Facebook',
      color: 'text-blue-600'
    }
  ];

  const openingHours = [
    {
      day: language === 'es' ? 'Lunes' : 'Monday',
      hours: '9:00 - 23:00'
    },
    {
      day: language === 'es' ? 'Martes' : 'Tuesday',
      hours: language === 'es' ? 'Cerrado' : 'Closed'
    },
    {
      day: language === 'es' ? 'Miércoles - Domingo' : 'Wednesday - Sunday',
      hours: '9:00 - 23:00'
    }
  ];

  return (
    <section ref={sectionRef} id="contact" className="py-20 bg-background relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-primary/20 to-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-accent/20 to-primary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced Header */}
        <div className={`text-center mb-20 transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-foreground mb-6 leading-tight">
            {t('contact.title')}
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            {language === 'es' 
              ? 'Ponte en contacto con nosotros para reservas, consultas o eventos especiales'
              : 'Get in touch with us for reservations, inquiries or special events'
            }
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full shadow-lg"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          {/* Enhanced Contact Information */}
          <div className={`transition-all duration-1000 transform ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
          }`}>
            {/* Enhanced Opening Hours */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-background/50 to-secondary/30 border-2 border-primary/20 p-4 md:p-8 mb-8 md:mb-10 shadow-xl">
              <div className="flex items-center space-x-3 md:space-x-4 mb-6 md:mb-8">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center shadow-lg">
                  <Clock className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                </div>
                <h3 className="text-xl md:text-2xl font-playfair font-bold text-foreground">
                  {t('contact.hours')}
                </h3>
              </div>
              <div className="space-y-3 md:space-y-4">
                {openingHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-3 md:py-4 px-4 md:px-6 rounded-2xl bg-white/50 hover:bg-white/80 transition-all duration-300 border border-primary/20">
                    <div className="flex items-center space-x-2 md:space-x-3">
                      <div className="w-2 h-2 md:w-3 md:h-3 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                      <span className="text-foreground font-semibold text-sm md:text-lg">{schedule.day}</span>
                      {schedule.highlight && (
                        <span className="text-xs bg-gradient-to-r from-primary to-accent text-white px-2 md:px-3 py-1 rounded-full font-medium">
                          {schedule.highlight}
                        </span>
                      )}
                    </div>
                    <span className="text-muted-foreground font-medium text-sm md:text-base">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced Contact Details */}
            <div className="space-y-4 md:space-y-6">
              {contactInfo.map((contact, index) => (
                <a
                  key={index}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br from-background/50 to-secondary/30 border-2 border-primary/20 hover:border-primary/40 p-4 md:p-8 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl block ${
                    isVisible ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                  }`}
                  style={{ transitionDelay: `${200 + index * 100}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 md:space-x-6">
                      <div className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                        <contact.icon className={`w-6 h-6 md:w-8 md:h-8 ${contact.color}`} />
                      </div>
                      <div>
                        <h4 className="text-lg md:text-xl font-bold text-foreground mb-1 md:mb-2 group-hover:text-primary transition-colors duration-300">{contact.title}</h4>
                        <p className="text-sm md:text-lg text-muted-foreground font-medium">{contact.value}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 md:space-x-3">
                      <span className={`text-sm md:text-lg font-bold ${contact.color}`}>
                        {contact.label}
                      </span>
                      <ExternalLink className={`w-4 h-4 md:w-6 md:h-6 ${contact.color} group-hover:translate-x-2 transition-transform duration-300`} />
                    </div>
                  </div>
                  {/* Decorative element */}
                  <div className="absolute top-3 md:top-4 right-3 md:right-4 w-4 h-4 md:w-6 md:h-6 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </a>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className={`transition-all duration-1000 transform ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
          }`} style={{ transitionDelay: '400ms' }}>
            <div className="card-elegant p-6 h-full">
              <div className="flex items-center space-x-3 mb-6">
                <MapPin className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-playfair font-semibold text-foreground">
                  {language === 'es' ? 'Ubicación' : 'Location'}
                </h3>
              </div>

              {/* Google Maps Embed */}
              <div className="relative h-80 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3234.968419795064!2d-5.233734224282818!3d36.35685737238873!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd0cdb649ee7bce5%3A0x79932b6c3f8366fd!2sApricus%20Gastrobar!5e0!3m2!1sen!2s!4v1695660000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Apricus Gastrobar Location - Puerto de la Duquesa, Manilva"
                />
              </div>
              
              {/* Direct Google Maps Link */}
              <div className="mt-4 text-center">
                <Button 
                  asChild
                  variant="outline"
                  className="w-full"
                >
                  <a 
                    href="https://www.google.com/maps/place/Apricus+Gastrobar/@36.3567778,-5.2316636,20.38z/data=!4m14!1m7!3m6!1s0xd0cda8370160c17:0x9f96fafde4d9518d!2sKinsale+Bar+%2F+Bistro!8m2!3d36.3567432!4d-5.231301!16s%2Fg%2F11b7ttsr00!3m5!1s0xd0cdb649ee7bce5:0x79932b6c3f8366fd!8m2!3d36.3568574!4d-5.2311451!16s%2Fg%2F11sh7rdg8p?hl=en&entry=ttu&g_ep=EgoyMDI1MDkyMy4wIKXMDSoASAFQAw%3D%3D" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>
                      {language === 'es' ? 'Abrir en Google Maps' : 'Open in Google Maps'}
                    </span>
                  </a>
                </Button>
              </div>

              {/* Address Info */}
              <div className="mt-6 p-6 bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg border border-primary/10">
                <div className="text-center">
                  <h4 className="font-playfair font-semibold text-foreground mb-3">
                    {language === 'es' ? 'Nuestra Ubicación' : 'Our Location'}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed mb-4" style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
                    {t('contact.address')}
                  </p>
                  <div className="flex items-center justify-center space-x-2 text-primary">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      {language === 'es' ? 'Puerto de la Duquesa, Manilva' : 'Puerto de la Duquesa, Manilva'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className={`text-center mt-16 transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`} style={{ transitionDelay: '600ms' }}>
       
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6 leading-relaxed text-lg" style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
            {language === 'es'
              ? 'Para reservas inmediatas y consultas personalizadas, contáctanos directamente por WhatsApp. Nuestro equipo especializado estará encantado de ayudarte a crear la experiencia perfecta en Apricus Gastrobar.'
              : 'For immediate bookings and personalized inquiries, contact us directly via WhatsApp. Our specialized team will be delighted to help you create the perfect experience at Apricus Gastrobar.'
            }
          </p>
          <Button 
            asChild
            className="btn-apricus"
          >
            <a 
              href="https://wa.me/34643791679" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2"
            >
              <Phone className="w-5 h-5" />
              <span>
                {language === 'es' ? 'Contactar por WhatsApp' : 'Contact via WhatsApp'}
              </span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;