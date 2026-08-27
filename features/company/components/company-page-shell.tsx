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
} from 'lucide-react';
import type { ReactNode } from 'react';

const navItems = [
  { label: 'Overview', href: '/company/dashboard', icon: LayoutGrid },
  { label: 'Jobs', href: '/company/jobs', icon: BriefcaseBusiness },
  { label: 'Applications', href: '/company/applications', badge: '0', icon: FileText },
  { label: 'Candidates', href: '/company/candidates', icon: Users },
  { label: 'Interviews', href: '/company/interviews', icon: MessageSquareText },
  { label: 'Evidence', href: '/company/applications', icon: FileCheck2 },
  { label: 'Insights', href: '/company/reports', icon: Lightbulb },
  { label: 'Reports', href: '/company/reports', icon: BarChart3 },
  { label: 'Team', href: '/company/dashboard?tab=settings', icon: UserRound },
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
  active: 'dashboard' | 'jobs' | 'applications' | 'candidates' | 'interviews' | 'reports' | 'settings';
  children: ReactNode;
}) {
  return (
    <main className="flex min-h-screen bg-[#edf1f6] text-[#0f172a]">
      <aside className="flex w-[240px] flex-col justify-between bg-[#071a2d] px-4 py-5 text-white">
        <div>
          <div className="mb-7 flex items-center gap-3 px-2">
            <div className="grid size-8 place-items-center rounded-lg bg-[#0e2a45] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]">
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
                (active === 'settings' && item.href === '/company/dashboard?tab=settings');

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={[
                    'flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors',
                    isActive
                      ? 'bg-[#1d4ed8] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]'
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

      <div className="flex-1 bg-[#edf1f6] px-6 py-6">
        <div className="mx-auto max-w-[1400px]">
          <header className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-[28px] font-semibold tracking-[-0.05em] text-slate-900">{title}</h1>
              {subtitle ? <p className="mt-1 text-[13px] text-slate-500">{subtitle}</p> : null}
            </div>
            <Link
              href="/company/jobs"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1f4fe9] px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-[#1c45d6]"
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
