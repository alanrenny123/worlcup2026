
"use client";

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Globe, ChevronDown } from 'lucide-react';

export function Hero() {
  const heroBg = PlaceHolderImages.find(img => img.id === 'football-hero-bg');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 py-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {heroBg && (
          <Image
            src={heroBg.imageUrl}
            alt={heroBg.description}
            fill
            priority
            className="object-cover opacity-60 scale-105"
            data-ai-hint="football stadium"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center space-y-12">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-worldcup-gold/20 border border-worldcup-gold/30 text-worldcup-gold font-bold uppercase tracking-widest text-sm backdrop-blur-sm mx-auto">
            <Globe className="w-4 h-4" />
            <span>FIFA World Cup 2026</span>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-black font-headline text-white leading-tight tracking-tighter italic drop-shadow-2xl">
            ONE WORLD.<br />
            <span className="text-worldcup-gold">ONE GAME.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-200 max-w-2xl mx-auto leading-relaxed font-body drop-shadow-md">
            The beautiful game returns to its grandest stage. Witness 48 nations competing for glory across North America.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6 justify-center">
          <Button 
            size="lg" 
            onClick={() => scrollToSection('fixtures')}
            className="bg-worldcup-gold hover:bg-worldcup-gold/90 text-white rounded-full px-10 py-8 text-xl font-bold shadow-2xl hover:shadow-worldcup-gold/20 transition-all transform hover:-translate-y-1"
          >
            Explore Fixtures
          </Button>
          <Button 
            size="lg" 
            onClick={() => scrollToSection('groups')}
            className="bg-worldcup-gold hover:bg-worldcup-gold/90 text-white rounded-full px-10 py-8 text-xl font-bold shadow-2xl hover:shadow-worldcup-gold/20 transition-all transform hover:-translate-y-1"
          >
            Teams & Groups
          </Button>
        </div>

        {/* Stats Summary */}
        <div className="flex items-center gap-12 pt-12 justify-center">
          <div className="flex flex-col items-center">
            <span className="text-3xl font-black text-white">48</span>
            <span className="text-xs uppercase tracking-widest text-worldcup-gold font-bold">Nations</span>
          </div>
          <div className="w-px h-12 bg-white/20" />
          <div className="flex flex-col items-center">
            <span className="text-3xl font-black text-white">16</span>
            <span className="text-xs uppercase tracking-widest text-worldcup-gold font-bold">Host Cities</span>
          </div>
          <div className="w-px h-12 bg-white/20" />
          <div className="flex flex-col items-center">
            <span className="text-3xl font-black text-white">104</span>
            <span className="text-xs uppercase tracking-widest text-worldcup-gold font-bold">Matches</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer opacity-50 hover:opacity-100 transition-opacity" onClick={() => scrollToSection('countdown')}>
        <ChevronDown className="w-10 h-10 text-white" />
      </div>
    </section>
  );
}
