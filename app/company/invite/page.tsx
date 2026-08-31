'use client';

import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, LockKeyhole } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function CompanyInvitePage() {
  const [isComplete, setIsComplete] = useState(false);

  if (isComplete) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#0b0f17] px-6 text-slate-100">
        <section className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#0f172a] p-8 text-center shadow-xl">
          <CheckCircle2 className="mx-auto size-10 text-cyan-400" />
          <h1 className="mt-4 text-2xl font-bold">Your account is ready</h1>
          <p className="mt-2 text-sm leading-6 text-slate-400">You have joined TechNova&apos;s hiring workspace.</p>
          <Link href="/company/dashboard" className="mt-6 inline-flex h-9 items-center rounded-lg bg-[#1f4fe9] px-4 text-sm font-medium text-white hover:bg-[#1c45d6]">Open workspace</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#0b0f17] px-6 py-10 text-slate-100">
      <section className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#0f172a] p-8 shadow-xl">
        <div className="flex items-center gap-2 text-sm font-semibold"><Image src="/BEXIS%20LOGO.PNG" alt="BEXIS" width={28} height={28} className="rounded-lg" />BEXIS</div>
        <div className="mt-8 grid size-10 place-items-center rounded-xl bg-cyan-950/60 text-cyan-300 ring-1 ring-cyan-800/70"><LockKeyhole className="size-5" /></div>
        <h1 className="mt-4 text-2xl font-bold">Create your password</h1>
        <p className="mt-2 text-sm leading-6 text-slate-400">You&apos;ve been invited to join TechNova&apos;s hiring team. Set a password to activate your account.</p>
        <form onSubmit={(event) => { event.preventDefault(); setIsComplete(true); }} className="mt-6 space-y-4">
          <label className="block space-y-2 text-sm font-medium">Password<Input type="password" minLength={8} placeholder="At least 8 characters" required className="border-slate-700 bg-slate-950 text-white" /></label>
          <label className="block space-y-2 text-sm font-medium">Confirm password<Input type="password" minLength={8} placeholder="Repeat your password" required className="border-slate-700 bg-slate-950 text-white" /></label>
          <Button type="submit" className="w-full bg-[#1f4fe9] text-white hover:bg-[#1c45d6]">Create account and join company</Button>
        </form>
      </section>
    </main>
  );
}