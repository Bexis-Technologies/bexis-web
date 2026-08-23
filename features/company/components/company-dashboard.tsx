import Link from 'next/link';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ChevronRight,
  Plus,
  Users,
} from 'lucide-react';

import { Button } from '@/components/ui/button';

const jobs = [
  {
    title: 'Senior Product Manager',
    location: 'Remote · London, UK',
    applicants: 24,
    status: 'Active',
  },
  {
    title: 'Backend Engineer',
    location: 'Remote · Berlin, Germany',
    applicants: 16,
    status: 'Active',
  },
  { title: 'UI/UX Designer', location: 'Amsterdam, Netherlands', applicants: 7, status: 'Draft' },
];

export function CompanyDashboard() {
  return (
    <main className="min-h-screen bg-[#f7f8f4] text-[#17211b]">
      <header className="flex h-16 items-center justify-between border-b border-[#dfe5dc] bg-white px-5 sm:px-8">
        <Link
          href="/company/dashboard"
          className="flex items-center gap-2 font-semibold tracking-tight"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-[#173d34] text-[#c8e86b]">
            <Building2 size={17} />
          </span>
          BEXIS
        </Link>
        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-[#6f7f73] sm:block">Acme Labs</span>
          <span className="grid size-8 place-items-center rounded-full bg-[#dbe9d8] text-sm font-semibold text-[#286554]">
            AM
          </span>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#6f7f73]">
              Monday, August 24
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em]">Good morning, Alex.</h1>
            <p className="mt-2 text-[#6f7f73]">
              Here is what is happening across your hiring process.
            </p>
          </div>
          <Button className="w-fit bg-[#173d34] text-[#f5f3e9] hover:bg-[#286554]">
            <Plus /> Create a job
          </Button>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <Stat
            icon={<BriefcaseBusiness />}
            label="Open roles"
            value="6"
            detail="2 added this month"
          />
          <Stat icon={<Users />} label="Applications" value="47" detail="12 awaiting review" />
          <Stat
            icon={<CheckCircle2 />}
            label="Hires this month"
            value="3"
            detail="On track with goals"
          />
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <section className="rounded-2xl border border-[#dfe5dc] bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Your open roles</h2>
                <p className="mt-1 text-sm text-[#6f7f73]">
                  Manage roles and review candidate evidence.
                </p>
              </div>
              <Link href="#" className="text-sm font-semibold text-[#286554]">
                View all <ArrowUpRight className="inline" size={15} />
              </Link>
            </div>
            <div className="mt-6 divide-y divide-[#edf0eb]">
              {jobs.map((job) => (
                <div
                  key={job.title}
                  className="flex items-center justify-between gap-4 py-4 first:pt-0"
                >
                  <div>
                    <h3 className="font-medium">{job.title}</h3>
                    <p className="mt-1 text-sm text-[#6f7f73]">
                      {job.location} · {job.applicants} applicants
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`hidden rounded-full px-2.5 py-1 text-xs font-medium sm:block ${job.status === 'Active' ? 'bg-[#eaf4d1] text-[#286554]' : 'bg-[#f1f2ed] text-[#6f7f73]'}`}
                    >
                      {job.status}
                    </span>
                    <ChevronRight size={17} className="text-[#87948a]" />
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-2xl bg-[#173d34] p-6 text-[#f5f3e9]">
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#c8e86b]">
              Candidate intelligence
            </p>
            <h2 className="mt-4 text-2xl font-semibold leading-tight">
              Make every application more meaningful.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#d7e2d6]">
              Review evidence, behavioural signals, and role alignment in one structured profile.
            </p>
            <Button
              variant="outline"
              className="mt-8 border-[#709478] bg-transparent text-[#f5f3e9] hover:bg-[#286554]"
            >
              Review candidates <ArrowUpRight />
            </Button>
          </section>
        </div>
      </div>
    </main>
  );
}

function Stat({
  icon,
  label,
  value,
  detail,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-[#dfe5dc] bg-white p-5">
      <div className="flex items-center justify-between text-[#286554]">
        <span className="grid size-9 place-items-center rounded-lg bg-[#eaf4d1]">{icon}</span>
        <ArrowUpRight size={16} />
      </div>
      <p className="mt-6 text-sm text-[#6f7f73]">{label}</p>
      <p className="mt-1 text-3xl font-semibold">{value}</p>
      <p className="mt-2 text-xs text-[#87948a]">{detail}</p>
    </div>
  );
}
