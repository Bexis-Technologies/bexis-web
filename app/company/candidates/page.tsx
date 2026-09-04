import { CompanyPageShell } from '@/features/company/components/company-page-shell';

const candidates = [
  { name: 'Jane Doe', role: 'Senior Product Manager', status: 'Interview scheduled', fit: '96%' },
  { name: 'John Smith', role: 'Senior Product Manager', status: 'Shortlisted', fit: '89%' },
  { name: 'Aisha Ibrahim', role: 'Senior Product Manager', status: 'Rejected', fit: '55%' },
  { name: 'David Lee', role: 'Backend Engineer', status: 'Processing', fit: '74%' },
  { name: 'Emeka Okafor', role: 'Data Analyst', status: 'Interview scheduled', fit: '81%' },
];

export default function CompanyCandidatesPage() {
  return (
    <CompanyPageShell title="Candidates" subtitle="TechNova · Talent pool" active="candidates">
      <section className="rounded-2xl border border-[#dfe6ef] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.02)]">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[18px] font-semibold tracking-[-0.03em] text-slate-900">Candidate shortlist</h2>
          <span className="text-[12px] font-medium text-slate-500">0 matched</span>
        </div>

        <div className="space-y-3">
          {candidates.map((candidate) => (
            <div
              key={candidate.name}
              className="flex flex-col gap-3 rounded-xl border border-[#edf1f5] bg-[#fafbfc] p-4 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-full bg-[#dbeafe] text-[12px] font-semibold text-[#1d4ed8]">
                  {candidate.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <div>
                  <div className="text-[15px] font-semibold text-slate-900">{candidate.name}</div>
                  <div className="text-[12px] text-slate-500">{candidate.role}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[12px] text-slate-500">{candidate.status}</span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                  {candidate.fit}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </CompanyPageShell>
  );
}
