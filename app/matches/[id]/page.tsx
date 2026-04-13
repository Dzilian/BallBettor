'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { PageLayout } from '@/components/layouts/PageLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { OddsButton } from '@/components/cards/OddsButton';
import { Button } from '@/components/ui/Button';
import { getMatchDetails } from '@/lib/api/football-data';
import { useBettingStore } from '@/lib/store/betting';
import { oddsToProbability } from '@/lib/utils/odds';

interface Match {
  id: number;
  homeTeam: { name: string };
  awayTeam: { name: string };
  utcDate: string;
  status: string;
  score: { fullTime: { home: number | null; away: number | null } };
  competition: { name: string };
}

export default function MatchDetailsPage() {
  const params = useParams();
  const matchId = params.id as string;
  const [match, setMatch] = useState<Match | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedMarket, setSelectedMarket] = useState('1X2');
  const { addToBetslip } = useBettingStore();

  useEffect(() => {
    const fetchMatch = async () => {
      try {
        const data = await getMatchDetails(parseInt(matchId));
        setMatch(data);
      } catch (error) {
        console.error('Failed to fetch match:', error);
      } finally {
        setLoading(false);
      }
    };

    if (matchId) fetchMatch();
  }, [matchId]);

  if (loading) {
    return (
      <PageLayout title="Loading..." className="lg:col-span-3">
        <div className="col-span-full space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-20 bg-slate-800 rounded-lg animate-pulse" />
          ))}
        </div>
      </PageLayout>
    );
  }

  if (!match) {
    return (
      <PageLayout title="Match Not Found" className="lg:col-span-3">
        <Card className="col-span-full">
          <CardContent className="text-center py-8">
            <p className="text-slate-400">Could not load match details</p>
          </CardContent>
        </Card>
      </PageLayout>
    );
  }

  const mockOdds = {
    '1X2': { '1': 2.1, 'X': 3.2, '2': 3.5 },
    'Double Chance': { '1X': 1.5, 'X2': 1.8, '12': 1.4 },
    'Over/Under': { 'Over 2.5': 1.9, 'Under 2.5': 1.95 },
    'BTTS': { 'Yes': 1.8, 'No': 2.0 },
    'Corners': { 'Over 9.5': 1.85, 'Under 9.5': 1.95 },
    'Cards': { 'Over 4.5': 1.9, 'Under 4.5': 1.9 },
  };

  const markets = Object.keys(mockOdds) as Array<keyof typeof mockOdds>;

  const handleAddBet = (selection: string, odds: number) => {
    addToBetslip({
      matchId: match.id,
      homeTeam: match.homeTeam.name,
      awayTeam: match.awayTeam.name,
      market: selectedMarket,
      selection,
      odds,
    });
  };

  return (
    <PageLayout
      title={`${match.homeTeam.name} vs ${match.awayTeam.name}`}
      description={`${match.competition.name} • ${new Date(match.utcDate).toLocaleDateString()}`}
      className="lg:col-span-3"
    >
      {/* Match Header */}
      <Card className="col-span-full mb-6">
        <CardContent className="py-6">
          <div className="flex justify-between items-center">
            <div className="text-center flex-1">
              <h2 className="text-2xl font-bold text-white">{match.homeTeam.name}</h2>
              {match.score.fullTime.home !== null && (
                <p className="text-4xl font-bold text-emerald-400 mt-2">{match.score.fullTime.home}</p>
              )}
            </div>
            <div className="px-6 text-center">
              <Badge variant="info">{match.status}</Badge>
            </div>
            <div className="text-center flex-1">
              <h2 className="text-2xl font-bold text-white">{match.awayTeam.name}</h2>
              {match.score.fullTime.away !== null && (
                <p className="text-4xl font-bold text-emerald-400 mt-2">{match.score.fullTime.away}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="col-span-full lg:col-span-2">
        {/* Market Selector */}
        <div className="mb-6 flex flex-wrap gap-2">
          {markets.map((market) => (
            <Button
              key={market}
              variant={selectedMarket === market ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setSelectedMarket(market)}
            >
              {market}
            </Button>
          ))}
        </div>

        {/* Odds Display */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>{selectedMarket}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-3">
              {Object.entries(mockOdds[selectedMarket as keyof typeof mockOdds]).map(
                ([selection, odds]) => (
                  <div key={selection}>
                    <OddsButton
                      label={selection}
                      odds={odds}
                      probability={oddsToProbability(odds)}
                      onClick={() => handleAddBet(selection, odds)}
                    />
                  </div>
                )
              )}
            </div>
          </CardContent>
        </Card>

        {/* Match Stats */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Match Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-slate-400 mb-2">Shots</p>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-white">12</span>
                  <div className="flex-1 mx-3 h-2 bg-slate-700 rounded">
                    <div className="h-full w-1/2 bg-emerald-500 rounded" />
                  </div>
                  <span className="font-semibold text-white">8</span>
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-2">Possession</p>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-white">58%</span>
                  <div className="flex-1 mx-3 h-2 bg-slate-700 rounded">
                    <div className="h-full w-7/12 bg-emerald-500 rounded" />
                  </div>
                  <span className="font-semibold text-white">42%</span>
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-2">Corners</p>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-white">7</span>
                  <div className="flex-1 mx-3 h-2 bg-slate-700 rounded">
                    <div className="h-full w-7/12 bg-emerald-500 rounded" />
                  </div>
                  <span className="font-semibold text-white">5</span>
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-2">Cards</p>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-white">3</span>
                  <div className="flex-1 mx-3 h-2 bg-slate-700 rounded">
                    <div className="h-full w-3/5 bg-emerald-500 rounded" />
                  </div>
                  <span className="font-semibold text-white">2</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Form</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-slate-400 mb-2">{match.homeTeam.name}</p>
                <div className="flex gap-2">
                  {['W', 'W', 'D', 'W', 'L'].map((result, i) => (
                    <div
                      key={i}
                      className={`w-8 h-8 rounded flex items-center justify-center text-xs font-bold ${
                        result === 'W'
                          ? 'bg-green-600'
                          : result === 'D'
                          ? 'bg-yellow-600'
                          : 'bg-red-600'
                      }`}
                    >
                      {result}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-2">{match.awayTeam.name}</p>
                <div className="flex gap-2">
                  {['W', 'L', 'W', 'D', 'W'].map((result, i) => (
                    <div
                      key={i}
                      className={`w-8 h-8 rounded flex items-center justify-center text-xs font-bold ${
                        result === 'W'
                          ? 'bg-green-600'
                          : result === 'D'
                          ? 'bg-yellow-600'
                          : 'bg-red-600'
                      }`}
                    >
                      {result}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sidebar - AI Insights */}
      <Card className="col-span-full lg:col-span-1">
        <CardHeader>
          <CardTitle>🧠 AI Insights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-3 bg-blue-900 bg-opacity-30 rounded border border-blue-700">
            <p className="text-xs text-blue-300 font-semibold mb-1">PROBABILITY</p>
            <p className="text-white font-bold">Home Win: 52%</p>
            <p className="text-slate-400 text-xs mt-1">Based on form and head-to-head</p>
          </div>

          <div className="p-3 bg-green-900 bg-opacity-30 rounded border border-green-700">
            <p className="text-xs text-green-300 font-semibold mb-1">💰 VALUE BET</p>
            <p className="text-white font-bold">Over 2.5 Goals</p>
            <p className="text-slate-400 text-xs mt-1">Expected value: +15%</p>
          </div>

          <div className="p-3 bg-yellow-900 bg-opacity-30 rounded border border-yellow-700">
            <p className="text-xs text-yellow-300 font-semibold mb-1">⚡ PRESSURE</p>
            <p className="text-white font-bold">High corner probability</p>
            <p className="text-slate-400 text-xs mt-1">Both teams attacking</p>
          </div>

          <div className="p-3 bg-red-900 bg-opacity-30 rounded border border-red-700">
            <p className="text-xs text-red-300 font-semibold mb-1">⚠️ RISK</p>
            <p className="text-white font-bold">Injury concerns</p>
            <p className="text-slate-400 text-xs mt-1">Key players unavailable</p>
          </div>

          <div className="pt-3 border-t border-slate-700">
            <p className="text-xs text-slate-400 mb-2">
              <strong>Suggested Bet:</strong> Over 2.5 Goals @ 1.90
            </p>
            <Button variant="primary" size="sm" className="w-full">
              Add to Betslip
            </Button>
          </div>
        </CardContent>
      </Card>
    </PageLayout>
  );
}
