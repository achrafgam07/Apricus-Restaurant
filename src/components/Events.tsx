import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Calendar, Heart, Users, Mail, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import sundayRoastPoster from '@/assets/sunday-roast-poster.png';
import valentinesMenu from '@/assets/valentines-menu.png';

const Events = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [isVisible, setIsVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [inquiryData, setInquiryData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    guests: '',
    date: '',
    message: ''
  });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // --- Build a mailto link from the filled form and open the user's mail app
  const openMailApp = () => {
    const to = 'apricus.duquesa@gmail.com';

    const subject =
      language === 'es'
        ? `Consulta de disponibilidad: ${inquiryData.eventType || 'Evento'} el ${inquiryData.date || 'fecha por confirmar'} para ${inquiryData.guests || 'Nº'} personas — ${inquiryData.name || ''}`
        : `Availability inquiry: ${inquiryData.eventType || 'Event'} on ${inquiryData.date || 'TBD'} for ${inquiryData.guests || '#'} guests — ${inquiryData.name || ''}`;

    const lines = [
      language === 'es' ? 'Detalles de la consulta' : 'Inquiry details',
      '----------------------------',
      `${language === 'es' ? 'Nombre' : 'Name'}: ${inquiryData.name}`,
      `${language === 'es' ? 'Email' : 'Email'}: ${inquiryData.email}`,
      `${language === 'es' ? 'Teléfono' : 'Phone'}: ${inquiryData.phone || '-'}`,
      `${language === 'es' ? 'Tipo de evento' : 'Event type'}: ${inquiryData.eventType || '-'}`,
      `${language === 'es' ? 'Invitados' : 'Guests'}: ${inquiryData.guests || '-'}`,
      `${language === 'es' ? 'Fecha preferida' : 'Preferred date'}: ${inquiryData.date || '-'}`,
      '',
      `${language === 'es' ? 'Mensaje' : 'Message'}:`,
      `${inquiryData.message || '-'}`,
    ];

    const body = lines.join('\n');

    const mailto = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Open default mail app with the composed email
    window.location.href = mailto;
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Open the user's mail app prefilled with the form data
    openMailApp();

    // Optional toast feedback
    toast({
      title: language === 'es' ? 'Abriendo tu app de correo…' : 'Opening your mail app…',
      description:
        language === 'es'
          ? 'Se ha preparado un correo con tus datos para enviarlo a Apricus.'
          : 'An email with your details has been prepared to send to Apricus.',
      duration: 4000,
    });

    // Reset local form state
    setInquiryData({
      name: '',
      email: '',
      phone: '',
      eventType: '',
      guests: '',
      date: '',
      message: ''
    });
  };

  const eventTypes = [
    {
      icon: Users,
      title: language === 'es' ? 'Cenas Privadas' : 'Private Dinners',
      description: language === 'es'
        ? 'Celebraciones íntimas junto al mar para grupos pequeños'
        : 'Intimate seaside celebrations for small groups',
      image: sundayRoastPoster,
      features: [
        language === 'es' ? 'Menú personalizado' : 'Customized menu',
        language === 'es' ? 'Mesa reservada con vistas' : 'Reserved table with views',
        language === 'es' ? 'Servicio dedicado' : 'Dedicated service'
      ]
    },
    {
      icon: Calendar,
      title: language === 'es' ? 'Eventos Estacionales' : 'Seasonal Events',
      description: language === 'es'
        ? 'Celebraciones especiales como Domingo Asado y menús temáticos'
        : 'Special celebrations like Sunday Roast and themed menus',
      image: valentinesMenu,
      features: [
        language === 'es' ? 'Domingo Asado (1pm-5pm)' : 'Sunday Roast (1pm-5pm)',
        language === 'es' ? 'Menús de temporada' : 'Seasonal menus',
        language === 'es' ? 'Experiencias gastronómicas' : 'Culinary experiences'
      ]
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="events"
      className="py-20 bg-gradient-seaside relative overflow-hidden"
      style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif' }}
    >
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-accent/30 to-primary/30 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced Header */}
        <div
          className={`text-center mb-12 md:mb-20 transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-playfair font-bold text-foreground mb-4 md:mb-6 leading-tight">
            {t('events.title')}
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed">
            {language === 'es' 
              ? 'Celebra tus momentos especiales en un ambiente único junto al Mediterráneo'
              : 'Celebrate your special moments in a unique atmosphere by the Mediterranean'
            }
          </p>
          <div className="w-24 md:w-32 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full shadow-lg"></div>
        </div>

        {/* Enhanced Event Types */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-20">
          {eventTypes.map((event, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br from-background/50 to-secondary/30 border-2 border-primary/20 hover:border-primary/40 p-6 md:p-10 transition-all duration-1000 transform hover:scale-105 hover:shadow-2xl ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
              style={{ transitionDelay: `${200 + index * 200}ms` }}
            >
              {/* Decorative background pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-primary/20"></div>
                <div className="absolute bottom-4 left-4 w-16 h-16 rounded-full bg-accent/20"></div>
              </div>

              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6 mb-6 md:mb-8">
                  <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg">
                    <event.icon className="w-8 h-8 md:w-10 md:h-10 text-primary" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3 md:mb-4 group-hover:text-primary transition-colors duration-300">
                      {event.title}
                    </h3>
                    <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-2xl shadow-xl border-2 border-white/50 group-hover:scale-110 transition-transform duration-500 cursor-pointer"
                    onClick={() => setSelectedImage({ src: event.image, alt: event.title, title: event.title })}
                  />
                </div>

                <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                  {event.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3 md:space-x-4 py-2 md:py-3 px-3 md:px-4 rounded-xl bg-white/50 hover:bg-white/80 transition-all duration-300">
                      <div className="w-3 h-3 bg-gradient-to-r from-primary to-accent rounded-full shadow-sm" />
                      <span className="text-sm md:text-base text-foreground font-semibold">{feature}</span>
                    </div>
                  ))}
                </div>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="group/btn relative overflow-hidden w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white px-6 md:px-8 py-3 md:py-4 rounded-2xl font-semibold text-sm md:text-lg shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105">
                      <span className="relative z-10 flex items-center justify-center space-x-2 md:space-x-3">
                        <span>{t('events.cta')}</span>
                        <Mail className="w-4 h-4 md:w-5 md:h-5 group-hover/btn:rotate-12 transition-transform duration-300" />
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500"></div>
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle className="flex items-center space-x-2">
                        <Mail className="w-5 h-5 text-primary" />
                        <span>{t('events.cta')}</span>
                      </DialogTitle>
                    </DialogHeader>

                    {/* AVAILABILITY / INQUIRY FORM */}
                    <form onSubmit={handleInquirySubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="inquiry-name">{t('booking.name')} *</Label>
                          <Input
                            id="inquiry-name"
                            value={inquiryData.name}
                            onChange={(e) => setInquiryData({ ...inquiryData, name: e.target.value })}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="inquiry-email">{t('contact.email')} *</Label>
                          <Input
                            id="inquiry-email"
                            type="email"
                            value={inquiryData.email}
                            onChange={(e) => setInquiryData({ ...inquiryData, email: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="inquiry-phone">{t('booking.phone')}</Label>
                          <Input
                            id="inquiry-phone"
                            type="tel"
                            value={inquiryData.phone}
                            onChange={(e) => setInquiryData({ ...inquiryData, phone: e.target.value })}
                            placeholder="+34 643 791 679"
                          />
                        </div>
                        <div>
                          <Label htmlFor="inquiry-guests">{t('booking.guests')}</Label>
                          <Input
                            id="inquiry-guests"
                            type="number"
                            min="1"
                            max="50"
                            value={inquiryData.guests}
                            onChange={(e) => setInquiryData({ ...inquiryData, guests: e.target.value })}
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="inquiry-event-type">
                          {language === 'es' ? 'Tipo de evento' : 'Event type'}
                        </Label>
                        <Input
                          id="inquiry-event-type"
                          value={inquiryData.eventType}
                          onChange={(e) => setInquiryData({ ...inquiryData, eventType: e.target.value })}
                          placeholder={language === 'es' ? 'Cumpleaños, aniversario, etc.' : 'Birthday, anniversary, etc.'}
                        />
                      </div>

                      <div>
                        <Label htmlFor="inquiry-date">
                          {language === 'es' ? 'Fecha preferida' : 'Preferred date'}
                        </Label>
                        <Input
                          id="inquiry-date"
                          type="date"
                          value={inquiryData.date}
                          onChange={(e) => setInquiryData({ ...inquiryData, date: e.target.value })}
                        />
                      </div>

                      <div>
                        <Label htmlFor="inquiry-message">
                          {language === 'es' ? 'Mensaje' : 'Message'}
                        </Label>
                        <Textarea
                          id="inquiry-message"
                          value={inquiryData.message}
                          onChange={(e) => setInquiryData({ ...inquiryData, message: e.target.value })}
                          placeholder={
                            language === 'es'
                              ? 'Cuéntanos más sobre tu evento...'
                              : 'Tell us more about your event...'
                          }
                          className="min-h-[100px]"
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90 text-sm md:text-base py-2 md:py-3"
                        title={language === 'es' ? 'Comprobar disponibilidad' : 'Check availability'}
                      >
                        {language === 'es' ? 'Comprobar disponibilidad' : 'Check availability'}
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Events CTA */}
        <div
          className={`text-center transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 md:px-6 py-2 md:py-3 mb-4">
            <Heart className="w-4 h-4 md:w-5 md:h-5 text-primary" />
            <span className="text-primary text-sm md:text-base">
              {language === 'es' ? 'Próximos eventos especiales' : 'Upcoming special events'}
            </span>
          </div>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
            {language === 'es'
              ? 'Síguenos en Instagram @apricus.gastrobar para estar al día de nuestros eventos especiales y menús de temporada.'
              : 'Follow us on Instagram @apricus.gastrobar to stay updated on our special events and seasonal menus.'}
          </p>
        </div>

        {/* Image Modal */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-2 md:p-4 animate-fade-up"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setSelectedImage(null);
              }
            }}
          >
            <div className="relative w-full h-full max-w-4xl max-h-[95vh]">
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 md:top-8 right-6 md:right-8 z-50 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-200 shadow-2xl border-2 border-white/20 hover:border-white/40"
                style={{ zIndex: 9999 }}
              >
                <X size={24} className="md:w-7 md:h-7" />
              </button>

              {/* Image Display */}
              <div className="flex items-center justify-center h-full p-4">
                <div className="relative max-w-4xl max-h-[80vh] w-full">
                  <img 
                    src={selectedImage.src} 
                    alt={selectedImage.alt}
                    className="w-full h-auto max-h-[70vh] object-cover object-center rounded-lg shadow-2xl"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent text-white p-4 rounded-b-lg">
                    <h3 className="text-lg md:text-2xl font-semibold">{selectedImage.title}</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Events;