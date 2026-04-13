'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { PageLayout } from '@/components/layouts/PageLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { MatchCard } from '@/components/cards/MatchCard';
import { getMatches } from '@/lib/api/football-data';

interface Match {
  id: number;
  homeTeam: { name: string };
  awayTeam: { name: string };
  utcDate: string;
  status: string;
  score: { fullTime: { home: number | null; away: number | null } };
  odds?: { home: number; draw: number; away: number };
}

export default function Home() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const data = await getMatches({
          status: 'SCHEDULED',
          dateFrom: new Date().toISOString().split('T')[0],
          dateTo: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        });
        setMatches(data.slice(0, 6));
      } catch (error) {
        console.error('Failed to fetch matches:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  return (
    <PageLayout title="BallBettor" description="AI-Powered Football Betting Intelligence">
      {/* Main Content */}
      <div className="lg:col-span-2 space-y-6">
        {/* Featured AI Insight */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>🧠</span> Featured AI Insight
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <h3 className="font-bold text-white mb-1">
                  Pressure-driven corner opportunities in Brazil fixtures
                </h3>
                <p className="text-sm text-slate-400">
                  Palmeiras and Flamengo show elevated corner rates when facing defensive pressure.
                  Look for Over 9.5 Corners in their upcoming matches.
                </p>
              </div>
              <div className="flex gap-2 pt-2">
                <Badge variant="success">💰 VALUE</Badge>
                <Badge variant="warning">⚠️ Medium Risk</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Today's Matches */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-white">Upcoming Matches</h2>
            <Link href="/matches">
              <Button variant="ghost" size="sm">
                View All →
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-24 bg-slate-800 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : matches.length > 0 ? (
            <div className="space-y-3">
              {matches.map((match) => (
                <Link key={match.id} href={`/matches/${match.id}`}>
                  <MatchCard
                    matchId={match.id}
                    homeTeam={match.homeTeam.name}
                    awayTeam={match.awayTeam.name}
                    kickoffTime={match.utcDate}
                    status={match.status}
                    odds={match.odds || { home: 2.0, draw: 3.0, away: 3.5 }}
                  />
                </Link>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-8">
                <p className="text-slate-400">No matches available</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="text-center py-4">
              <div className="text-2xl font-bold text-emerald-400">+$2,450</div>
              <div className="text-xs text-slate-400 mt-1">Total Profit</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center py-4">
              <div className="text-2xl font-bold text-white">62%</div>
              <div className="text-xs text-slate-400 mt-1">Win Rate</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center py-4">
              <div className="text-2xl font-bold text-white">18.5%</div>
              <div className="text-xs text-slate-400 mt-1">ROI</div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link href="/matches">
              <Button variant="primary" size="md" className="w-full">
                Browse Matches
              </Button>
            </Link>
            <Link href="/live">
              <Button variant="secondary" size="md" className="w-full">
                Watch Live
              </Button>
            </Link>
            <Link href="/parlays">
              <Button variant="secondary" size="md" className="w-full">
                Build Parlay
              </Button>
            </Link>
            <Link href="/tracker">
              <Button variant="secondary" size="md" className="w-full">
                Bet Tracker
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* AI Parlays */}
        <Card>
          <CardHeader>
            <CardTitle>🤖 AI Suggested Parlays</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 bg-green-900 bg-opacity-30 rounded border border-green-700">
              <div className="text-xs font-semibold text-green-300 mb-1">🔒 SAFE</div>
              <div className="text-sm font-bold text-white mb-1">3 Legs</div>
              <div className="text-emerald-400 font-bold">@2.15</div>
            </div>
            <div className="p-3 bg-yellow-900 bg-opacity-30 rounded border border-yellow-700">
              <div className="text-xs font-semibold text-yellow-300 mb-1">💰 MEDIUM</div>
              <div className="text-sm font-bold text-white mb-1">5 Legs</div>
              <div className="text-emerald-400 font-bold">@4.50</div>
            </div>
            <Link href="/parlays">
              <Button variant="primary" size="sm" className="w-full">
                View All Parlays
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Info */}
        <Card>
          <CardContent className="text-sm text-slate-400 py-4">
            <p className="mb-2">
              <strong>💡 Tip:</strong> Use AI insights to find value bets with positive expected value.
            </p>
            <p>
              <strong>⚠️ Remember:</strong> Betting involves risk. Only bet what you can afford to lose.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
}
