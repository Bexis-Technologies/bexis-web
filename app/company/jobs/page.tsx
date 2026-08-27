import { CompanyPageShell } from '@/features/company/components/company-page-shell';

const jobs = [
  {
    title: 'Senior Product Manager',
    initials: 'TN',
    department: 'Engineering',
    location: 'London, UK',
    level: 'Senior',
    applicants: 9,
    assessment: 64,
    created: '2026-08-10',
    color: 'bg-[#2855d9]',
  },
  {
    title: 'Backend Engineer',
    initials: 'CC',
    department: 'Engineering',
    location: 'Berlin, Germany',
    level: 'Mid-Level',
    applicants: 13,
    assessment: 87,
    created: '2026-08-12',
    color: 'bg-[#159db7]',
  },
  {
    title: 'Data Analyst',
    initials: 'DS',
    department: 'Engineering',
    location: 'New York, USA',
    level: 'Junior',
    applicants: 4,
    assessment: 86,
    created: '2026-08-11',
    color: 'bg-[#8439e7]',
  },
  {
    title: 'UI/UX Designer',
    initials: 'PW',
    department: 'Engineering',
    location: 'Amsterdam, Netherlands',
    level: 'Mid-Level',
    applicants: 5,
    assessment: 56,
    created: '2026-08-08',
    color: 'bg-[#ed3e99]',
  },
  {
    title: 'Software Engineer',
    initials: 'TN',
    department: 'Engineering',
    location: 'Remote',
    level: 'Entry Level',
    applicants: 14,
    assessment: 63,
    created: '2026-08-13',
    color: 'bg-[#2855d9]',
  },
  {
    title: 'Head of Data Science',
    initials: 'DS',
    department: 'Engineering',
    location: 'New York, USA',
    level: 'Lead / Manager',
    applicants: 3,
    assessment: 54,
    created: '2026-08-07',
    color: 'bg-[#8439e7]',
  },
];

export default function CompanyJobsPage() {
  return (
    <CompanyPageShell title="Job Management" subtitle="Manage your open positions and applications." active="jobs">
      <section className="overflow-hidden border border-[#dfe6ef] bg-white shadow-[0_1px_0_rgba(15,23,42,0.02)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#dfe6ef] bg-[#fbfcfd] text-[10px] font-semibold uppercase tracking-[0.04em] text-slate-500">
                <th className="px-3 py-3">Job Title</th>
                <th className="px-3 py-3">Department</th>
                <th className="px-3 py-3">Location</th>
                <th className="px-3 py-3">Level</th>
                <th className="px-3 py-3">Applications</th>
                <th className="px-3 py-3">Assessment %</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-3 py-3">Created</th>
                <th className="px-3 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job.title} className="border-b border-[#edf1f5] last:border-b-0 hover:bg-[#fbfcfd]">
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className={`grid size-7 shrink-0 place-items-center rounded-md text-[9px] font-bold text-white ${job.color}`}>
                        {job.initials}
                      </span>
                      <span className="whitespace-nowrap text-[12px] font-semibold text-slate-900">{job.title}</span>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-[11px] text-slate-500">{job.department}</td>
                  <td className="whitespace-nowrap px-3 py-3 text-[11px] text-slate-500">{job.location}</td>
                  <td className="px-3 py-3">
                    <span className="whitespace-nowrap rounded-full border border-[#c7dcff] bg-[#eaf2ff] px-2 py-1 text-[10px] font-medium text-[#2763d8]">
                      {job.level}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-[12px] font-semibold text-slate-900">{job.applicants}</td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-[92px] overflow-hidden rounded-full bg-[#e2e8f0]">
                        <div className="h-full rounded-full bg-[#18b9ab]" style={{ width: `${job.assessment}%` }} />
                      </div>
                      <span className="text-[10px] text-slate-500">{job.assessment}%</span>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span className="rounded-full border border-[#e2e8f0] bg-[#f1f5f9] px-2 py-1 text-[10px] text-slate-500">
                      published
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-[10px] text-slate-500">{job.created}</td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-4 whitespace-nowrap text-[10px] font-medium text-slate-700">
                      <button type="button" className="hover:text-[#1f4fe9]">View</button>
                      <button type="button" className="hover:text-[#1f4fe9]">Edit</button>
                      <button type="button" className="hover:text-[#1f4fe9]">Pause</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </CompanyPageShell>
  );
}
