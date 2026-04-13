'use client';

import React, { useState } from 'react';
import { PageLayout } from '@/components/layouts/PageLayout';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Betslip } from '@/components/cards/Betslip';
import { useBettingStore } from '@/lib/store/betting';

interface AISuggestion {
  id: string;
  riskLevel: 'SAFE' | 'MEDIUM' | 'HIGH_RISK' | 'ULTRA';
  legs: number;
  odds: number;
  probability: number;
  description: string;
}

const AI_SUGGESTIONS: AISuggestion[] = [
  {
    id: '1',
    riskLevel: 'SAFE',
    legs: 3,
    odds: 2.15,
    probability: 46,
    description: 'Low volatility picks from top European leagues',
  },
  {
    id: '2',
    riskLevel: 'MEDIUM',
    legs: 5,
    odds: 4.5,
    probability: 22,
    description: 'Mixed European and Brazilian fixtures',
  },
  {
    id: '3',
    riskLevel: 'HIGH_RISK',
    legs: 8,
    odds: 12.8,
    probability: 7.8,
    description: 'High-value picks with strong statistical backing',
  },
  {
    id: '4',
    riskLevel: 'ULTRA',
    legs: 15,
    odds: 45.3,
    probability: 2.2,
    description: 'Extreme odds parlay for maximum returns',
  },
];

export default function ParlaysPage() {
  const { addParlay } = useBettingStore();
  const [selectedSuggestion, setSelectedSuggestion] = useState<string | null>(null);

  const handleLoadSuggestion = (suggestion: AISuggestion) => {
    const newParlay = {
      id: `parlay-${Date.now()}`,
      selections: [],
      stake: 10,
      totalOdds: suggestion.odds,
      potentialReturn: suggestion.odds * 10,
      probability: suggestion.probability,
      riskLevel: suggestion.riskLevel,
      status: 'PENDING' as const,
      createdAt: new Date(),
    };
    addParlay(newParlay);
    setSelectedSuggestion(suggestion.id);
  };

  const getRiskColor = (riskLevel: string) => {
    const colors: Record<string, string> = {
      SAFE: 'bg-green-900 border-green-700',
      MEDIUM: 'bg-yellow-900 border-yellow-700',
      HIGH_RISK: 'bg-orange-900 border-orange-700',
      ULTRA: 'bg-red-900 border-red-700',
    };
    return colors[riskLevel] || 'bg-slate-800 border-slate-700';
  };

  const getRiskBadge = (riskLevel: string) => {
    const badges: Record<string, string> = {
      SAFE: '🔒 Safe',
      MEDIUM: '⚡ Medium',
      HIGH_RISK: '🔥 High Risk',
      ULTRA: '💥 Ultra',
    };
    return badges[riskLevel] || riskLevel;
  };

  return (
    <PageLayout
      title="Parlay Builder"
      description="Build custom parlays or use AI suggestions"
      className="lg:col-span-3"
    >
      {/* AI Suggestions */}
      <div className="col-span-full mb-8">
        <h2 className="text-xl font-bold text-white mb-4">🤖 AI Suggested Parlays</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {AI_SUGGESTIONS.map((suggestion) => (
            <Card
              key={suggestion.id}
              className={`cursor-pointer transition-all ${
                selectedSuggestion === suggestion.id
                  ? 'ring-2 ring-emerald-500'
                  : ''
              }`}
            >
              <CardContent className="pt-4">
                <div className={`p-3 rounded mb-3 border ${getRiskColor(suggestion.riskLevel)}`}>
                  <div className="text-xs font-semibold mb-1">
                    {getRiskBadge(suggestion.riskLevel)}
                  </div>
                  <div className="text-2xl font-bold text-white">@{suggestion.odds.toFixed(2)}</div>
                </div>

                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Legs</span>
                    <span className="font-semibold text-white">{suggestion.legs}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Probability</span>
                    <span className="font-semibold text-white">{suggestion.probability.toFixed(1)}%</span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 mb-4">{suggestion.description}</p>

                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleLoadSuggestion(suggestion)}
                  className="w-full"
                >
                  Load Parlay
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="col-span-full lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Build Your Parlay</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-slate-400">
              <p className="mb-2">Browse matches and select odds to build your parlay</p>
              <p className="text-sm">
                Each selection will appear here with combined odds calculation
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Betslip Sidebar */}
      <div className="col-span-full lg:col-span-1">
        <Betslip />
      </div>

      {/* Info Section */}
      <Card className="col-span-full mt-8">
        <CardHeader>
          <CardTitle>How Parlays Work</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-400">
          <p>
            <strong className="text-white">Parlay (Acca):</strong> A single bet combining multiple selections.
            All selections must win for the bet to win.
          </p>
          <p>
            <strong className="text-white">Combined Odds:</strong> Calculated by multiplying individual odds.
            Higher risk = higher potential return.
          </p>
          <p>
            <strong className="text-white">Probability:</strong> The AI calculates win probability based on
            historical data and current form.
          </p>
          <p>
            <strong className="text-white">Risk Levels:</strong> SAFE (low odds), MEDIUM, HIGH_RISK, and ULTRA
            (extreme odds) for different betting strategies.
          </p>
        </CardContent>
      </Card>
    </PageLayout>
  );
}
