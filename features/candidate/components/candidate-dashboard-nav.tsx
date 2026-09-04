'use client';

import { Brain, FileText, FolderCheck, LayoutGrid, Search } from 'lucide-react';

import type { DashboardTab } from '../hooks/use-candidate-dashboard';

const tabs: { id: DashboardTab; label: string; icon: typeof LayoutGrid; badge: string | null }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid, badge: null },
  { id: 'applications', label: 'My Applications', icon: FileText, badge: '3' },
  { id: 'assessments', label: 'AI Assessments', icon: Brain, badge: '1' },
  { id: 'evidence', label: 'Evidence & Portfolio', icon: FolderCheck, badge: null },
  { id: 'jobs', label: 'Explore Roles', icon: Search, badge: '6' },
];

export function CandidateDashboardNav({ activeTab, evidenceCount, onTabChange }: { activeTab: DashboardTab; evidenceCount: number; onTabChange: (tab: DashboardTab) => void }) {
  return (
    <nav className="bg-[#0f172a] border border-slate-800 rounded-2xl p-3 space-y-1 shadow-xl">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        const badge = tab.id === 'evidence' ? String(evidenceCount) : tab.badge;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${isActive ? 'bg-cyan-500/10 border border-cyan-500/40 text-cyan-400' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}`}
          >
            <span className="flex items-center gap-3"><Icon className="size-4" />{tab.label}</span>
            {badge ? <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${isActive ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}>{badge}</span> : null}
          </button>
        );
      })}
    </nav>
  );
}
