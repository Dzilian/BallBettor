'use client';

import React from 'react';
import { PageLayout } from '@/components/layouts/PageLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useBettingStore } from '@/lib/store/betting';
import { formatCurrency } from '@/lib/utils/odds';

export default function TrackerPage() {
  const { parlays, totalProfit, winRate, roiPercentage } = useBettingStore();

  const settled = parlays.filter((p) => p.status !== 'PENDING');
  const pending = parlays.filter((p) => p.status === 'PENDING');
  const won = parlays.filter((p) => p.status === 'WON');
  const lost = parlays.filter((p) => p.status === 'LOST');

  // Mock data for demonstration
  const mockBets = [
    {
      id: 1,
      type: 'Parlay',
      legs: 3,
      stake: 50,
      odds: 2.15,
      status: 'WON',
      return: 107.5,
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
    {
      id: 2,
      type: 'Single',
      legs: 1,
      stake: 100,
      odds: 1.8,
      status: 'WON',
      return: 180,
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    },
    {
      id: 3,
      type: 'Parlay',
      legs: 5,
      stake: 25,
      odds: 4.5,
      status: 'LOST',
      return: 0,
      date: new Date(Date.now() - 12 * 60 * 60 * 1000),
    },
  ];

  return (
    <PageLayout
      title="Bet Tracker"
      description="Track your bets and analyze performance"
      className="lg:col-span-3"
    >
      {/* Stats Grid */}
      <div className="col-span-full grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="text-center py-4">
            <div className="text-2xl font-bold text-emerald-400">{formatCurrency(totalProfit())}</div>
            <div className="text-xs text-slate-400 mt-1">Total Profit</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center py-4">
            <div className="text-2xl font-bold text-white">{winRate()}%</div>
            <div className="text-xs text-slate-400 mt-1">Win Rate</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center py-4">
            <div className="text-2xl font-bold text-white">{roiPercentage()}%</div>
            <div className="text-xs text-slate-400 mt-1">ROI</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center py-4">
            <div className="text-2xl font-bold text-white">{settled.length}</div>
            <div className="text-xs text-slate-400 mt-1">Settled Bets</div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Bets */}
      {pending.length > 0 && (
        <Card className="col-span-full mb-6">
          <CardHeader>
            <CardTitle>⏳ Pending Bets ({pending.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pending.map((bet) => (
                <div key={bet.id} className="flex justify-between items-center p-3 bg-slate-700 rounded">
                  <div>
                    <p className="font-semibold text-white">{bet.riskLevel} Parlay</p>
                    <p className="text-sm text-slate-400">{bet.selections.length} legs</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-emerald-400">@{bet.totalOdds.toFixed(2)}</p>
                    <p className="text-sm text-slate-400">{formatCurrency(bet.stake)}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Bet History */}
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Bet History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockBets.map((bet) => (
              <div
                key={bet.id}
                className={`p-4 rounded border ${
                  bet.status === 'WON'
                    ? 'bg-green-900 bg-opacity-20 border-green-700'
                    : 'bg-red-900 bg-opacity-20 border-red-700'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold text-white">{bet.type}</span>
                      <Badge variant={bet.status === 'WON' ? 'success' : 'danger'}>
                        {bet.status}
                      </Badge>
                      {bet.legs > 1 && (
                        <Badge variant="info">{bet.legs} legs</Badge>
                      )}
                    </div>
                    <p className="text-sm text-slate-400">
                      {bet.date.toLocaleDateString()} at {bet.date.toLocaleTimeString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-slate-400 mb-1">
                      {formatCurrency(bet.stake)} @ {bet.odds.toFixed(2)}
                    </div>
                    <div className={`font-bold ${
                      bet.status === 'WON' ? 'text-emerald-400' : 'text-red-400'
                    }`}>
                      {bet.status === 'WON' 
                        ? `+${formatCurrency(bet.return - bet.stake)}`
                        : `-${formatCurrency(bet.stake)}`
                      }
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance by Market */}
      <Card className="col-span-full lg:col-span-1 mt-6">
        <CardHeader>
          <CardTitle>Best Markets</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-400">Match Result</span>
            <span className="font-semibold text-white">+$1,200</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Over/Under</span>
            <span className="font-semibold text-white">+$450</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Corners</span>
            <span className="font-semibold text-white">+$800</span>
          </div>
        </CardContent>
      </Card>

      {/* Performance by League */}
      <Card className="col-span-full lg:col-span-1 mt-6">
        <CardHeader>
          <CardTitle>Best Leagues</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-400">Premier League</span>
            <span className="font-semibold text-white">68% Win</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">La Liga</span>
            <span className="font-semibold text-white">55% Win</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Brasileirão</span>
            <span className="font-semibold text-white">62% Win</span>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card className="col-span-full lg:col-span-1 mt-6">
        <CardHeader>
          <CardTitle>💡 Recommendations</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-400 space-y-2">
          <p>✓ Focus on Premier League (highest ROI)</p>
          <p>✓ Corners market is your best performer</p>
          <p>⚠️ Reduce parlay size on weekends</p>
        </CardContent>
      </Card>
    </PageLayout>
  );
}
