'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type Portal = 'candidate' | 'company';

export function ForgotPasswordForm({ portal }: { portal: Portal }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const loginPath = portal === 'candidate' ? '/candidate/login' : '/company/login';
  const portalName = portal === 'candidate' ? 'Candidate' : 'Company';

  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 px-6 py-10 text-slate-900 dark:bg-[#0b0f17] dark:text-slate-100">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-[#0f172a]">
        <Link href="/" className="flex items-center gap-3 text-xl font-bold tracking-tight">
          <Image src="/BEXIS%20LOGO.PNG" alt="BEXIS" width={40} height={40} className="size-10 rounded-xl object-contain" />
          <span className="text-slate-900 dark:text-white">BEXIS</span>
        </Link>
        {isSubmitted ? (
          <div className="mt-9 text-center">
            <CheckCircle2 className="mx-auto size-11 text-cyan-600 dark:text-cyan-400" />
            <h1 className="mt-4 text-2xl font-bold">Check your email</h1>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">If an account exists for that email, we&apos;ve sent a password reset link.</p>
            <Link href={loginPath} className="mt-6 inline-flex h-9 items-center gap-2 rounded-lg bg-[#1f4fe9] px-4 text-sm font-medium text-white hover:bg-[#1c45d6]"><ArrowLeft className="size-4" /> Back to login</Link>
          </div>
        ) : (
          <>
            <div className="mt-9 grid size-11 place-items-center rounded-xl bg-cyan-100 text-cyan-700 ring-1 ring-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:ring-cyan-800/70"><Mail className="size-5" /></div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">{portalName} portal</p>
            <h1 className="mt-2 text-2xl font-bold">Reset your password</h1>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">Enter your account email and we&apos;ll send you a link to choose a new password.</p>
            <form onSubmit={(event) => { event.preventDefault(); setIsSubmitted(true); }} className="mt-6 space-y-5">
              <label className="block space-y-2 text-sm font-medium">Email address
                <Input type="email" autoComplete="email" placeholder={portal === 'candidate' ? 'alex@example.com' : 'alex@company.com'} required className="border-slate-300 bg-white text-slate-900 placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white" />
              </label>
              <Button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500">Send reset link</Button>
            </form>
            <Link href={loginPath} className="mt-5 inline-flex items-center gap-2 text-sm text-slate-600 hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400"><ArrowLeft className="size-4" /> Back to login</Link>
          </>
        )}
      </section>
    </main>
  );
}