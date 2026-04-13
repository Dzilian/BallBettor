'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatTime, getTimeUntilMatch, getMatchStatusColor } from '@/lib/utils';

interface MatchCardProps {
  matchId: number;
  homeTeam: string;
  awayTeam: string;
  kickoffTime: string;
  status: string;
  homeScore?: number | null;
  awayScore?: number | null;
  odds?: {
    home: number;
    draw: number;
    away: number;
  };
  onClick?: () => void;
}

export function MatchCard({
  matchId,
  homeTeam,
  awayTeam,
  kickoffTime,
  status,
  homeScore,
  awayScore,
  odds,
  onClick,
}: MatchCardProps) {
  const isLive = status === 'LIVE' || status === 'IN_PLAY';
  const isFinished = status === 'FINISHED';

  return (
    <Card hover onClick={onClick} className="cursor-pointer">
      <CardContent>
        {/* Header with time and status */}
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-slate-400">{formatTime(kickoffTime)}</span>
          <Badge
            variant={isLive ? 'danger' : isFinished ? 'default' : 'info'}
            className={getMatchStatusColor(status)}
          >
            {isLive ? '🔴 LIVE' : isFinished ? 'FT' : getTimeUntilMatch(kickoffTime)}
          </Badge>
        </div>

        {/* Teams and Score */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold text-white flex-1">{homeTeam}</span>
            {isLive || isFinished ? (
              <span className="text-2xl font-bold text-white mx-3">{homeScore}</span>
            ) : null}
          </div>
          <div className="flex justify-between items-center">
            <span className="font-semibold text-white flex-1">{awayTeam}</span>
            {isLive || isFinished ? (
              <span className="text-2xl font-bold text-white mx-3">{awayScore}</span>
            ) : null}
          </div>
        </div>

        {/* Odds */}
        {odds && !isFinished && (
          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-700">
            <div className="text-center">
              <div className="text-xs text-slate-400">1</div>
              <div className="font-bold text-emerald-400">{odds.home.toFixed(2)}</div>
            </div>
            <div className="text-center">
              <div className="text-xs text-slate-400">X</div>
              <div className="font-bold text-emerald-400">{odds.draw.toFixed(2)}</div>
            </div>
            <div className="text-center">
              <div className="text-xs text-slate-400">2</div>
              <div className="font-bold text-emerald-400">{odds.away.toFixed(2)}</div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
