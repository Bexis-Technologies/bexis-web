import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowUpRight,
  BriefcaseBusiness,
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
    <main className="min-h-screen bg-[#f8f8ff] text-[#15122a]">
      <header className="flex h-16 items-center justify-between border-b border-[#dfddf2] bg-white px-5 sm:px-8">
        <Link
          href="/company/dashboard"
          className="flex items-center gap-2 font-semibold tracking-tight"
        >
          <Image
            src="/BEXIS%20LOGO.PNG"
            alt="BEXIS"
            width={32}
            height={32}
            className="rounded-lg"
          />
          BEXIS
        </Link>
        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-[#6f7f73] sm:block">Acme Labs</span>
          <span className="grid size-8 place-items-center rounded-full bg-[#e7e2ff] text-sm font-semibold text-[#472af8]">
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
          <Button className="w-fit bg-[#472af8] text-white hover:bg-[#893efb]">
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
          <section className="rounded-2xl border border-[#dfddf2] bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Your open roles</h2>
                <p className="mt-1 text-sm text-[#6f7f73]">
                  Manage roles and review candidate evidence.
                </p>
              </div>
              <Link href="#" className="text-sm font-semibold text-[#472af8]">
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
                    <p className="mt-1 text-sm text-[#5f6174]">
                      {job.location} · {job.applicants} applicants
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`hidden rounded-full px-2.5 py-1 text-xs font-medium sm:block ${job.status === 'Active' ? 'bg-[#e7e2ff] text-[#472af8]' : 'bg-[#f1f0f8] text-[#5f6174]'}`}
                    >
                      {job.status}
                    </span>
                    <ChevronRight size={17} className="text-[#87948a]" />
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-2xl bg-[#321dae] p-6 text-white">
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#08c4f2]">
              Candidate intelligence
            </p>
            <h2 className="mt-4 text-2xl font-semibold leading-tight">
              Make every application more meaningful.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#e8e5ff]">
              Review evidence, behavioural signals, and role alignment in one structured profile.
            </p>
            <Button
              variant="outline"
              className="mt-8 border-[#08c4f2] bg-transparent text-white hover:bg-[#472af8]"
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
    <div className="rounded-2xl border border-[#dfddf2] bg-white p-5">
      <div className="flex items-center justify-between text-[#472af8]">
        <span className="grid size-9 place-items-center rounded-lg bg-[#e7e2ff]">{icon}</span>
        <ArrowUpRight size={16} />
      </div>
      <p className="mt-6 text-sm text-[#6f7f73]">{label}</p>
      <p className="mt-1 text-3xl font-semibold">{value}</p>
      <p className="mt-2 text-xs text-[#87948a]">{detail}</p>
    </div>
  );
}
