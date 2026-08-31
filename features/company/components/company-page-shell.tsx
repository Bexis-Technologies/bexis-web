'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  BarChart3,
  BriefcaseBusiness,
  FileCheck2,
  FileText,
  LayoutGrid,
  Lightbulb,
  MessageSquareText,
  Settings,
  UserRound,
  Users,
  Menu,
  X,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';

const navItems = [
  { label: 'Overview', href: '/company/dashboard', icon: LayoutGrid },
  { label: 'Jobs', href: '/company/jobs', icon: BriefcaseBusiness },
  { label: 'Applications', href: '/company/applications', badge: '0', icon: FileText },
  { label: 'Candidates', href: '/company/candidates', icon: Users },
  { label: 'Interviews', href: '/company/interviews', icon: MessageSquareText },
  { label: 'Evidence', href: '/company/applications', icon: FileCheck2 },
  { label: 'Insights', href: '/company/reports', icon: Lightbulb },
  { label: 'Reports', href: '/company/reports', icon: BarChart3 },
  { label: 'Team', href: '/company/team', icon: UserRound },
  { label: 'Settings', href: '/company/dashboard?tab=settings', icon: Settings },
];

export function CompanyPageShell({
  title,
  subtitle,
  active,
  children,
}: {
  title: string;
  subtitle?: string;
  active: 'dashboard' | 'jobs' | 'applications' | 'candidates' | 'interviews' | 'reports' | 'team' | 'settings';
  children: ReactNode;
}) {
  const [isNavigationOpen, setIsNavigationOpen] = useState(false);

  return (
    <main data-company-page className="flex min-h-screen bg-[var(--bexis-canvas)] text-[var(--bexis-text)]">
      {isNavigationOpen ? (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsNavigationOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50"
        />
      ) : null}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[240px] -translate-x-full flex-col bg-[var(--bexis-sidebar)] px-4 py-5 text-white transition-transform ${isNavigationOpen ? 'translate-x-0' : ''}`}>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="mb-7 flex items-center justify-between gap-3 px-2">
            <div className="flex items-center gap-3">
            <div className="grid size-8 place-items-center rounded-lg bg-[var(--bexis-sidebar-raised)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]">
              <Image
                src="/BEXIS%20LOGO.PNG"
                alt="BEXIS"
                width={18}
                height={18}
                className="rounded-md"
              />
            </div>
            <div>
              <div className="text-[11px] font-semibold tracking-tight text-white">BEXIS</div>
              <div className="text-[10px] text-slate-300">Beyond the résumé.</div>
            </div>
            </div>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setIsNavigationOpen(false)}
              className="grid size-8 place-items-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="mb-5 px-2 text-[10px] font-semibold tracking-[0.22em] text-slate-400 uppercase">
            Employer
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                (active === 'dashboard' && item.href === '/company/dashboard') ||
                (active === 'jobs' && item.href === '/company/jobs') ||
                (active === 'applications' && item.href === '/company/applications') ||
                (active === 'candidates' && item.href === '/company/candidates') ||
                (active === 'interviews' && item.href === '/company/interviews') ||
                (active === 'reports' && item.href === '/company/reports') ||
                (active === 'team' && item.href === '/company/team') ||
                (active === 'settings' && item.href === '/company/dashboard?tab=settings');

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsNavigationOpen(false)}
                  className={[
                    'flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors',
                    isActive
                      ? 'bg-[var(--bexis-primary)] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white',
                  ].join(' ')}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="size-4" />
                    {item.label}
                  </span>
                  {item.badge ? (
                    <span className="grid min-w-6 place-items-center rounded-full bg-[#e2e8f0] px-1.5 py-0.5 text-[10px] font-semibold text-[#0f172a]">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-2.5">
          <div className="grid size-9 place-items-center rounded-full bg-[#e2e8f0] text-sm font-semibold text-[#0f172a]">
            SC
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-medium text-white">Sarah Chen</div>
            <div className="text-[11px] text-slate-300">HR Manager</div>
          </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1 bg-[var(--bexis-canvas)] px-4 py-5 sm:px-6 sm:py-6">
        <div className="mx-auto max-w-[1400px]">
          <header className="mb-6 flex items-center justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                aria-label="Open navigation menu"
                onClick={() => setIsNavigationOpen(true)}
                className="grid size-10 shrink-0 place-items-center rounded-lg border border-[var(--bexis-border)] bg-[var(--bexis-surface)] text-[var(--bexis-text)]"
              >
                <Menu className="size-5" />
              </button>
              <div className="min-w-0">
              <h1 className="text-[28px] font-semibold tracking-[-0.05em] text-slate-900">{title}</h1>
              {subtitle ? <p className="mt-1 text-[13px] text-slate-500">{subtitle}</p> : null}
              </div>
            </div>
            <Link
              href="/company/jobs"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--bexis-primary)] px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-[var(--bexis-primary-hover)]"
            >
              + Create Job
            </Link>
          </header>

          {children}
        </div>
      </div>
    </main>
  );
}
