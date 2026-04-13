'use client';

import { useEffect, useState, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { useParallax } from '@/hooks/use-parallax';
import { useI18n } from '@/lib/i18n';

export default function HeroSection() {
  const { t } = useI18n();
  const offset = useParallax(0.3);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [heroOpacity, setHeroOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowH = window.innerHeight;
      const progress = Math.min(scrollY / windowH, 1);
      setHeroOpacity(1 - progress * 1.2);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${offset}px)` }}
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-violet/5 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full bg-violet/3 blur-[100px]" />
      </div>

      <div
        className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12"
        style={{ opacity: Math.max(heroOpacity, 0) }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen py-24 lg:py-0">
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <div className="mb-10">
              <Image
                src="/milogo.png"
                alt="Brigitte Logo"
                width={320}
                height={128}
                className="brightness-0 invert"
                priority
              />
            </div>

            <p className="text-base sm:text-lg text-muted-foreground max-w-lg mb-10 font-body leading-relaxed">
              {t('hero.subtitle')}
            </p>

            <div>
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 bg-violet hover:bg-violet-light text-white rounded-full font-body text-sm tracking-wide transition-all duration-300 violet-glow hover:scale-105"
              >
                {t('hero.cta.contact')}
              </button>
            </div>
          </div>

          <div className="relative flex items-center justify-center order-1 lg:order-2">
            <div className="relative w-full max-w-md lg:max-w-lg xl:max-w-xl mx-auto">
              <div className="absolute -inset-4 bg-gradient-to-br from-violet/20 via-transparent to-violet/10 rounded-2xl blur-2xl" />
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-violet/10 blur-3xl animate-float" />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-violet/15 blur-2xl animate-float" style={{ animationDelay: '3s' }} />

              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-card aspect-[3/4]">
                <img
                  src="https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Brigitte - Creative Social Media Manager"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-violet/5 to-transparent" />
              </div>

              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-violet/40 rounded-tl-lg" />
              <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-violet/40 rounded-tr-lg" />
              <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-violet/40 rounded-bl-lg" />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-violet/40 rounded-br-lg" />
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-violet transition-colors duration-300"
      >
        <ChevronDown className="w-6 h-6 animate-bounce" />
      </button>
    </section>
  );
}
