import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import restaurantVideo1 from '@/assets/restaurant-video1.mp4';
import restaurantVideo2 from '@/assets/restaurant-video2.mp4';

const Videos = () => {
  const { t, language } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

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

  const videos = [
    {
      id: 1,
      src: restaurantVideo1,
      title: language === 'es' ? 'Experiencia Apricus GastroBar' : 'Apricus GastroBar Experience',
      description: language === 'es' 
        ? 'Descubre la magia de nuestra terraza con vistas al Mediterráneo'
        : 'Discover the magic of our terrace with Mediterranean views',
      thumbnail: '/api/placeholder/600/400'
    },
    {
      id: 2,
      src: restaurantVideo2,
      title: language === 'es' ? 'Ambiente y Gastronomía' : 'Atmosphere & Gastronomy',
      description: language === 'es'
        ? 'Sumérgete en nuestro ambiente único y sabores excepcionales'
        : 'Immerse yourself in our unique atmosphere and exceptional flavors',
      thumbnail: '/api/placeholder/600/400'
    }
  ];

  const handleVideoClick = (videoId: number) => {
    setSelectedVideo(videoId);
    setIsPlaying(true);
  };

  const handlePlayPause = () => {
    if (selectedVideo !== null) {
      const video = videoRefs.current[selectedVideo - 1];
      if (video) {
        if (isPlaying) {
          video.pause();
        } else {
          video.play();
        }
        setIsPlaying(!isPlaying);
      }
    }
  };

  const handleMuteToggle = () => {
    if (selectedVideo !== null) {
      const video = videoRefs.current[selectedVideo - 1];
      if (video) {
        video.muted = !isMuted;
        setIsMuted(!isMuted);
      }
    }
  };

  const closeVideo = () => {
    if (selectedVideo !== null) {
      const video = videoRefs.current[selectedVideo - 1];
      if (video) {
        video.pause();
      }
    }
    setSelectedVideo(null);
    setIsPlaying(false);
  };

  return (
    <section ref={sectionRef} id="videos" className="py-20 bg-gradient-to-br from-background to-secondary/20 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-primary/20 to-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-accent/20 to-primary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced Header */}
        <div className={`text-center mb-12 md:mb-20 transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-playfair font-bold text-foreground mb-4 md:mb-6 leading-tight">
            {language === 'es' ? 'Videos' : 'Videos'}
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto mb-6 md:mb-8 leading-relaxed">
            {language === 'es' 
              ? 'Descubre la experiencia completa de Apricus GastroBar a través de nuestros videos exclusivos'
              : 'Discover the complete Apricus GastroBar experience through our exclusive videos'
            }
          </p>
          <div className="w-24 md:w-32 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full shadow-lg"></div>
        </div>

        {/* Enhanced Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 max-w-6xl mx-auto">
          {videos.map((video, index) => (
            <div
              key={video.id}
              className={`group cursor-pointer overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-background/50 to-secondary/30 border-2 border-primary/20 hover:border-primary/40 transition-all duration-1000 transform hover:scale-105 hover:shadow-2xl ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
              style={{ transitionDelay: `${200 + index * 200}ms` }}
              onClick={() => handleVideoClick(video.id)}
            >
              <div className="relative aspect-video bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl md:rounded-2xl overflow-hidden">
                <video
                  ref={(el) => (videoRefs.current[video.id - 1] = el)}
                  src={video.src}
                  className="w-full h-full object-cover"
                  muted={isMuted}
                  loop
                  playsInline
                />
                
                {/* Enhanced Play Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-center justify-center group-hover:bg-black/60 transition-all duration-500">
                  <div className="bg-gradient-to-r from-primary/20 to-accent/20 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-8 group-hover:scale-110 transition-transform duration-500 shadow-2xl border border-white/20">
                    <Play className="w-8 h-8 md:w-16 md:h-16 text-white ml-1 md:ml-2 drop-shadow-lg" />
                  </div>
                </div>

                {/* Enhanced Video Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 md:p-8 rounded-b-xl md:rounded-b-2xl">
                  <h3 className="text-white font-bold text-sm md:text-xl mb-2 md:mb-3 drop-shadow-lg">{video.title}</h3>
                  <p className="text-white/90 text-xs md:text-base leading-relaxed drop-shadow-md">{video.description}</p>
                  <div className="mt-2 md:mt-4 flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-primary rounded-full animate-pulse"></div>
                    <span className="text-white/80 text-xs md:text-sm font-medium">Click to play</span>
                  </div>
                </div>

                {/* Decorative corner elements */}
                <div className="absolute top-3 md:top-6 right-3 md:right-6 w-4 h-4 md:w-8 md:h-8 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-3 md:top-6 left-3 md:left-6 w-3 h-3 md:w-6 md:h-6 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Modal */}
        {selectedVideo !== null && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-up">
            <div className="relative max-w-4xl max-h-[90vh] w-full">
              {/* Close Button */}
              <button
                onClick={closeVideo}
                className="absolute -top-12 right-0 z-10 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Video Container */}
              <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
                <video
                  ref={(el) => (videoRefs.current[selectedVideo - 1] = el)}
                  src={videos[selectedVideo - 1].src}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted={isMuted}
                  loop
                  playsInline
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                />

                {/* Video Controls */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button
                      onClick={handlePlayPause}
                      size="sm"
                      variant="secondary"
                      className="bg-white/20 hover:bg-white/30 text-white border-0"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </Button>
                    
                    <Button
                      onClick={handleMuteToggle}
                      size="sm"
                      variant="secondary"
                      className="bg-white/20 hover:bg-white/30 text-white border-0"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </Button>
                  </div>

                  <div className="text-white/80 text-sm">
                    {videos[selectedVideo - 1].title}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className={`text-center mt-16 transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`} style={{ transitionDelay: '600ms' }}>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            {language === 'es'
              ? '¿Te gusta lo que ves? Ven a vivir la experiencia completa en Apricus GastroBar'
              : 'Like what you see? Come experience it in person at Apricus GastroBar'
            }
          </p>
          <Button 
            onClick={() => {
              const element = document.querySelector('#booking');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="btn-apricus"
          >
            {language === 'es' ? 'Reservar Mesa' : 'Book a Table'}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Videos;
