import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combine classnames with Tailwind CSS merge
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format date to readable string
 */
export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Format time only
 */
export function formatTime(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Get time until match
 */
export function getTimeUntilMatch(kickoffTime: Date | string): string {
  const now = new Date();
  const kickoff = new Date(kickoffTime);
  const diff = kickoff.getTime() - now.getTime();

  if (diff < 0) return 'Started';

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  if (hours > 24) {
    const days = Math.floor(hours / 24);
    return `${days}d ${hours % 24}h`;
  }

  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

/**
 * Get match status badge
 */
export function getMatchStatusBadge(status: string): string {
  const statusMap: Record<string, string> = {
    SCHEDULED: 'Scheduled',
    LIVE: 'Live',
    IN_PLAY: 'Live',
    PAUSED: 'Paused',
    FINISHED: 'Finished',
    POSTPONED: 'Postponed',
    CANCELLED: 'Cancelled',
    SUSPENDED: 'Suspended',
  };
  return statusMap[status] || status;
}

/**
 * Get match status color
 */
export function getMatchStatusColor(status: string): string {
  const colorMap: Record<string, string> = {
    SCHEDULED: 'bg-blue-500',
    LIVE: 'bg-red-500',
    IN_PLAY: 'bg-red-500',
    PAUSED: 'bg-yellow-500',
    FINISHED: 'bg-gray-500',
    POSTPONED: 'bg-orange-500',
    CANCELLED: 'bg-red-700',
    SUSPENDED: 'bg-orange-700',
  };
  return colorMap[status] || 'bg-gray-500';
}

/**
 * Truncate text
 */
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}

/**
 * Generate unique ID
 */
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Get risk level color
 */
export function getRiskLevelColor(riskLevel: string): string {
  const colorMap: Record<string, string> = {
    SAFE: 'bg-green-500',
    VALUE: 'bg-blue-500',
    RISKY: 'bg-red-500',
    MEDIUM: 'bg-yellow-500',
    HIGH_RISK: 'bg-orange-500',
    ULTRA: 'bg-red-700',
  };
  return colorMap[riskLevel] || 'bg-gray-500';
}

/**
 * Get risk level badge text
 */
export function getRiskLevelBadge(riskLevel: string): string {
  const badgeMap: Record<string, string> = {
    SAFE: '🔒 Safe',
    VALUE: '💰 Value',
    RISKY: '⚠️ Risky',
    MEDIUM: '⚡ Medium',
    HIGH_RISK: '🔥 High Risk',
    ULTRA: '💥 Ultra',
  };
  return badgeMap[riskLevel] || riskLevel;
}
