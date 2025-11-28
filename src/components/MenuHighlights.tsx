import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Clock, Star, Download, Utensils, Wine, Coffee, Heart, Coffee as CoffeeIcon, Menu } from 'lucide-react';
import sundayRoastPoster from '@/assets/sunday-roast-poster.png';
import valentinesMenu from '@/assets/valentines-menu.png';
import foodCollage from '@/assets/food-collage.png';
import menuPdf from '@/assets/menu.pdf';
import fusionCuisineImage from '@/assets/image00001.jpeg';
import cocktailsImage from '@/assets/image00041.jpeg';
import dessertsImage from '@/assets/image00022.jpeg';
import coffeeImage from '@/assets/coffe.png';
import MenuViewer from './MenuViewer';
const MenuHighlights = () => {
  const { t, language } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
  const [showMenuViewer, setShowMenuViewer] = useState(false);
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

  // Smart menu features showcase
  const smartFeatures = [
    {
      icon: '🔍',
      title: language === 'es' ? 'Búsqueda Inteligente' : 'Smart Search',
      description: language === 'es' 
        ? 'Encuentra cualquier plato al instante'
        : 'Find any dish instantly'
    },
    {
      icon: '🏷️',
      title: language === 'es' ? 'Filtros Avanzados' : 'Advanced Filters',
      description: language === 'es'
        ? 'Vegetariano, sin gluten, picante...'
        : 'Vegetarian, gluten-free, spicy...'
    },
    {
      icon: '❤️',
      title: language === 'es' ? 'Favoritos' : 'Favorites',
      description: language === 'es'
        ? 'Guarda tus platos preferidos'
        : 'Save your favorite dishes'
    },
    {
      icon: '👨‍🍳',
      title: language === 'es' ? 'Recomendaciones' : 'Recommendations',
      description: language === 'es'
        ? 'Sugerencias del chef'
        : 'Chef\'s suggestions'
    }
  ];

  return (
    <section ref={sectionRef} id="menu" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-foreground mb-4">
            {t('menu.title')}
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Smart Menu Showcase */}
        <div className={`mb-16 md:mb-20 transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`} style={{ transitionDelay: '200ms' }}>
          
          {/* Main Smart Menu Card */}
          <div className="relative max-w-4xl mx-auto mb-12">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 border-2 border-primary/20 shadow-2xl">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-accent/30 to-primary/30 rounded-full blur-2xl"></div>
              </div>
              
              <div className="relative p-8 md:p-12">
                {/* Header */}
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-full mb-6 shadow-lg">
                    <Menu className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-playfair font-bold text-foreground mb-4">
                    {language === 'es' ? 'Menú Inteligente' : 'Smart Menu'}
                  </h3>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    {language === 'es' 
                      ? 'Descubre todos nuestros platos con búsqueda inteligente, filtros avanzados y recomendaciones del chef'
                      : 'Discover all our dishes with smart search, advanced filters and chef recommendations'
                    }
                  </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {smartFeatures.map((feature, index) => (
                    <div 
                      key={index}
                      className="text-center p-4 rounded-2xl bg-white/50 border border-white/30 hover:bg-white/80 transition-all duration-300"
                    >
                      <div className="text-3xl mb-3">{feature.icon}</div>
                      <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  ))}
                </div>

                {/* Main CTA Button */}
                <div className="text-center">
                  <div className="relative group inline-block">
                    {/* Glowing background effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                    
                    <Button 
                      onClick={() => setShowMenuViewer(true)}
                      className="relative group/btn overflow-hidden bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white px-12 md:px-16 py-6 md:py-8 rounded-2xl font-bold text-xl md:text-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-110 border-2 border-white/20"
                    >
                      <span className="relative z-10 flex items-center space-x-4">
                        <div className="relative">
                          <Menu className="w-6 h-6 md:w-8 md:h-8 group-hover/btn:rotate-12 transition-transform duration-300" />
                          <div className="absolute -top-1 -right-1 w-3 h-3 bg-white/60 rounded-full animate-ping"></div>
                        </div>
                        <div className="text-center">
                          <div className="font-bold">{language === 'es' ? 'Explorar Menú' : 'Explore Menu'}</div>
                          <div className="text-sm opacity-90 font-normal">
                            {language === 'es' ? 'Búsqueda, filtros y más' : 'Search, filters & more'}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Star className="w-5 h-5 md:w-6 md:h-6 animate-pulse" />
                          <span className="text-sm font-semibold">NEW</span>
                        </div>
                      </span>
                      
                      {/* Shimmer effect */}
                      <div className="absolute inset-0 -top-2 -left-2 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
                    </Button>
                    
                    {/* Floating badges */}
                    <div className="absolute -top-3 -right-3 bg-orange-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg animate-bounce">
                      {language === 'es' ? 'NUEVO' : 'NEW'}
                    </div>
                    <div className="absolute -bottom-3 -left-3 bg-green-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">
                      ✨ {language === 'es' ? 'INTELIGENTE' : 'SMART'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


      </div>

      {/* Fullscreen Image Modal */}
      {fullscreenImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setFullscreenImage(null)}
        >
          <div className="relative max-w-4xl max-h-full">
            <img 
              src={fullscreenImage} 
              alt="Fullscreen view"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setFullscreenImage(null)}
              className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Menu Viewer Modal */}
      <MenuViewer 
        isOpen={showMenuViewer} 
        onClose={() => setShowMenuViewer(false)} 
      />
    </section>
  );
};

export default MenuHighlights;