import { CompanyPageShell } from '@/features/company/components/company-page-shell';

const interviews = [
  { name: 'Jane Doe', initials: 'JD', role: 'Senior Product Manager', applicationDate: 'Aug 14, 2026', interviewDate: 'Aug 16, 2026', time: '10:00 AM', type: 'Text', status: 'Scheduled', action: 'View Candidate', color: 'bg-[#2855d9]' },
  { name: 'Emeka Okafor', initials: 'EO', role: 'Data Analyst', applicationDate: 'Aug 13, 2026', interviewDate: 'Aug 15, 2026', time: '11:00 AM', type: 'Text', status: 'Scheduled', action: 'View Candidate', color: 'bg-[#11b789]' },
  { name: 'John Smith', initials: 'JS', role: 'Senior Product Manager', applicationDate: 'Aug 13, 2026', interviewDate: 'Aug 15, 2026', time: '2:00 PM', type: 'Text', status: 'Completed', action: 'View Results', color: 'bg-[#159db7]' },
  { name: 'Aisha Ibrahim', initials: 'AI', role: 'Senior Product Manager', applicationDate: 'Aug 12, 2026', interviewDate: 'Aug 14, 2026', time: '9:00 AM', type: 'Video', status: 'Completed', action: 'View Results', color: 'bg-[#8439e7]' },
  { name: 'David Lee', initials: 'DL', role: 'Backend Engineer', applicationDate: 'Aug 14, 2026', interviewDate: 'Aug 16, 2026', time: '3:00 PM', type: 'Text', status: 'Pending', action: 'View Candidate', color: 'bg-[#f59b08]' },
];

export default function CompanyInterviewsPage() {
  return (
    <CompanyPageShell title="AI Interview Queue" subtitle="All AI behavioral interviews — scheduled automatically 48 hours after application submission." active="interviews">
      <div className="space-y-5">
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            ['2', 'Scheduled', 'text-[#2855d9]'],
            ['2', 'Completed', 'text-[#079b78]'],
            ['1', 'Pending', 'text-[#e47b00]'],
          ].map(([value, label, tone]) => (
            <div key={label} className="rounded-2xl border border-[#dfe6ef] bg-white px-5 py-4 text-center shadow-[0_1px_0_rgba(15,23,42,0.02)]">
              <div className={`text-[30px] font-semibold leading-none tracking-[-0.05em] ${tone}`}>{value}</div>
              <div className="mt-2 text-[13px] text-slate-500">{label}</div>
            </div>
          ))}
        </section>

        <section className="flex items-center justify-between gap-4 rounded-2xl border border-[#dfe6ef] bg-white px-5 py-4 shadow-[0_1px_0_rgba(15,23,42,0.02)]">
          <div className="flex items-center gap-3">
            <span className="text-[19px] text-[#9a8ac2]">✿</span>
            <div>
              <div className="text-[14px] font-semibold text-[#2855d9]">Automation Active</div>
              <div className="text-[12px] text-slate-500">
                AI interviews are automatically scheduled <strong className="text-[#2855d9]">48 hours after application submission.</strong> Candidates are notified automatically.
              </div>
            </div>
          </div>
          <span className="rounded-full bg-[#d0faf2] px-2.5 py-1 text-[10px] font-semibold text-[#0da58c]">ON</span>
        </section>

        <section className="overflow-hidden rounded-2xl border border-[#dfe6ef] bg-white shadow-[0_1px_0_rgba(15,23,42,0.02)]">
          <h2 className="border-b border-[#edf1f5] px-5 py-4 text-[16px] font-semibold text-slate-900">Interview Schedule</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#edf1f5] text-[10px] font-semibold uppercase tracking-[0.04em] text-slate-500">
                  <th className="px-4 py-3">Candidate</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Application Date</th>
                  <th className="px-4 py-3">AI Interview Date/Time</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {interviews.map((interview) => (
                  <tr key={interview.name} className="border-b border-[#edf1f5] last:border-b-0 hover:bg-[#fbfcfd]">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2.5">
                        <span className={`grid size-8 place-items-center rounded-full text-[10px] font-semibold text-white ${interview.color}`}>{interview.initials}</span>
                        <span className="text-[13px] font-semibold text-slate-900">{interview.name}</span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-[12px] text-slate-500">{interview.role}</td>
                    <td className="whitespace-nowrap px-4 py-4 text-[12px] text-slate-500">{interview.applicationDate}</td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <div className="text-[12px] font-semibold text-slate-900">{interview.interviewDate}</div>
                      <div className="text-[11px] text-slate-400">{interview.time}</div>
                    </td>
                    <td className="px-4 py-4"><span className="rounded-full border border-[#e2e8f0] bg-[#f1f5f9] px-2 py-1 text-[10px] text-slate-500">{interview.type}</span></td>
                    <td className="px-4 py-4">
                      <span className={[
                        'rounded-full px-2.5 py-1 text-[10px] font-medium',
                        interview.status === 'Scheduled' ? 'bg-[#ccfaf2] text-[#0d9b8b]' : interview.status === 'Completed' ? 'bg-[#cef8df] text-[#13986b]' : 'bg-[#f1f5f9] text-slate-500',
                      ].join(' ')}>{interview.status}</span>
                    </td>
                    <td className="px-4 py-4"><button type="button" className="whitespace-nowrap rounded-lg border border-[#d7e0ec] bg-white px-3 py-1.5 text-[10px] font-medium text-slate-700 shadow-sm hover:bg-slate-50">{interview.action}</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </CompanyPageShell>
  );
}
