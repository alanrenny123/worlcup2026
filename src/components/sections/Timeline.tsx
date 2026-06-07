
"use client";

import React from 'react';
import { CheckCircle2, Trophy, Flag, Plane, Star, Globe } from 'lucide-react';

const JOURNEY_STEPS = [
  { stage: 'Qualifiers', desc: 'Six confederations battle for a spot in history.', icon: Globe, status: 'complete' },
  { stage: 'Group Stage Draw', desc: 'Nations learn their fate in December 2025.', icon: Flag, status: 'upcoming' },
  { stage: 'Opening Ceremony', desc: 'A global celebration at Estadio Azteca.', icon: Star, status: 'upcoming' },
  { stage: 'Knockout Phase', desc: 'The sudden-death drama begins.', icon: Plane, status: 'upcoming' },
  { stage: 'The Grand Final', desc: 'MetLife Stadium crowns a champion.', icon: Trophy, status: 'upcoming' },
];

export function Timeline() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black font-headline text-slate-900 mb-4">World Cup Journey</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-body">
            Follow the path from the initial qualifying rounds to the historic lifting of the trophy in New York/New Jersey.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-slate-100 hidden md:block" />

          <div className="space-y-12 relative">
            {JOURNEY_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div key={index} className={`flex flex-col md:flex-row items-center gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  <div className="flex-1 w-full text-center md:text-left space-y-2">
                    <div className={`md:flex ${isEven ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-sm p-6 rounded-3xl bg-[#FAF9F7] shadow-sm border border-slate-100 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                        <h3 className="text-2xl font-black font-headline text-slate-900">{step.stage}</h3>
                        <p className="text-slate-600 font-body mt-2">{step.desc}</p>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-worldcup-gold text-white shadow-xl">
                    <Icon className="w-8 h-8" />
                    {step.status === 'complete' && (
                      <div className="absolute -top-1 -right-1 bg-green-500 rounded-full border-2 border-white">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
