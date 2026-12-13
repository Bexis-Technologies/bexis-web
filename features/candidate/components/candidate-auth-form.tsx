'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { FaLinkedinIn } from 'react-icons/fa6';
import { FcGoogle } from 'react-icons/fc';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type AuthMode = 'login' | 'signup';
const EMAIL_PATTERN = '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$';

export function CandidateAuthForm({ mode }: { mode: AuthMode }) {
  const isSignup = mode === 'signup';
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main
      data-auth-page
      data-auth-mode={mode}
      className={`grid min-h-screen bg-[#0b0f17] text-slate-100 ${isSignup ? 'lg:grid-cols-[42%_58%]' : 'lg:grid-cols-[5fr_7fr]'}`}
    >
      {/* Left Column Showcase */}
      <section className="auth-showcase relative hidden overflow-hidden p-12 text-white lg:flex lg:flex-col lg:justify-between bg-[#4020c8]">
        {isSignup ? (
          <>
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
                <span className="text-[30px] font-normal leading-none tracking-tight text-white">
                  Bexis
                </span>
              </span>
              <span className="mt-0.5 block text-xs font-medium tracking-[0.04em] text-white">
                Beyond the résumé.
              </span>
            </Link>
            <div className="auth-showcase-copy relative space-y-8">
              <div>
                <h1 className="text-3xl font-bold leading-tight text-white">
                  Show what you can do.
                  <br />
                  Not just where you&apos;ve been.
                </h1>
                <p className="mt-3 text-base leading-relaxed text-white/70">
                  BEXIS gives you a fair, structured way to show how your experience fits a role
                  through evidence and behavioral assessment.
                </p>
              </div>
              <ul className="space-y-4 text-sm leading-5 text-slate-200">
                {[
                  'Upload your CV and let AI extract your experience',
                  'Add supporting evidence for your key claims',
                  'Complete a behavioral assessment tailored to the role',
                  'Track your applications in real time',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-[#472af8]">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs italic leading-4 text-white/80">
                &quot;AI provides insight. Evidence provides context. Humans make decisions.&quot;
              </p>
            </div>
            <div className="relative text-xs text-white/80">© 2026 BEXIS</div>
          </>
        ) : (
          <>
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
                <span className="text-[30px] font-normal leading-none tracking-tight text-white">
                  Bexis
                </span>
              </span>
              <span className="mt-0.5 block text-xs font-medium tracking-[0.04em] text-white">
                Beyond the résumé.
              </span>
            </Link>
            <div className="auth-showcase-copy relative max-w-lg">
              <h1 className="text-[30px] font-bold leading-[1.25] text-white">
                Welcome back.
                <br />
                Your next role awaits.
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-white/90">
                Sign in to continue your applications, check interview schedules, and see where you
                stand at each step.
              </p>
              <ul className="mt-8 space-y-3 text-sm leading-5 text-white/90">
                {[
                  ['Track applications in real time', '#36a5ff'],
                  ['Complete AI behavioral assessments', '#11d3b0'],
                  ['Review your intelligence profile', '#b749ff'],
                  ['Respond to interview invitations', '#11d3b0'],
                ].map(([item, color]) => (
                  <li key={item} className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="size-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative text-xs text-white/45">
              © 2026 BEXIS · AI provides insight. Evidence provides context. Humans decide.
            </div>
          </>
        )}
      </section>

      {/* Right Column Form */}
      <section
        className={`auth-form-panel flex items-center justify-center px-6 ${isSignup ? 'py-8 sm:px-12 bg-[#f7f8fb]' : 'py-12 sm:px-12 bg-[#f7f8fb]'}`}
      >
        <div className={`w-full max-w-md ${isSignup ? 'lg:translate-x-[5.5px]' : 'space-y-8'}`}>
          {isSignup ? (
            <div className="auth-signup-heading">
              <h1 className="mb-1 text-2xl font-bold leading-8 text-slate-900">
                Create your account
              </h1>
              <p className="text-sm leading-5 text-slate-500">
                Join BEXIS and discover opportunities beyond your résumé.{' '}
                <Link
                  href="/candidate/login"
                  className="font-semibold text-[#472af8] hover:underline"
                >
                  Already have an account?
                </Link>
              </p>
            </div>
          ) : (
            <div className="auth-login-heading">
              <h1 className="text-2xl font-bold leading-8 text-slate-900">
                Sign in to your account
              </h1>
              <p className="mt-1.5 text-sm text-slate-500">
                New here?{' '}
                <Link
                  href="/candidate/signup"
                  className="font-semibold text-[#472af8] hover:underline"
                >
                  Create a candidate account
                </Link>
              </p>
            </div>
          )}

          <form
            className={isSignup ? 'mt-8' : 'space-y-5'}
            action={isSignup ? '/candidate/dashboard' : '/candidate/dashboard'}
          >
            {isSignup ? (
              <>
                <div className="space-y-4">
                  <label className="block text-sm font-medium text-slate-700">
                    <span className="mb-1 block">Full Name</span>
                    <Input
                      name="fullName"
                      autoComplete="name"
                      placeholder="Jane Doe"
                      required
                      className="h-[38px] px-3 text-sm font-normal text-slate-900 placeholder:text-slate-400"
                    />
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    <span className="mb-1 block">Email</span>
                    <Input
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="jane@email.com"
                      required
                      className="h-[38px] px-3 text-sm font-normal text-slate-900 placeholder:text-slate-400"
                    />
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    <span className="mb-1 block">Password</span>
                    <Input
                      name="password"
                      type="password"
                      autoComplete="new-password"
                      placeholder="Create a password"
                      minLength={8}
                      required
                      className="h-[38px] px-3 text-sm font-normal text-slate-900 placeholder:text-slate-400"
                    />
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    <span className="mb-1 block">Location</span>
                    <Input
                      name="location"
                      autoComplete="address-level2"
                      placeholder="City, Country"
                      className="h-[38px] px-3 text-sm font-normal text-slate-900 placeholder:text-slate-400"
                    />
                  </label>
                </div>
                <div className="mt-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Optional profile links
                  </p>
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-slate-700">
                      <span className="mb-1 block">LinkedIn URL</span>
                      <Input
                        name="linkedinUrl"
                        inputMode="url"
                        placeholder="linkedin.com/in/yourname"
                        className="h-[38px] px-3 text-sm font-normal text-slate-900 placeholder:text-slate-400"
                      />
                    </label>
                    <label className="block text-sm font-medium text-slate-700">
                      <span className="mb-1 block">GitHub URL</span>
                      <Input
                        name="githubUrl"
                        inputMode="url"
                        placeholder="github.com/yourname"
                        className="h-[38px] px-3 text-sm font-normal text-slate-900 placeholder:text-slate-400"
                      />
                    </label>
                    <label className="block text-sm font-medium text-slate-700">
                      <span className="mb-1 block">Portfolio</span>
                      <Input
                        name="portfolioUrl"
                        inputMode="url"
                        placeholder="yourportfolio.com"
                        className="h-[38px] px-3 text-sm font-normal text-slate-900 placeholder:text-slate-400"
                      />
                    </label>
                  </div>
                </div>
                <Button
                  type="submit"
                  className="mt-6 h-12 w-full rounded-[8px] bg-[#472af8] text-base font-semibold text-white shadow hover:bg-[#3b1ed3]"
                >
                  Create Account
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-3 h-[50px] w-full rounded-[8px] border-[#472af8]/30 bg-white text-base font-semibold text-[#472af8] shadow hover:bg-slate-50"
                >
                  <FcGoogle aria-hidden="true" className="size-[18px]" />
                  Continue with Google
                </Button>
              </>
            ) : (
              <>
                <label className="block text-sm font-medium">
                  <span className="mb-1.5 block text-slate-300">Email address</span>
                  <Input
                    name="email"
                    type="text"
                    inputMode="email"
                    pattern={EMAIL_PATTERN}
                    title="Please enter a valid email address"
                    placeholder="you@example.com"
                    required
                    className="h-[38px] border-slate-300 bg-white font-normal text-slate-900 placeholder:text-slate-400 focus:border-[#472af8]"
                  />
                </label>

                <label className="block text-sm font-medium">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-slate-300">Password</span>
                    <Link
                      href="/candidate/forgot-password"
                      className="text-xs text-[#472af8] hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <span className="relative block">
                    <Input
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      required
                      className={`h-[38px] pr-10 border-slate-300 bg-white font-normal text-slate-900 placeholder:text-slate-400 focus:border-[#472af8] ${isSignup ? 'bg-slate-900 border-slate-800 text-white placeholder:text-slate-500 focus:border-cyan-500' : ''}`}
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </span>
                </label>
              </>
            )}

            {!isSignup && (
              <Button
                type="submit"
                className="h-12 w-full cursor-pointer rounded-lg bg-[#472af8] text-base font-semibold text-white shadow-md shadow-violet-500/20 transition-all hover:bg-[#3b1ed3]"
              >
                Sign In
              </Button>
            )}

            {!isSignup && (
              <>
                <div
                  className="flex items-center gap-3 pt-1 text-xs font-medium text-slate-400"
                  aria-hidden="true"
                >
                  <span className="h-px flex-1 bg-slate-200" />
                  <span>or continue with</span>
                  <span className="h-px flex-1 bg-slate-200" />
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Button
                    type="button"
                    variant="outline"
                    className="h-[42px] border-slate-300 bg-white font-medium text-slate-800 hover:bg-slate-50"
                  >
                    <FcGoogle aria-hidden="true" className="size-4" />
                    Google
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="h-[42px] border-slate-300 bg-white font-medium text-slate-800 hover:bg-slate-50"
                  >
                    <FaLinkedinIn aria-hidden="true" className="size-4 text-[#0a66c2]" />
                    LinkedIn
                  </Button>
                </div>
              </>
            )}
          </form>
          {isSignup && (
            <>
              <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
                <p>
                  Already have an account?{' '}
                  <Link
                    href="/candidate/login"
                    className="font-medium text-[#472af8] hover:underline"
                  >
                    Log in
                  </Link>
                </p>
                <Link
                  href="/candidate/forgot-password"
                  className="text-sm text-slate-400 hover:text-[#472af8]"
                >
                  Forgot password?
                </Link>
              </div>
              <p className="mt-4 pt-2 text-center text-xs text-slate-400">
                Looking to hire?{' '}
                <Link href="/company/signup" className="text-[#472af8] hover:underline">
                  Create a company account
                </Link>
              </p>
            </>
          )}
          {!isSignup && (
            <div className="auth-company-link border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
              Hiring team?{' '}
              <Link
                href="/company/login"
                className="relative -top-px font-semibold text-[#472af8] hover:underline"
              >
                Sign in to your company account →
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
