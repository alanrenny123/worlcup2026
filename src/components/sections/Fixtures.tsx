
"use client";

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { MapPin, Clock, Trophy, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const DATES = [
  { day: 'Jun 12', full: 'Friday, June 12, 2026' },
  { day: 'Jun 13', full: 'Saturday, June 13, 2026' },
  { day: 'Jun 14', full: 'Sunday, June 14, 2026' },
  { day: 'Jun 15', full: 'Monday, June 15, 2026' },
  { day: 'Jun 16', full: 'Tuesday, June 16, 2026' },
  { day: 'Jun 17', full: 'Wednesday, June 17, 2026' },
  { day: 'Jun 18', full: 'Thursday, June 18, 2026' },
  { day: 'Jun 19', full: 'Friday, June 19, 2026' },
  { day: 'Jun 20', full: 'Saturday, June 20, 2026' },
  { day: 'Jun 21', full: 'Sunday, June 21, 2026' },
  { day: 'Jun 22', full: 'Monday, June 22, 2026' },
  { day: 'Jun 23', full: 'Tuesday, June 23, 2026' },
  { day: 'Jun 24', full: 'Wednesday, June 24, 2026' },
  { day: 'Jun 25', full: 'Thursday, June 25, 2026' },
  { day: 'Jun 26', full: 'Friday, June 26, 2026' },
  { day: 'Jun 27', full: 'Saturday, June 27, 2026' },
  { day: 'Jun 28', full: 'Sunday, June 28, 2026' },
  { day: 'Jun 29', full: 'Monday, June 29, 2026' },
  { day: 'Jun 30', full: 'Tuesday, June 30, 2026' },
  { day: 'Jul 01', full: 'Wednesday, July 1, 2026' },
  { day: 'Jul 02', full: 'Thursday, July 2, 2026' },
  { day: 'Jul 03', full: 'Friday, July 3, 2026' },
  { day: 'Jul 04', full: 'Saturday, July 4, 2026' },
  { day: 'Jul 05', full: 'Sunday, July 5, 2026' },
  { day: 'Jul 06', full: 'Monday, July 6, 2026' },
  { day: 'Jul 07', full: 'Tuesday, July 7, 2026' },
  { day: 'Jul 08', full: 'Wednesday, July 8, 2026' },
  { day: 'Jul 10', full: 'Friday, July 10, 2026' },
  { day: 'Jul 11', full: 'Saturday, July 11, 2026' },
  { day: 'Jul 12', full: 'Sunday, July 12, 2026' },
  { day: 'Jul 15', full: 'Wednesday, July 15, 2026' },
  { day: 'Jul 16', full: 'Thursday, July 16, 2026' },
  { day: 'Jul 19', full: 'Sunday, July 19, 2026' },
  { day: 'Jul 20', full: 'Monday, July 20, 2026' },
];

const FIXTURES_DATA: Record<string, any[]> = {
  'Jun 12': [
    { id: 1, team1: 'Mexico', team2: 'South Africa', timeIST: '12:30 AM', group: 'A', venue: 'Estadio Banorte', city: 'Mexico City' },
    { id: 2, team1: 'South Korea', team2: 'Czechia', timeIST: '07:30 AM', group: 'A', venue: 'Estadio Akron', city: 'Guadalajara' },
  ],
  'Jun 13': [
    { id: 3, team1: 'Canada', team2: 'Bosnia-Herzegovina', timeIST: '12:30 AM', group: 'B', venue: 'BMO Field', city: 'Toronto' },
    { id: 4, team1: 'United States', team2: 'Paraguay', timeIST: '06:30 AM', group: 'D', venue: 'SoFi Stadium', city: 'Inglewood' },
  ],
  'Jun 14': [
    { id: 5, team1: 'Qatar', team2: 'Switzerland', timeIST: '12:30 AM', group: 'C', venue: 'Levi\'s Stadium', city: 'Santa Clara' },
    { id: 6, team1: 'Brazil', team2: 'Morocco', timeIST: '03:30 AM', group: 'E', venue: 'MetLife Stadium', city: 'East Rutherford' },
    { id: 7, team1: 'Haiti', team2: 'Scotland', timeIST: '06:30 AM', group: 'F', venue: 'Gillette Stadium', city: 'Foxborough' },
    { id: 8, team1: 'Australia', team2: 'Türkiye', timeIST: '09:30 AM', group: 'G', venue: 'BC Place', city: 'Vancouver' },
    { id: 9, team1: 'Germany', team2: 'Curaçao', timeIST: '10:30 PM', group: 'E', venue: 'NRG Stadium', city: 'Houston' },
  ],
  'Jun 15': [
    { id: 10, team1: 'Netherlands', team2: 'Japan', timeIST: '01:30 AM', group: 'I', venue: 'AT&T Stadium', city: 'Arlington' },
    { id: 11, team1: 'Ivory Coast', team2: 'Ecuador', timeIST: '04:30 AM', group: 'I', venue: 'Lincoln Financial Field', city: 'Philadelphia' },
    { id: 12, team1: 'Sweden', team2: 'Tunisia', timeIST: '07:30 AM', group: 'J', venue: 'Estadio BBVA', city: 'Guadalupe' },
    { id: 13, team1: 'Spain', team2: 'Cape Verde', timeIST: '09:30 PM', group: 'J', venue: 'Mercedes-Benz Stadium', city: 'Atlanta' },
  ],
  'Jun 16': [
    { id: 14, team1: 'Belgium', team2: 'Egypt', timeIST: '12:30 AM', group: 'L', venue: 'Lumen Field', city: 'Seattle' },
    { id: 15, team1: 'Saudi Arabia', team2: 'Uruguay', timeIST: '03:30 AM', group: 'L', venue: 'Hard Rock Stadium', city: 'Miami Gardens' },
    { id: 16, team1: 'Iran', team2: 'New Zealand', timeIST: '06:30 AM', group: 'K', venue: 'SoFi Stadium', city: 'Inglewood' },
  ],
  'Jun 17': [
    { id: 17, team1: 'France', team2: 'Senegal', timeIST: '12:30 AM', group: 'G', venue: 'MetLife Stadium', city: 'East Rutherford' },
    { id: 18, team1: 'Iraq', team2: 'Norway', timeIST: '03:30 AM', group: 'H', venue: 'Gillette Stadium', city: 'Foxborough' },
    { id: 19, team1: 'Argentina', team2: 'Algeria', timeIST: '06:30 AM', group: 'K', venue: 'GEHA Field at Arrowhead', city: 'Kansas City' },
    { id: 20, team1: 'Austria', team2: 'Jordan', timeIST: '09:30 AM', group: 'H', venue: 'Levi\'s Stadium', city: 'Santa Clara' },
    { id: 21, team1: 'Portugal', team2: 'Congo DR', timeIST: '10:30 PM', group: 'B', venue: 'NRG Stadium', city: 'Houston' },
  ],
  'Jun 18': [
    { id: 22, team1: 'England', team2: 'Croatia', timeIST: '01:30 AM', group: 'B', venue: 'AT&T Stadium', city: 'Arlington' },
    { id: 23, team1: 'Ghana', team2: 'Panama', timeIST: '04:30 AM', group: 'C', venue: 'BMO Field', city: 'Toronto' },
    { id: 24, team1: 'Uzbekistan', team2: 'Colombia', timeIST: '07:30 AM', group: 'F', venue: 'Estadio Banorte', city: 'Mexico City' },
    { id: 25, team1: 'Czechia', team2: 'South Africa', timeIST: '09:30 PM', group: 'A', venue: 'Mercedes-Benz Stadium', city: 'Atlanta' },
  ],
  'Jun 19': [
    { id: 26, team1: 'Switzerland', team2: 'Bosnia-Herzegovina', timeIST: '12:30 AM', group: 'C', venue: 'SoFi Stadium', city: 'Inglewood' },
    { id: 27, team1: 'Canada', team2: 'Qatar', timeIST: '03:30 AM', group: 'B', venue: 'BC Place', city: 'Vancouver' },
    { id: 28, team1: 'Mexico', team2: 'South Korea', timeIST: '06:30 AM', group: 'A', venue: 'Estadio Akron', city: 'Guadalajara' },
  ],
  'Jun 20': [
    { id: 29, team1: 'United States', team2: 'Australia', timeIST: '12:30 AM', group: 'D', venue: 'Lumen Field', city: 'Seattle' },
    { id: 30, team1: 'Scotland', team2: 'Morocco', timeIST: '03:30 AM', group: 'F', venue: 'Gillette Stadium', city: 'Foxborough' },
    { id: 31, team1: 'Brazil', team2: 'Haiti', timeIST: '06:00 AM', group: 'E', venue: 'Lincoln Financial Field', city: 'Philadelphia' },
    { id: 32, team1: 'Türkiye', team2: 'Paraguay', timeIST: '08:30 AM', group: 'G', venue: 'Levi\'s Stadium', city: 'Santa Clara' },
    { id: 33, team1: 'Netherlands', team2: 'Sweden', timeIST: '10:30 PM', group: 'I', venue: 'NRG Stadium', city: 'Houston' },
  ],
  'Jun 21': [
    { id: 34, team1: 'Germany', team2: 'Ivory Coast', timeIST: '01:30 AM', group: 'E', venue: 'BMO Field', city: 'Toronto' },
    { id: 35, team1: 'Ecuador', team2: 'Curaçao', timeIST: '05:30 AM', group: 'I', venue: 'GEHA Field at Arrowhead', city: 'Kansas City' },
    { id: 36, team1: 'Tunisia', team2: 'Japan', timeIST: '09:30 AM', group: 'J', venue: 'Estadio BBVA', city: 'Guadalupe' },
    { id: 37, team1: 'Spain', team2: 'Saudi Arabia', timeIST: '09:30 PM', group: 'J', venue: 'Mercedes-Benz Stadium', city: 'Atlanta' },
  ],
  'Jun 22': [
    { id: 38, team1: 'Belgium', team2: 'Iran', timeIST: '12:30 AM', group: 'L', venue: 'SoFi Stadium', city: 'Inglewood' },
    { id: 39, team1: 'Uruguay', team2: 'Cape Verde', timeIST: '03:30 AM', group: 'L', venue: 'Hard Rock Stadium', city: 'Miami Gardens' },
    { id: 40, team1: 'New Zealand', team2: 'Egypt', timeIST: '06:30 AM', group: 'K', venue: 'BC Place', city: 'Vancouver' },
    { id: 41, team1: 'Argentina', team2: 'Austria', timeIST: '10:30 PM', group: 'K', venue: 'AT&T Stadium', city: 'Arlington' },
  ],
  'Jun 23': [
    { id: 42, team1: 'France', team2: 'Iraq', timeIST: '02:30 AM', group: 'G', venue: 'Lincoln Financial Field', city: 'Philadelphia' },
    { id: 43, team1: 'Norway', team2: 'Senegal', timeIST: '05:30 AM', group: 'H', venue: 'MetLife Stadium', city: 'East Rutherford' },
    { id: 44, team1: 'Jordan', team2: 'Algeria', timeIST: '08:30 AM', group: 'H', venue: 'Levi\'s Stadium', city: 'Santa Clara' },
    { id: 45, team1: 'Portugal', team2: 'Uzbekistan', timeIST: '10:30 PM', group: 'B', venue: 'NRG Stadium', city: 'Houston' },
  ],
  'Jun 24': [
    { id: 46, team1: 'England', team2: 'Ghana', timeIST: '01:30 AM', group: 'B', venue: 'Gillette Stadium', city: 'Foxborough' },
    { id: 47, team1: 'Panama', team2: 'Croatia', timeIST: '04:30 AM', group: 'C', venue: 'BMO Field', city: 'Toronto' },
    { id: 48, team1: 'Colombia', team2: 'Congo DR', timeIST: '07:30 AM', group: 'F', venue: 'Estadio Akron', city: 'Guadalajara' },
  ],
  'Jun 25': [
    { id: 49, team1: 'Bosnia-Herzegovina', team2: 'Qatar', timeIST: '12:30 AM', group: 'B', venue: 'Lumen Field', city: 'Seattle' },
    { id: 50, team1: 'Switzerland', team2: 'Canada', timeIST: '12:30 AM', group: 'C', venue: 'BC Place', city: 'Vancouver' },
    { id: 51, team1: 'Morocco', team2: 'Haiti', timeIST: '03:30 AM', group: 'E', venue: 'Mercedes-Benz Stadium', city: 'Atlanta' },
    { id: 52, team1: 'Scotland', team2: 'Brazil', timeIST: '03:30 AM', group: 'F', venue: 'Hard Rock Stadium', city: 'Miami Gardens' },
    { id: 53, team1: 'Czechia', team2: 'Mexico', timeIST: '06:30 AM', group: 'A', venue: 'Estadio Banorte', city: 'Mexico City' },
    { id: 54, team1: 'South Africa', team2: 'South Korea', timeIST: '06:30 AM', group: 'A', venue: 'Estadio BBVA', city: 'Guadalupe' },
  ],
  'Jun 26': [
    { id: 55, team1: 'Curaçao', team2: 'Ivory Coast', timeIST: '01:30 AM', group: 'I', venue: 'Lincoln Financial Field', city: 'Philadelphia' },
    { id: 56, team1: 'Ecuador', team2: 'Germany', timeIST: '01:30 AM', group: 'I', venue: 'MetLife Stadium', city: 'East Rutherford' },
    { id: 57, team1: 'Japan', team2: 'Sweden', timeIST: '04:30 AM', group: 'J', venue: 'AT&T Stadium', city: 'Arlington' },
    { id: 58, team1: 'Tunisia', team2: 'Netherlands', timeIST: '04:30 AM', group: 'J', venue: 'GEHA Field at Arrowhead', city: 'Kansas City' },
    { id: 59, team1: 'Paraguay', team2: 'Australia', timeIST: '07:30 AM', group: 'D', venue: 'Levi\'s Stadium', city: 'Santa Clara' },
    { id: 60, team1: 'Türkiye', team2: 'United States', timeIST: '07:30 AM', group: 'G', venue: 'SoFi Stadium', city: 'Inglewood' },
  ],
  'Jun 27': [
    { id: 61, team1: 'Norway', team2: 'France', timeIST: '12:30 AM', group: 'H', venue: 'Gillette Stadium', city: 'Foxborough' },
    { id: 62, team1: 'Senegal', team2: 'Iraq', timeIST: '12:30 AM', group: 'G', venue: 'BMO Field', city: 'Toronto' },
    { id: 63, team1: 'Cape Verde', team2: 'Saudi Arabia', timeIST: '05:30 AM', group: 'L', venue: 'NRG Stadium', city: 'Houston' },
    { id: 64, team1: 'Uruguay', team2: 'Spain', timeIST: '05:30 AM', group: 'L', venue: 'Estadio Akron', city: 'Guadalajara' },
    { id: 65, team1: 'Egypt', team2: 'Iran', timeIST: '08:30 AM', group: 'K', venue: 'Lumen Field', city: 'Seattle' },
    { id: 66, team1: 'New Zealand', team2: 'Belgium', timeIST: '08:30 AM', group: 'K', venue: 'BC Place', city: 'Vancouver' },
  ],
  'Jun 28': [
    { id: 67, team1: 'Croatia', team2: 'Ghana', timeIST: '02:30 AM', group: 'C', venue: 'Lincoln Financial Field', city: 'Philadelphia' },
    { id: 68, team1: 'Panama', team2: 'England', timeIST: '02:30 AM', group: 'C', venue: 'MetLife Stadium', city: 'East Rutherford' },
    { id: 69, team1: 'Colombia', team2: 'Portugal', timeIST: '05:00 AM', group: 'F', venue: 'Hard Rock Stadium', city: 'Miami Gardens' },
    { id: 70, team1: 'Congo DR', team2: 'Uzbekistan', timeIST: '05:00 AM', group: 'F', venue: 'Mercedes-Benz Stadium', city: 'Atlanta' },
    { id: 71, team1: 'Algeria', team2: 'Austria', timeIST: '07:30 AM', group: 'H', venue: 'GEHA Field at Arrowhead', city: 'Kansas City' },
    { id: 72, team1: 'Jordan', team2: 'Argentina', timeIST: '07:30 AM', group: 'K', venue: 'AT&T Stadium', city: 'Arlington' },
  ],
  'Jun 29': [
    { id: 73, team1: 'Group A 2nd', team2: 'Group B 2nd', timeIST: '12:30 AM', group: 'R32', venue: 'SoFi Stadium', city: 'Inglewood' },
    { id: 74, team1: 'Group C Winner', team2: 'Group F 2nd', timeIST: '10:30 PM', group: 'R32', venue: 'NRG Stadium', city: 'Houston' },
  ],
  'Jun 30': [
    { id: 75, team1: 'Group E Winner', team2: 'TBD A/B/C/D/F', timeIST: '02:00 AM', group: 'R32', venue: 'Gillette Stadium', city: 'Foxborough' },
    { id: 76, team1: 'Group F Winner', team2: 'Group C 2nd', timeIST: '06:30 AM', group: 'R32', venue: 'Estadio BBVA', city: 'Guadalupe' },
    { id: 77, team1: 'Group E 2nd', team2: 'Group I 2nd', timeIST: '10:30 PM', group: 'R32', venue: 'AT&T Stadium', city: 'Arlington' },
  ],
  'Jul 01': [
    { id: 78, team1: 'Group I Winner', team2: 'TBD C/D/F/G/H', timeIST: '02:30 AM', group: 'R32', venue: 'MetLife Stadium', city: 'East Rutherford' },
    { id: 79, team1: 'Group A Winner', team2: 'TBD C/E/F/H/I', timeIST: '06:30 AM', group: 'R32', venue: 'Estadio Banorte', city: 'Mexico City' },
    { id: 80, team1: 'Group L Winner', team2: 'TBD E/H/I/J/K', timeIST: '09:30 PM', group: 'R32', venue: 'Mercedes-Benz Stadium', city: 'Atlanta' },
  ],
  'Jul 02': [
    { id: 81, team1: 'Group G Winner', team2: 'TBD A/E/H/I/J', timeIST: '01:30 AM', group: 'R32', venue: 'Lumen Field', city: 'Seattle' },
    { id: 82, team1: 'Group D Winner', team2: 'TBD B/E/F/I/J', timeIST: '05:30 AM', group: 'R32', venue: 'Levi\'s Stadium', city: 'Santa Clara' },
  ],
  'Jul 03': [
    { id: 83, team1: 'Group H Winner', team2: 'Group J 2nd', timeIST: '12:30 AM', group: 'R32', venue: 'SoFi Stadium', city: 'Inglewood' },
    { id: 84, team1: 'Group K 2nd', team2: 'Group L 2nd', timeIST: '04:30 AM', group: 'R32', venue: 'BMO Field', city: 'Toronto' },
    { id: 85, team1: 'Group B Winner', team2: 'TBD E/F/G/I/J', timeIST: '08:30 AM', group: 'R32', venue: 'BC Place', city: 'Vancouver' },
    { id: 86, team1: 'Group D 2nd', team2: 'Group G 2nd', timeIST: '11:30 PM', group: 'R32', venue: 'AT&T Stadium', city: 'Arlington' },
  ],
  'Jul 04': [
    { id: 87, team1: 'Group J Winner', team2: 'Group H 2nd', timeIST: '03:30 AM', group: 'R32', venue: 'Hard Rock Stadium', city: 'Miami Gardens' },
    { id: 88, team1: 'Group K Winner', team2: 'TBD D/E/I/J/L', timeIST: '07:00 AM', group: 'R32', venue: 'GEHA Field at Arrowhead', city: 'Kansas City' },
    { id: 89, team1: 'R32 Match 1 Winner', team2: 'R32 Match 3 Winner', timeIST: '10:30 PM', group: 'R16', venue: 'NRG Stadium', city: 'Houston' },
  ],
  'Jul 05': [
    { id: 90, team1: 'R32 Match 2 Winner', team2: 'R32 Match 5 Winner', timeIST: '02:30 AM', group: 'R16', venue: 'Lincoln Financial Field', city: 'Philadelphia' },
  ],
  'Jul 06': [
    { id: 91, team1: 'R32 Match 4 Winner', team2: 'R32 Match 6 Winner', timeIST: '01:30 AM', group: 'R16', venue: 'MetLife Stadium', city: 'East Rutherford' },
    { id: 92, team1: 'R32 Match 7 Winner', team2: 'R32 Match 8 Winner', timeIST: '05:30 AM', group: 'R16', venue: 'Estadio Banorte', city: 'Mexico City' },
  ],
  'Jul 07': [
    { id: 93, team1: 'R32 Match 11 Winner', team2: 'R32 Match 12 Winner', timeIST: '12:30 AM', group: 'R16', venue: 'AT&T Stadium', city: 'Arlington' },
    { id: 94, team1: 'R32 Match 9 Winner', team2: 'R32 Match 10 Winner', timeIST: '05:30 AM', group: 'R16', venue: 'Lumen Field', city: 'Seattle' },
    { id: 95, team1: 'R32 Match 14 Winner', team2: 'R32 Match 16 Winner', timeIST: '09:30 PM', group: 'R16', venue: 'Mercedes-Benz Stadium', city: 'Atlanta' },
  ],
  'Jul 08': [
    { id: 96, team1: 'R32 Match 13 Winner', team2: 'R32 Match 15 Winner', timeIST: '01:30 AM', group: 'R16', venue: 'BC Place', city: 'Vancouver' },
  ],
  'Jul 10': [
    { id: 97, team1: 'R16 Match 1 Winner', team2: 'R16 Match 2 Winner', timeIST: '01:30 AM', group: 'QF', venue: 'Gillette Stadium', city: 'Foxborough' },
  ],
  'Jul 11': [
    { id: 98, team1: 'R16 Match 5 Winner', team2: 'R16 Match 6 Winner', timeIST: '12:30 AM', group: 'QF', venue: 'SoFi Stadium', city: 'Inglewood' },
  ],
  'Jul 12': [
    { id: 99, team1: 'R16 Match 3 Winner', team2: 'R16 Match 4 Winner', timeIST: '02:30 AM', group: 'QF', venue: 'Hard Rock Stadium', city: 'Miami Gardens' },
    { id: 100, team1: 'R16 Match 7 Winner', team2: 'R16 Match 8 Winner', timeIST: '06:30 AM', group: 'QF', venue: 'GEHA Field at Arrowhead', city: 'Kansas City' },
  ],
  'Jul 15': [
    { id: 101, team1: 'QF 1 Winner', team2: 'QF 2 Winner', timeIST: '12:30 AM', group: 'SF', venue: 'AT&T Stadium', city: 'Arlington' },
  ],
  'Jul 16': [
    { id: 102, team1: 'QF 3 Winner', team2: 'QF 4 Winner', timeIST: '12:30 AM', group: 'SF', venue: 'Mercedes-Benz Stadium', city: 'Atlanta' },
  ],
  'Jul 19': [
    { id: 103, team1: 'SF 1 Loser', team2: 'SF 2 Loser', timeIST: '02:30 AM', group: '3rd Place', venue: 'Hard Rock Stadium', city: 'Miami Gardens' },
  ],
  'Jul 20': [
    { id: 104, team1: 'SF 1 Winner', team2: 'SF 2 Winner', timeIST: '12:30 AM', group: 'Final', venue: 'MetLife Stadium', city: 'East Rutherford' },
  ],
};

export function Fixtures() {
  const [selectedDate, setSelectedDate] = useState('Jun 12');

  const matches = FIXTURES_DATA[selectedDate] || [];

  return (
    <section id="fixtures" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-baseline justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-worldcup-coral font-bold uppercase tracking-wider mb-2">
              <Trophy className="w-5 h-5" />
              <span>Fixtures Hub</span>
            </div>
            <h2 className="text-4xl font-black font-headline text-slate-900">Daily Match Schedule</h2>
          </div>
          <p className="text-slate-500 max-w-sm font-body">
            Stay updated with every kickoff. Times displayed in Indian Standard Time (IST).
          </p>
        </div>

        {/* Date Selector */}
        <div className="mb-12 border-b border-slate-100">
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex gap-2 pb-4">
              {DATES.map((date) => (
                <button
                  key={date.day}
                  onClick={() => setSelectedDate(date.day)}
                  className={cn(
                    "px-6 py-4 rounded-2xl transition-all flex flex-col items-center min-w-[100px]",
                    selectedDate === date.day
                      ? "bg-worldcup-gold text-white shadow-lg shadow-worldcup-gold/20"
                      : "bg-slate-50 text-slate-400 hover:bg-slate-100"
                  )}
                >
                  <span className="text-xs font-bold uppercase tracking-widest mb-1">{date.day.split(' ')[0]}</span>
                  <span className="text-xl font-black">{date.day.split(' ')[1]}</span>
                </button>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>

        {/* Fixture Cards */}
        <div className="grid gap-6">
          <div className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-2">
            <ChevronRight className="w-4 h-4 text-worldcup-gold" />
            {DATES.find(d => d.day === selectedDate)?.full}
          </div>
          
          {matches.map((match) => (
            <Card key={match.id} className="overflow-hidden border-slate-100 hover:border-worldcup-gold/30 hover:shadow-xl transition-all rounded-3xl group">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                  {/* Status/Group Label */}
                  <div className="bg-slate-50 md:w-48 p-6 flex flex-col justify-center items-center border-b md:border-b-0 md:border-r border-slate-100">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 text-center">
                      {match.group === 'R32' ? 'Round of 32' : 
                       match.group === 'R16' ? 'Round of 16' : 
                       match.group === 'QF' ? 'Quarter-Final' : 
                       match.group === 'SF' ? 'Semi-Final' : 
                       match.group === 'Final' ? 'The Final' : 
                       match.group === '3rd Place' ? '3rd Place Play-off' :
                       `Group ${match.group}`}
                    </div>
                  </div>

                  {/* Teams & Time */}
                  <div className="flex-1 p-8">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
                      <div className="flex items-center gap-12 flex-1 justify-center sm:justify-start">
                        <div className="text-center sm:text-left flex-1">
                          <h3 className="text-2xl font-black font-headline text-slate-900">{match.team1}</h3>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-black text-slate-400 text-sm italic">
                          VS
                        </div>
                        <div className="text-center sm:text-right flex-1">
                          <h3 className="text-2xl font-black font-headline text-slate-900">{match.team2}</h3>
                        </div>
                      </div>

                      <div className="flex flex-col items-center sm:items-end gap-2 border-t sm:border-t-0 pt-4 sm:pt-0 w-full sm:w-auto">
                        <div className="flex items-center gap-2 text-worldcup-gold">
                          <Clock className="w-4 h-4" />
                          <span className="text-xl font-black font-headline">{match.timeIST}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                          <MapPin className="w-4 h-4" />
                          <span className="text-right">{match.venue}, {match.city}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          
          {matches.length === 0 && (
            <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-3xl">
              <Trophy className="w-12 h-12 text-slate-100 mx-auto mb-4" />
              <p className="text-slate-400 font-body">Rest day. No matches scheduled for this date.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
