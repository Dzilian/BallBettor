'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { PageLayout } from '@/components/layouts/PageLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { MatchCard } from '@/components/cards/MatchCard';
import { getLiveMatches } from '@/lib/api/football-data';

interface Match {
  id: number;
  homeTeam: { name: string };
  awayTeam: { name: string };
  utcDate: string;
  status: string;
  score: { fullTime: { home: number | null; away: number | null } };
  competition: { name: string };
  odds?: { home: number; draw: number; away: number };
}

export default function LivePage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    const fetchLiveMatches = async () => {
      try {
        const data = await getLiveMatches();
        setMatches(data);
        setLastUpdated(new Date());
      } catch (error) {
        console.error('Failed to fetch live matches:', error);
      } finally {
        setLoading(false);
      }
    };

    // Initial fetch
    fetchLiveMatches();

    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchLiveMatches, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <PageLayout
      title="🔴 Live Matches"
      description={`${matches.length} matches currently live${lastUpdated ? ` • Updated ${lastUpdated.toLocaleTimeString()}` : ''}`}
      className="lg:col-span-3"
    >
      {loading ? (
        <div className="col-span-full space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-24 bg-slate-800 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : matches.length > 0 ? (
        <div className="col-span-full space-y-3">
          {matches.map((match) => (
            <Link key={match.id} href={`/matches/${match.id}`}>
              <MatchCard
                matchId={match.id}
                homeTeam={match.homeTeam.name}
                awayTeam={match.awayTeam.name}
                kickoffTime={match.utcDate}
                status={match.status}
                homeScore={match.score.fullTime.home}
                awayScore={match.score.fullTime.away}
                odds={match.odds || { home: 2.0, draw: 3.0, away: 3.5 }}
              />
            </Link>
          ))}
        </div>
      ) : (
        <Card className="col-span-full">
          <CardContent className="text-center py-12">
            <p className="text-slate-400 text-lg">No live matches at the moment</p>
            <p className="text-slate-500 text-sm mt-2">Check back soon or browse upcoming matches</p>
          </CardContent>
        </Card>
      )}

      {/* Live Alerts */}
      {matches.length > 0 && (
        <Card className="col-span-full mt-6">
          <CardContent className="py-4">
            <div className="text-sm text-slate-400">
              <p className="mb-2">
                <strong>⚡ Live Alert:</strong> High pressure detected in 2 matches
              </p>
              <p>
                <strong>🎯 Opportunity:</strong> Corner probability increased in Liverpool vs City
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </PageLayout>
  );
}
