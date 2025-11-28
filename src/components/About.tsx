import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Award, MapPin, Wine } from 'lucide-react';
import terraceView from '@/assets/terrace-view.png';
import apricusLogo from '@/assets/apricus-logo.jpeg';

const About = () => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: Award,
      titleKey: 'about.quality',
      description: 'Premium ingredients, expert preparation'
    },
    {
      icon: Wine,
      titleKey: 'about.cocktails',
      description: 'Crafted by our expert mixologists'
    },
    {
      icon: MapPin,
      titleKey: 'about.location',
      description: 'Breathtaking Mediterranean views'
    }
  ];

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-gradient-seaside relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tl from-accent/30 to-primary/30 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className={`transition-all duration-1000 transform ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
          }`}>
            {/* Header with Enhanced Styling */}
            <div className="mb-6 md:mb-8">
              <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-playfair font-bold text-foreground mb-4 md:mb-6 leading-tight">
                {t('about.title')}
              </h2>
              <div className="w-20 md:w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full shadow-lg"></div>
            </div>
            
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground mb-8 md:mb-10 leading-relaxed" style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
              {t('about.content')}
            </p>

            {/* Enhanced Pull Quote */}
            <div className="relative mb-8 md:mb-10">
              <blockquote className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-playfair italic text-primary mb-4 md:mb-6 pl-4 md:pl-8 pr-2 md:pr-4 py-4 md:py-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl border-l-4 border-primary shadow-lg">
                "{t('hero.slogan')}"
              </blockquote>
              <div className="absolute -top-1 md:-top-2 -left-1 md:-left-2 w-6 h-6 md:w-8 md:h-8 bg-primary/20 rounded-full"></div>
              <div className="absolute -bottom-1 md:-bottom-2 -right-1 md:-right-2 w-4 h-4 md:w-6 md:h-6 bg-accent/20 rounded-full"></div>
            </div>

            {/* Enhanced Features */}
            <div className="space-y-4 md:space-y-6">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className={`group relative overflow-hidden rounded-2xl bg-gradient-to-r from-background/50 to-secondary/30 p-4 md:p-6 border border-primary/20 hover:border-primary/40 transition-all duration-700 transform ${
                    isVisible 
                      ? 'translate-x-0 opacity-100' 
                      : '-translate-x-4 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="flex items-center space-x-4 md:space-x-6">
                    <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg">
                      <feature.icon className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-lg md:text-xl font-semibold text-foreground mb-1 md:mb-2 group-hover:text-primary transition-colors duration-300">
                        {t(feature.titleKey)}
                      </h3>
                      <p className="text-sm md:text-base text-muted-foreground leading-relaxed" style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
                        {feature.description}
                      </p>
                    </div>
                  </div>
                  {/* Decorative element */}
                  <div className="absolute top-2 right-2 w-3 h-3 md:w-4 md:h-4 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full opacity-50"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced Image */}
          <div className={`transition-all duration-1000 transform ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
          }`}>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl transform rotate-2 md:rotate-3 group-hover:rotate-4 md:group-hover:rotate-6 transition-transform duration-700"></div>
              <img 
                src={terraceView} 
                alt="Apricus Gastrobar Terrace" 
                className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover rounded-3xl shadow-2xl group-hover:scale-105 transition-transform duration-700 border-2 md:border-4 border-white/20"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent rounded-3xl" />
              
              {/* Enhanced Floating Badge */}
              <div className="absolute top-4 md:top-8 right-4 md:right-8 bg-gradient-to-r from-primary to-accent text-white px-3 md:px-6 py-2 md:py-3 rounded-2xl text-xs md:text-sm font-semibold shadow-2xl animate-gentle-float border border-white/20">
                <div className="flex items-center space-x-1 md:space-x-2">
                  <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-white rounded-full animate-pulse"></div>
                  <span className="hidden sm:inline">Mediterranean Views</span>
                  <span className="sm:hidden">Views</span>
                </div>
              </div>

              {/* Additional decorative elements */}
              <div className="absolute bottom-4 md:bottom-8 left-4 md:left-8 w-12 h-12 md:w-16 md:h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-primary/20 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 md:w-4 md:h-4 bg-primary rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;