'use client';

import Link from 'next/link';
import { RotateCcw } from 'lucide-react';
import { useEffect } from 'react';

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 px-6 py-16 text-slate-900 dark:bg-[#0b0f17] dark:text-slate-100">
      <div className="w-full max-w-md text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
          Something went wrong
        </p>
        <h1 className="mt-3 text-2xl font-bold tracking-tight">This page could not be loaded</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
          Try again, or return to the home page. If the problem persists, contact support.
        </p>
        {error.digest ? (
          <p className="mt-4 text-xs text-slate-400">Reference: {error.digest}</p>
        ) : null}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:outline-none dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            <RotateCcw className="size-4" />
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
