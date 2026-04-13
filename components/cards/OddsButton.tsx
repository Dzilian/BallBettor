'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface OddsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  odds: number;
  selected?: boolean;
  probability?: number;
}

export function OddsButton({
  label,
  odds,
  selected = false,
  probability,
  className,
  ...props
}: OddsButtonProps) {
  return (
    <button
      className={cn(
        'flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all',
        selected
          ? 'border-emerald-500 bg-emerald-900 bg-opacity-30'
          : 'border-slate-700 bg-slate-800 hover:border-slate-600',
        className
      )}
      {...props}
    >
      <span className="text-xs text-slate-400 mb-1">{label}</span>
      <span className="text-lg font-bold text-white">{odds.toFixed(2)}</span>
      {probability && (
        <span className="text-xs text-slate-400 mt-1">{probability.toFixed(0)}%</span>
      )}
    </button>
  );
}
