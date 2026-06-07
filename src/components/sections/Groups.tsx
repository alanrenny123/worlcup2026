
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, ChevronRight } from 'lucide-react';

const GROUPS = [
  { name: 'A', teams: [
    { name: 'USA', flag: '🇺🇸' },
    { name: 'Japan', flag: '🇯🇵' },
    { name: 'Algeria', flag: '🇩🇿' },
    { name: 'Sweden', flag: '🇸🇪' }
  ]},
  { name: 'B', teams: [
    { name: 'Mexico', flag: '🇲🇽' },
    { name: 'Croatia', flag: '🇭🇷' },
    { name: 'Saudi Arabia', flag: '🇸🇦' },
    { name: 'Ghana', flag: '🇬🇭' }
  ]},
  { name: 'C', teams: [
    { name: 'Canada', flag: '🇨🇦' },
    { name: 'South Korea', flag: '🇰🇷' },
    { name: 'Norway', flag: '🇳🇴' },
    { name: 'New Zealand', flag: '🇳🇿' }
  ]},
  { name: 'D', teams: [
    { name: 'Netherlands', flag: '🇳🇱' },
    { name: 'Colombia', flag: '🇨🇴' },
    { name: 'Panama', flag: '🇵🇦' },
    { name: 'Jordan', flag: '🇯🇴' }
  ]},
  { name: 'E', teams: [
    { name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
    { name: 'Australia', flag: '🇦🇺' },
    { name: 'Paraguay', flag: '🇵🇾' },
    { name: 'D. R. Congo', flag: '🇨🇩' }
  ]},
  { name: 'F', teams: [
    { name: 'Germany', flag: '🇩🇪' },
    { name: 'Uruguay', flag: '🇺🇾' },
    { name: 'Tunisia', flag: '🇹🇳' },
    { name: 'Indonesia', flag: '🇮🇩' }
  ]},
  { name: 'G', teams: [
    { name: 'Argentina', flag: '🇦🇷' },
    { name: 'Morocco', flag: '🇲🇦' },
    { name: 'Scotland', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' },
    { name: 'Curacao', flag: '🇨🇼' }
  ]},
  { name: 'H', teams: [
    { name: 'Portugal', flag: '🇵🇹' },
    { name: 'Ecuador', flag: '🇪🇨' },
    { name: 'South Africa', flag: '🇿🇦' },
    { name: 'Turkey', flag: '🇹🇷' }
  ]},
  { name: 'I', teams: [
    { name: 'Spain', flag: '🇪🇸' },
    { name: 'Senegal', flag: '🇸🇳' },
    { name: 'Qatar', flag: '🇶🇦' },
    { name: 'Denmark', flag: '🇩🇰' }
  ]},
  { name: 'J', teams: [
    { name: 'Belgium', flag: '🇧🇪' },
    { name: 'Austria', flag: '🇦🇹' },
    { name: 'Ivory Coast', flag: '🇨🇮' },
    { name: 'Haiti', flag: '🇭🇹' }
  ]},
  { name: 'K', teams: [
    { name: 'Brazil', flag: '🇧🇷' },
    { name: 'Iran', flag: '🇮🇷' },
    { name: 'Egypt', flag: '🇪🇬' },
    { name: 'Italy', flag: '🇮🇹' }
  ]},
  { name: 'L', teams: [
    { name: 'France', flag: '🇫🇷' },
    { name: 'Switzerland', flag: '🇨🇭' },
    { name: 'Uzbekistan', flag: '🇺🇿' },
    { name: 'Cape Verde', flag: '🇨🇻' }
  ]},
];

export function Groups() {
  return (
    <section id="groups" className="py-24 bg-[#FAF9F7]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-worldcup-emerald font-bold uppercase tracking-wider mb-4">
            <Shield className="w-5 h-5" />
            <span>Tournament Structure</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black font-headline text-slate-900 mb-6">Groups & Teams</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-body">
            12 Groups of 4. The journey to the final begins here. Explore the seeding and potential matchups.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GROUPS.map((group) => (
            <Card key={group.name} className="border-none shadow-lg rounded-3xl overflow-hidden hover:shadow-2xl transition-all group">
              <CardHeader className="bg-worldcup-gold p-6 text-white text-center">
                <CardTitle className="text-2xl font-black font-headline">Group {group.name}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                  {group.teams.map((team, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 px-6 hover:bg-slate-50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-6 rounded-sm bg-slate-100 flex items-center justify-center text-xl overflow-hidden border border-slate-200">
                          {team.flag}
                        </div>
                        <span className="font-bold text-slate-700">{team.name}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-200 group-hover:text-worldcup-gold transition-colors" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-3xl bg-worldcup-royal text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2">
            <h3 className="text-2xl font-black font-headline">Expanded 48-Team Format</h3>
            <p className="text-worldcup-sky/80 font-body">First time in history, featuring 104 matches across 39 days.</p>
          </div>
          <Button variant="secondary" className="rounded-full px-8 h-12 font-bold shadow-xl">
            Learn More About Format
          </Button>
        </div>
      </div>
    </section>
  );
}
