
"use client";

import React, { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Target: June 12, 2026 at 12:30 AM IST (Kickoff: Mexico v South Africa)
    // IST is UTC+5:30. The ISO string with +05:30 offset is correct.
    const targetDate = new Date('2026-06-12T00:30:00+05:30').getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      };
    };

    // Set initial time left immediately to avoid flicker
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-8 min-w-[100px] sm:min-w-[140px] border border-white/20 shadow-lg transform hover:scale-105 transition-transform duration-300">
      <span className="text-4xl sm:text-6xl font-black font-headline text-white mb-2">{value.toString().padStart(2, '0')}</span>
      <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-worldcup-gold">{label}</span>
    </div>
  );

  return (
    <div className="text-center relative z-10">
      <div className="flex items-center justify-center gap-3 mb-6 text-worldcup-sky">
        <Timer className="w-6 h-6 animate-pulse" />
        <span className="text-lg font-bold tracking-widest uppercase">June 12, 2026 kickoff</span>
      </div>
      
      <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
        <TimeUnit value={timeLeft.days} label="Days" />
        <TimeUnit value={timeLeft.hours} label="Hours" />
        <TimeUnit value={timeLeft.minutes} label="Minutes" />
        <TimeUnit value={timeLeft.seconds} label="Seconds" />
      </div>

      <div className="mt-8">
        <p className="text-white/60 font-medium tracking-wide uppercase text-sm">
          Live from Estadio Banorte, Mexico City
        </p>
      </div>
    </div>
  );
}
