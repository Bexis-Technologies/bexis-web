'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type AuthMode = 'login' | 'signup';
const EMAIL_PATTERN = '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$';

export function CompanyAuthForm({ mode }: { mode: AuthMode }) {
  const isSignup = mode === 'signup';
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="grid min-h-screen bg-[#f8f8ff] text-[#15122a] lg:grid-cols-[3fr_7fr]">
      <section className="relative hidden overflow-hidden bg-[#321dae] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-24 -top-24 size-80 rounded-full border border-[#08c4f2]/25" />
        <div className="absolute -bottom-48 -left-32 size-[28rem] rounded-full border border-[#893efb]/30" />
        <Link
          href="/"
          className="relative flex items-center gap-2 text-lg font-semibold tracking-tight"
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
        <div className="relative max-w-md">
          <p className="mb-4 text-3xl font-semibold leading-tight tracking-[-0.03em]">
            Beyond the résumé.
          </p>
          <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.04em]">
            Hire with confidence.
          </h1>
          <p className="mt-3 text-lg font-medium text-[#08c4f2]">Based on evidence.</p>
          <p className="mt-5 max-w-sm text-base leading-7 text-[#e8e5ff]">
            Create a structured, evidence-based hiring process in minutes. BEXIS automatically
            generates behavioral assessments, analyzes candidate responses, and gives your team
            structured insights so humans can make better decisions.
          </p>
          <ul className="mt-6 space-y-3 text-sm leading-5 text-[#e8e5ff]">
            {[
              'Define your company values and hiring philosophy',
              'Create jobs with behavioral competencies',
              'AI generates and adapts assessment questions',
              'Review structured candidate intelligence profiles',
              'Your team always makes the final call',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check size={16} className="mt-0.5 shrink-0 text-[#08c4f2]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative max-w-md text-xs leading-5 text-[#e8e5ff]">
          BEXIS insights are generated from available application, evidence and assessment
          information and are intended to support—not replace—human hiring decisions.
        </p>
      </section>

      <section className="flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden">
            <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
              <Image
                src="/BEXIS%20LOGO.PNG"
                alt="BEXIS"
                width={32}
                height={32}
                className="rounded-lg"
              />
              BEXIS
            </Link>
          </div>
          <div className="mb-8">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-[#5f6174]">
              Company portal
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em]">
              {isSignup ? 'Create your company account' : 'Welcome back'}
            </h2>
            <p className="mt-3 text-[#5f6174]">
              {isSignup
                ? 'Set up BEXIS for your hiring team.'
                : 'Sign in to continue building your team.'}
            </p>
          </div>
          <form
            className="space-y-5"
            action={isSignup ? '/company/onboarding' : '/company/dashboard'}
          >
            {isSignup ? (
              <>
                <div className="border-b border-[#efedfa] pb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#321dae]">
                  Account details
                </div>
                <label className="block space-y-2 text-sm font-medium">
                  Company name
                  <Input name="companyName" placeholder="Enter company name" required />
                </label>
                <label className="block space-y-2 text-sm font-medium">
                  Work email
                  <Input
                    name="email"
                    type="text"
                    inputMode="email"
                    pattern={EMAIL_PATTERN}
                    title="Please enter a valid email address like name@example.com"
                    placeholder="e.g. alex@company.com"
                    required
                  />
                </label>
                <label className="block space-y-2 text-sm font-medium">
                  Password
                  <span className="relative block">
                    <Input
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="At least 8 characters"
                      minLength={8}
                      required
                      className="pr-10"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#5f6174]"
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </span>
                </label>

                <div className="border-b border-[#efedfa] pb-2 pt-4 text-sm font-semibold uppercase tracking-[0.14em] text-[#321dae]">
                  Company profile
                </div>
                <label className="block space-y-2 text-sm font-medium">
                  Industry
                  <select
                    name="industry"
                    required
                    className="h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm"
                  >
                    <option value="">Select industry</option>
                    <option>Technology</option>
                    <option>Finance</option>
                    <option>Healthcare</option>
                    <option>Design</option>
                    <option>Data &amp; Analytics</option>
                    <option>E-commerce</option>
                    <option>Education</option>
                    <option>Other</option>
                  </select>
                </label>
                <label className="block space-y-2 text-sm font-medium">
                  Company size
                  <select
                    name="companySize"
                    required
                    className="h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm"
                  >
                    <option value="">Select size</option>
                    <option>1–10</option>
                    <option>11–50</option>
                    <option>51–200</option>
                    <option>201–500</option>
                    <option>500–1,000</option>
                    <option>1,000+</option>
                  </select>
                </label>
                <label className="block space-y-2 text-sm font-medium">
                  Your country
                  <select
                    name="country"
                    required
                    className="h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm"
                  >
                    <option value="">Select country</option>
                    <option>United Kingdom</option>
                    <option>United States</option>
                    <option>Germany</option>
                    <option>Netherlands</option>
                    <option>France</option>
                    <option>Canada</option>
                    <option>Australia</option>
                    <option>Other</option>
                  </select>
                </label>

                <div className="border-b border-[#efedfa] pb-2 pt-4 text-sm font-semibold uppercase tracking-[0.14em] text-[#321dae]">
                  User profile
                </div>
                <label className="block space-y-2 text-sm font-medium">
                  Your role
                  <select
                    name="role"
                    required
                    className="h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm"
                  >
                    <option value="">Select role</option>
                    <option>Founder</option>
                    <option>HR Manager</option>
                    <option>Recruiter</option>
                    <option>Hiring Manager</option>
                    <option>Administrator</option>
                    <option>Other</option>
                  </select>
                </label>
              </>
            ) : (
              <>
                <label className="block space-y-2 text-sm font-medium">
                  Work email
                  <Input
                    name="email"
                    type="text"
                    inputMode="email"
                    pattern={EMAIL_PATTERN}
                    title="Please enter a valid email address like name@example.com"
                    placeholder="alex@company.com"
                    required
                  />
                </label>
                <label className="block space-y-2 text-sm font-medium">
                  Password
                  <span className="relative block">
                    <Input
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="At least 8 characters"
                      required
                      className="pr-10"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#5f6174]"
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </span>
                </label>
              </>
            )}
            {!isSignup && (
              <div className="flex justify-end">
                <Link href="#" className="text-sm font-medium text-[#321dae] hover:underline">
                  Forgot password?
                </Link>
              </div>
            )}
            <Button
              type="submit"
              size="lg"
              className="h-11 w-full bg-[#321dae] text-white hover:bg-[#472af8]"
            >
              {isSignup ? 'Continue to setup' : 'Sign in'}
              <ArrowRight />
            </Button>
          </form>
          <p className="mt-8 text-center text-sm text-[#5f6174]">
            {isSignup ? 'Already have an account?' : 'New to BEXIS?'}{' '}
            <Link
              href={isSignup ? '/company/login' : '/company/signup'}
              className="font-semibold text-[#321dae] hover:underline"
            >
              {isSignup ? 'Sign in' : 'Create an account'}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
