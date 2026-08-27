'use client';

import { useState } from 'react';

import { CompanyPageShell } from '@/features/company/components/company-page-shell';

const weeklyApplications = [
  { label: 'Jul 21', value: 8 },
  { label: 'Jul 28', value: 12 },
  { label: 'Aug 4', value: 19 },
  { label: 'Aug 11', value: 47 },
];

const competencies = [
  { label: 'Ownership', values: [14, 10, 4] },
  { label: 'Collaboration', values: [18, 8, 2] },
  { label: 'Communication', values: [16, 9, 3] },
  { label: 'Problem Solving', values: [12, 11, 5] },
  { label: 'Leadership', values: [6, 13, 9] },
];

const metrics = [
  { value: '47', label: 'Total Applications', detail: 'this month' },
  { value: '78%', label: 'Interview Completion', detail: 'of scheduled' },
  { value: '17%', label: 'Shortlist Rate', detail: 'of applications' },
  { value: '3.2d', label: 'Avg. Time to Review', detail: 'per candidate' },
];

export default function CompanyReportsPage() {
  const [selectedWeek, setSelectedWeek] = useState(weeklyApplications[3]);
  const [selectedCompetency, setSelectedCompetency] = useState(competencies[0]);

  return (
    <CompanyPageShell title="Reports & Analytics" active="reports">
      <div className="space-y-5">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-[#dfe6ef] bg-white px-5 py-5 text-center shadow-[0_1px_0_rgba(15,23,42,0.02)]">
              <div className="text-[27px] font-semibold leading-none tracking-[-0.05em] text-slate-900">{metric.value}</div>
              <div className="mt-2 text-[13px] font-medium text-slate-700">{metric.label}</div>
              <div className="mt-0.5 text-[11px] text-slate-400">{metric.detail}</div>
            </div>
          ))}
        </section>

        <section className="grid gap-5 xl:grid-cols-2">
          <div className="rounded-2xl border border-[#dfe6ef] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.02)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[16px] font-semibold text-slate-900">Applications by Week</h2>
                <p className="mt-1 text-[11px] text-slate-500">
                  {selectedWeek.label}: <strong className="text-slate-700">{selectedWeek.value} applications</strong>
                </p>
              </div>
              <span className="rounded-full bg-[#eef2ff] px-2 py-1 text-[10px] font-medium text-[#2855d9]">Selected week</span>
            </div>
            <div className="mt-5 flex h-[205px] gap-3">
              <div className="flex flex-col justify-between pb-5 text-right text-[10px] text-slate-400">
                <span>60</span><span>45</span><span>30</span><span>15</span><span>0</span>
              </div>
              <div className="relative flex flex-1 items-end justify-around border-b border-l border-[#94a3b8]">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_24%,#eef2f7_24.5%,transparent_25%)]" />
                {weeklyApplications.map((item) => (
                  <div key={item.label} className="relative flex h-full w-[18%] flex-col items-center justify-end">
                    <button
                      type="button"
                      aria-label={`${item.label}: ${item.value} applications`}
                      title={`${item.label}: ${item.value} applications`}
                      onClick={() => setSelectedWeek(item)}
                      className={[
                        'w-full rounded-t-[3px] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2855d9]',
                        selectedWeek.label === item.label ? 'bg-[#1d4ed8]' : 'bg-[#2855d9]/80',
                      ].join(' ')}
                      style={{ height: `${(item.value / 60) * 100}%` }}
                    />
                    <span className="absolute -bottom-5 text-[10px] text-slate-500">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#dfe6ef] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.02)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[16px] font-semibold text-slate-900">Behavioral Competency Trends</h2>
                <p className="mt-1 text-[11px] text-slate-500">
                  {selectedCompetency.label}: <strong className="text-slate-700">{selectedCompetency.values.reduce((total, value) => total + value, 0)} candidate assessments</strong>
                </p>
              </div>
              <span className="rounded-full bg-[#ecfdf5] px-2 py-1 text-[10px] font-medium text-[#079b78]">Selected competency</span>
            </div>
            <div className="mt-5 flex h-[205px] gap-3">
              <div className="flex flex-col justify-between pb-5 text-right text-[10px] text-slate-400">
                <span>28</span><span>21</span><span>14</span><span>7</span><span>0</span>
              </div>
              <div className="flex flex-1 items-end justify-around border-b border-l border-[#94a3b8]">
                {competencies.map((competency) => (
                  <div key={competency.label} className="flex h-full w-[13%] flex-col items-center justify-end">
                    <div className="flex w-full flex-col-reverse">
                      {competency.values.map((value, index) => (
                        <button
                          key={`${competency.label}-${index}`}
                          type="button"
                          aria-label={`${competency.label}, group ${index + 1}: ${value}`}
                          title={`${competency.label}: ${value}`}
                          onClick={() => setSelectedCompetency(competency)}
                          className={[
                            'w-full transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2855d9]',
                            index === 0 ? 'bg-[#10b981]' : index === 1 ? 'bg-[#4384ed]' : 'bg-[#f59a08]',
                            selectedCompetency.label === competency.label ? 'opacity-100' : 'opacity-80',
                          ].join(' ')}
                          style={{ height: `${(value / 28) * 205}px` }}
                        />
                      ))}
                    </div>
                    <span className="mt-2 text-center text-[9px] leading-3 text-slate-500">{competency.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-6 text-[11px] italic leading-4 text-slate-400">Behavioral competency data is aggregated. No individual is identified by bar. Do not use for demographic analysis.</p>
          </div>
        </section>
      </div>
    </CompanyPageShell>
  );
}
