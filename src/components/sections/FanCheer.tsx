"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { generateAIFanCheer, AIFanCheerGeneratorOutput } from '@/ai/flows/ai-fan-cheer-generator';
import { Megaphone, Globe2, Music, Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const NATIONS = ['Brazil', 'Argentina', 'Mexico', 'USA', 'Canada', 'France', 'England', 'Japan', 'Senegal', 'Morocco', 'Germany', 'Spain', 'Portugal', 'Netherlands', 'Belgium', 'Uruguay', 'Croatia', 'South Korea'];

export function FanCheer() {
  const [loading, setLoading] = useState(false);
  const [nation, setNation] = useState('Brazil');
  const [result, setResult] = useState<AIFanCheerGeneratorOutput | null>(null);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const output = await generateAIFanCheer({ nation });
      setResult(output);
    } catch (error: any) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: error.message || "The AI is currently busy. Please try again in a moment.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-worldcup-gold/5 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#CE9D17 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 text-worldcup-coral mb-4 font-bold uppercase tracking-wider">
            <Megaphone className="w-5 h-5" />
            <span>Fan Spirit</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black font-headline text-slate-900 mb-6">
            AI Fan Cheer Generator
          </h2>
          <p className="text-lg text-slate-600 font-body">
            Get ready for the stands! Discover localized and authentic chants from across the globe to support your nation.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-16">
          <Card className="p-6 border-slate-200 shadow-xl rounded-3xl bg-white/80 backdrop-blur-md">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Select value={nation} onValueChange={setNation}>
                  <SelectTrigger className="h-14 rounded-xl text-lg">
                    <SelectValue placeholder="Select Nation" />
                  </SelectTrigger>
                  <SelectContent>
                    {NATIONS.map(n => (
                      <SelectItem key={n} value={n}>{n}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button 
                onClick={handleGenerate}
                disabled={loading}
                className="h-14 bg-worldcup-coral hover:bg-worldcup-coral/90 text-white rounded-xl px-8 shadow-lg transition-all transform hover:-translate-y-1"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Sparkles className="w-5 h-5 mr-2" />}
                Generate Chants
              </Button>
            </div>
          </Card>
        </div>

        {result && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {result.cheers.map((cheer, idx) => (
              <Card key={idx} className="animate-in zoom-in-95 duration-500 border-none shadow-lg hover:shadow-2xl transition-all rounded-3xl overflow-hidden group">
                <div className="bg-worldcup-sky/10 group-hover:bg-worldcup-gold/20 transition-colors p-8 space-y-4 h-full">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-bold text-worldcup-gold uppercase tracking-widest">
                      <Globe2 className="w-4 h-4" />
                      {cheer.language}
                    </div>
                    <Music className="w-5 h-5 text-worldcup-sky opacity-40" />
                  </div>
                  <blockquote className="text-2xl font-black font-headline text-slate-900 leading-tight">
                    "{cheer.cheer}"
                  </blockquote>
                  {cheer.translation && (
                    <div className="pt-4 border-t border-slate-200">
                      <p className="text-sm text-slate-500 italic font-body">
                        Translation: {cheer.translation}
                      </p>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
