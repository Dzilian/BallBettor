# BallBettor - AI-Powered Football Betting Platform

A professional Next.js web platform for football betting intelligence, parlay building, live match tracking, and AI-powered insights inspired by Sky Bet and Sofascore.

## Tech Stack

- **Frontend**: Next.js 16 with React 19, TypeScript, TailwindCSS (dark sportsbook UI)
- **Backend**: Express.js API routes
- **Database**: PostgreSQL with Drizzle ORM
- **APIs**: Football-Data.org (live matches, teams, results)
- **State**: Zustand for client-side state

## Project Structure

```
ballbettor/
├── app/                      # Next.js App Router
│   ├── api/                  # API routes (Express-style)
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page
│   ├── matches/              # Match center pages
│   ├── live/                 # Live matches
│   ├── parlays/              # Parlay builder
│   ├── tracker/              # Bet tracker
│   └── dashboard/            # Analytics dashboard
├── components/               # Reusable React components
│   ├── ui/                   # Base UI components
│   ├── cards/                # Match, odds, parlay cards
│   └── layouts/              # Page layouts
├── lib/                      # Utilities
│   ├── api.ts                # API client
│   ├── store.ts              # Zustand stores
│   ├── db.ts                 # Database connection
│   └── utils.ts              # Helpers
├── styles/                   # Global styles
├── public/                   # Static assets
├── .env.local                # Environment variables
└── package.json
```

## Environment Variables

Create `.env.local`:

```env
FOOTBALL_DATA_API_KEY=9354aef5fd73451293f79cb37c59f713
DATABASE_URL=postgresql://user:password@localhost:5432/ballbettor
NODE_ENV=development
```

## Features

### 1. Match Center
- Today, tomorrow, yesterday matches
- Brazilian leagues + European leagues
- Teams, kickoff time, odds, basic stats

### 2. Match Details
- Form (last 5-10 games)
- Head-to-head history
- Home/away stats
- Goals, corners, cards averages
- Sky Bet-style betting markets

### 3. Betting Markets
- Match Result (1X2)
- Double Chance
- Draw No Bet
- Over/Under (Full + First Half)
- BTTS
- Corners (Over/Under)
- Cards (Over/Under)
- Player props (shots on target, fouls, cards)

### 4. AI Betting Insights
- Probability % for each outcome
- Value bet detection (EV+)
- Suggested bets tagged as SAFE, VALUE, RISKY

### 5. Parlay Builder
- Select any market
- Combine into parlays
- Show total odds, probability %, potential return

### 6. AI Suggested Parlays
- Auto-generate 4 risk tiers: SAFE, MEDIUM, HIGH RISK, ULTRA (20+ legs)
- Show legs, odds, probability, risk level

### 7. Bet Tracker
- Log single bets and parlays
- Track stake, odds, profit/loss, status
- Dashboard: total profit, ROI %, win rate, best market

### 8. Live Matches
- Score, time (minute), live stats
- Auto-refresh every 20-30 seconds
- Live AI insights (pressure, momentum, red cards)

### 9. Analytics Dashboard
- Past bets performance
- Best leagues
- Best bet types

## Getting Started

```bash
# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local

# Run development server
pnpm dev

# Open http://localhost:3000
```

## Database Setup

```bash
# Generate migrations
pnpm drizzle-kit generate

# Run migrations
pnpm drizzle-kit migrate
```

## API Endpoints

- `GET /api/matches` - All matches
- `GET /api/matches/live` - Live matches only
- `GET /api/matches/:id` - Match details
- `GET /api/odds/:matchId` - Betting odds for match
- `POST /api/bets` - Log a bet
- `GET /api/bets` - User's bet history
- `GET /api/parlays/suggested` - AI suggested parlays

## Design

- Dark mode sportsbook aesthetic (Sky Bet inspired)
- Clean odds display
- Bet slip style UI
- Responsive mobile-first design
- TailwindCSS for styling

## Rules

- All bets must be data-driven
- Do NOT generate random picks
- Use stats + probabilities
- Handle missing data gracefully
- No user API keys needed (backend handles all)

## Next Steps

1. Set up PostgreSQL database
2. Create Drizzle schema for matches, bets, parlays
3. Build API routes for Football-Data.org integration
4. Create UI components for match cards, odds, betslip
5. Implement parlay builder logic
6. Add live refresh with WebSocket or polling
7. Build AI insights engine
8. Deploy to production
