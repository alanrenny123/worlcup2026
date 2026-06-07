
import { Hero } from '@/components/sections/Hero';
import { Countdown } from '@/components/sections/Countdown';
import { Fixtures } from '@/components/sections/Fixtures';
import { Groups } from '@/components/sections/Groups';
import { FanCheer } from '@/components/sections/FanCheer';
import { Timeline } from '@/components/sections/Timeline';
import { MatchStoryteller } from '@/components/sections/MatchStoryteller';
import { StadiumOdyssey } from '@/components/sections/StadiumOdyssey';
import { Globe, Heart, Shield } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const trophyCelebrationImage = PlaceHolderImages.find(img => img.id === 'wc-celebration-bg');

  return (
    <main className="min-h-screen">
      <Hero />
      
      {/* World Cup Trophy Celebration & Countdown */}
      <section id="countdown" className="relative py-24 bg-worldcup-royal">
        <div className="absolute inset-0 z-0 overflow-hidden">
          {trophyCelebrationImage && (
            <Image 
              src={trophyCelebrationImage.imageUrl} 
              alt="World Cup 2026 Trophy Celebration" 
              fill 
              className="object-cover opacity-30 saturate-150"
              data-ai-hint="worldcup trophy"
            />
          )}
          <div className="absolute inset-0 bg-worldcup-royal/40 backdrop-blur-[2px]" />
        </div>
        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-black font-headline text-white mb-4 uppercase tracking-tighter italic">World Cup Kickoff Countdown</h2>
            <div className="w-24 h-1 bg-worldcup-gold mx-auto rounded-full" />
          </div>
          <Countdown />
        </div>
      </section>

      <Fixtures />
      
      <Groups />

      {/* AI Match Narrative Generator */}
      <MatchStoryteller />

      <FanCheer />

      <Timeline />

      {/* Host Cities Carousel - Moved below Timeline */}
      <StadiumOdyssey />

      {/* Narrative Section - Moved to last */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-worldcup-sky/10 flex items-center justify-center text-worldcup-sky">
              <Globe className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold font-headline text-slate-900">Global Unity</h3>
            <p className="text-slate-500 font-body">Bridging borders through the passion of a single ball.</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-worldcup-coral/10 flex items-center justify-center text-worldcup-coral">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold font-headline text-slate-900">Unmatched Passion</h3>
            <p className="text-slate-500 font-body">Billions of voices, one collective roar across continents.</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-worldcup-emerald/10 flex items-center justify-center text-worldcup-emerald">
              <Shield className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold font-headline text-slate-900">Sporting Excellence</h3>
            <p className="text-slate-500 font-body">The pinnacle of footballing achievement for every athlete.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 space-y-6">
              <h2 className="text-3xl font-black font-headline text-worldcup-gold">GlobalGoal 26</h2>
              <p className="text-slate-400 max-w-md font-body text-lg leading-relaxed">
                Celebrating the beautiful game in its most grand stage. 
                Experience the 2026 FIFA World Cup like never before with real-time fixtures and immersive storytelling.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold uppercase tracking-wider text-sm text-slate-500">Quick Links</h4>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#fixtures" className="hover:text-worldcup-gold transition-colors">Fixtures</a></li>
                <li><a href="#groups" className="hover:text-worldcup-gold transition-colors">Standings</a></li>
                <li><a href="#" className="hover:text-worldcup-gold transition-colors">Tickets</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold uppercase tracking-wider text-sm text-slate-500">Community</h4>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#" className="hover:text-worldcup-gold transition-colors">Fan Zone</a></li>
                <li><a href="#" className="hover:text-worldcup-gold transition-colors">Merchandise</a></li>
                <li><a href="#" className="hover:text-worldcup-gold transition-colors">Newsletter</a></li>
                <li><a href="#" className="hover:text-worldcup-gold transition-colors">Sustainability</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
            <p>© 2026 GlobalGoal. One World. One Game. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
