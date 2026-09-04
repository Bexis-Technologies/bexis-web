'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  FileText,
  MessageSquareText,
  Menu,
  Plus,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';

type DashboardView = 'dashboard' | 'settings';

const navItems = [
  { label: 'Overview', href: '/company/dashboard', active: true },
  { label: 'Jobs', href: '/company/jobs' },
  { label: 'Applications', href: '/company/applications', badge: '0' },
  { label: 'Candidates', href: '/company/candidates' },
  { label: 'Interviews', href: '/company/interviews' },
  { label: 'Evidence', href: '/company/applications' },
  { label: 'Insights', href: '/company/reports' },
  { label: 'Reports', href: '/company/reports' },
  { label: 'Team', href: '/company/team' },
  { label: 'Settings', href: '/company/dashboard?tab=settings' },
];

const stats = [
  { label: 'Active Jobs', value: '6', detail: '+2 this week', tone: 'bg-[#eef2ff] text-[#4f46e5]', icon: BriefcaseBusiness },
  { label: 'Total Applications', value: '0', detail: 'No new applications', tone: 'bg-[#f1f5f9] text-[#334155]', icon: Users },
  { label: 'AI Interviews', value: '12', detail: '6 scheduled', tone: 'bg-[#f0fdf4] text-[#15803d]', icon: MessageSquareText },
  { label: 'Assessments Done', value: '28', detail: '82% completion', tone: 'bg-[#ecfeff] text-[#0f766e]', icon: FileText },
  { label: 'Under Review', value: '9', detail: '3 need action', tone: 'bg-[#f5f3ff] text-[#7c3aed]', icon: CalendarClock },
  { label: 'Hires', value: '3', detail: 'On track', tone: 'bg-[#e0f2fe] text-[#0369a1]', icon: CheckCircle2 },
];

const applications = [
  { name: 'Jane Doe', initials: 'JD', role: 'Senior Product Manager', date: 'Applied 2026-08-14', status: 'Interview Scheduled', tone: 'bg-[#dcfce7] text-[#166534]' },
  { name: 'John Smith', initials: 'JS', role: 'Senior Product Manager', date: 'Applied 2026-08-13', status: 'Shortlisted', tone: 'bg-[#dbeafe] text-[#1d4ed8]' },
  { name: 'Aisha Ibrahim', initials: 'AI', role: 'Senior Product Manager', date: 'Applied 2026-08-12', status: 'Rejected', tone: 'bg-[#fee2e2] text-[#991b1b]' },
  { name: 'David Lee', initials: 'DL', role: 'Backend Engineer', date: 'Applied 2026-08-14', status: 'Processing', tone: 'bg-[#f3e8ff] text-[#7c3aed]' },
  { name: 'Emeka Okafor', initials: 'EO', role: 'Data Analyst', date: 'Applied 2026-08-13', status: 'Interview Scheduled', tone: 'bg-[#dcfce7] text-[#166534]' },
];

const pipelineData = [
  { label: 'Applications', value: 0, width: '0%' },
  { label: 'CV Reviewed', value: 0, width: '0%' },
  { label: 'Interview', value: 0, width: '0%' },
  { label: 'Under Review', value: 12, width: '25%' },
  { label: 'Shortlisted', value: 8, width: '18%' },
  { label: 'Hired', value: 3, width: '8%' },
];

const automationRules = [
  {
    title: 'AI Interview Scheduling',
    description: 'Automatically schedule AI behavioral interview 48 hours after application submission.',
    enabled: true,
  },
  {
    title: 'CV Analysis',
    description: 'Automatically extract and analyze candidate CV content on submission.',
    enabled: true,
  },
  {
    title: 'Evidence Analysis',
    description: 'Automatically process and validate candidate-provided evidence links.',
    enabled: true,
  },
  {
    title: 'Adaptive Follow-up',
    description: 'Allow the AI to ask contextual follow-up questions during an assessment.',
    enabled: true,
  },
  {
    title: 'Recruiter Approval Before Assessment',
    description: 'Require a recruiter to approve the AI interview before it is sent to the candidate.',
    enabled: false,
  },
];

const settingsSections = [
  {
    title: 'Company Settings',
    description: 'Update company name, logo, description, and contact information.',
  },
  {
    title: 'Team Management',
    description: 'Invite team members and assign recruiter roles.',
  },
  {
    title: 'Integrations',
    description: 'Connect your ATS, calendar, or job board.',
  },
];

export function CompanyDashboard({ initialView = 'dashboard' }: { initialView?: DashboardView }) {
  const isSettingsView = initialView === 'settings';
  const [isNavigationOpen, setIsNavigationOpen] = useState(false);
  const [automationRuleStates, setAutomationRuleStates] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(automationRules.map((rule) => [rule.title, rule.enabled])),
  );

  useEffect(() => {
    if (!isNavigationOpen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isNavigationOpen]);

  if (isSettingsView) {
    return (
      <main data-company-page className="flex min-h-screen bg-[#edf1f6] text-[#1f2937]">
        {isNavigationOpen ? <button type="button" aria-label="Close navigation menu" onClick={() => setIsNavigationOpen(false)} className="fixed inset-0 z-20 bg-slate-950/50" /> : null}
        <aside className={`fixed inset-y-0 left-0 z-30 flex w-[240px] -translate-x-full flex-col overflow-hidden bg-[#071a2d] px-4 py-5 text-white transition-transform ${isNavigationOpen ? 'translate-x-0' : ''}`}>
          <div className="min-h-0 flex-1 overflow-y-auto">
            <div className="mb-7 flex items-center gap-3 px-2">
              <div className="grid size-8 place-items-center rounded-lg bg-[#0e2a45] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]">
                <Image src="/BEXIS%20LOGO.PNG" alt="BEXIS" width={18} height={18} className="rounded-md" />
              </div>
              <div>
                <div className="text-[11px] font-semibold tracking-tight text-white">BEXIS</div>
                <div className="text-[10px] text-slate-300">Beyond the résumé.</div>
              </div>
              <button type="button" aria-label="Close navigation menu" onClick={() => setIsNavigationOpen(false)} className="ml-auto grid size-8 place-items-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white"><X className="size-4" /></button>
            </div>

            <div className="mb-5 px-2 text-[10px] font-semibold tracking-[0.22em] text-slate-400 uppercase">
              Employer
            </div>

            <nav className="space-y-1.5">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsNavigationOpen(false)}
                  className={[
                    'flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors',
                    item.label === 'Settings'
                      ? 'bg-[#1d4ed8] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white',
                  ].join(' ')}
                >
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span className="grid min-w-6 place-items-center rounded-full bg-[#e2e8f0] px-1.5 py-0.5 text-[10px] font-semibold text-[#0f172a]">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              ))}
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

        <div className="min-w-0 flex-1 bg-[#edf1f6] px-4 py-5 sm:px-6 sm:py-6">
          <div className="mx-auto max-w-[1200px]">
            <header className="mb-6 flex items-center justify-between">
              <div className="flex min-w-0 items-center gap-3">
                <button type="button" aria-label="Open navigation menu" onClick={() => setIsNavigationOpen(true)} className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#dfe6ef] bg-white text-slate-700"><Menu className="size-5" /></button>
                <div>
                <h1 className="text-[28px] font-semibold tracking-[-0.05em] text-slate-900">Settings</h1>
                <p className="mt-1 text-[13px] text-slate-500">TechNova · Team preferences</p>
                </div>
              </div>
              <Link href="/company/dashboard" className="inline-flex items-center gap-2 rounded-xl border border-[#dfe6ef] bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50">
                Back to dashboard
              </Link>
            </header>

            <div className="space-y-6">
              <section className="rounded-2xl border border-[#dfe6ef] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.02)]">
                <h2 className="text-[18px] font-semibold tracking-[-0.03em] text-slate-900">Automation Rules</h2>
                <p className="mt-1 text-[13px] text-slate-500">
                  Configure how BEXIS automatically processes applications and schedules assessments.
                </p>

                <div className="mt-4 space-y-3">
                  {automationRules.map((rule) => (
                    <div
                      key={rule.title}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#edf1f5] bg-[#fafbfc] p-4"
                    >
                      <div className="pr-4">
                        <div className="text-[14px] font-semibold text-slate-900">{rule.title}</div>
                        <div className="mt-1 text-[12px] leading-5 text-slate-500">{rule.description}</div>
                      </div>

                      <button
                        type="button"
                        aria-label={rule.title}
                        aria-pressed={automationRuleStates[rule.title]}
                        onClick={() =>
                          setAutomationRuleStates((currentStates) => ({
                            ...currentStates,
                            [rule.title]: !currentStates[rule.title],
                          }))
                        }
                        className={[
                          'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                          automationRuleStates[rule.title] ? 'bg-[#1f4fe9]' : 'bg-[#dfe6ef]',
                        ].join(' ')}
                      >
                        <span
                          className={[
                            'inline-block h-4 w-4 rounded-full bg-white transition-transform',
                            automationRuleStates[rule.title] ? 'translate-x-6' : 'translate-x-1',
                          ].join(' ')}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-3">
                {settingsSections.map((section) => (
                  <div
                    key={section.title}
                    className="flex items-center justify-between rounded-2xl border border-[#dfe6ef] bg-white px-5 py-4 shadow-[0_1px_0_rgba(15,23,42,0.02)]"
                  >
                    <div>
                      <h3 className="text-[16px] font-semibold tracking-[-0.03em] text-slate-900">
                        {section.title}
                      </h3>
                      <p className="mt-1 text-[12px] text-slate-500">{section.description}</p>
                    </div>
                    <button type="button" aria-label={`Open ${section.title}`} className="text-slate-400">
                      −
                    </button>
                  </div>
                ))}
              </section>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main data-company-page className="flex min-h-screen bg-[#edf1f6] text-[#1f2937]">
      {isNavigationOpen ? <button type="button" aria-label="Close navigation menu" onClick={() => setIsNavigationOpen(false)} className="fixed inset-0 z-20 bg-slate-950/50" /> : null}
      <aside className={`fixed inset-y-0 left-0 z-30 flex w-[240px] -translate-x-full flex-col overflow-hidden bg-[#071a2d] px-4 py-5 text-white transition-transform ${isNavigationOpen ? 'translate-x-0' : ''}`}>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="mb-7 flex items-center gap-3 px-2">
            <div className="grid size-8 place-items-center rounded-lg bg-[#0e2a45] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]">
              <Image src="/BEXIS%20LOGO.PNG" alt="BEXIS" width={18} height={18} className="rounded-md" />
            </div>
            <div>
              <div className="text-[11px] font-semibold tracking-tight text-white">BEXIS</div>
              <div className="text-[10px] text-slate-300">Beyond the résumé.</div>
            </div>
            <button type="button" aria-label="Close navigation menu" onClick={() => setIsNavigationOpen(false)} className="ml-auto grid size-8 place-items-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white"><X className="size-4" /></button>
          </div>

          <div className="mb-5 px-2 text-[10px] font-semibold tracking-[0.22em] text-slate-400 uppercase">
            Employer
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsNavigationOpen(false)}
                className={[
                  'flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors',
                  item.active
                    ? 'bg-[#1d4ed8] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white',
                ].join(' ')}
              >
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="grid min-w-6 place-items-center rounded-full bg-[#e2e8f0] px-1.5 py-0.5 text-[10px] font-semibold text-[#0f172a]">
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            ))}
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

      <div className="min-w-0 flex-1 bg-[#edf1f6] px-4 py-5 sm:px-6 sm:py-6">
        <div className="mx-auto max-w-[1400px]">
          <header className="mb-6 flex items-center justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <button type="button" aria-label="Open navigation menu" onClick={() => setIsNavigationOpen(true)} className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#dfe6ef] bg-white text-slate-700"><Menu className="size-5" /></button>
              <div>
              <h1 className="text-[28px] font-semibold tracking-[-0.05em] text-slate-900">HR Dashboard</h1>
              <p className="mt-1 text-[13px] text-slate-500">TechNova · Hiring overview for August 2026</p>
              </div>
            </div>
            <Button className="inline-flex items-center gap-2 rounded-xl bg-[#1f4fe9] px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-[#1c45d6]">
              <Plus className="size-4" /> Create Job
            </Button>
          </header>

          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-6">
            {stats.map((stat) => {
              const Icon = stat.icon as LucideIcon;

              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#dfe6ef] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.02)]"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className={`grid size-9 place-items-center rounded-xl ${stat.tone}`}>
                      <Icon className="size-4" />
                    </span>
                    <Sparkles className="size-4 text-[#9ca3af]" />
                  </div>
                  <div className="text-[12px] font-medium text-slate-500">{stat.label}</div>
                  <div className="mt-3 flex items-end justify-between gap-2">
                    <div className="text-[30px] font-semibold leading-none tracking-[-0.06em] text-slate-900">
                      {stat.value}
                    </div>
                    <span className="rounded-full bg-slate-100 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                      Live
                    </span>
                  </div>
                  <div className="mt-3 text-[11px] text-slate-500">{stat.detail}</div>
                </div>
              );
            })}
          </section>

          <section className="mt-6 grid gap-5 xl:grid-cols-[1.7fr_1fr]">
            <div className="rounded-2xl border border-[#dfe6ef] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.02)]">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-[18px] font-semibold tracking-[-0.03em] text-slate-900">Candidate Pipeline</h2>
                </div>
                <button className="inline-flex items-center gap-1 rounded-full bg-[#eef2ff] px-2.5 py-1.5 text-[11px] font-medium text-[#3b46d8]">
                  View all <ArrowUpRight className="size-3.5" />
                </button>
              </div>

              <div className="space-y-3.5 px-1 pt-2">
                {pipelineData.map((item) => (
                  <div key={item.label} className="grid grid-cols-[110px_1fr_28px] items-center gap-3 text-[12px]">
                    <span className="text-slate-600">{item.label}</span>
                    <div className="h-2.5 overflow-hidden rounded-full bg-[#edf1f5]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#2d4ef0] to-[#2e2ccf]"
                        style={{ width: item.width }}
                      />
                    </div>
                    <span className="text-right font-semibold text-slate-700">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#dfe6ef] bg-[#f8fafb] p-5 shadow-[0_1px_0_rgba(15,23,42,0.02)]">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-[18px] font-semibold tracking-[-0.03em] text-slate-900">Interview Completion</h2>
                <span className="rounded-full bg-[#e0f2fe] px-2 py-1 text-[10px] font-semibold text-[#0369a1]">67%</span>
              </div>

              <div className="mt-4 flex items-center justify-center">
                <div className="relative grid size-[150px] place-items-center rounded-full bg-[conic-gradient(#15b8c7_0_67%,#dfe6ef_67%_100%)]">
                  <div className="grid size-[100px] place-items-center rounded-full bg-white shadow-[inset_0_0_0_1px_rgba(15,23,42,0.04)]">
                    <div className="text-center">
                      <div className="text-[28px] font-semibold leading-none tracking-[-0.05em] text-slate-900">28</div>
                      <div className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">done</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-white p-2 shadow-sm">
                  <div className="text-[18px] font-semibold text-slate-900">28</div>
                  <div className="text-[10px] text-slate-500">Completed</div>
                </div>
                <div className="rounded-xl bg-white p-2 shadow-sm">
                  <div className="text-[18px] font-semibold text-slate-900">12</div>
                  <div className="text-[10px] text-slate-500">Scheduled</div>
                </div>
                <div className="rounded-xl bg-white p-2 shadow-sm">
                  <div className="text-[18px] font-semibold text-slate-900">7</div>
                  <div className="text-[10px] text-slate-500">Pending</div>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-6 rounded-2xl border border-[#dfe6ef] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.02)]">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-[18px] font-semibold tracking-[-0.03em] text-slate-900">Recent Applications</h2>
              </div>
              <button className="inline-flex items-center gap-1 text-[12px] font-medium text-[#3b46d8]">
                View all <ChevronRight className="size-4" />
              </button>
            </div>

            <div className="space-y-3">
              {applications.map((candidate) => (
                <div
                  key={candidate.name}
                  className="flex flex-col gap-3 rounded-xl border border-[#edf1f5] bg-[#fafbfc] p-3 md:flex-row md:items-center md:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="grid size-10 place-items-center rounded-full bg-[#e7e2ff] text-[12px] font-semibold text-[#4f46e5]">
                      {candidate.initials}
                    </div>
                    <div>
                      <div className="text-[15px] font-semibold text-slate-900">{candidate.name}</div>
                      <div className="text-[12px] text-slate-500">
                        {candidate.role} · {candidate.date}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 md:justify-end">
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${candidate.tone}`}>
                      {candidate.status}
                    </span>
                    <button className="inline-flex items-center gap-1 rounded-lg border border-[#dfe6ef] bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-700">
                      Review <ArrowRight className="size-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
