'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, LockKeyhole, Mail } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type Portal = 'candidate' | 'company';

export function ForgotPasswordForm({ portal }: { portal: Portal }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const loginPath = portal === 'candidate' ? '/candidate/login' : '/company/login';
  const portalName = portal === 'candidate' ? 'Candidate' : 'Company';
  const isCandidate = portal === 'candidate';

  return (
    <main
      className={`grid min-h-screen place-items-center px-6 py-10 text-slate-900 ${isCandidate ? 'bg-[#f8fafc]' : 'bg-slate-100 dark:bg-[#0b0f17] dark:text-slate-100'}`}
    >
      <div className={isCandidate ? 'w-full max-w-md' : 'contents'}>
        {isCandidate && (
          <Link href="/" className="mx-auto mb-[38px] flex w-fit items-center gap-2">
            <span className="relative size-10 shrink-0 overflow-hidden">
              <Image
                src="/bexis-wordmark.png"
                alt=""
                width={2172}
                height={724}
                className="relative -ml-1.5 -mt-0.5 h-[50px] w-[150px] max-w-none object-cover object-left"
              />
            </span>
            <span className="candidate-reset-brand">
              Bex
              <span className="bg-gradient-to-r from-blue-500 to-violet-600 bg-clip-text text-transparent">
                i
              </span>
              s
            </span>
          </Link>
        )}
        <section
          className={`w-full max-w-md rounded-2xl border ${isCandidate ? 'border-[#dfe5ef] bg-white px-8 pb-[29px] pt-8 shadow-sm' : 'border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-[#0f172a]'}`}
        >
          {!isCandidate && (
            <Link href="/" className="flex items-center gap-3 text-xl font-bold tracking-tight">
              <Image
                src="/BEXIS%20LOGO.PNG"
                alt="BEXIS"
                width={40}
                height={40}
                className="size-10 rounded-xl object-contain"
              />
              <span className="text-slate-900 dark:text-white">BEXIS</span>
            </Link>
          )}
          {isSubmitted ? (
            <div className="mt-9 text-center">
              <CheckCircle2 className="mx-auto size-11 text-cyan-600 dark:text-cyan-400" />
              <h1 className="mt-4 text-2xl font-bold">Check your email</h1>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                If an account exists for that email, we&apos;ve sent a password reset link.
              </p>
              <Link
                href={loginPath}
                className="mt-6 inline-flex h-9 items-center gap-2 rounded-lg bg-[#1f4fe9] px-4 text-sm font-medium text-white hover:bg-[#1c45d6]"
              >
                <ArrowLeft className="size-4" /> Back to login
              </Link>
            </div>
          ) : (
            <>
              <div
                className={`${isCandidate ? 'mx-auto grid size-14 place-items-center rounded-2xl bg-[#eff6ff] text-[#3b82f6] ring-1 ring-[#dbeafe]' : 'mt-9 grid size-11 place-items-center rounded-xl bg-cyan-100 text-cyan-700 ring-1 ring-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:ring-cyan-800/70'}`}
              >
                {isCandidate ? <LockKeyhole className="size-6" /> : <Mail className="size-5" />}
              </div>
              {!isCandidate && (
                <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                  {portalName} portal
                </p>
              )}
              <h1
                className={`${isCandidate ? 'candidate-reset-title mt-5 text-center' : 'mt-2'} text-2xl font-bold`}
              >
                {isCandidate ? 'Forgot your password?' : 'Reset your password'}
              </h1>
              <p
                className={`${isCandidate ? 'mt-1 text-center' : 'mt-2'} text-sm leading-5 text-slate-600 dark:text-slate-400`}
              >
                {isCandidate
                  ? "Enter your email and we'll send you a link to reset your password."
                  : "Enter your account email and we'll send you a link to choose a new password."}
              </p>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setIsSubmitted(true);
                }}
                className={`mt-6 ${isCandidate ? 'space-y-4' : 'space-y-5'}`}
              >
                <label
                  className={`block text-sm font-medium ${isCandidate ? 'space-y-1' : 'space-y-2'}`}
                >
                  {isCandidate ? <span>Email address</span> : 'Email address'}
                  <Input
                    type="email"
                    autoComplete="email"
                    placeholder={isCandidate ? 'you@example.com' : 'alex@company.com'}
                    required
                    className={`${isCandidate ? 'mt-1 h-[38px] border-[#cbd5e1] bg-white text-slate-900 placeholder:text-[#94a3b8]' : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white'}`}
                  />
                </label>
                <Button
                  type="submit"
                  className={`w-full text-white ${isCandidate ? 'h-12 rounded-lg bg-[#a594f6] text-base font-semibold hover:bg-[#9983f1]' : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500'}`}
                >
                  {isCandidate ? 'Send Reset Link' : 'Send reset link'}
                </Button>
              </form>
              <Link
                href={loginPath}
                className={`inline-flex items-center gap-2 text-sm text-slate-500 hover:text-[#5b4ce2] dark:text-slate-400 dark:hover:text-cyan-400 ${isCandidate ? 'mt-[23px] w-full justify-center' : 'mt-5'}`}
              >
                <ArrowLeft className="size-4" /> {isCandidate ? 'Back to Log In' : 'Back to login'}
              </Link>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
