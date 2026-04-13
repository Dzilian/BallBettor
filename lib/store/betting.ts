import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface BetSelection {
  matchId: number;
  homeTeam: string;
  awayTeam: string;
  market: string;
  selection: string;
  odds: number;
  riskLevel?: 'SAFE' | 'VALUE' | 'RISKY';
}

export interface Parlay {
  id: string;
  selections: BetSelection[];
  stake: number;
  totalOdds: number;
  potentialReturn: number;
  probability: number;
  riskLevel: 'SAFE' | 'MEDIUM' | 'HIGH_RISK' | 'ULTRA';
  status: 'PENDING' | 'WON' | 'LOST' | 'VOID';
  createdAt: Date;
  settledAt?: Date;
}

export interface BettingStore {
  // Betslip
  betslip: BetSelection[];
  stake: number;
  addToBetslip: (selection: BetSelection) => void;
  removeFromBetslip: (matchId: number, market: string) => void;
  clearBetslip: () => void;
  setStake: (stake: number) => void;

  // Calculated values
  totalOdds: () => number;
  potentialReturn: () => number;
  probability: () => number;

  // Parlays
  parlays: Parlay[];
  addParlay: (parlay: Parlay) => void;
  updateParlay: (id: string, parlay: Partial<Parlay>) => void;
  removeParlay: (id: string) => void;

  // Stats
  totalProfit: () => number;
  winRate: () => number;
  roiPercentage: () => number;
}

export const useBettingStore = create<BettingStore>()(
  persist(
    (set, get) => ({
      betslip: [],
      stake: 10,
      parlays: [],

      addToBetslip: (selection) =>
        set((state) => {
          const existing = state.betslip.find(
            (s) => s.matchId === selection.matchId && s.market === selection.market
          );
          if (existing) return state;
          return { betslip: [...state.betslip, selection] };
        }),

      removeFromBetslip: (matchId, market) =>
        set((state) => ({
          betslip: state.betslip.filter(
            (s) => !(s.matchId === matchId && s.market === market)
          ),
        })),

      clearBetslip: () => set({ betslip: [], stake: 10 }),

      setStake: (stake) => set({ stake }),

      totalOdds: () => {
        const { betslip } = get();
        return betslip.reduce((acc, sel) => acc * sel.odds, 1);
      },

      potentialReturn: () => {
        const { stake, betslip } = get();
        const totalOdds = betslip.reduce((acc, sel) => acc * sel.odds, 1);
        return stake * totalOdds;
      },

      probability: () => {
        const { betslip } = get();
        if (betslip.length === 0) return 0;
        const probability = betslip.reduce((acc, sel) => {
          const prob = 1 / sel.odds;
          return acc * prob;
        }, 1);
        return Math.round(probability * 100);
      },

      addParlay: (parlay) =>
        set((state) => ({
          parlays: [...state.parlays, parlay],
        })),

      updateParlay: (id, updates) =>
        set((state) => ({
          parlays: state.parlays.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        })),

      removeParlay: (id) =>
        set((state) => ({
          parlays: state.parlays.filter((p) => p.id !== id),
        })),

      totalProfit: () => {
        const { parlays } = get();
        return parlays.reduce((acc, p) => {
          if (p.status === 'WON') return acc + (p.potentialReturn - p.stake);
          if (p.status === 'LOST') return acc - p.stake;
          return acc;
        }, 0);
      },

      winRate: () => {
        const { parlays } = get();
        const settled = parlays.filter((p) => p.status !== 'PENDING');
        if (settled.length === 0) return 0;
        const won = settled.filter((p) => p.status === 'WON').length;
        return Math.round((won / settled.length) * 100);
      },

      roiPercentage: () => {
        const { parlays } = get();
        const totalStaked = parlays.reduce((acc, p) => acc + p.stake, 0);
        if (totalStaked === 0) return 0;
        const totalProfit = get().totalProfit();
        return Math.round((totalProfit / totalStaked) * 100);
      },
    }),
    {
      name: 'betting-store',
      storage: typeof window !== 'undefined' ? (localStorage as any) : undefined,
    }
  )
);
