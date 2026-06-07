"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { aiMatchStoryteller, MatchStorytellerOutput } from '@/ai/flows/ai-match-storyteller';
import { Sparkles, Trophy, History, Send, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function MatchStoryteller() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MatchStorytellerOutput | null>(null);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    team1: 'Brazil',
    team2: 'Germany',
    score1: 2,
    score2: 1,
    matchDate: 'July 15, 2026',
    matchSummary: 'A thrilling quarter-final matchup with a late winner.'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const output = await aiMatchStoryteller(formData);
      setResult(output);
    } catch (error: any) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: error.message || "Unable to generate the story. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 text-worldcup-gold mb-4 font-bold uppercase tracking-wider">
            <Sparkles className="w-5 h-5" />
            <span>AI Match Storyteller</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black font-headline text-slate-900 mb-6">
            Relive Every Legendary Moment
          </h2>
          <p className="text-lg text-slate-600 font-body">
            Our AI analyzes match data to weave emotionally resonant narratives that capture the soul of the game.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          <Card className="lg:col-span-2 border-slate-100 shadow-xl overflow-hidden rounded-3xl">
            <CardHeader className="bg-slate-50 border-b border-slate-100 p-8">
              <CardTitle className="text-xl font-headline flex items-center gap-2">
                <History className="w-5 h-5 text-worldcup-gold" />
                Input Match Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Home Team</Label>
                    <Input 
                      value={formData.team1} 
                      onChange={e => setFormData({...formData, team1: e.target.value})}
                      placeholder="e.g. Argentina" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Score</Label>
                    <Input 
                      type="number"
                      value={formData.score1} 
                      onChange={e => setFormData({...formData, score1: parseInt(e.target.value) || 0})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Away Team</Label>
                    <Input 
                      value={formData.team2} 
                      onChange={e => setFormData({...formData, team2: e.target.value})}
                      placeholder="e.g. France" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Score</Label>
                    <Input 
                      type="number"
                      value={formData.score2} 
                      onChange={e => setFormData({...formData, score2: parseInt(e.target.value) || 0})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Match Date</Label>
                  <Input 
                    value={formData.matchDate} 
                    onChange={e => setFormData({...formData, matchDate: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Short Summary (Optional)</Label>
                  <Input 
                    value={formData.matchSummary} 
                    onChange={e => setFormData({...formData, matchSummary: e.target.value})}
                    placeholder="Key moments..."
                  />
                </div>
                <Button 
                  disabled={loading}
                  className="w-full bg-worldcup-gold hover:bg-worldcup-gold/90 text-white rounded-xl h-12 text-lg shadow-lg"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Send className="w-5 h-5 mr-2" />}
                  Generate Story
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="lg:col-span-3 min-h-[500px] flex flex-col">
            {result ? (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-8">
                <Card className="border-none shadow-2xl bg-gradient-to-br from-white to-slate-50 rounded-3xl overflow-hidden">
                  <div className="bg-worldcup-gold h-2 w-full" />
                  <CardContent className="p-10">
                    <div className="flex items-center gap-3 mb-6 text-worldcup-gold">
                      <Trophy className="w-8 h-8" />
                      <h3 className="text-2xl font-bold font-headline">The Narrative</h3>
                    </div>
                    <div className="prose prose-slate max-w-none">
                      <p className="text-xl leading-relaxed font-body italic text-slate-700 whitespace-pre-wrap">
                        "{result.narrative}"
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid sm:grid-cols-2 gap-6">
                  {result.keyStatistics.map((item, idx) => (
                    <Card key={idx} className="border-slate-100 shadow-md rounded-2xl p-6 bg-white hover:shadow-lg transition-all">
                      <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{item.stat}</div>
                      <div className="text-3xl font-black text-worldcup-gold">{item.value}</div>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center text-slate-400">
                <Sparkles className="w-16 h-16 mb-4 opacity-20" />
                <p className="text-xl">Fill in the details to generate a cinematic match narrative.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
