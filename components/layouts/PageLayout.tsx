'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface PageLayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  className?: string;
}

export function PageLayout({ children, title, description, className }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-900">
      {/* Navigation */}
      <nav className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold text-emerald-500">⚽</div>
            <span className="text-xl font-bold text-white">BallBettor</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Home
            </Link>
            <Link
              href="/matches"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Matches
            </Link>
            <Link
              href="/live"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Live
            </Link>
            <Link
              href="/parlays"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Parlays
            </Link>
            <Link
              href="/tracker"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Tracker
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {title && (
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
            {description && <p className="text-slate-400">{description}</p>}
          </div>
        )}

        <div className={cn('grid grid-cols-1 lg:grid-cols-3 gap-6', className)}>
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 border-t border-slate-700 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-slate-400 text-sm">
          <p>© 2024 BallBettor. All rights reserved. Betting involves risk.</p>
        </div>
      </footer>
    </div>
  );
}
