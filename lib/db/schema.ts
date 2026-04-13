import { pgTable, text, integer, decimal, timestamp, boolean, varchar, jsonb } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

// Teams
export const teams = pgTable('teams', {
  id: integer().primaryKey(),
  name: text().notNull(),
  code: varchar({ length: 3 }),
  crest: text(),
  createdAt: timestamp().defaultNow(),
});

// Competitions (leagues)
export const competitions = pgTable('competitions', {
  id: integer().primaryKey(),
  name: text().notNull(),
  code: varchar({ length: 10 }),
  areaName: text(),
  season: integer(),
  createdAt: timestamp().defaultNow(),
});

// Matches
export const matches = pgTable('matches', {
  id: integer().primaryKey(),
  competitionId: integer().references(() => competitions.id),
  homeTeamId: integer().references(() => teams.id),
  awayTeamId: integer().references(() => teams.id),
  status: varchar({ length: 50 }).notNull(), // SCHEDULED, LIVE, FINISHED, POSTPONED
  utcDate: timestamp().notNull(),
  homeScore: integer(),
  awayScore: integer(),
  homeTeamName: text(),
  awayTeamName: text(),
  competitionName: text(),
  season: integer(),
  matchday: integer(),
  stage: text(),
  // Stats
  possession: jsonb(), // { home: 45, away: 55 }
  shots: jsonb(),
  shotsOnTarget: jsonb(),
  corners: jsonb(),
  fouls: jsonb(),
  cards: jsonb(), // { home: { yellow: 2, red: 0 }, away: { yellow: 1, red: 0 } }
  // Form data
  homeForm: text(), // "WWDLL"
  awayForm: text(),
  homeAvgGoals: decimal('3,2'),
  awayAvgGoals: decimal('3,2'),
  homeAvgCorners: decimal('3,2'),
  awayAvgCorners: decimal('3,2'),
  // Sync
  lastUpdated: timestamp().defaultNow(),
  createdAt: timestamp().defaultNow(),
});

// Betting Odds/Markets
export const odds = pgTable('odds', {
  id: integer().primaryKey(),
  matchId: integer().references(() => matches.id),
  market: varchar({ length: 50 }).notNull(), // 1X2, OVER_UNDER, BTTS, CORNERS, CARDS, etc.
  selection: varchar({ length: 50 }).notNull(), // 1, X, 2, OVER_2.5, UNDER_2.5, etc.
  odds: decimal('5,2').notNull(),
  probability: decimal('5,2'), // Calculated or from API
  bookmaker: varchar({ length: 50 }), // Sky Bet, Bet365, etc.
  lastUpdated: timestamp().defaultNow(),
  createdAt: timestamp().defaultNow(),
});

// User Bets
export const bets = pgTable('bets', {
  id: integer().primaryKey(),
  userId: text().notNull(), // From auth
  matchId: integer().references(() => matches.id),
  market: varchar({ length: 50 }).notNull(),
  selection: varchar({ length: 50 }).notNull(),
  odds: decimal('5,2').notNull(),
  stake: decimal('10,2').notNull(),
  status: varchar({ length: 20 }).notNull(), // PENDING, WON, LOST, VOID
  potentialReturn: decimal('10,2'),
  actualReturn: decimal('10,2'),
  riskLevel: varchar({ length: 20 }), // SAFE, VALUE, RISKY
  createdAt: timestamp().defaultNow(),
  settledAt: timestamp(),
});

// Parlays (Accas)
export const parlays = pgTable('parlays', {
  id: integer().primaryKey(),
  userId: text().notNull(),
  name: varchar({ length: 100 }),
  riskLevel: varchar({ length: 20 }).notNull(), // SAFE, MEDIUM, HIGH_RISK, ULTRA
  totalOdds: decimal('10,4').notNull(),
  probability: decimal('5,2'),
  stake: decimal('10,2').notNull(),
  status: varchar({ length: 20 }).notNull(), // PENDING, WON, LOST, VOID
  potentialReturn: decimal('10,2'),
  actualReturn: decimal('10,2'),
  legCount: integer(),
  legs: jsonb().notNull(), // Array of { matchId, market, selection, odds }
  aiGenerated: boolean().default(false),
  createdAt: timestamp().defaultNow(),
  settledAt: timestamp(),
});

// AI Insights
export const aiInsights = pgTable('aiInsights', {
  id: integer().primaryKey(),
  matchId: integer().references(() => matches.id),
  insightType: varchar({ length: 50 }).notNull(), // PRESSURE, MOMENTUM, RED_CARD_RISK, GOAL_LIKELY, CORNER_LIKELY
  description: text(),
  confidence: decimal('3,2'),
  suggestedBet: varchar({ length: 100 }),
  createdAt: timestamp().defaultNow(),
});

// Parlay Templates (AI Suggested)
export const parlaySuggestions = pgTable('parlaySuggestions', {
  id: integer().primaryKey(),
  riskLevel: varchar({ length: 20 }).notNull(), // SAFE, MEDIUM, HIGH_RISK, ULTRA
  legs: jsonb().notNull(), // Array of { matchId, market, selection, odds }
  totalOdds: decimal('10,4').notNull(),
  probability: decimal('5,2'),
  description: text(),
  createdAt: timestamp().defaultNow(),
  expiresAt: timestamp(),
});
