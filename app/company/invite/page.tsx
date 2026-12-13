'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardCheck,
  Info,
  LockKeyhole,
  Mail,
  UsersRound,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function CompanyInvitePage() {
  const [isComplete, setIsComplete] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password !== confirmPassword) {
      setPasswordError('Passwords do not match.');
      return;
    }

    setPasswordError('');
    setIsComplete(true);
  }

  if (isComplete) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f8fafc] px-6 text-slate-900">
        <section className="w-full max-w-md rounded-2xl border border-[#dfe5ef] bg-white p-8 text-center shadow-sm">
          <CheckCircle2 className="mx-auto size-10 text-[#472af8]" />
          <h1 className="company-invite-title mt-4 text-2xl font-bold">Your account is ready</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            You have joined TechNova&apos;s hiring workspace.
          </p>
          <Link
            href="/company/dashboard"
            className="mt-6 inline-flex h-11 items-center rounded-lg bg-[#472af8] px-5 text-sm font-semibold text-white hover:bg-[#893efb]"
          >
            Open workspace
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main
      data-auth-mode="company-invite"
      className="grid min-h-screen bg-[#f8fafc] text-slate-900 lg:grid-cols-[41.5%_58.5%]"
    >
      <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden px-12 pb-[18px] pt-12 text-white lg:flex">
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
          <p className="mt-0.5 text-xs font-medium text-white">Beyond the résumé.</p>
        </div>

        <div className="company-invite-story relative top-0">
          <div className="relative -top-px min-h-[152px] rounded-2xl border border-white/15 bg-white/[0.06] p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#2453dc] text-sm font-bold text-white">
                SC
              </span>
              <div>
                <p className="text-sm font-semibold leading-5 text-white">Sarah Chen</p>
                <p className="text-xs leading-4 text-white/80">TechNova · HR Manager</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-[22px] text-white/90">
              &quot;You&apos;ve been invited to join <strong className="font-semibold text-white">TechNova</strong> on BEXIS as a{' '}
              <strong className="font-semibold text-white">Recruiter</strong>. Set up your account to get started.&quot;
            </p>
          </div>

          <ul className="mt-[31px] space-y-4 text-sm font-normal leading-5 text-white">
            {[
              { label: 'Review and manage job applications', Icon: BriefcaseBusiness },
              { label: 'Access candidate intelligence profiles', Icon: UsersRound },
              { label: 'Collaborate with your hiring team', Icon: ClipboardCheck },
            ].map(({ label, Icon }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white text-[#472af8]">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs leading-4 text-white/50">© 2026 BEXIS</p>
      </section>

      <section className="flex min-h-screen items-center justify-center bg-[#f8fafc] px-6 py-10 sm:px-12 lg:py-0">
        <div className="company-invite-content relative top-[10px] w-full max-w-md lg:top-[14px] lg:-translate-x-0.5">
          <div className="flex min-h-[62px] items-center gap-3 rounded-xl border border-[#bfdbfe] bg-[#eff6ff] px-4 py-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#2453dc] text-[11px] font-bold text-white">
              SC
            </span>
            <div className="min-w-0 text-xs leading-[17px]">
              <p className="font-semibold text-[#1e40af]">Team invitation</p>
              <p className="text-[#1d4ed8]">
                Sarah Chen invited you to join <strong className="font-semibold">TechNova</strong> as{' '}
                <strong className="font-semibold">Recruiter</strong>
              </p>
            </div>
          </div>

          <div className="mt-7">
            <h1 className="company-invite-title text-2xl font-bold leading-8 text-slate-900">
              Set up your account
            </h1>
            <p className="mt-1 text-sm leading-5 text-slate-500">
              Enter your work email and input your password to accept the invite.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7">
            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">
                <span className="mb-1 block">Work Email</span>
                <span className="relative block">
                  <Mail aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    required
                    className="h-[38px] border-[#cbd5e1] bg-white pl-9 text-sm font-normal text-slate-900 placeholder:text-slate-400"
                  />
                </span>
              </label>

              <label className="block text-sm font-medium text-slate-700">
                <span className="mb-1 block">Input Password</span>
                <span className="relative block">
                  <LockKeyhole aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    type="password"
                    name="password"
                    autoComplete="new-password"
                    minLength={8}
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setPasswordError('');
                    }}
                    required
                    className="h-[38px] border-[#cbd5e1] bg-white pl-9 text-sm font-normal text-slate-900 placeholder:text-slate-400"
                  />
                </span>
              </label>

              <label className="block text-sm font-medium text-slate-700">
                <span className="mb-1 block">Confirm Password</span>
                <span className="relative block">
                  <LockKeyhole aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    type="password"
                    name="confirmPassword"
                    autoComplete="new-password"
                    minLength={8}
                    placeholder="Repeat your password"
                    value={confirmPassword}
                    onChange={(event) => {
                      setConfirmPassword(event.target.value);
                      setPasswordError('');
                    }}
                    required
                    aria-invalid={Boolean(passwordError)}
                    aria-describedby={passwordError ? 'invite-password-error' : undefined}
                    className="h-[38px] border-[#cbd5e1] bg-white pl-9 text-sm font-normal text-slate-900 placeholder:text-slate-400"
                  />
                </span>
              </label>
            </div>

            {passwordError && (
              <p id="invite-password-error" role="alert" className="mt-2 text-sm text-red-600">
                {passwordError}
              </p>
            )}

            <div className="mt-4 flex gap-[11px] rounded-xl border border-[#dfe5ef] bg-white px-3 py-3 text-xs leading-[19.5px] text-slate-500 shadow-sm">
              <Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-slate-400" />
              <p>
                By accepting this invitation you agree to BEXIS&apos;s{' '}
                <span className="text-[#472af8]">Terms of Service</span> and{' '}
                <span className="text-[#472af8]">Privacy Policy</span>.
              </p>
            </div>

            <Button
              type="submit"
              className="mt-5 h-12 w-full rounded-lg bg-[#472af8] text-base font-semibold text-white hover:bg-[#893efb]"
            >
              Accept Invitation &amp; Continue
            </Button>
          </form>

          <p className="mt-4 text-center text-xs leading-6 text-slate-400">
            Already have an account?{' '}
            <Link href="/company/login" className="relative -top-1 font-normal leading-4 text-[#472af8] hover:underline">
              Sign in instead
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
