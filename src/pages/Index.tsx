import React, { lazy, Suspense } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import LazyWrapper from '@/components/LazyWrapper';

// Lazy load heavy components
const MenuHighlights = lazy(() => import('@/components/MenuHighlights'));
const Gallery = lazy(() => import('@/components/Gallery'));
const Videos = lazy(() => import('@/components/Videos'));
const Booking = lazy(() => import('@/components/Booking'));
const Events = lazy(() => import('@/components/Events'));
const Contact = lazy(() => import('@/components/Contact'));
const Footer = lazy(() => import('@/components/Footer'));

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <About />
        <LazyWrapper>
          <MenuHighlights />
        </LazyWrapper>
        <LazyWrapper>
          <Gallery />
        </LazyWrapper>
        <LazyWrapper>
          <Videos />
        </LazyWrapper>
        <LazyWrapper>
          <Booking />
        </LazyWrapper>
        <LazyWrapper>
          <Events />
        </LazyWrapper>
        <LazyWrapper>
          <Contact />
        </LazyWrapper>
      </main>
      <LazyWrapper>
        <Footer />
      </LazyWrapper>
    </div>
  );
};

export default Index;
