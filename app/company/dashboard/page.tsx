import { CompanyDashboard } from '@/features/company/components/company-dashboard';

export default async function CompanyDashboardPage({
  searchParams,
}: {
  searchParams?: Promise<{ tab?: string }> | { tab?: string };
}) {
  const params = await Promise.resolve(searchParams ?? {});
  const initialView = params.tab === 'settings' ? 'settings' : 'dashboard';

  return <CompanyDashboard initialView={initialView} />;
}
