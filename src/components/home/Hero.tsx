import React, { useState, useEffect } from 'react';
import { useQuery } from "@tanstack/react-query";
import { getSiteContent, SiteContent } from "@/pages/api";
import { Users, UserCircle, SearchCode, Ship, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const portalIcons: Record<string, React.ReactNode> = {
  'Customer Portal': <Users className="w-5 h-5" />,
  'Partner Portal': <UserCircle className="w-5 h-5" />,
  'Tracking': <SearchCode className="w-5 h-5" />,
  'Sailing Schedule': <Ship className="w-5 h-5" />,
  'Online Quote': <Calendar className="w-5 h-5" />,
};

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const { data: siteContent } = useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: getSiteContent,
  });

  const slides = siteContent?.home?.heroSlider?.slides ?? [];
  const intervalMs = siteContent?.home?.heroSlider?.intervalMs ?? 5000;
  const portalItems = siteContent?.home?.portalLinks?.items ?? [];

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 300);
  }, []);

  useEffect(() => {
    if (slides.length === 0) return;
    const interval = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % slides.length);
    }, intervalMs);
    return () => clearInterval(interval);
  }, [slides.length, intervalMs]);

  return (
    <section className="relative min-h-screen overflow-hidden pt-10 md:pt-16">
      {/* BG Slider */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              activeSlide === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.src}
              alt={slide.text}
              className="w-full h-full object-cover object-center"
            />
          </div>
        ))}
        {/* Fallback when no images */}
        {slides.length === 0 && (
          <div className="absolute inset-0 bg-brand-navy" />
        )}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 z-[1]" />

      {/* Dots navigation */}
      {slides.length > 1 && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-[4] flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              className={`w-2 h-2 rounded-full transition-all ${i === activeSlide ? 'bg-white w-5' : 'bg-white/50'}`}
            />
          ))}
        </div>
      )}

      {/* Hero text */}
      <div className="absolute inset-0 flex items-center z-[2]">
        <div className="container mx-auto px-6">
          <h1
            className={`text-3xl md:text-5xl font-bold text-white max-w-2xl leading-tight transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {slides[activeSlide]?.text}
          </h1>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/80 to-transparent z-[2]" />

      {/* Portal Buttons */}
      <div className="absolute bottom-6 left-0 right-0 z-[3] px-4">
        <div className={`max-w-6xl mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {portalItems.map((link, i) => {
              const icon = portalIcons[link.title] ?? <Calendar className="w-5 h-5" />;
              const isExternal = !link.url.startsWith('/') && link.url !== '';
              const btn = (
                <button className="w-full h-16 bg-brand-navy text-white rounded-lg flex flex-col items-center justify-center gap-1 hover:scale-105 transition">
                  {icon}
                  <span className="text-sm font-medium">{link.title}</span>
                </button>
              );
              return (
                <div key={i} className="flex justify-center">
                  {link.url ? (
                    isExternal ? (
                      <a href={link.url} target="_blank" rel="noopener noreferrer" className="w-full">{btn}</a>
                    ) : (
                      <Link to={link.url} className="w-full">{btn}</Link>
                    )
                  ) : (
                    <div className="w-full">{btn}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
