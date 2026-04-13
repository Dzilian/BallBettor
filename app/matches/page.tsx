'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { PageLayout } from '@/components/layouts/PageLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MatchCard } from '@/components/cards/MatchCard';
import { getMatches } from '@/lib/api/football-data';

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

const DAYS = ['Yesterday', 'Today', 'Tomorrow'];

export default function MatchesPage() {
  const [matches, setMatches] = useState<{ [key: string]: Match[] }>({});
  const [selectedDay, setSelectedDay] = useState('Today');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const formatDate = (d: Date) => d.toISOString().split('T')[0];

        const [yesterdayData, todayData, tomorrowData] = await Promise.all([
          getMatches({ dateFrom: formatDate(yesterday), dateTo: formatDate(yesterday) }),
          getMatches({ dateFrom: formatDate(today), dateTo: formatDate(today) }),
          getMatches({ dateFrom: formatDate(tomorrow), dateTo: formatDate(tomorrow) }),
        ]);

        setMatches({
          Yesterday: yesterdayData,
          Today: todayData,
          Tomorrow: tomorrowData,
        });
      } catch (error) {
        console.error('Failed to fetch matches:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  const selectedMatches = matches[selectedDay] || [];

  // Group by competition
  const groupedMatches = selectedMatches.reduce(
    (acc, match) => {
      const comp = match.competition.name;
      if (!acc[comp]) acc[comp] = [];
      acc[comp].push(match);
      return acc;
    },
    {} as { [key: string]: Match[] }
  );

  return (
    <PageLayout
      title="Match Center"
      description="Browse all upcoming and past football matches"
      className="lg:col-span-3"
    >
      {/* Day Selector */}
      <div className="col-span-full mb-6 flex gap-3">
        {DAYS.map((day) => (
          <Button
            key={day}
            variant={selectedDay === day ? 'primary' : 'secondary'}
            onClick={() => setSelectedDay(day)}
          >
            {day}
          </Button>
        ))}
      </div>

      {/* Matches by Competition */}
      {loading ? (
        <div className="col-span-full space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i}>
              <div className="h-6 bg-slate-800 rounded mb-3 w-40 animate-pulse" />
              <div className="space-y-3">
                {[...Array(3)].map((_, j) => (
                  <div key={j} className="h-24 bg-slate-800 rounded-lg animate-pulse" />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : Object.keys(groupedMatches).length > 0 ? (
        <div className="col-span-full space-y-8">
          {Object.entries(groupedMatches).map(([competition, compMatches]) => (
            <div key={competition}>
              <h2 className="text-lg font-bold text-white mb-3">{competition}</h2>
              <div className="space-y-3">
                {compMatches.map((match) => (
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
            </div>
          ))}
        </div>
      ) : (
        <Card className="col-span-full">
          <CardContent className="text-center py-12">
            <p className="text-slate-400 text-lg">No matches available for {selectedDay.toLowerCase()}</p>
          </CardContent>
        </Card>
      )}
    </PageLayout>
  );
}
