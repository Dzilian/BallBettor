/**
 * Convert decimal odds to probability percentage
 * @param odds Decimal odds (e.g., 2.5)
 * @returns Probability as percentage (0-100)
 */
export function oddsToProbability(odds: number): number {
  if (odds <= 0) return 0;
  return Math.round((1 / odds) * 100);
}

/**
 * Convert probability percentage to decimal odds
 * @param probability Probability as percentage (0-100)
 * @returns Decimal odds
 */
export function probabilityToOdds(probability: number): number {
  if (probability <= 0 || probability > 100) return 0;
  return parseFloat((100 / probability).toFixed(2));
}

/**
 * Calculate combined odds for a parlay
 * @param odds Array of decimal odds
 * @returns Combined decimal odds
 */
export function calculateCombinedOdds(odds: number[]): number {
  if (odds.length === 0) return 0;
  return odds.reduce((acc, odd) => acc * odd, 1);
}

/**
 * Calculate combined probability for a parlay
 * @param odds Array of decimal odds
 * @returns Combined probability as percentage
 */
export function calculateCombinedProbability(odds: number[]): number {
  if (odds.length === 0) return 0;
  const probability = odds.reduce((acc, odd) => {
    return acc * (1 / odd);
  }, 1);
  return Math.round(probability * 100);
}

/**
 * Calculate potential return from a bet
 * @param stake Bet stake amount
 * @param odds Decimal odds
 * @returns Potential return (stake + profit)
 */
export function calculateReturn(stake: number, odds: number): number {
  return stake * odds;
}

/**
 * Calculate profit from a bet
 * @param stake Bet stake amount
 * @param odds Decimal odds
 * @returns Profit (return - stake)
 */
export function calculateProfit(stake: number, odds: number): number {
  return stake * (odds - 1);
}

/**
 * Calculate expected value (EV) of a bet
 * @param stake Bet stake
 * @param odds Decimal odds
 * @param probability Actual probability (0-1)
 * @returns Expected value
 */
export function calculateEV(stake: number, odds: number, probability: number): number {
  const impliedProbability = 1 / odds;
  const ev = (probability * (stake * odds)) - (stake * (1 - probability));
  return ev;
}

/**
 * Detect if a bet is a value bet (EV+)
 * @param odds Decimal odds
 * @param probability Actual probability (0-1)
 * @returns True if EV is positive
 */
export function isValueBet(odds: number, probability: number): boolean {
  const impliedProbability = 1 / odds;
  return probability > impliedProbability;
}

/**
 * Format odds display
 * @param odds Decimal odds
 * @returns Formatted string (e.g., "2.50")
 */
export function formatOdds(odds: number): string {
  return odds.toFixed(2);
}

/**
 * Format currency
 * @param amount Amount in currency
 * @returns Formatted string (e.g., "$10.00")
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

/**
 * Calculate ROI percentage
 * @param profit Total profit
 * @param staked Total amount staked
 * @returns ROI as percentage
 */
export function calculateROI(profit: number, staked: number): number {
  if (staked === 0) return 0;
  return Math.round((profit / staked) * 100);
}

/**
 * Calculate win rate
 * @param wins Number of winning bets
 * @param total Total number of bets
 * @returns Win rate as percentage
 */
export function calculateWinRate(wins: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((wins / total) * 100);
}
