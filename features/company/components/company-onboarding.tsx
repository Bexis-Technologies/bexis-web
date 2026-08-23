'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const steps = ['Company basics', 'Your hiring approach', 'Ready to hire'];

export function CompanyOnboarding() {
  const [step, setStep] = useState(0);
  const next = () => setStep((current) => Math.min(current + 1, steps.length - 1));

  return (
    <main className="min-h-screen bg-[#f8f8ff] text-[#15122a]">
      <header className="flex items-center justify-between border-b border-[#dfddf2] bg-white px-6 py-4 sm:px-10">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <Image
            src="/BEXIS%20LOGO.PNG"
            alt="BEXIS"
            width={32}
            height={32}
            className="rounded-lg"
          />
          BEXIS
        </Link>
        <span className="text-sm text-[#5f6174]">
          Step {step + 1} of {steps.length}
        </span>
      </header>
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-12 lg:grid-cols-[0.7fr_1.3fr] lg:px-12 lg:py-20">
        <aside>
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.16em] text-[#5f6174]">
            Company setup
          </p>
          <h1 className="max-w-sm text-4xl font-semibold leading-tight tracking-[-0.04em]">
            Give your hiring process the right context.
          </h1>
          <div className="mt-10 space-y-5">
            {steps.map((label, index) => (
              <div
                key={label}
                className={`flex items-center gap-3 text-sm ${index === step ? 'font-semibold text-[#321dae]' : 'text-[#77758c]'}`}
              >
                <span
                  className={`grid size-7 place-items-center rounded-full border ${index < step ? 'border-[#321dae] bg-[#321dae] text-[#08c4f2]' : index === step ? 'border-[#321dae]' : 'border-[#d5d1e9]'}`}
                >
                  {index < step ? <Check size={15} /> : index + 1}
                </span>
                {label}
              </div>
            ))}
          </div>
        </aside>
        <section className="max-w-2xl rounded-2xl border border-[#dfddf2] bg-white p-6 shadow-[0_18px_50px_rgba(50,29,174,0.08)] sm:p-10">
          {step === 0 && (
            <>
              <p className="text-sm font-medium text-[#5f6174]">01 / Company basics</p>
              <h2 className="mt-3 text-2xl font-semibold">Tell us about your company</h2>
              <p className="mt-2 text-[#5f6174]">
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
              <p className="text-sm font-medium text-[#5f6174]">02 / Your hiring approach</p>
              <h2 className="mt-3 text-2xl font-semibold">What should candidates know?</h2>
              <p className="mt-2 text-[#5f6174]">
                Share the values and principles behind your hiring decisions.
              </p>
              <div className="mt-8 space-y-5">
                <label className="block space-y-2 text-sm font-medium">
                  Mission and purpose
                  <textarea
                    className="min-h-28 w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus:ring-3 focus:ring-[#08c4f2]"
                    placeholder="What are you building, and why does it matter?"
                  />
                </label>
                <label className="block space-y-2 text-sm font-medium">
                  What do you value in your people?
                  <textarea
                    className="min-h-28 w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus:ring-3 focus:ring-[#08c4f2]"
                    placeholder="Ownership, curiosity, collaboration..."
                  />
                </label>
              </div>
            </>
          )}
          {step === 2 && (
            <div className="py-10 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#e7e2ff] text-[#472af8]">
                <Check size={26} />
              </span>
              <h2 className="mt-6 text-3xl font-semibold">Your company space is ready</h2>
              <p className="mx-auto mt-3 max-w-md text-[#5f6174]">
                Next, create your first role and let BEXIS help you structure the evidence that
                matters.
              </p>
            </div>
          )}
          <div className="mt-10 flex justify-between border-t border-[#efedfa] pt-6">
            <Button
              variant="ghost"
              disabled={step === 0}
              onClick={() => setStep((current) => Math.max(current - 1, 0))}
            >
              <ArrowLeft /> Back
            </Button>
            {step < 2 ? (
              <Button onClick={next} className="bg-[#472af8] text-white hover:bg-[#893efb]">
                Continue <ArrowRight />
              </Button>
            ) : (
              <Link href="/company/dashboard">
                <Button className="bg-[#472af8] text-white hover:bg-[#893efb]">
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
