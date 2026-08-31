'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check, Eye, EyeOff, Upload, FileText, Globe, Code } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { GoogleAuthButton } from '@/components/shared/google-auth-button';
import { Input } from '@/components/ui/input';

type AuthMode = 'login' | 'signup';
const EMAIL_PATTERN = '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$';

export function CandidateAuthForm({ mode }: { mode: AuthMode }) {
  const isSignup = mode === 'signup';
  const [showPassword, setShowPassword] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  return (
    <main data-auth-page className="grid min-h-screen bg-[#0b0f17] text-slate-100 lg:grid-cols-[4fr_6fr]">
      {/* Left Column Showcase */}
      <section className="relative hidden overflow-hidden bg-gradient-to-br from-cyan-950 via-[#071322] to-blue-950 p-12 text-white lg:flex lg:flex-col lg:justify-between border-r border-slate-800">
        <div className="absolute -right-24 -top-24 size-96 rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-48 -left-32 size-[30rem] rounded-full bg-blue-600/10 blur-[140px] pointer-events-none" />

        <Link
          href="/"
          className="relative flex items-center gap-3 text-lg font-bold tracking-tight"
        >
          <Image
            src="/BEXIS%20LOGO.PNG"
            alt="BEXIS"
            width={36}
            height={36}
            className="size-9 rounded-xl object-contain"
          />
          <span className="text-white text-xl">Bexis</span>
          <span className="text-cyan-400 text-xs font-normal">Candidate Portal</span>
        </Link>

        <div className="relative max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-800/60 text-cyan-400 text-xs font-semibold">
            <span>Stand out on substance. Not buzzwords.</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight text-white">
            Prove your experience with{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              real evidence.
            </span>
          </h1>

          <p className="text-base leading-relaxed text-slate-300">
            BEXIS looks beyond your resume. Show hiring managers your actual code, designs, and AI-assessed behavioral strength — ensuring a fair, objective evaluation.
          </p>

          <ul className="space-y-3.5 text-sm text-slate-200 pt-2">
            {[
              'Upload your CV for instant skill extraction',
              'Link GitHub, Figma, portfolio & certifications',
              'Take 48-hr tailored AI behavioral assessments',
              'Track application status with 100% transparency',
              'Real human hiring managers make final decisions',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <div className="size-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 border border-cyan-500/40 text-xs font-bold">
                  ✓
                </div>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative text-xs text-slate-400 pt-6 border-t border-slate-800/80">
          AI provides insight. Evidence provides context. Humans make decisions.
        </div>
      </section>

      {/* Right Column Form */}
      <section className="flex items-center justify-center px-6 py-12 sm:px-12 bg-[#0b0f17]">
        <div className="w-full max-w-md space-y-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 text-lg font-bold tracking-tight">
              <Image
                src="/BEXIS%20LOGO.PNG"
                alt="BEXIS"
                width={40}
                height={40}
                className="size-10 rounded-xl object-contain"
              />
              <span className="text-xl text-white">BEXIS</span>
            </Link>
            <span className="text-xs text-cyan-400 font-medium">Candidate</span>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Job Seeker Portal
              </span>
              <Link
                href={isSignup ? '/company/signup' : '/company/login'}
                className="text-xs text-slate-400 hover:text-cyan-400 transition-colors underline"
              >
                Company {isSignup ? 'Sign Up' : 'Login'} →
              </Link>
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              {isSignup ? 'Create Candidate Account' : 'Welcome Back'}
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              {isSignup
                ? 'Join Bexis to apply with evidence and showcase your true potential.'
                : 'Sign in to track your applications and upcoming AI assessments.'}
            </p>
          </div>

          <form
            className="space-y-5"
            action={isSignup ? '/candidate/dashboard' : '/candidate/dashboard'}
          >
            {isSignup ? (
              <>
                <label className="block space-y-2 text-sm font-medium">
                  <span className="text-slate-300">Full Name</span>
                  <Input
                    name="fullName"
                    placeholder="e.g. Alex Rivera"
                    required
                    className="bg-slate-900 border-slate-800 text-white placeholder:text-slate-500 focus:border-cyan-500"
                  />
                </label>

                <label className="block space-y-2 text-sm font-medium">
                  <span className="text-slate-300">Email Address</span>
                  <Input
                    name="email"
                    type="text"
                    inputMode="email"
                    pattern={EMAIL_PATTERN}
                    title="Please enter a valid email address"
                    placeholder="alex@example.com"
                    required
                    className="bg-slate-900 border-slate-800 text-white placeholder:text-slate-500 focus:border-cyan-500"
                  />
                </label>

                <label className="block space-y-2 text-sm font-medium">
                  <span className="text-slate-300">Password</span>
                  <span className="relative block">
                    <Input
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="At least 8 characters"
                      minLength={8}
                      required
                      className="pr-10 bg-slate-900 border-slate-800 text-white placeholder:text-slate-500 focus:border-cyan-500"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </span>
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block space-y-2 text-sm font-medium">
                    <span className="text-slate-300">Primary Role</span>
                    <select
                      name="primaryRole"
                      required
                      className="h-9 w-full rounded-lg border border-slate-800 bg-slate-900 px-3 text-sm text-slate-100 focus:border-cyan-500 outline-none"
                    >
                      <option value="">Select role</option>
                      <option>Software Engineer</option>
                      <option>Product Manager</option>
                      <option>Data Analyst</option>
                      <option>UI/UX Designer</option>
                      <option>DevOps / Infrastructure</option>
                      <option>Other</option>
                    </select>
                  </label>

                  <label className="block space-y-2 text-sm font-medium">
                    <span className="text-slate-300">Experience Level</span>
                    <select
                      name="experienceLevel"
                      required
                      className="h-9 w-full rounded-lg border border-slate-800 bg-slate-900 px-3 text-sm text-slate-100 focus:border-cyan-500 outline-none"
                    >
                      <option value="">Select level</option>
                      <option>Entry Level</option>
                      <option>Junior</option>
                      <option>Mid-Level</option>
                      <option>Senior</option>
                      <option>Lead / Manager</option>
                    </select>
                  </label>
                </div>

                <div className="space-y-2">
                  <span className="text-sm font-medium text-slate-300 block">
                    Upload Resume / CV <span className="text-xs text-slate-500">(Optional)</span>
                  </span>
                  <label className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-slate-800 hover:border-cyan-500/50 rounded-xl bg-slate-900/60 cursor-pointer transition-colors group">
                    <Upload className="size-6 text-slate-400 group-hover:text-cyan-400 mb-1 transition-colors" />
                    <span className="text-xs font-semibold text-slate-300">
                      {fileName ? fileName : 'Click or drop PDF / DOCX'}
                    </span>
                    <span className="text-[10px] text-slate-500 mt-0.5">Max size: 10MB</span>
                    <input type="file" accept=".pdf,.docx,.doc" onChange={handleFileChange} className="hidden" />
                  </label>
                </div>
              </>
            ) : (
              <>
                <label className="block space-y-2 text-sm font-medium">
                  <span className="text-slate-300">Email Address</span>
                  <Input
                    name="email"
                    type="text"
                    inputMode="email"
                    pattern={EMAIL_PATTERN}
                    title="Please enter a valid email address"
                    placeholder="alex@example.com"
                    required
                    className="bg-slate-900 border-slate-800 text-white placeholder:text-slate-500 focus:border-cyan-500"
                  />
                </label>

                <label className="block space-y-2 text-sm font-medium">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Password</span>
                    <Link href="/candidate/forgot-password" className="text-xs text-cyan-400 hover:underline">
                      Forgot password?
                    </Link>
                  </div>
                  <span className="relative block">
                    <Input
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      required
                      className="pr-10 bg-slate-900 border-slate-800 text-white placeholder:text-slate-500 focus:border-cyan-500"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </span>
                </label>
              </>
            )}

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-2.5 rounded-xl shadow-lg shadow-cyan-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>{isSignup ? 'Create Candidate Account' : 'Sign In as Candidate'}</span>
              <ArrowRight className="size-4" />
            </Button>

            <GoogleAuthButton />

            <div className="text-center pt-3 text-xs text-slate-400">
              {isSignup ? (
                <>
                  Already have a candidate account?{' '}
                  <Link href="/candidate/login" className="text-cyan-400 font-semibold hover:underline">
                    Log in
                  </Link>
                </>
              ) : (
                <>
                  Don&apos;t have a candidate account?{' '}
                  <Link href="/candidate/signup" className="text-cyan-400 font-semibold hover:underline">
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
