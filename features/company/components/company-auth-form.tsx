'use client';

import Link from 'next/link';
import Image from 'next/image';
import { BarChart3, BriefcaseBusiness, Eye, EyeOff, FileText, Lightbulb, LockKeyhole, ShieldCheck, UserRound } from 'lucide-react';
import { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type AuthMode = 'login' | 'signup';
const EMAIL_PATTERN = '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$';

const companySignupBenefits = [
  { icon: BriefcaseBusiness, text: 'Define your company values and hiring philosophy' },
  { icon: FileText, text: 'Create jobs with behavioral competencies' },
  { icon: Lightbulb, text: 'AI generates and adapts assessment questions' },
  { icon: BarChart3, text: 'Review structured candidate intelligence profiles' },
  { icon: UserRound, text: 'Your team always makes the final call' },
];

export function CompanyAuthForm({ mode }: { mode: AuthMode }) {
  const isSignup = mode === 'signup';
  const [showPassword, setShowPassword] = useState(false);

  if (!isSignup) {
    return (
      <main
        data-auth-page
        data-auth-mode="company-login"
        className="grid min-h-screen bg-[#f8fafc] text-slate-900 lg:grid-cols-[5fr_7fr]"
      >
        <section className="relative hidden overflow-hidden p-12 pb-[45px] text-white lg:flex lg:flex-col lg:justify-between">
          <div className="relative">
            <Link href="/" className="flex w-fit items-center gap-2">
              <span className="relative size-10 shrink-0 overflow-hidden">
                <Image
                  src="/bexis-wordmark.png"
                  alt=""
                  width={2172}
                  height={724}
                  className="relative -ml-1.5 -mt-0.5 h-[50px] w-[150px] max-w-none object-cover object-left"
                />
              </span>
              <span className="text-[30px] font-normal leading-none tracking-tight text-white">Bexis</span>
            </Link>
            <p className="ml-0.5 mt-1 text-xs font-medium text-white">Beyond the résumé.</p>
            <div className="mt-2 inline-flex h-[30px] items-center gap-2 rounded-full border border-white/80 px-3 text-xs font-semibold text-white">
              <BriefcaseBusiness aria-hidden="true" className="size-3" />
              Company Portal
            </div>
          </div>

          <div className="company-login-story relative top-[5px] max-w-lg">
            <h2 className="company-login-title text-[30px] font-bold leading-[1.25] tracking-[-0.03em] text-white">
              Back to building
              <br />
              your best team.
            </h2>
            <p className="mt-3 max-w-[482px] text-sm leading-[23px] text-white/80">
              Sign in to review candidate intelligence profiles, manage your pipeline, schedule interviews, and collaborate with your hiring team.
            </p>
            <ul className="mt-[34px] space-y-3 text-sm leading-5 text-white/90">
              {[
                ['Review candidate intelligence profiles', '#11d3b0'],
                ['Manage your active hiring pipeline', '#3b82f6'],
                ['Collaborate with your team', '#a855f7'],
                ['Access AI-generated behavioral insights', '#f59e0b'],
              ].map(([item, color]) => (
                <li key={item} className="flex items-center gap-3">
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-[29px] rounded-xl border border-white/15 bg-white/[0.06] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <ShieldCheck aria-hidden="true" className="size-3.5" />
                Enterprise-grade security
              </div>
              <p className="mt-2 text-xs leading-5 text-white/80">
                All candidate data is encrypted at rest and in transit. GDPR compliant. BEXIS provides structured insight, and your team makes the decisions.
              </p>
            </div>
          </div>

          <p className="relative text-xs leading-5 text-white/70">
            © 2026 BEXIS · AI provides insight. Evidence provides context. Humans decide.
          </p>
        </section>

        <section className="flex items-center justify-center bg-[#f8fafc] px-6 py-10 sm:px-12">
          <div className="w-full max-w-md">
            <div className="company-login-intro">
              <div className="company-login-portal-pill inline-flex h-[26px] items-center gap-2 rounded-full border border-[#472af8] px-3 text-xs font-semibold text-[#472af8]">
                <BriefcaseBusiness aria-hidden="true" className="size-3" />
                Company Portal
              </div>
              <h1 className="company-login-title mt-[15px] text-2xl font-bold leading-8 text-slate-900">
                Sign in to your workspace
              </h1>
              <p className="mt-[6px] text-sm leading-5 text-slate-500">
                Don&apos;t have an account?{' '}
                <Link href="/company/signup" className="font-semibold text-[#472af8] hover:underline">
                  Create a company account
                </Link>
              </p>
            </div>

            <form action="/company/dashboard" className="mt-[35px] space-y-5">
              <label className="block text-sm font-medium text-slate-700">
                <span className="mb-1.5 block">Work email</span>
                <Input
                  name="email"
                  type="text"
                  inputMode="email"
                  pattern={EMAIL_PATTERN}
                  title="Please enter a valid email address like name@example.com"
                  placeholder="you@company.com"
                  required
                  className="h-[38px] border-slate-300 bg-white text-slate-900 placeholder:text-slate-400"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                <span className="mb-1.5 flex items-center justify-between">
                  <span>Password</span>
                  <Link href="/company/forgot-password" className="text-xs font-medium text-[#472af8] hover:underline">
                    Forgot password?
                  </Link>
                </span>
                <span className="relative block">
                  <Input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    required
                    className="h-[38px] border-slate-300 bg-white pr-10 text-slate-900 placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </span>
              </label>
              <Button
                type="submit"
                className="h-12 w-full rounded-lg bg-[#472af8] text-base font-semibold text-white hover:bg-[#893efb]"
              >
                Sign In to Workspace
              </Button>
            </form>

            <div className="mt-6 flex h-4 items-center gap-3 text-xs text-slate-400">
              <span className="h-px flex-1 bg-slate-200" />
              or
              <span className="h-px flex-1 bg-slate-200" />
            </div>
            <button
              type="button"
              className="mt-6 flex h-[42px] w-full items-center justify-center gap-3 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <LockKeyhole aria-hidden="true" className="size-4" />
              Continue with SSO
            </button>
            <p className="mt-4 text-center text-xs leading-4 text-slate-400">
              Joining via a team invite?{' '}
              <Link href="/company/invite" className="font-semibold text-[#472af8] hover:underline">
                Accept your invitation
              </Link>
            </p>
            <p className="mt-8 border-t border-slate-200 pt-6 text-center text-sm leading-5 text-slate-500">
              Looking for jobs?{' '}
              <Link href="/candidate/login" className="font-semibold text-[#472af8] hover:underline">
                Sign in as a candidate →
              </Link>
            </p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main
      data-auth-page
      data-auth-mode="company-signup"
      className="grid min-h-screen bg-[#f8fafc] lg:grid-cols-[42%_58%]"
    >
      <section className="relative hidden overflow-hidden p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Link href="/" className="relative block w-fit">
          <span className="flex items-center gap-2">
            <span className="relative size-10 shrink-0 overflow-hidden">
              <Image
                src="/bexis-wordmark.png"
                alt=""
                width={2172}
                height={724}
                className="relative -ml-[3px] h-10 w-[120px] max-w-none object-cover object-left"
              />
            </span>
            <span className="text-[30px] font-normal leading-none tracking-tight text-white">Bexis</span>
          </span>
          <span className="mt-0.5 block text-xs font-medium tracking-[0.04em] text-white">Beyond the résumé.</span>
        </Link>

        <div className="company-signup-copy relative space-y-8">
          <div>
            <h2 className="company-signup-title text-3xl font-bold leading-9 text-white">
              Hire with confidence.
              <br />
              Based on evidence.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/80">
              Build a structured hiring process around evidence in minutes. BEXIS generates
              behavioral assessments and analyzes responses to give your team context for its
              decisions.
            </p>
          </div>
          <ul className="space-y-4">
            {companySignupBenefits.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-[8px] bg-white text-[#472af8]">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <span className="text-sm leading-5 text-slate-200">{text}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-[12px] border border-white/10 bg-white/5 p-4">
            <p className="text-sm italic leading-5 text-slate-300">
              &quot;BEXIS insights draw on available application materials, evidence, and
              assessment responses. They support human hiring decisions without replacing
              them.&quot;
            </p>
          </div>
        </div>

        <p className="relative text-xs leading-4 text-white/70">© 2026 BEXIS</p>
      </section>

      <section className="auth-form-panel flex min-h-screen items-center justify-center bg-[#f8fafc] px-6 py-8 sm:px-12 lg:p-8">
        <div className="w-full max-w-md lg:translate-x-[5.5px]">
          <div className="mb-8 lg:hidden">
            <Link href="/" className="relative block w-fit">
              <span className="flex items-center gap-2">
                <span className="relative size-10 shrink-0 overflow-hidden">
                  <Image
                    src="/bexis-wordmark.png"
                    alt=""
                    width={2172}
                    height={724}
                    className="relative -ml-[3px] h-10 w-[120px] max-w-none object-cover object-left"
                  />
                </span>
                <span className="text-[30px] font-normal leading-none tracking-tight text-slate-900">Bexis</span>
              </span>
              <span className="mt-0.5 block text-xs font-medium tracking-[0.04em] text-slate-600">Beyond the résumé.</span>
            </Link>
          </div>

          <div className="company-signup-heading">
            <h1 className="mb-1 text-2xl font-bold leading-8 text-slate-900">Create your company account</h1>
            <p className="text-sm leading-5 text-slate-500">
              Set up BEXIS for your hiring team.{' '}
              <Link href="/company/login" className="font-semibold text-[#472af8] hover:underline">
                Already have an account?
              </Link>
            </p>
          </div>

          <form action="/company/onboarding" className="mt-8 space-y-4">
            <label className="block text-sm font-medium text-slate-700">
              <span className="mb-1 block">Company Name</span>
              <Input
                name="companyName"
                autoComplete="organization"
                placeholder="TechNova"
                required
                className="h-[38px] rounded-[8px] border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-900 placeholder:text-slate-400 focus:border-[#472af8]"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              <span className="mb-1 block">Work Email</span>
              <Input
                name="email"
                type="text"
                inputMode="email"
                pattern={EMAIL_PATTERN}
                title="Please enter a valid email address like name@example.com"
                autoComplete="email"
                placeholder="you@company.com"
                required
                className="h-[38px] rounded-[8px] border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-900 placeholder:text-slate-400 focus:border-[#472af8]"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              <span className="mb-1 block">Password</span>
              <Input
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="Create a secure password"
                minLength={8}
                required
                className="h-[38px] rounded-[8px] border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-900 placeholder:text-slate-400 focus:border-[#472af8]"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              <span className="mb-1 block">Industry</span>
              <select
                name="industry"
                required
                className="h-[38px] w-full appearance-none rounded-[8px] border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#472af8]"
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
            <label className="block text-sm font-medium text-slate-700">
              <span className="mb-1 block">Company Size</span>
              <select
                name="companySize"
                required
                className="h-[38px] w-full appearance-none rounded-[8px] border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#472af8]"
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
            <label className="block text-sm font-medium text-slate-700">
              <span className="mb-1 block">Your Country</span>
              <select
                name="country"
                required
                className="h-[38px] w-full appearance-none rounded-[8px] border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#472af8]"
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
            <div className="space-y-3 pt-2">
              <Button
                type="submit"
                className="h-12 w-full rounded-[8px] bg-[#472af8] text-base font-semibold text-white shadow hover:bg-[#3b1ed3]"
              >
                Verify Company Account
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-[50px] w-full rounded-[8px] border-[#472af8]/30 bg-white text-base font-semibold text-[#472af8] shadow hover:bg-slate-50"
              >
                <FcGoogle aria-hidden="true" className="size-[18px]" />
                Continue with Google
              </Button>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-500">
              <p>
                Already have an account?{' '}
                <Link href="/company/login" className="font-medium text-[#472af8] hover:underline">
                  Log in
                </Link>
              </p>
              <Link href="/company/forgot-password" className="text-sm text-slate-400 hover:text-[#472af8]">
                Forgot password?
              </Link>
            </div>
            <p className="text-center text-xs text-slate-400">
              Looking for a job?{' '}
              <Link href="/candidate/signup" className="text-[#472af8] hover:underline">
                Create a job seeker account
              </Link>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
