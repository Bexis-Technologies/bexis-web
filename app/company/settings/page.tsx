import { redirect } from 'next/navigation';

export default function CompanySettingsPage() {
  redirect('/company/dashboard?tab=settings');
}
