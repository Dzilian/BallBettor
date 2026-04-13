'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useBettingStore } from '@/lib/store/betting';
import { formatCurrency } from '@/lib/utils/odds';

export function Betslip() {
  const {
    betslip,
    stake,
    setStake,
    removeFromBetslip,
    clearBetslip,
    totalOdds,
    potentialReturn,
    probability,
  } = useBettingStore();

  if (betslip.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-8">
          <p className="text-slate-400">No selections yet</p>
          <p className="text-sm text-slate-500">Add selections to build your bet</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Betslip</CardTitle>
      </CardHeader>

      <CardContent>
        {/* Selections */}
        <div className="space-y-2 mb-4">
          {betslip.map((selection) => (
            <div
              key={`${selection.matchId}-${selection.market}`}
              className="flex justify-between items-center p-2 bg-slate-700 rounded"
            >
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">
                  {selection.homeTeam} vs {selection.awayTeam}
                </p>
                <p className="text-xs text-slate-400">
                  {selection.market} • {selection.selection}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-emerald-400">{selection.odds.toFixed(2)}</span>
                <button
                  onClick={() => removeFromBetslip(selection.matchId, selection.market)}
                  className="text-red-400 hover:text-red-300 text-sm"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Stake Input */}
        <div className="mb-4">
          <label className="block text-sm text-slate-400 mb-2">Stake</label>
          <input
            type="number"
            value={stake}
            onChange={(e) => setStake(parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white"
            min="0"
            step="0.50"
          />
        </div>

        {/* Summary */}
        <div className="space-y-2 text-sm mb-4">
          <div className="flex justify-between">
            <span className="text-slate-400">Odds</span>
            <span className="font-semibold text-white">{totalOdds().toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Probability</span>
            <span className="font-semibold text-white">{probability()}%</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-slate-700">
            <span className="text-slate-400">Potential Return</span>
            <span className="font-bold text-emerald-400">{formatCurrency(potentialReturn())}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter>
        <div className="flex gap-2 w-full">
          <Button variant="secondary" size="sm" onClick={clearBetslip} className="flex-1">
            Clear
          </Button>
          <Button variant="primary" size="sm" className="flex-1">
            Place Bet
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
