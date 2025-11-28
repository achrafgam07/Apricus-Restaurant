import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { X, Filter, Grid3X3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LazyImage from './LazyImage';
import foodCollage from '@/assets/food-collage.png';
import lambChops from '@/assets/lamb-chops.png';
import terraceView from '@/assets/terrace-view.png';
import elegantTableSetting from '@/assets/elegant-table-setting.png';
import sundayRoastPoster from '@/assets/sunday-roast-poster.png';
import valentinesMenu from '@/assets/valentines-menu.png';
// Import all gallery images
import view from '@/assets/view.jpeg';
import image00001 from '@/assets/image00001.jpeg';
import image00002 from '@/assets/image00002.jpeg';
import image00003 from '@/assets/image00003.jpeg';
import image00004 from '@/assets/image00004.jpeg';
import image00005 from '@/assets/image00005.jpeg';
import image00006 from '@/assets/image00006.jpeg';
import image00007 from '@/assets/image00007.jpeg';
import image00008 from '@/assets/image00008.jpeg';
import image00009 from '@/assets/image00009.jpeg';
import image00011 from '@/assets/image00011.jpeg';
import image00012 from '@/assets/image00012.jpeg';
import image00014 from '@/assets/image00014.jpeg';
import image00015 from '@/assets/image00015.jpeg';
import image00016 from '@/assets/image00016.jpeg';
import image00017 from '@/assets/image00017.jpeg';
import image00018 from '@/assets/image00018.jpeg';
import image00019 from '@/assets/image00019.jpeg';
import image00020 from '@/assets/image00020.jpeg';
import image00021 from '@/assets/image00021.jpeg';
import image00022 from '@/assets/image00022.jpeg';
import image00023 from '@/assets/image00023.jpeg';
import image00024 from '@/assets/image00024.jpeg';
import image00025 from '@/assets/image00025.jpeg';
import image00026 from '@/assets/image00026.jpeg';
import image00027 from '@/assets/image00027.jpeg';
import image00028 from '@/assets/image00028.jpeg';
import image00029 from '@/assets/image00029.jpeg';
import image00030 from '@/assets/image00030.jpeg';
import image00031 from '@/assets/image00031.jpeg';
import image00032 from '@/assets/image00032.jpeg';
import image00033 from '@/assets/image00033.jpeg';
import image00034 from '@/assets/image00034.jpeg';
import image00035 from '@/assets/image00035.jpeg';
import image00036 from '@/assets/image00036.jpeg';
import image00037 from '@/assets/image00037.jpeg';
import image00038 from '@/assets/image00038.jpeg';
import image00039 from '@/assets/image00039.jpeg';
import image00040 from '@/assets/image00040.jpeg';
import image00041 from '@/assets/image00041.jpeg';

const Gallery = () => {
  const { t, language } = useLanguage();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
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

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Performance optimization: Preload first 12 images
  useEffect(() => {
    const preloadImages = () => {
      const imagesToPreload = galleryImages.slice(0, 12);
      imagesToPreload.forEach((image) => {
        const img = new Image();
        img.src = image.src;
      });
    };
    
    preloadImages();
  }, []);

  const filters = [
    { key: 'all', label: language === 'es' ? 'Todo' : 'All' },
    { key: 'dishes', label: language === 'es' ? 'Platos' : 'Dishes' },
    { key: 'cocktails', label: language === 'es' ? 'Cócteles' : 'Cocktails' },
    { key: 'terrace', label: language === 'es' ? 'Terraza' : 'Terrace' }  ];

  const galleryImages = [
    // Dishes - Food items
    { id: 1, src: image00001, alt: 'Plato Principal 1', category: 'dishes', title: language === 'es' ? 'Plato Principal 1' : 'Main Dish 1' },
    { id: 2, src: image00002, alt: 'Plato Principal 2', category: 'dishes', title: language === 'es' ? 'Plato Principal 2' : 'Main Dish 2' },
    { id: 3, src: image00020, alt: 'Plato Principal 3', category: 'dishes', title: language === 'es' ? 'Plato Principal 3' : 'Main Dish 3' },
    { id: 4, src: image00004, alt: 'Plato Principal 4', category: 'dishes', title: language === 'es' ? 'Plato Principal 4' : 'Main Dish 4' },
    { id: 5, src: image00005, alt: 'Plato Principal 5', category: 'dishes', title: language === 'es' ? 'Plato Principal 5' : 'Main Dish 5' },
    { id: 6, src: image00006, alt: 'Plato Principal 6', category: 'dishes', title: language === 'es' ? 'Plato Principal 6' : 'Main Dish 6' },
    { id: 7, src: image00025, alt: 'Plato Principal 7', category: 'dishes', title: language === 'es' ? 'Plato Principal 7' : 'Main Dish 7' },
    { id: 8, src: image00035, alt: 'Plato Principal 8', category: 'dishes', title: language === 'es' ? 'Plato Principal 8' : 'Main Dish 8' },
    { id: 9, src: image00009, alt: 'Plato Principal 9', category: 'dishes', title: language === 'es' ? 'Plato Principal 9' : 'Main Dish 9' },
    { id: 10, src: image00037, alt: 'Plato Principal 10', category: 'dishes', title: language === 'es' ? 'Plato Principal 10' : 'Main Dish 10' },
    { id: 11, src: image00014, alt: 'Plato Principal 11', category: 'dishes', title: language === 'es' ? 'Plato Principal 11' : 'Main Dish 11' },
    { id: 12, src: image00015, alt: 'Risotto de Mariscos', category: 'dishes', title: language === 'es' ? 'Risotto de Mariscos' : 'Seafood Risotto' },
    { id: 13, src: image00016, alt: 'Calamar a la Plancha', category: 'dishes', title: language === 'es' ? 'Calamar a la Plancha' : 'Grilled Squid' },
    { id: 14, src: image00017, alt: 'Paella Valenciana', category: 'dishes', title: language === 'es' ? 'Paella Valenciana' : 'Valencian Paella' },
    { id: 15, src: image00018, alt: 'Plato Principal 15', category: 'dishes', title: language === 'es' ? 'Plato Principal 15' : 'Main Dish 15' },
    { id: 16, src: image00019, alt: 'Tarta de Chocolate', category: 'dishes', title: language === 'es' ? 'Tarta de Chocolate' : 'Chocolate Cake' },
    { id: 17, src: image00020, alt: 'Helado Artesanal', category: 'dishes', title: language === 'es' ? 'Helado Artesanal' : 'Artisanal Ice Cream' },
    { id: 18, src: image00021, alt: 'Plato Principal 18', category: 'dishes', title: language === 'es' ? 'Plato Principal 18' : 'Main Dish 18' },
    { id: 19, src: image00022, alt: 'Plato Principal 19', category: 'dishes', title: language === 'es' ? 'Plato Principal 19' : 'Main Dish 19' },
    { id: 20, src: image00023, alt: 'Plato Principal 20', category: 'dishes', title: language === 'es' ? 'Plato Principal 20' : 'Main Dish 20' },
    { id: 21, src: image00024, alt: 'Plato Principal 21', category: 'dishes', title: language === 'es' ? 'Plato Principal 21' : 'Main Dish 21' },
    { id: 22, src: image00025, alt: 'Plato Principal 22', category: 'dishes', title: language === 'es' ? 'Plato Principal 22' : 'Main Dish 22' },
    { id: 23, src: image00026, alt: 'Plato Principal 23', category: 'dishes', title: language === 'es' ? 'Plato Principal 23' : 'Main Dish 23' },
    { id: 24, src: image00027, alt: 'Plato Principal 24', category: 'dishes', title: language === 'es' ? 'Plato Principal 24' : 'Main Dish 24' },
    { id: 25, src: image00028, alt: 'Plato Principal 25', category: 'dishes', title: language === 'es' ? 'Plato Principal 25' : 'Main Dish 25' },
    { id: 26, src: image00029, alt: 'Plato Principal 26', category: 'dishes', title: language === 'es' ? 'Plato Principal 26' : 'Main Dish 26' },
    { id: 27, src: image00030, alt: 'Plato Principal 27', category: 'dishes', title: language === 'es' ? 'Plato Principal 27' : 'Main Dish 27' },
    { id: 28, src: image00031, alt: 'Plato Principal 28', category: 'dishes', title: language === 'es' ? 'Plato Principal 28' : 'Main Dish 28' },
    { id: 29, src: image00032, alt: 'Plato Principal 29', category: 'dishes', title: language === 'es' ? 'Plato Principal 29' : 'Main Dish 29' },
    { id: 30, src: image00033, alt: 'Plato Principal 30', category: 'dishes', title: language === 'es' ? 'Plato Principal 30' : 'Main Dish 30' },
    { id: 31, src: image00034, alt: 'Plato Principal 31', category: 'dishes', title: language === 'es' ? 'Plato Principal 31' : 'Main Dish 31' },
    { id: 32, src: image00035, alt: 'Plato Principal 32', category: 'dishes', title: language === 'es' ? 'Plato Principal 32' : 'Main Dish 32' },
    
    // Cocktails - Drinks
    { id: 33, src: image00036, alt: 'Margarita Clásica', category: 'cocktails', title: language === 'es' ? 'Margarita Clásica' : 'Classic Margarita' },
    { id: 34, src: image00040, alt: 'Cosmopolitan', category: 'cocktails', title: language === 'es' ? 'Cosmopolitan' : 'Cosmopolitan' },
    { id: 35, src: image00041, alt: 'Old Fashioned', category: 'cocktails', title: language === 'es' ? 'Old Fashioned' : 'Old Fashioned' },
    { id: 36, src: image00007, alt: 'Cóctel Premium', category: 'cocktails', title: language === 'es' ? 'Cóctel Premium' : 'Premium Cocktail' },
    { id: 37, src: image00008, alt: 'Bebida Artesanal', category: 'cocktails', title: language === 'es' ? 'Bebida Artesanal' : 'Artisanal Drink' },
    { id: 38, src: image00011, alt: 'Cóctel Especial', category: 'cocktails', title: language === 'es' ? 'Cóctel Especial' : 'Special Cocktail' },

    // Terrace & Ambiance - Views and atmosphere
    { id: 39, src: view, alt: 'Vista del Puerto', category: 'terrace', title: language === 'es' ? 'Vista del Puerto' : 'Port View' },
    { id: 40, src: elegantTableSetting, alt: 'Atardecer en la Terraza', category: 'terrace', title: language === 'es' ? 'Atardecer en la Terraza' : 'Sunset on Terrace' },
    { id: 41, src: terraceView, alt: 'Vista de la Terraza', category: 'terrace', title: language === 'es' ? 'Vista de la Terraza' : 'Terrace View' },
  ];

  const filteredImages = selectedFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedFilter);

  return (
    <section ref={sectionRef} id="gallery" className="py-20 bg-gradient-warm relative overflow-hidden">
      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            "name": language === 'es' ? 'Galería de Apricus GastroBar' : 'Apricus GastroBar Gallery',
            "description": language === 'es' 
              ? 'Galería de imágenes de Apricus GastroBar en Puerto Banús, Marbella. Platos mediterráneos, cócteles premium y terraza con vistas al mar'
              : 'Image gallery of Apricus GastroBar in Puerto Banús, Marbella. Mediterranean dishes, premium cocktails and terrace with sea views',
            "url": "https://apricus-gastrobar.com/#gallery",
            "mainEntity": {
              "@type": "Restaurant",
              "name": "Apricus GastroBar",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Marbella",
                "addressRegion": "Málaga",
                "addressCountry": "Spain"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "36.4848",
                "longitude": "-4.9517"
              }
            },
            "associatedMedia": galleryImages.slice(0, 12).map((image, index) => ({
              "@type": "ImageObject",
              "contentUrl": image.src,
              "name": image.title,
              "description": `${image.title} - Apricus GastroBar Puerto Banús Marbella`,
              "thumbnailUrl": image.src,
              "keywords": language === 'es' 
                ? ['restaurante', 'marbella', 'puerto banús', 'gastronomía', 'mediterráneo', 'cócteles', 'terraza', 'vista al mar']
                : ['restaurant', 'marbella', 'puerto banus', 'gastronomy', 'mediterranean', 'cocktails', 'terrace', 'sea view']
            }))
          })
        }}
      />
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-accent/20 to-primary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced Header */}
        <div className={`text-center mb-12 md:mb-16 transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-playfair font-bold text-foreground mb-4 md:mb-6 leading-tight">
            {language === 'es' ? 'Galería de Apricus GastroBar' : 'Apricus GastroBar Gallery'}
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed">
            {language === 'es' 
              ? 'Descubre la experiencia visual de Apricus GastroBar en Puerto Banús, Marbella. Platos mediterráneos, cócteles premium y terraza con vistas al mar'
              : 'Discover the visual experience of Apricus GastroBar in Puerto Banús, Marbella. Mediterranean dishes, premium cocktails and terrace with sea views'
            }
          </p>
          <div className="w-24 md:w-32 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full shadow-lg"></div>
        </div>

        {/* Enhanced Filter Buttons */}
        <div className={`flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 mb-8 sm:mb-12 md:mb-16 transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`} style={{ transitionDelay: '200ms' }}>
          {filters.map((filter) => (
            <Button
              key={filter.key}
              onClick={() => setSelectedFilter(filter.key)}
              variant={selectedFilter === filter.key ? 'default' : 'outline'}
              size="sm"
              className={`px-3 sm:px-4 md:px-8 py-2 sm:py-3 md:py-4 rounded-xl sm:rounded-2xl transition-all duration-500 text-xs sm:text-sm md:text-sm font-semibold shadow-lg hover:shadow-xl touch-manipulation ${
                selectedFilter === filter.key 
                  ? 'bg-gradient-to-r from-primary to-accent text-white scale-105 shadow-2xl' 
                  : 'hover:scale-105 active:scale-95 border-2 border-primary/30 hover:border-primary bg-white/80 hover:bg-primary/10'
              }`}
            >
              {filter.label}
            </Button>
          ))}
        </div>

        {/* Enhanced Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-3 md:gap-4 lg:gap-6">
          {filteredImages.slice(0, 12).map((image, index) => (
            <div
              key={image.id}
              className={`group cursor-pointer overflow-hidden rounded-xl sm:rounded-2xl md:rounded-3xl bg-gradient-to-br from-background/50 to-secondary/30 border-2 border-primary/20 hover:border-primary/40 transition-all duration-1000 transform hover:scale-105 hover:shadow-2xl ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
              onClick={() => setSelectedImage(image)}
            >
              <div className="relative overflow-hidden rounded-lg sm:rounded-xl md:rounded-2xl">
                <LazyImage 
                  src={image.src} 
                  alt={`${image.alt} - Apricus GastroBar ${language === 'es' ? 'Puerto Banús Marbella' : 'Puerto Banús Marbella'}`}
                  className="w-full h-32 md:h-40 lg:h-56 object-cover object-center group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Decorative corner element */}
                <div className="absolute top-1 sm:top-2 md:top-4 right-1 sm:right-2 md:right-4 w-3 h-3 sm:w-4 sm:h-4 md:w-6 md:h-6 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Show All Images Button */}
        {filteredImages.length > 12 && (
          <div className={`text-center mt-8 md:mt-12 transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`} style={{ transitionDelay: '600ms' }}>
            <Button 
              onClick={() => setSelectedImage({ showAll: true })}
              className="group relative overflow-hidden bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white px-6 md:px-8 py-3 md:py-4 rounded-2xl font-semibold text-sm md:text-lg shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105"
            >
              <span className="relative z-10 flex items-center space-x-2 md:space-x-3">
                <span>{language === 'es' ? `Ver todas las imágenes (${filteredImages.length})` : `View all images (${filteredImages.length})`}</span>
                <Grid3X3 className="w-4 h-4 md:w-5 md:h-5 group-hover:rotate-12 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </Button>
          </div>
        )}

        {/* Lightbox Modal */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 animate-fade-up touch-manipulation"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setSelectedImage(null);
              }
            }}
          >
            <div className="relative w-full h-full max-w-6xl max-h-[95vh]">
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 sm:top-6 md:top-8 right-4 sm:right-6 md:right-8 z-50 bg-black/50 hover:bg-black/70 active:bg-black/80 text-white p-2 sm:p-3 rounded-full transition-all duration-200 shadow-2xl border-2 border-white/20 hover:border-white/40 active:scale-95 touch-manipulation"
                style={{ zIndex: 9999 }}
                aria-label={language === 'es' ? 'Cerrar galería' : 'Close gallery'}
              >
                <X size={20} className="sm:w-6 sm:h-6 md:w-7 md:h-7" />
              </button>

                      {/* Single Image View */}
                      {selectedImage.src && (
                        <div className="flex items-center justify-center h-full p-2 sm:p-4">
                          <div className="relative max-w-4xl max-h-[85vh] sm:max-h-[80vh] w-full">
                            <LazyImage 
                              src={selectedImage.src} 
                              alt={`${selectedImage.alt} - Apricus GastroBar ${language === 'es' ? 'Puerto Banús Marbella' : 'Puerto Banús Marbella'}`}
                              className="w-full h-auto max-h-[75vh] sm:max-h-[70vh] object-cover object-center rounded-lg shadow-2xl"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent text-white p-3 sm:p-4 rounded-b-lg">
                              <p className="text-xs sm:text-sm text-white/80">
                                {language === 'es' ? 'Apricus GastroBar - Puerto Banús, Marbella' : 'Apricus GastroBar - Puerto Banús, Marbella'}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

              {/* Full Gallery Modal */}
              {selectedImage.showAll && (
                <div className="h-full overflow-y-auto touch-manipulation">
                  <div className="p-2 sm:p-4">
                    <h3 className="text-white text-base sm:text-lg md:text-2xl font-semibold mb-3 sm:mb-4 text-center">
                      {language === 'es' ? `Galería Completa (${filteredImages.length} imágenes)` : `Full Gallery (${filteredImages.length} images)`}
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-3 md:gap-4">
                      {filteredImages.map((image) => (
                        <div
                          key={image.id}
                          className="cursor-pointer group touch-manipulation active:scale-95 transition-transform duration-200"
                          onClick={() => setSelectedImage(image)}
                        >
                          <div className="relative overflow-hidden rounded-lg sm:rounded-xl">
                            <LazyImage 
                              src={image.src} 
                              alt={`${image.alt} - Apricus GastroBar ${language === 'es' ? 'Puerto Banús Marbella' : 'Puerto Banús Marbella'}`}
                              className="w-full h-16 sm:h-20 md:h-24 lg:h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                            {/* Touch indicator for mobile */}
                            <div className="absolute top-1 right-1 w-2 h-2 bg-white/60 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;