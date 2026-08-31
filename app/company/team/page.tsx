import { CompanyPageShell } from '@/features/company/components/company-page-shell';
import { TeamManagement } from '@/features/company/components/team-management';

export default function CompanyTeamPage() {
  return (
    <CompanyPageShell title="Team" subtitle="Manage the people who support your hiring process." active="team">
      <TeamManagement />
    </CompanyPageShell>
  );
}