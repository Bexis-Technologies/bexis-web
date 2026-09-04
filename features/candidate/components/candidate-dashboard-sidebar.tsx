'use client';

import { CandidateDashboardNav } from './candidate-dashboard-nav';
import { CandidateProfileCard } from './candidate-profile-card';
import type { DashboardTab } from '../hooks/use-candidate-dashboard';

export function CandidateDashboardSidebar({ activeTab, evidenceCount, onTabChange }: { activeTab: DashboardTab; evidenceCount: number; onTabChange: (tab: DashboardTab) => void }) {
  return (
    <aside className="lg:col-span-3 space-y-6">
      <CandidateProfileCard />
      <CandidateDashboardNav activeTab={activeTab} evidenceCount={evidenceCount} onTabChange={onTabChange} />
    </aside>
  );
}
