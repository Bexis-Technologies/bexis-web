'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { GoogleAuthButton } from '@/components/shared/google-auth-button';
import { Input } from '@/components/ui/input';

type AuthMode = 'login' | 'signup';
const EMAIL_PATTERN = '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$';

export function CompanyAuthForm({ mode }: { mode: AuthMode }) {
  const isSignup = mode === 'signup';
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main data-auth-page className="grid min-h-screen bg-[#0b0f17] text-slate-100 lg:grid-cols-[4fr_6fr]">
      <section className="relative hidden overflow-hidden border-r border-slate-800 bg-gradient-to-br from-cyan-950 via-[#071322] to-blue-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-24 -top-24 size-80 rounded-full border border-cyan-400/25" />
        <div className="absolute -bottom-48 -left-32 size-[28rem] rounded-full border border-blue-400/30" />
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
          <p className="mt-3 text-lg font-medium text-cyan-300">Based on evidence.</p>
          <p className="mt-5 max-w-sm text-base leading-7 text-slate-300">
            Create a structured, evidence-based hiring process in minutes. BEXIS automatically
            generates behavioral assessments, analyzes candidate responses, and gives your team
            structured insights so humans can make better decisions.
          </p>
          <ul className="mt-6 space-y-3 text-sm leading-5 text-slate-300">
            {[
              'Define your company values and hiring philosophy',
              'Create jobs with behavioral competencies',
              'AI generates and adapts assessment questions',
              'Review structured candidate intelligence profiles',
              'Your team always makes the final call',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check size={16} className="mt-0.5 shrink-0 text-cyan-300" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative max-w-md text-xs leading-5 text-slate-300">
          BEXIS insights are generated from available application, evidence and assessment
          information and are intended to support—not replace—human hiring decisions.
        </p>
      </section>

      <section className="flex items-center justify-center bg-[#0b0f17] px-6 py-12 sm:px-12">
        <div className="w-full max-w-md space-y-8">
          <div className="mb-10">
            <Link href="/" className="flex items-center gap-3 text-lg font-semibold tracking-tight">
              <Image
                src="/BEXIS%20LOGO.PNG"
                alt="BEXIS"
                width={40}
                height={40}
                className="size-10 rounded-xl object-contain"
              />
              <span className="text-xl text-white">BEXIS</span>
            </Link>
          </div>
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Company portal
              </p>
              <Link
                href={isSignup ? '/candidate/signup' : '/candidate/login'}
                className="text-xs text-slate-400 underline transition-colors hover:text-cyan-400"
              >
                Job Seeker {isSignup ? 'Sign Up' : 'Log In'} →
              </Link>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white">
              {isSignup ? 'Create your company account' : 'Welcome back'}
            </h2>
            <p className="mt-2 text-sm text-slate-400">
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
                <div className="border-b border-[var(--bexis-border)] pb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--bexis-primary)]">
                  Account details
                </div>
                <label className="block space-y-2 text-sm font-medium">
                  Company name
                  <Input name="companyName" placeholder="Enter company name" required className="border-slate-800 bg-slate-900 text-white placeholder:text-slate-500 focus:border-cyan-500" />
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
                    className="border-slate-800 bg-slate-900 text-white placeholder:text-slate-500 focus:border-cyan-500"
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
                      className="border-slate-800 bg-slate-900 pr-10 text-white placeholder:text-slate-500 focus:border-cyan-500"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[var(--bexis-text-muted)]"
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </span>
                </label>

                <div className="border-b border-[var(--bexis-border)] pb-2 pt-4 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--bexis-primary)]">
                  Company profile
                </div>
                <label className="block space-y-2 text-sm font-medium">
                  Industry
                  <select
                    name="industry"
                    required
                    className="h-9 w-full rounded-lg border border-slate-800 bg-slate-900 px-2.5 text-sm text-slate-100 outline-none focus:border-cyan-500"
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
                    className="h-9 w-full rounded-lg border border-slate-800 bg-slate-900 px-2.5 text-sm text-slate-100 outline-none focus:border-cyan-500"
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
                    className="h-9 w-full rounded-lg border border-slate-800 bg-slate-900 px-2.5 text-sm text-slate-100 outline-none focus:border-cyan-500"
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
                    className="border-slate-800 bg-slate-900 text-white placeholder:text-slate-500 focus:border-cyan-500"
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
                      className="border-slate-800 bg-slate-900 pr-10 text-white placeholder:text-slate-500 focus:border-cyan-500"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[var(--bexis-text-muted)]"
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </span>
                </label>
              </>
            )}
            {!isSignup && (
              <div className="flex justify-end">
                <Link href="/company/forgot-password" className="text-xs text-cyan-400 hover:underline">
                  Forgot password?
                </Link>
              </div>
            )}
            <Button
              type="submit"
              size="lg"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-2.5 font-bold text-white shadow-lg shadow-cyan-500/20 transition-all hover:from-cyan-400 hover:to-blue-500"
            >
              {isSignup ? 'Continue to setup' : 'Sign in'}
              <ArrowRight />
            </Button>
            <GoogleAuthButton />
          </form>
          <p className="pt-3 text-center text-xs text-slate-400">
            {isSignup ? 'Already have an account?' : 'New to BEXIS?'}{' '}
            <Link
              href={isSignup ? '/company/login' : '/company/signup'}
              className="font-semibold text-cyan-400 hover:underline"
            >
              {isSignup ? 'Sign in' : 'Create an account'}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
