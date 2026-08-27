'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const steps = ['Company basics', 'Your hiring approach', 'Ready to hire'];
const coreValues = ['Transparency', 'Customer Obsession', 'Continuous Learning', 'High Ambition', 'Accountability', 'Collaboration'];
const competencies = ['Ownership', 'Accountability', 'Collaboration', 'Communication', 'Adaptability', 'Problem Solving', 'Leadership', 'Learning Mindset', 'Resilience', 'Strategic Thinking'];

export function CompanyOnboarding() {
  const [step, setStep] = useState(0);
  const [selectedCompetencies, setSelectedCompetencies] = useState(['Ownership', 'Accountability', 'Collaboration', 'Communication']);
  const [assessmentStyle, setAssessmentStyle] = useState('Text Assessment');
  const next = () => setStep((current) => Math.min(current + 1, steps.length - 1));

  return (
    <main className="min-h-screen bg-[#f7f9fc] text-[#0f1b35]">
      <header className="flex items-center justify-between border-b border-[#e3e8ef] bg-white px-6 py-3.5 sm:px-[12%]">
        <Link href="/" className="flex items-center gap-1.5 font-semibold tracking-tight">
          <Image
            src="/BEXIS%20LOGO.PNG"
            alt="BEXIS"
            width={44}
            height={24}
            className="h-6 w-auto object-contain"
          />
        </Link>
        <span className="text-[12px] text-[#60718b]">Setting up your company account</span>
      </header>
      <div className="mx-auto max-w-[780px] px-5 py-8 sm:py-10">
        <div className="mb-8 flex items-start justify-center">
          {steps.map((label, index) => (
            <div key={label} className="flex items-start">
              <div className="flex w-[130px] flex-col items-center text-center">
                <span className={`grid size-7 place-items-center rounded-full text-[12px] font-semibold ${index === step ? 'bg-[#2855d9] text-white ring-4 ring-[#dbe7ff]' : index < step ? 'bg-[#2855d9] text-white' : 'bg-[#e5ebf3] text-[#6b7b91]'}`}>
                  {index < step ? <Check size={14} /> : index + 1}
                </span>
                <span className={`mt-2 text-[11px] ${index === step ? 'font-medium text-[#2855d9]' : 'text-[#8a98ac]'}`}>{index === 0 ? 'Company Profile' : index === 1 ? 'Company Intelligence' : 'Hiring Preferences'}</span>
              </div>
              {index < steps.length - 1 ? <span className="mt-3 h-px w-[70px] bg-[#dbe3ee]" /> : null}
            </div>
          ))}
        </div>

        <section className="rounded-xl border border-[#dfe6ee] bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.08)] sm:p-7">
          {step === 0 && (
            <>
              <h2 className="text-[18px] font-semibold tracking-[-0.02em]">Company Profile</h2>
              <p className="mt-1 text-[12px] text-[#60718b]">Tell us about your company. This helps personalize the BEXIS experience.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm font-medium sm:col-span-2">
                  <span className="text-[12px] text-[#334155]">Company Name</span>
                  <Input defaultValue="TechNova" />
                </label>
                <label className="space-y-2 text-sm font-medium sm:col-span-2">
                  <span className="text-[12px] text-[#334155]">Company Description</span>
                  <textarea defaultValue="TechNova is a fast-growing AI infrastructure company helping enterprises adopt AI at scale with safety and transparency at our core." className="min-h-[64px] w-full resize-none rounded-md border border-[#cbd8e8] px-2.5 py-2 text-[12px] font-normal outline-none focus:ring-2 focus:ring-[#dbe7ff]" />
                </label>
                <label className="space-y-2 text-sm font-medium">
                  <span className="text-[12px] text-[#334155]">Industry</span>
                  <select className="h-8 w-full rounded-md border border-[#cbd8e8] bg-white px-2.5 text-[12px] font-normal">
                    <option>Technology</option>
                    <option>Finance</option>
                    <option>Healthcare</option>
                  </select>
                </label>
                <label className="space-y-2 text-sm font-medium">
                  <span className="text-[12px] text-[#334155]">Company Size</span>
                  <select defaultValue="51–200" className="h-8 w-full rounded-md border border-[#cbd8e8] bg-white px-2.5 text-[12px] font-normal">
                    <option>1–10</option>
                    <option>11–50</option>
                    <option>51–200</option>
                    <option>201+</option>
                  </select>
                </label>
                <label className="space-y-2 text-sm font-medium sm:col-span-2">
                  <span className="text-[12px] text-[#334155]">Headquarters Location</span>
                  <Input defaultValue="London, UK" />
                </label>
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <h2 className="text-[18px] font-semibold tracking-[-0.02em]">Company Intelligence</h2>
              <p className="mt-1 text-[12px] text-[#60718b]">BEXIS uses this context to generate role-aligned behavioral assessments and evaluate candidate alignment.</p>
              <div className="mt-2 rounded-lg border border-[#b9d5ff] bg-[#eff6ff] px-2.5 py-2 text-[11px] leading-4 text-[#2855d9]">
                This information directly influences the behavioral questions BEXIS generates for each role. The more specific you are, the more relevant the assessments become.
              </div>
              <div className="mt-4 space-y-4">
                <label className="block space-y-2 text-sm font-medium">
                  <span className="text-[12px] text-[#334155]">Company Mission</span>
                  <textarea
                    defaultValue="To democratize access to enterprise AI, enabling every organization to build safely and at scale."
                    className="min-h-[48px] w-full resize-none rounded-md border border-[#cbd8e8] px-2.5 py-2 text-[12px] font-normal outline-none focus:ring-2 focus:ring-[#dbe7ff]"
                  />
                </label>
                <label className="block space-y-2 text-sm font-medium">
                  <span className="text-[12px] text-[#334155]">Company Vision</span>
                  <textarea
                    defaultValue="A world where AI is transparent, explainable, and trustworthy for every enterprise team."
                    className="min-h-[48px] w-full resize-none rounded-md border border-[#cbd8e8] px-2.5 py-2 text-[12px] font-normal outline-none focus:ring-2 focus:ring-[#dbe7ff]"
                  />
                </label>
                <div className="space-y-2">
                  <div className="text-[12px] font-medium text-[#334155]">Core Values</div>
                  <div className="flex flex-wrap gap-2">
                    {coreValues.map((value) => (
                      <span key={value} className="rounded-md border border-[#b9d5ff] bg-[#eff6ff] px-2 py-1 text-[11px] text-[#2855d9]">
                        {value} ×
                      </span>
                    ))}
                    <button type="button" className="rounded-md border border-dashed border-[#cbd8e8] px-2 py-1 text-[11px] text-[#8a98ac]">+ Add value</button>
                  </div>
                </div>
                <label className="block space-y-2 text-sm font-medium">
                  <span className="text-[12px] text-[#334155]">Company Goals (next 12–18 months)</span>
                  <textarea defaultValue="Reach 10,000 enterprise users. Expand to APAC. Launch our model governance platform." className="min-h-[48px] w-full resize-none rounded-md border border-[#cbd8e8] px-2.5 py-2 text-[12px] font-normal outline-none focus:ring-2 focus:ring-[#dbe7ff]" />
                </label>
                <label className="block space-y-2 text-sm font-medium">
                  <span className="text-[12px] text-[#334155]">Work Culture</span>
                  <textarea defaultValue="We move fast with high autonomy. We expect ownership at every level and celebrate learning from failure." className="min-h-[48px] w-full resize-none rounded-md border border-[#cbd8e8] px-2.5 py-2 text-[12px] font-normal outline-none focus:ring-2 focus:ring-[#dbe7ff]" />
                </label>
                <label className="block space-y-2 text-sm font-medium">
                  <span className="text-[12px] text-[#334155]">Hiring Philosophy</span>
                  <textarea defaultValue="We hire for evidence of impact, not just credentials. We value potential and learning agility alongside experience." className="min-h-[48px] w-full resize-none rounded-md border border-[#cbd8e8] px-2.5 py-2 text-[12px] font-normal outline-none focus:ring-2 focus:ring-[#dbe7ff]" />
                </label>
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <h2 className="text-[18px] font-semibold tracking-[-0.02em]">Hiring Preferences</h2>
              <p className="mt-1 text-[12px] text-[#60718b]">Configure how BEXIS runs assessments by default across your roles.</p>
              <div className="mt-5 space-y-4">
                <div>
                  <div className="text-[12px] font-medium text-[#334155]">Default Behavioral Competencies</div>
                  <p className="mt-1 text-[11px] text-[#8a98ac]">Select competencies that matter most across your roles. These can be adjusted per job.</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {competencies.map((competency) => {
                      const isSelected = selectedCompetencies.includes(competency);
                      return (
                        <button
                          key={competency}
                          type="button"
                          onClick={() => setSelectedCompetencies((current) => isSelected ? current.filter((item) => item !== competency) : [...current, competency])}
                          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${isSelected ? 'border-[#2855d9] bg-[#2855d9] text-white' : 'border-[#cbd8e8] bg-white text-[#40536c] hover:border-[#2855d9]'}`}
                        >
                          {competency}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-[12px] font-medium text-[#334155]">Preferred Assessment Style</div>
                  <div className="mt-2 grid gap-3 sm:grid-cols-2">
                    {[
                      ['Text Assessment', 'Candidates respond in writing to behavioral questions.', '📝'],
                      ['Video Assessment', 'Candidates record video responses to questions.', '🎥'],
                    ].map(([title, description, icon]) => (
                      <button
                        key={title}
                        type="button"
                        onClick={() => setAssessmentStyle(title)}
                        className={`min-h-[104px] rounded-xl border p-3 text-left transition-colors ${assessmentStyle === title ? 'border-2 border-[#2855d9] bg-[#eff6ff]' : 'border-[#dbe3ee] bg-white hover:border-[#9dbcf5]'}`}
                      >
                        <span className="text-[18px]">{icon}</span>
                        <div className="mt-2 text-[12px] font-semibold text-slate-900">{title}</div>
                        <div className="mt-1 text-[10px] leading-4 text-[#71839c]">{description}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="space-y-2 text-sm font-medium">
                    <span className="text-[12px] text-[#334155]">Default Assessment Duration</span>
                    <select defaultValue="30 minutes" className="h-8 w-full rounded-md border border-[#cbd8e8] bg-white px-2.5 text-[12px] font-normal">
                      <option>15 minutes</option><option>30 minutes</option><option>45 minutes</option><option>60 minutes</option>
                    </select>
                  </label>
                  <label className="space-y-2 text-sm font-medium">
                    <span className="text-[12px] text-[#334155]">Number of Questions</span>
                    <select defaultValue="8 questions" className="h-8 w-full rounded-md border border-[#cbd8e8] bg-white px-2.5 text-[12px] font-normal">
                      <option>5 questions</option><option>8 questions</option><option>10 questions</option><option>12 questions</option>
                    </select>
                  </label>
                </div>
              </div>
            </>
          )}
          <div className="mt-5 flex justify-end border-t border-[#edf1f5] pt-4">
            <Button
              variant="ghost"
              disabled={step === 0}
              onClick={() => setStep((current) => Math.max(current - 1, 0))}
            >
              <ArrowLeft /> Back
            </Button>
            {step < 2 ? (
              <Button onClick={next} className="w-full bg-[#2855d9] text-white hover:bg-[#1d4ed8]">
                {step === 0 ? 'Next: Company Intelligence' : 'Next: Hiring Preferences'} <ArrowRight />
              </Button>
            ) : (
              <Link href="/company/dashboard" className="w-full">
                <Button className="w-full bg-[#2855d9] text-white hover:bg-[#1d4ed8]">
                  Complete Setup <ArrowRight />
                </Button>
              </Link>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
