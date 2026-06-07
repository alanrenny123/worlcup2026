
"use client";

import React from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MapPin, Users, Calendar } from 'lucide-react';

const HOST_CITIES = [
  { name: 'Mexico City', country: 'Mexico', stadium: 'Estadio Azteca', capacity: '87,523', imageId: 'stadium-azteca' },
  { name: 'Los Angeles', country: 'USA', stadium: 'SoFi Stadium', capacity: '70,240', imageId: 'sofi-stadium' },
  { name: 'Toronto', country: 'Canada', stadium: 'BMO Field', capacity: '30,000', imageId: 'bmo-field' },
  { name: 'New York/New Jersey', country: 'USA', stadium: 'MetLife Stadium', capacity: '82,500', imageId: 'metlife-stadium' },
  { name: 'Houston', country: 'USA', stadium: 'NRG Stadium', capacity: '72,220', imageId: 'nrg-stadium' },
  { name: 'Vancouver', country: 'Canada', stadium: 'BC Place', capacity: '54,500', imageId: 'bc-place' },
  { name: 'Santa Clara', country: 'USA', stadium: 'Levi\'s Stadium', capacity: '68,500', imageId: 'levis-stadium' },
];

export function StadiumOdyssey() {
  return (
    <section id="host-cities" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-worldcup-emerald font-bold uppercase tracking-wider">
              <MapPin className="w-5 h-5" />
              <span>North America 2026</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black font-headline text-slate-900">
              Host City & Stadium Odyssey
            </h2>
          </div>
          <p className="max-w-md text-slate-600 font-body text-lg">
            Journey through 16 iconic cities across three nations, each ready to host the greatest show on earth.
          </p>
        </div>
      </div>

      <div className="relative px-6 sm:px-12">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-7xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {HOST_CITIES.map((city, index) => {
              const img = PlaceHolderImages.find(p => p.id === city.imageId);
              return (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="group relative overflow-hidden rounded-3xl border-none shadow-xl aspect-[3/4]">
                    {img && (
                      <Image
                        src={img.imageUrl}
                        alt={city.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        data-ai-hint="football stadium"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <CardContent className="absolute bottom-0 left-0 right-0 p-8 text-white space-y-4">
                      <div className="space-y-1">
                        <span className="text-worldcup-sky font-bold text-sm uppercase tracking-widest">{city.country}</span>
                        <h3 className="text-3xl font-black font-headline">{city.name}</h3>
                      </div>
                      <div className="flex flex-col gap-3 pt-4 border-t border-white/20">
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-worldcup-gold" />
                          <span>{city.stadium}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="w-4 h-4 text-worldcup-gold" />
                          <span>Capacity: {city.capacity}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <div className="hidden md:block">
            <CarouselPrevious className="absolute -left-4 top-1/2 -translate-y-1/2 bg-white text-slate-900 border-none shadow-xl w-14 h-14 hover:bg-worldcup-gold hover:text-white transition-colors" />
            <CarouselNext className="absolute -right-4 top-1/2 -translate-y-1/2 bg-white text-slate-900 border-none shadow-xl w-14 h-14 hover:bg-worldcup-gold hover:text-white transition-colors" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
