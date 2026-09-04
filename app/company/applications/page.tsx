'use client';

import Link from 'next/link';
import { useState } from 'react';

import { CompanyPageShell } from '@/features/company/components/company-page-shell';

const applications = [
  { name: 'Jane Doe', initials: 'JD', role: 'Senior Product Manager', applied: '2026-08-14', cv: 'Analyzed', evidence: 'partial', interview: 'Scheduled', interviewDate: '16/08/2026', signal: 'Strong Evidence', status: 'Under Review', color: 'bg-[#2855d9]' },
  { name: 'John Smith', initials: 'JS', role: 'Senior Product Manager', applied: '2026-08-13', cv: 'Analyzed', evidence: 'Supported', interview: 'Completed', interviewDate: '15/08/2026', signal: 'Strong Evidence', status: 'Shortlisted', color: 'bg-[#159db7]' },
  { name: 'Aisha Ibrahim', initials: 'AI', role: 'Senior Product Manager', applied: '2026-08-12', cv: 'Analyzed', evidence: 'Requires Review', interview: 'Completed', interviewDate: '14/08/2026', signal: 'Strong Evidence', status: 'Rejected', color: 'bg-[#8439e7]' },
  { name: 'David Lee', initials: 'DL', role: 'Backend Engineer', applied: '2026-08-14', cv: 'Processing', evidence: 'Pending', interview: '—', interviewDate: '', signal: 'Pending', status: 'New', color: 'bg-[#f59b08]' },
  { name: 'Emeka Okafor', initials: 'EO', role: 'Data Analyst', applied: '2026-08-13', cv: 'Analyzed', evidence: 'Supported', interview: 'Scheduled', interviewDate: '15/08/2026', signal: 'Pending', status: 'CV Reviewed', color: 'bg-[#11b789]' },
];

const filters = ['All', 'New', 'CV Reviewed', 'Interview Scheduled', 'Interview Completed', 'Under Review', 'Shortlisted', 'Rejected'];

function pillTone(value: string) {
  if (['Analyzed', 'Supported', 'Scheduled', 'Completed', 'Strong Evidence', 'Shortlisted'].includes(value)) return 'bg-[#d0fae8] text-[#0d9b72]';
  if (['Requires Review', 'Under Review'].includes(value)) return 'bg-[#fff0c2] text-[#c77900]';
  if (value === 'Rejected') return 'bg-[#ffd9d9] text-[#e11d48]';
  if (value === 'Processing' || value === 'CV Reviewed') return 'bg-[#dbe8ff] text-[#2855d9]';
  return 'bg-[#f1f5f9] text-slate-500';
}

export default function CompanyApplicationsPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedApplication, setSelectedApplication] = useState<(typeof applications)[number] | null>(null);
  const visibleApplications = applications.filter((applicant) => {
    const matchesQuery = `${applicant.name} ${applicant.role}`.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = activeFilter === 'All' || applicant.status === activeFilter || applicant.interview === activeFilter.replace('Interview ', '');
    return matchesQuery && matchesFilter;
  });

  return (
    <CompanyPageShell title="Applications" subtitle="TechNova · Applicant review queue" active="applications">
      <section className="overflow-hidden rounded-xl border border-[#dfe6ef] bg-white shadow-[0_1px_0_rgba(15,23,42,0.02)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dfe6ef] px-4 py-3">
          <div className="flex max-w-full gap-5 overflow-x-auto text-[11px] font-medium text-[#60718b]">
            {filters.map((filter) => (
              <button key={filter} type="button" onClick={() => setActiveFilter(filter)} className={`whitespace-nowrap border-b-2 pb-2 pt-1 ${activeFilter === filter ? 'border-[#2855d9] text-[#2855d9]' : 'border-transparent hover:text-[#2855d9]'}`}>
                {filter}
              </button>
            ))}
          </div>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search candidates or roles..." aria-label="Search candidates or roles" className="h-8 w-full max-w-[185px] rounded-md border border-[#cbd8e8] px-3 text-[11px] outline-none focus:ring-2 focus:ring-[#dbe7ff]" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1180px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#edf1f5] text-[10px] font-semibold uppercase tracking-[0.04em] text-slate-500">
                <th className="px-3 py-3">Candidate</th><th className="px-3 py-3">Role</th><th className="px-3 py-3">Applied</th><th className="px-3 py-3">CV Status</th><th className="px-3 py-3">Evidence</th><th className="px-3 py-3">Interview</th><th className="px-3 py-3">Signals</th><th className="px-3 py-3">Status</th><th className="px-3 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleApplications.map((applicant) => (
                <tr key={applicant.name} className="border-b border-[#edf1f5] last:border-b-0 hover:bg-[#fbfcfd]">
                  <td className="px-3 py-4"><div className="flex items-center gap-2.5"><span className={`grid size-7 place-items-center rounded-full text-[10px] font-semibold text-white ${applicant.color}`}>{applicant.initials}</span><span className="whitespace-nowrap text-[12px] font-semibold text-slate-900">{applicant.name}</span></div></td>
                  <td className="whitespace-nowrap px-3 py-4 text-[11px] text-slate-500">{applicant.role}</td>
                  <td className="whitespace-nowrap px-3 py-4 text-[10px] text-slate-500">{applicant.applied}</td>
                  <td className="px-3 py-4"><span className={`rounded-full px-2 py-1 text-[10px] ${pillTone(applicant.cv)}`}>{applicant.cv}</span></td>
                  <td className="px-3 py-4"><span className={`rounded-full px-2 py-1 text-[10px] ${pillTone(applicant.evidence)}`}>{applicant.evidence}</span></td>
                  <td className="px-3 py-4">{applicant.interview === '—' ? <span className="text-[12px] text-slate-400">—</span> : <><span className={`rounded-full px-2 py-1 text-[10px] ${pillTone(applicant.interview)}`}>{applicant.interview}</span><div className="mt-1 text-[10px] text-slate-400">{applicant.interviewDate}</div></>}</td>
                  <td className="px-3 py-4"><span className={`rounded-full px-2 py-1 text-[10px] ${pillTone(applicant.signal)}`}>● {applicant.signal}</span></td>
                  <td className="px-3 py-4"><span className={`rounded-full px-2 py-1 text-[10px] ${pillTone(applicant.status)}`}>{applicant.status}</span></td>
                  <td className="px-3 py-4"><button type="button" onClick={() => setSelectedApplication(applicant)} className="rounded-lg border border-[#d7e0ec] bg-white px-3 py-1.5 text-[10px] font-medium text-slate-700 shadow-sm hover:bg-slate-50">Review</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {visibleApplications.length === 0 ? <p className="px-4 py-8 text-center text-[12px] text-slate-500">No applications match this filter.</p> : null}
        </div>
      </section>

      {selectedApplication ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071a2d]/35 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedApplication(null); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="application-review-title" className="w-full max-w-[560px] rounded-2xl border border-[#dfe6ef] bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.2)]">
            <div className="flex items-start justify-between gap-4 border-b border-[#edf1f5] pb-4">
              <div className="flex items-center gap-3">
                <span className={`grid size-10 place-items-center rounded-full text-[12px] font-semibold text-white ${selectedApplication.color}`}>{selectedApplication.initials}</span>
                <div>
                  <h2 id="application-review-title" className="text-[18px] font-semibold text-slate-900">{selectedApplication.name}</h2>
                  <p className="mt-1 text-[12px] text-slate-500">{selectedApplication.role} · Applied {selectedApplication.applied}</p>
                </div>
              </div>
              <button type="button" aria-label="Close application review" onClick={() => setSelectedApplication(null)} className="grid size-8 place-items-center rounded-lg text-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700">×</button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ['CV Status', selectedApplication.cv],
                ['Evidence', selectedApplication.evidence],
                ['Interview', selectedApplication.interview],
                ['Status', selectedApplication.status],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-[#edf1f5] bg-[#fafbfc] p-3">
                  <div className="text-[10px] uppercase tracking-[0.04em] text-slate-400">{label}</div>
                  <div className={`mt-2 inline-block rounded-full px-2 py-1 text-[10px] ${pillTone(value)}`}>{value}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-lg border border-[#edf1f5] bg-[#fafbfc] p-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-slate-400">Interview and signals</div>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-[12px] text-slate-600">
                <span>{selectedApplication.interviewDate ? `Interview date: ${selectedApplication.interviewDate}` : 'No interview scheduled'}</span>
                <span className={`rounded-full px-2 py-1 text-[10px] ${pillTone(selectedApplication.signal)}`}>● {selectedApplication.signal}</span>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setSelectedApplication(null)} className="rounded-lg border border-[#d7e0ec] bg-white px-3 py-2 text-[11px] font-medium text-slate-700 hover:bg-slate-50">Close</button>
              <Link href={`/company/applications/review?candidate=${encodeURIComponent(selectedApplication.name)}`} className="rounded-lg bg-[#2855d9] px-3 py-2 text-[11px] font-medium text-white hover:bg-[#1d4ed8]">Open full review</Link>
            </div>
          </section>
        </div>
      ) : null}
    </CompanyPageShell>
  );
}
