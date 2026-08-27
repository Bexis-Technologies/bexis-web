import Link from 'next/link';

import { CompanyPageShell } from '@/features/company/components/company-page-shell';

const applications = {
  'Jane Doe': { initials: 'JD', role: 'Senior Product Manager', applied: '2026-08-14', cv: 'Analyzed', evidence: 'partial', interview: 'Scheduled', interviewDate: '16/08/2026', signal: 'Strong Evidence', status: 'Under Review', color: 'bg-[#2855d9]' },
  'John Smith': { initials: 'JS', role: 'Senior Product Manager', applied: '2026-08-13', cv: 'Analyzed', evidence: 'Supported', interview: 'Completed', interviewDate: '15/08/2026', signal: 'Strong Evidence', status: 'Shortlisted', color: 'bg-[#159db7]' },
  'Aisha Ibrahim': { initials: 'AI', role: 'Senior Product Manager', applied: '2026-08-12', cv: 'Analyzed', evidence: 'Requires Review', interview: 'Completed', interviewDate: '14/08/2026', signal: 'Strong Evidence', status: 'Rejected', color: 'bg-[#8439e7]' },
  'David Lee': { initials: 'DL', role: 'Backend Engineer', applied: '2026-08-14', cv: 'Processing', evidence: 'Pending', interview: '—', interviewDate: '', signal: 'Pending', status: 'New', color: 'bg-[#f59b08]' },
  'Emeka Okafor': { initials: 'EO', role: 'Data Analyst', applied: '2026-08-13', cv: 'Analyzed', evidence: 'Supported', interview: 'Scheduled', interviewDate: '15/08/2026', signal: 'Pending', status: 'CV Reviewed', color: 'bg-[#11b789]' },
} as const;

type Application = (typeof applications)[keyof typeof applications];

function tone(value: string) {
  if (['Analyzed', 'Supported', 'Scheduled', 'Completed', 'Strong Evidence', 'Shortlisted'].includes(value)) return 'bg-[#d0fae8] text-[#0d9b72]';
  if (['Requires Review', 'Under Review'].includes(value)) return 'bg-[#fff0c2] text-[#c77900]';
  if (value === 'Rejected') return 'bg-[#ffd9d9] text-[#e11d48]';
  if (value === 'Processing' || value === 'CV Reviewed') return 'bg-[#dbe8ff] text-[#2855d9]';
  return 'bg-[#f1f5f9] text-slate-500';
}

export default async function ApplicationReviewPage({
  searchParams,
}: {
  searchParams?: Promise<{ candidate?: string; tab?: string }> | { candidate?: string; tab?: string };
}) {
  const params = await Promise.resolve(searchParams ?? {});
  const candidate = params.candidate && applications[params.candidate as keyof typeof applications] ? params.candidate as keyof typeof applications : 'Jane Doe';
  const application: Application = applications[candidate];
  const activeTab = ['overview', 'experience', 'evidence', 'assessment', 'signals'].includes(params.tab ?? '') ? params.tab : 'overview';

  return (
    <CompanyPageShell title="Candidate Review" subtitle="TechNova · Application details" active="applications">
      <div className="max-w-[1050px] space-y-5">
        <div className="flex items-center justify-between gap-3">
          <Link href="/company/applications" className="text-[12px] font-medium text-[#2855d9] hover:underline">← Applications</Link>
          <div className="flex flex-wrap justify-end gap-2">
            <button type="button" className="rounded-lg border border-[#d7e0ec] bg-white px-3 py-1.5 text-[10px] font-medium text-slate-700 shadow-sm hover:bg-slate-50">Hold</button>
            <button type="button" className="rounded-lg bg-[#ef1111] px-3 py-1.5 text-[10px] font-medium text-white hover:bg-[#d90f0f]">Reject</button>
            <button type="button" className="rounded-lg bg-[#14b8a6] px-3 py-1.5 text-[10px] font-medium text-white hover:bg-[#0f9f91]">Shortlist</button>
            <button type="button" className="rounded-lg bg-[#2855d9] px-3 py-1.5 text-[10px] font-medium text-white hover:bg-[#1d4ed8]">Advance →</button>
          </div>
        </div>
        <section className="rounded-2xl border border-[#dfe6ef] bg-white px-6 pt-5 shadow-[0_1px_0_rgba(15,23,42,0.02)]">
          <div className="flex flex-wrap items-start gap-4">
            <span className={`grid size-14 place-items-center rounded-full text-[16px] font-semibold text-white ${application.color}`}>{application.initials}</span>
            <div>
              <h2 className="text-[24px] font-semibold tracking-[-0.04em] text-slate-900">{candidate}</h2>
              <p className="mt-1 text-[15px] text-slate-500">Applied for <strong className="text-slate-900">{application.role}</strong> · TechNova</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className={`rounded-full px-2.5 py-1 text-[10px] ${tone(application.status === 'Under Review' ? 'Scheduled' : application.status)}`}>{application.interview === '—' ? 'No Interview' : `Interview ${application.interview}`}</span>
                <span className="rounded-full bg-[#f1f5f9] px-2.5 py-1 text-[10px] text-slate-600">Applied: {application.applied}</span>
                {application.interviewDate ? <span className="rounded-full bg-[#d0faf2] px-2.5 py-1 text-[10px] text-[#0d9b72]">Interview: {application.interviewDate}</span> : null}
              </div>
            </div>
          </div>
          <nav className="mt-5 flex gap-6 overflow-x-auto border-b border-[#edf1f5]">
            {[['overview', 'Overview'], ['experience', 'Experience'], ['evidence', 'Evidence'], ['assessment', 'Assessment'], ['signals', 'Behavioral Signals'], ['alignment', 'Alignment'], ['insights', 'AI Insights']].map(([value, label]) => (
              <Link key={value} href={`/company/applications/review?candidate=${encodeURIComponent(candidate)}&tab=${value}`} className={`whitespace-nowrap border-b-2 px-1 pb-3 text-[12px] font-medium ${activeTab === value ? 'border-[#2855d9] text-[#2855d9]' : 'border-transparent text-slate-500 hover:text-[#2855d9]'}`}>{label}</Link>
            ))}
          </nav>
        </section>

        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            ['ROLE RELEVANCE', 'Strong', 'text-[#079b78]'],
            ['EVIDENCE', application.evidence === 'Supported' ? 'Supported' : 'Partial', 'text-[#e47b00]'],
            ['ASSESSMENT', 'Completed', 'text-[#2855d9]'],
            ['HUMAN REVIEW', 'Required', 'text-slate-600'],
          ].map(([label, value, color]) => <div key={label} className="rounded-xl border border-[#dfe6ef] bg-white px-3 py-3 text-center shadow-[0_1px_0_rgba(15,23,42,0.02)]"><div className="text-[10px] font-semibold text-slate-500">{label}</div><div className={`mt-1 text-[14px] font-semibold ${color}`}>{value}</div></div>)}
        </section>

        <div className="grid gap-5 lg:grid-cols-[1.7fr_1fr]">
          <div className="space-y-5">
            <section className="rounded-2xl border border-[#dfe6ef] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.02)]">
              {activeTab === 'overview' ? (
              <>
                <h3 className="text-[16px] font-semibold text-slate-900">🤖 AI-Generated Summary <span className="ml-2 rounded-full bg-[#dbe8ff] px-2 py-1 text-[9px] font-medium text-[#2855d9]">BEXIS Analysis</span></h3>
                <p className="mt-3 text-[12px] leading-5 text-slate-600">{candidate} presents strong evidence of product management experience in growth-stage B2B environments, with demonstrated ownership, data-driven decision-making, and cross-functional collaboration. Assessment responses show well-structured thinking and accountability. The primary area requiring human review is a leadership claim that should be validated by available evidence.</p>
                <p className="mt-4 border-t border-[#edf1f5] pt-3 text-[10px] italic text-slate-400">BEXIS insights are generated from available application evidence and assessment information and are intended to support, not replace, human hiring decisions.</p>
              </>
            ) : activeTab === 'experience' ? (
              <>
                <h3 className="text-[16px] font-semibold text-slate-900">Experience</h3>
                <p className="mt-3 text-[12px] leading-5 text-slate-500">Candidate experience relevant to the {application.role} role.</p>
                <div className="mt-4 space-y-3 text-[12px]">
                  <div className="border-l-2 border-[#2855d9] pl-3"><div className="font-semibold text-slate-900">Product and platform leadership</div><div className="mt-1 text-slate-500">Led cross-functional delivery across product, engineering, and customer teams.</div></div>
                  <div className="border-l-2 border-[#dbe3ee] pl-3"><div className="font-semibold text-slate-900">Evidence of impact</div><div className="mt-1 text-slate-500">Resume experience is available for comparison against the role requirements.</div></div>
                </div>
              </>
            ) : activeTab === 'evidence' ? (
              <>
                <h3 className="text-[16px] font-semibold text-slate-900">Evidence submitted</h3>
                <p className="mt-3 text-[12px] leading-5 text-slate-500">Review the evidence provided by the candidate and its current verification state.</p>
                <div className="mt-4 space-y-3"><div className="flex items-center justify-between rounded-lg bg-[#fafbfc] p-3 text-[12px]"><span className="text-slate-600">Portfolio and work samples</span><span className={`rounded-full px-2 py-1 text-[10px] ${tone(application.evidence)}`}>{application.evidence}</span></div><div className="flex items-center justify-between rounded-lg bg-[#fafbfc] p-3 text-[12px]"><span className="text-slate-600">Role-impact evidence</span><span className={`rounded-full px-2 py-1 text-[10px] ${tone(application.signal)}`}>{application.signal}</span></div></div>
              </>
            ) : activeTab === 'assessment' ? (
              <>
                <h3 className="text-[16px] font-semibold text-slate-900">Assessment results</h3>
                <p className="mt-3 text-[12px] leading-5 text-slate-500">Behavioral assessment results for the candidate&apos;s {application.role} application.</p>
                <div className="mt-4 space-y-3"><div className="flex items-center justify-between text-[12px]"><span className="text-slate-500">Interview status</span><span className="font-medium text-slate-900">{application.interview}</span></div><div className="h-2 overflow-hidden rounded-full bg-[#e2e8f0]"><div className="h-full w-[78%] rounded-full bg-[#2855d9]" /></div><div className="flex justify-between text-[11px] text-slate-400"><span>Behavioral alignment</span><span>78%</span></div><div className="rounded-lg bg-[#eff6ff] p-3 text-[11px] leading-4 text-[#2855d9]">Assessment evidence is ready for recruiter review.</div></div>
              </>
            ) : activeTab === 'alignment' ? (
              <>
                <h3 className="text-[16px] font-semibold text-slate-900">Role alignment</h3>
                <p className="mt-3 text-[12px] leading-5 text-slate-500">How {candidate}&apos;s evidence aligns with the core requirements for {application.role}.</p>
                <div className="mt-4 space-y-3">{[['Product strategy', 'Strong'], ['Cross-functional collaboration', 'Strong'], ['Leadership scope', 'Review required']].map(([label, value]) => <div key={label} className="flex items-center justify-between rounded-lg bg-[#fafbfc] p-3 text-[11px]"><span className="text-slate-600">{label}</span><span className={`rounded-full px-2 py-1 ${value === 'Strong' ? 'bg-[#d0fae8] text-[#0d9b72]' : 'bg-[#fff0c2] text-[#c77900]'}`}>{value}</span></div>)}</div>
              </>
            ) : activeTab === 'insights' ? (
              <>
                <h3 className="text-[16px] font-semibold text-slate-900">AI Insights</h3>
                <p className="mt-3 text-[12px] leading-5 text-slate-500">BEXIS-generated observations from the application, evidence, and behavioral assessment.</p>
                <div className="mt-4 rounded-lg border border-[#b9d5ff] bg-[#eff6ff] p-3 text-[11px] leading-5 text-[#2855d9]">The candidate demonstrates strong ownership and structured decision-making. Validate the leadership scope claim during the human review before advancing.</div>
              </>
            ) : (
              <>
                <h3 className="text-[16px] font-semibold text-slate-900">Behavioral signals</h3>
                <p className="mt-3 text-[12px] leading-5 text-slate-500">Signals are based on submitted evidence and behavioral assessment responses.</p>
                <div className="mt-4 space-y-3">{['Ownership', 'Collaboration', 'Communication'].map((signal, index) => <div key={signal}><div className="flex justify-between text-[11px] text-slate-600"><span>{signal}</span><span>{index === 0 ? 'Strong' : index === 1 ? 'Positive' : 'Review'}</span></div><div className="mt-1 h-2 overflow-hidden rounded-full bg-[#e2e8f0]"><div className={`h-full rounded-full ${index === 2 ? 'w-[58%] bg-[#f59a08]' : 'w-[82%] bg-[#10b981]'}`} /></div></div>)}</div>
              </>
            )}
            </section>

            <section className="rounded-2xl border border-[#dfe6ef] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.02)]">
              <h3 className="text-[16px] font-semibold text-slate-900">CV Summary</h3>
              <div className="mt-4 space-y-3 text-[11px]"><div className="flex gap-3"><span className="grid size-7 place-items-center rounded-md bg-[#f1f5f9] font-semibold text-slate-500">ST</span><div><strong className="text-slate-900">Product Manager</strong><div className="text-slate-500">StartupXYZ · Jan 2023 – Present</div></div></div><div className="flex gap-3"><span className="grid size-7 place-items-center rounded-md bg-[#f1f5f9] font-semibold text-slate-500">FI</span><div><strong className="text-slate-900">Associate Product Manager</strong><div className="text-slate-500">FinTech Co · Jun 2021 – Dec 2022</div></div></div></div>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#edf1f5] pt-3">{['Product Strategy', 'Agile', 'Roadmapping', 'Data Analysis', 'Stakeholder Management', 'SQL', 'Figma', 'User Research'].map((skill) => <span key={skill} className="rounded border border-[#dfe6ef] bg-[#fafbfc] px-2 py-1 text-[9px] text-slate-600">{skill}</span>)}</div>
            </section>
          </div>

          <aside className="space-y-4">
            <section className="rounded-xl border border-[#dfe6ef] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.02)]"><h3 className="text-[15px] font-semibold text-slate-900">Recruiter Notes</h3><textarea placeholder="Add private recruiter notes..." className="mt-3 min-h-[80px] w-full resize-none rounded-md border border-[#cbd8e8] p-2.5 text-[11px] outline-none focus:ring-2 focus:ring-[#dbe7ff]" /><button type="button" className="mt-2 w-full rounded-md border border-[#d7e0ec] bg-white py-1.5 text-[10px] font-medium text-slate-700 hover:bg-slate-50">Save Notes</button></section>
            <section className="rounded-xl border border-[#dfe6ef] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.02)]"><h3 className="text-[15px] font-semibold text-slate-900">Links</h3><div className="mt-3 space-y-2 text-[11px]"><div className="flex justify-between"><span className="text-slate-500">GitHub</span><span className="text-[#2855d9]">github.com/janedoe</span></div><div className="flex justify-between"><span className="text-slate-500">Portfolio</span><span className="text-[#2855d9]">janedoe.dev</span></div><div className="flex justify-between"><span className="text-slate-500">LinkedIn</span><span className="text-[#2855d9]">linkedin.com/in/janedoe</span></div></div></section>
            <section className="rounded-xl border border-[#dfe6ef] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.02)]"><h3 className="text-[15px] font-semibold text-slate-900">Decision</h3><p className="mt-2 text-[10px] leading-4 text-slate-500">Record your hiring decision for this candidate. All decisions are logged.</p><div className="mt-3 space-y-2"><button type="button" className="w-full rounded-md bg-[#14b8a6] py-1.5 text-[10px] font-semibold text-white">✓ Shortlist</button><button type="button" className="w-full rounded-md border border-[#d7e0ec] bg-white py-1.5 text-[10px] font-semibold text-slate-700">Ⅱ Hold</button><button type="button" className="w-full rounded-md bg-[#ef1111] py-1.5 text-[10px] font-semibold text-white">× Reject</button></div></section>
          </aside>
        </div>

      </div>
    </CompanyPageShell>
  );
}
