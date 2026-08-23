'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type AuthMode = 'login' | 'signup';

export function CompanyAuthForm({ mode }: { mode: AuthMode }) {
  const isSignup = mode === 'signup';
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="grid min-h-screen bg-[#f8f8ff] text-[#15122a] lg:grid-cols-[0.9fr_1.1fr]">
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
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-[#08c4f2]">
            For hiring teams
          </p>
          <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.04em]">
            Hire beyond the resume.
          </h1>
          <p className="mt-6 max-w-sm text-lg leading-7 text-[#e8e5ff]">
            Bring experience, evidence, and behaviour into one clearer candidate picture.
          </p>
        </div>
        <div className="relative flex items-center gap-2 text-sm text-[#e8e5ff]">
          <Check size={16} className="text-[#08c4f2]" /> Human decisions, supported by evidence
        </div>
      </section>

      <section className="flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden">
            <Link href="/" className="text-lg font-semibold tracking-tight">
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
                ? 'Start building a more evidence-based hiring process.'
                : 'Sign in to continue building your team.'}
            </p>
          </div>
          <form
            className="space-y-5"
            action={isSignup ? '/company/onboarding' : '/company/dashboard'}
          >
            {isSignup && (
              <label className="block space-y-2 text-sm font-medium">
                Your name
                <Input name="name" placeholder="Alex Morgan" required />
              </label>
            )}
            <label className="block space-y-2 text-sm font-medium">
              Work email
              <Input name="email" type="email" placeholder="alex@company.com" required />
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
            {!isSignup && (
              <div className="flex justify-end">
                <Link href="#" className="text-sm font-medium text-[#472af8] hover:underline">
                  Forgot password?
                </Link>
              </div>
            )}
            <Button
              type="submit"
              size="lg"
              className="h-11 w-full bg-[#472af8] text-white hover:bg-[#893efb]"
            >
              {isSignup ? 'Continue to setup' : 'Sign in'}
              <ArrowRight />
            </Button>
          </form>
          <p className="mt-8 text-center text-sm text-[#5f6174]">
            {isSignup ? 'Already have an account?' : 'New to BEXIS?'}{' '}
            <Link
              href={isSignup ? '/company/login' : '/company/signup'}
              className="font-semibold text-[#472af8] hover:underline"
            >
              {isSignup ? 'Sign in' : 'Create an account'}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
