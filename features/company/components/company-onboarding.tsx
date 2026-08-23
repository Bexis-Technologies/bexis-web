'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, Building2, Check } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const steps = ['Company basics', 'Your hiring approach', 'Ready to hire'];

export function CompanyOnboarding() {
  const [step, setStep] = useState(0);
  const next = () => setStep((current) => Math.min(current + 1, steps.length - 1));

  return (
    <main className="min-h-screen bg-[#f7f8f4] text-[#17211b]">
      <header className="flex items-center justify-between border-b border-[#dfe5dc] bg-white px-6 py-4 sm:px-10">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-[#173d34] text-[#c8e86b]">
            <Building2 size={17} />
          </span>
          BEXIS
        </Link>
        <span className="text-sm text-[#6f7f73]">
          Step {step + 1} of {steps.length}
        </span>
      </header>
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-12 lg:grid-cols-[0.7fr_1.3fr] lg:px-12 lg:py-20">
        <aside>
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.16em] text-[#6f7f73]">
            Company setup
          </p>
          <h1 className="max-w-sm text-4xl font-semibold leading-tight tracking-[-0.04em]">
            Give your hiring process the right context.
          </h1>
          <div className="mt-10 space-y-5">
            {steps.map((label, index) => (
              <div
                key={label}
                className={`flex items-center gap-3 text-sm ${index === step ? 'font-semibold text-[#173d34]' : 'text-[#87948a]'}`}
              >
                <span
                  className={`grid size-7 place-items-center rounded-full border ${index < step ? 'border-[#173d34] bg-[#173d34] text-[#c8e86b]' : index === step ? 'border-[#173d34]' : 'border-[#cfd8cd]'}`}
                >
                  {index < step ? <Check size={15} /> : index + 1}
                </span>
                {label}
              </div>
            ))}
          </div>
        </aside>
        <section className="max-w-2xl rounded-2xl border border-[#dfe5dc] bg-white p-6 shadow-[0_18px_50px_rgba(23,61,52,0.06)] sm:p-10">
          {step === 0 && (
            <>
              <p className="text-sm font-medium text-[#6f7f73]">01 / Company basics</p>
              <h2 className="mt-3 text-2xl font-semibold">Tell us about your company</h2>
              <p className="mt-2 text-[#6f7f73]">
                This helps candidates understand who they could work with.
              </p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <label className="space-y-2 text-sm font-medium sm:col-span-2">
                  Company name
                  <Input placeholder="Acme Labs" />
                </label>
                <label className="space-y-2 text-sm font-medium">
                  Industry
                  <Input placeholder="Technology" />
                </label>
                <label className="space-y-2 text-sm font-medium">
                  Company size
                  <select className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm">
                    <option>1–10 employees</option>
                    <option>11–50 employees</option>
                    <option>51–200 employees</option>
                    <option>201+ employees</option>
                  </select>
                </label>
                <label className="space-y-2 text-sm font-medium sm:col-span-2">
                  Company website <span className="font-normal text-[#87948a]">(optional)</span>
                  <Input placeholder="https://" />
                </label>
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <p className="text-sm font-medium text-[#6f7f73]">02 / Your hiring approach</p>
              <h2 className="mt-3 text-2xl font-semibold">What should candidates know?</h2>
              <p className="mt-2 text-[#6f7f73]">
                Share the values and principles behind your hiring decisions.
              </p>
              <div className="mt-8 space-y-5">
                <label className="block space-y-2 text-sm font-medium">
                  Mission and purpose
                  <textarea
                    className="min-h-28 w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus:ring-3 focus:ring-[#c8e86b]"
                    placeholder="What are you building, and why does it matter?"
                  />
                </label>
                <label className="block space-y-2 text-sm font-medium">
                  What do you value in your people?
                  <textarea
                    className="min-h-28 w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus:ring-3 focus:ring-[#c8e86b]"
                    placeholder="Ownership, curiosity, collaboration..."
                  />
                </label>
              </div>
            </>
          )}
          {step === 2 && (
            <div className="py-10 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#eaf4d1] text-[#286554]">
                <Check size={26} />
              </span>
              <h2 className="mt-6 text-3xl font-semibold">Your company space is ready</h2>
              <p className="mx-auto mt-3 max-w-md text-[#6f7f73]">
                Next, create your first role and let BEXIS help you structure the evidence that
                matters.
              </p>
            </div>
          )}
          <div className="mt-10 flex justify-between border-t border-[#edf0eb] pt-6">
            <Button
              variant="ghost"
              disabled={step === 0}
              onClick={() => setStep((current) => Math.max(current - 1, 0))}
            >
              <ArrowLeft /> Back
            </Button>
            {step < 2 ? (
              <Button onClick={next} className="bg-[#173d34] text-[#f5f3e9] hover:bg-[#286554]">
                Continue <ArrowRight />
              </Button>
            ) : (
              <Link href="/company/dashboard">
                <Button className="bg-[#173d34] text-[#f5f3e9] hover:bg-[#286554]">
                  Go to dashboard <ArrowRight />
                </Button>
              </Link>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
