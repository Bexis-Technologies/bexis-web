'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search,
  MapPin,
  ArrowRight,
  Building2,
  Brain,
  ShieldCheck,
  UserCheck,
  BarChart2,
  FileText,
  Briefcase,
  Clock,
  ChevronDown,
  Layers,
  X,
  Lightbulb,
} from 'lucide-react';
import { FaInstagram, FaLinkedinIn, FaTiktok, FaXTwitter } from 'react-icons/fa6';

interface Job {
  id: string;
  title: string;
  company: string;
  logo: string;
  logoBg: string;
  isRemote: boolean;
  location: string;
  type: string;
  level: string;
  industry: string;
  tags: string[];
  extraTagsCount: number;
  postedAgo: string;
  description: string;
}

const JOBS_DATA: Job[] = [
  {
    id: 'job-1',
    title: 'Senior Product Manager',
    company: 'TechNova',
    logo: 'TN',
    logoBg: 'bg-[#2453dc] text-white border-[#2453dc]',
    isRemote: true,
    location: 'London, UK',
    type: 'Full-time',
    level: 'Senior',
    industry: 'Technology',
    tags: ['Product Strategy', 'Agile', 'Roadmapping', 'Stakeholder Management'],
    extraTagsCount: 1,
    postedAgo: '126d ago',
    description:
      'Drive product vision and execution for high-impact initiatives. Collaborate closely with engineering and design teams to deliver exceptional user experiences.',
  },
  {
    id: 'job-2',
    title: 'Backend Engineer',
    company: 'CodeCore',
    logo: 'CC',
    logoBg: 'bg-[#0697b5] text-white border-[#0697b5]',
    isRemote: true,
    location: 'Berlin, Germany',
    type: 'Full-time',
    level: 'Mid-Level',
    industry: 'Technology',
    tags: ['Python', 'Node.js', 'PostgreSQL', 'Kubernetes'],
    extraTagsCount: 1,
    postedAgo: '124d ago',
    description:
      'Design, build, and maintain scalable backend services and APIs. Work with distributed systems and microservices architecture.',
  },
  {
    id: 'job-3',
    title: 'Data Analyst',
    company: 'DataSight',
    logo: 'DS',
    logoBg: 'bg-[#7739ed] text-white border-[#7739ed]',
    isRemote: false,
    location: 'New York, USA',
    type: 'Full-time',
    level: 'Junior',
    industry: 'Data & Analytics',
    tags: ['SQL', 'Python', 'Tableau', 'Excel'],
    extraTagsCount: 1,
    postedAgo: '125d ago',
    description:
      'Turn complex data sets into actionable business insights. Build dashboards and present data-driven recommendations to leadership.',
  },
  {
    id: 'job-4',
    title: 'UI/UX Designer',
    company: 'PixelWorks',
    logo: 'PW',
    logoBg: 'bg-[#e83f9c] text-white border-[#e83f9c]',
    isRemote: true,
    location: 'Amsterdam, Netherlands',
    type: 'Contract',
    level: 'Mid-Level',
    industry: 'Design',
    tags: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
    extraTagsCount: 1,
    postedAgo: '128d ago',
    description:
      'Create intuitive, engaging user interfaces and experiences for web and mobile platforms. Conduct user research and maintain design systems.',
  },
  {
    id: 'job-5',
    title: 'Software Engineer',
    company: 'TechNova',
    logo: 'TN',
    logoBg: 'bg-[#2453dc] text-white border-[#2453dc]',
    isRemote: true,
    location: 'Remote',
    type: 'Full-time',
    level: 'Entry Level',
    industry: 'Technology',
    tags: ['TypeScript', 'React', 'Node.js', 'Git'],
    extraTagsCount: 1,
    postedAgo: '123d ago',
    description:
      'Develop modern frontend and full-stack web applications. Learn and grow within a supportive, fast-paced engineering team.',
  },
  {
    id: 'job-6',
    title: 'Head of Data Science',
    company: 'DataSight',
    logo: 'DS',
    logoBg: 'bg-[#7739ed] text-white border-[#7739ed]',
    isRemote: false,
    location: 'New York, USA',
    type: 'Full-time',
    level: 'Lead / Manager',
    industry: 'Data & Analytics',
    tags: ['Machine Learning', 'Python', 'Team Leadership', 'MLOps'],
    extraTagsCount: 1,
    postedAgo: '129d ago',
    description:
      'Lead the data science organization in building state-of-the-art machine learning models and predictive analytics infrastructure.',
  },
];

const INDUSTRIES = [
  'All Industries',
  'Technology',
  'Data & Analytics',
  'Design',
  'Finance',
  'Healthcare',
];

export function LandingPage() {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('All Levels');
  const [selectedType, setSelectedType] = useState('All Types');
  const [selectedIndustry, setSelectedIndustry] = useState('All Industries');
  const [activeHeroTab, setActiveHeroTab] = useState<'intelligence' | 'ai'>('intelligence');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const filteredJobs = useMemo(() => {
    return JOBS_DATA.filter((job) => {
      if (
        searchKeyword.trim() &&
        !job.title.toLowerCase().includes(searchKeyword.toLowerCase()) &&
        !job.company.toLowerCase().includes(searchKeyword.toLowerCase()) &&
        !job.tags.some((t) => t.toLowerCase().includes(searchKeyword.toLowerCase()))
      ) {
        return false;
      }

      if (
        searchLocation.trim() &&
        !job.location.toLowerCase().includes(searchLocation.toLowerCase()) &&
        !(job.isRemote && 'remote'.includes(searchLocation.toLowerCase()))
      ) {
        return false;
      }

      if (selectedLevel !== 'All Levels' && job.level !== selectedLevel) {
        return false;
      }

      if (selectedType !== 'All Types' && job.type !== selectedType) {
        return false;
      }

      if (selectedIndustry !== 'All Industries' && job.industry !== selectedIndustry) {
        return false;
      }

      return true;
    });
  }, [searchKeyword, searchLocation, selectedLevel, selectedType, selectedIndustry]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      id="landing-page"
      className="min-h-screen bg-[#f7f9fc] text-slate-900 font-sans selection:bg-cyan-500/30 selection:text-cyan-900 dark:bg-[#0B0F17] dark:text-slate-100"
    >
      {/* Background Subtle Gradient Blobs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[140px]" />
        <div className="absolute top-[800px] right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 w-[700px] h-[700px] bg-emerald-600/5 rounded-full blur-[160px]" />
      </div>

      {/* HEADER NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-md border-b border-slate-200/80 bg-[#f8fafc]/80 dark:bg-[#0B0F17]/80 dark:border-slate-800/80">
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative size-8 flex items-center justify-center group-hover:scale-105 transition-transform">
              <div className="w-full h-full flex items-center justify-center">
                <Image
                  src="/BEXIS LOGO.PNG"
                  alt="BEXIS"
                  width={30}
                  height={30}
                  className="object-contain"
                />
              </div>
            </div>
            <div>
              <div className="text-base font-normal tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
                Bexis
              </div>
            </div>
          </Link>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
            <button
              onClick={() => scrollToSection('jobs')}
              className="hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors cursor-pointer"
            >
              Find Jobs
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors cursor-pointer"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('why-bexis')}
              className="hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors cursor-pointer"
            >
              For Employers
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/company/login"
              className="px-2 py-1 text-sm font-medium text-[#472af8] transition-colors hover:text-[#321dae]"
            >
              Employer Login
            </Link>
            <Link
              href="/candidate/login"
              className="rounded-lg border border-violet-200 px-4 py-1.5 text-sm font-semibold text-[#472af8] transition-colors hover:bg-violet-50"
            >
              Log In
            </Link>
            <Link
              href="/candidate/signup"
              className="rounded-lg bg-[#472af8] px-4 py-1.5 text-sm font-bold text-white shadow-sm shadow-violet-500/20 transition-colors hover:bg-[#321dae]"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative z-10 pt-28 pb-32 max-w-[1232px] mx-auto px-4 sm:px-6 lg:px-0">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Column Text & CTAs */}
          <div className="lg:col-span-6 space-y-5 mt-3">
            <div className="landing-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100 border border-cyan-200 text-cyan-800 text-xs font-semibold tracking-wide shadow-sm dark:bg-cyan-950/60 dark:border-cyan-800/50 dark:text-cyan-400">
              <span className="size-2 rounded-full bg-[#472af8]" />
              <span>AI-Powered Behavioral Intelligence</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-normal leading-[1.25] text-slate-900 dark:text-white">
              See Beyond <br />
              <span className="landing-heading-accent bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 bg-clip-text text-transparent">
                the Résumé.
              </span>
            </h1>

            <div className="space-y-3 text-slate-700 text-lg leading-relaxed max-w-xl dark:text-slate-300">
              <p>
                BEXIS helps organizations understand candidates through experience, evidence,
                behavioral intelligence and role alignment.
              </p>
              <p className="text-sm leading-5 italic font-normal text-[#8b9bb3] dark:text-cyan-200/90">
                AI provides insight. Evidence provides context. Humans make decisions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => scrollToSection('jobs')}
                className="landing-secondary-cta px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-xl shadow-lg shadow-cyan-500/25 transition-all hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
              >
                <span>Explore Jobs</span>
                <ArrowRight className="size-4" />
              </button>
              <Link
                href="/company/onboarding"
                className="landing-primary-cta px-6 py-3.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 dark:text-slate-200 dark:bg-slate-900/80 dark:border-slate-800 dark:hover:bg-slate-800 dark:hover:border-slate-700 rounded-xl transition-all hover:-translate-y-0.5"
              >
                Build Your Hiring Process
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Interactive Preview Card */}
          <div className="lg:col-span-6 mt-5 lg:translate-x-3">
            <div className="landing-intelligence-card relative rounded-2xl bg-[#fffdfd] border border-slate-200 p-4 sm:p-5 shadow-xl shadow-cyan-200/40 backdrop-blur-xl dark:bg-[#0f172a]/90 dark:border-slate-800 dark:shadow-cyan-950/50">
              {/* Card Header & Tabs */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-3 dark:border-slate-800">
                <button
                  onClick={() => setActiveHeroTab('intelligence')}
                  aria-pressed={activeHeroTab === 'intelligence'}
                  className="landing-intelligence-tab text-sm font-semibold text-[#472AF8] transition-colors cursor-pointer"
                >
                  Candidate Intelligence
                </button>
                <div className="flex items-center text-xs">
                  <button
                    onClick={() => setActiveHeroTab('ai')}
                    aria-pressed={activeHeroTab === 'ai'}
                    className="rounded-full bg-[#eeeaff] px-3 py-1 font-medium text-[#6b55e8] transition-colors cursor-pointer"
                  >
                    AI Analysis
                  </button>
                </div>
              </div>

              {/* Candidate Info Badge */}
              <div className="landing-candidate-summary rounded-xl border border-slate-200 bg-slate-50 p-4 dark:bg-slate-900/70 dark:border-slate-800">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="landing-candidate-avatar size-10 rounded-full bg-[#472af8] text-white font-bold text-sm flex items-center justify-center">
                      JD
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 leading-tight dark:text-white">
                        Jane Doe
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 dark:text-slate-400">
                        Senior Product Manager
                      </p>
                    </div>
                  </div>
                  <div className="landing-match-pill px-2.5 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-slate-900 text-xs font-medium flex items-center gap-1.5 dark:bg-emerald-950/80 dark:border-emerald-800/80">
                    <span>Strong Match</span>
                  </div>
                </div>

                {/* Competency Scores */}
                <div className="space-y-2">
                  {[
                    { label: 'Ownership', value: 90, className: 'landing-score-ownership' },
                    { label: 'Collaboration', value: 85, className: 'landing-score-collaboration' },
                    {
                      label: 'Problem Solving',
                      value: 88,
                      className: 'landing-score-problem-solving',
                    },
                  ].map((score) => (
                    <div
                      key={score.label}
                      className="grid grid-cols-[96px_minmax(0,1fr)_30px] items-center gap-3 text-xs"
                    >
                      <span>{score.label}</span>
                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-950">
                        <div
                          className={`h-full rounded-full ${score.className}`}
                          style={{ width: `${score.value}%` }}
                        />
                      </div>
                      <span className="text-right">{score.value}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process Tracker */}
              <div className="landing-process-tracker grid grid-cols-5 gap-1.5 text-center mb-3 mt-4">
                <div className="relative flex flex-col items-center after:absolute after:left-[calc(50%+15px)] after:top-3 after:w-[calc(100%-30px)] after:border-t after:border-dashed after:border-[#472af8]">
                  <div className="size-6 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-bold flex items-center justify-center mb-1">
                    ✓
                  </div>
                  <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300">
                    Apply
                  </span>
                </div>
                <div className="relative flex flex-col items-center after:absolute after:left-[calc(50%+15px)] after:top-3 after:w-[calc(100%-30px)] after:border-t after:border-dashed after:border-[#472af8]">
                  <div className="size-6 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-bold flex items-center justify-center mb-1">
                    ✓
                  </div>
                  <span className="text-[10px] font-medium text-slate-300">CV Review</span>
                </div>
                <div className="relative flex flex-col items-center after:absolute after:left-[calc(50%+15px)] after:top-3 after:w-[calc(100%-30px)] after:border-t after:border-dashed after:border-[#472af8]">
                  <div className="size-6 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-bold flex items-center justify-center mb-1">
                    ✓
                  </div>
                  <span className="text-[10px] font-medium text-slate-300">BEXIS Interview</span>
                </div>
                <div className="relative flex flex-col items-center after:absolute after:left-[calc(50%+15px)] after:top-3 after:w-[calc(100%-30px)] after:border-t after:border-dashed after:border-[#472af8]">
                  <div className="size-6 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 text-xs font-bold flex items-center justify-center mb-1">
                    4
                  </div>
                  <span className="text-[10px] font-medium text-cyan-300 font-semibold">
                    Evidence
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="size-6 rounded-full bg-slate-800 text-slate-400 text-xs font-bold flex items-center justify-center mb-1">
                    5
                  </div>
                  <span className="text-[10px] font-medium text-slate-400">Human Decision</span>
                </div>
              </div>

              {/* AI Insight Box */}
              <div className="landing-insight-box rounded-xl bg-gradient-to-r from-amber-950/30 to-slate-900 border border-amber-500/30 p-3 text-xs">
                <div className="font-semibold text-amber-300 mb-1 flex items-center gap-1.5">
                  <Lightbulb className="size-3.5" />
                  <span>AI Insight</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Strong evidence of ownership and problem-solving. Leadership experience requires
                  human review.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE PRINCIPLES */}
      <section
        id="principles"
        className="relative z-10 border-y border-slate-800/80 bg-slate-900/60 py-14 backdrop-blur-sm"
      >
        <div className="max-w-[1296px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                icon: FileText,
                title: 'Experience',
                desc: 'CV tells us where someone has been.',
                color: 'text-blue-400',
              },
              {
                icon: Search,
                title: 'Evidence',
                desc: 'Work shows what they have actually done.',
                color: 'text-cyan-400',
              },
              {
                icon: Brain,
                title: 'Behaviour',
                desc: 'Assessment reveals how they approach situations.',
                color: 'text-purple-400',
              },
              {
                icon: BarChart2,
                title: 'Alignment',
                desc: 'Role context makes evidence meaningful.',
                color: 'text-emerald-400',
              },
              {
                icon: UserCheck,
                title: 'Human Decision',
                desc: 'People always make the final call.',
                color: 'text-amber-400',
              },
            ].map((principle) => {
              const Icon = principle.icon;
              return (
                <div
                  key={principle.title}
                  className="space-y-3 rounded-2xl border border-slate-800 bg-[#0f172a]/60 p-2 transition-all hover:-translate-y-1 hover:border-slate-700"
                >
                  <div className="flex size-[60px] items-center justify-center rounded-full border border-slate-800 bg-slate-900">
                    <Icon className={`size-6 ${principle.color}`} />
                  </div>
                  <h3 className="text-base font-extrabold leading-6 text-white">
                    {principle.title}
                  </h3>
                  <p className="text-sm leading-5 text-slate-400">{principle.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OPEN OPPORTUNITIES (FIND JOBS) SECTION */}
      <section id="jobs" className="relative z-10 bg-white py-16">
        <div className="mx-auto max-w-[1296px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <h2 className="text-3xl font-bold text-slate-900 tracking-normal dark:text-white">
              Open Opportunities
            </h2>
            <p className="text-slate-600 text-base sm:text-lg dark:text-slate-400">
              Find roles that match your experience and career goals.
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div className="bg-[#fffdfd] border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-lg mb-8 space-y-4 dark:bg-[#0f172a] dark:border-slate-800">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Job title, keyword, or skill..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/60 transition-all dark:bg-slate-950 dark:border-slate-800 dark:text-slate-100"
                />
              </div>

              {/* Location Input */}
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Location"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/60 transition-all dark:bg-slate-950 dark:border-slate-800 dark:text-slate-100"
                />
              </div>

              {/* Level Select */}
              <div className="relative">
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 appearance-none focus:outline-none focus:border-cyan-500/60 transition-all cursor-pointer dark:bg-slate-950 dark:border-slate-800 dark:text-slate-100"
                >
                  <option value="All Levels">All Levels</option>
                  <option value="Internship">Internship</option>
                  <option value="Entry Level">Entry Level</option>
                  <option value="Junior">Junior</option>
                  <option value="Mid-Level">Mid-Level</option>
                  <option value="Senior">Senior</option>
                  <option value="Lead / Manager">Lead / Manager</option>
                </select>
                <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400 pointer-events-none" />
              </div>

              {/* Type Select & Search Button */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 appearance-none focus:outline-none focus:border-cyan-500/60 transition-all cursor-pointer dark:bg-slate-950 dark:border-slate-800 dark:text-slate-100"
                  >
                    <option value="All Types">All Types</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                    <option value="Remote">Remote</option>
                  </select>
                  <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400 pointer-events-none" />
                </div>
                <button
                  onClick={() => {}}
                  className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-sm transition-all cursor-pointer shrink-0"
                >
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* Header Summary & Category Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <p className="text-sm font-semibold text-slate-400">
              {filteredJobs.length} {filteredJobs.length === 1 ? 'opportunity' : 'opportunities'}{' '}
              found
            </p>

            <div className="flex flex-wrap gap-2">
              {INDUSTRIES.map((ind) => (
                <button
                  key={ind}
                  onClick={() => setSelectedIndustry(ind)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    selectedIndustry === ind && ind !== 'All Industries'
                      ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-violet-300 hover:text-violet-700'
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>
          </div>

          {/* Job Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                onClick={() => setSelectedJob(job)}
                className="bg-[#0f172a]/80 hover:bg-[#131b2e] border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-5 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-950/30 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`job-logo size-11 rounded-xl ${job.logoBg} border font-bold text-sm flex items-center justify-center shrink-0 shadow-sm`}
                      >
                        {job.logo}
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white group-hover:text-cyan-400 transition-colors">
                          {job.title}
                        </h3>
                        <p className="text-xs text-slate-400 font-medium">{job.company}</p>
                      </div>
                    </div>
                    {job.isRemote && (
                      <span className="px-2.5 py-1 rounded-md bg-cyan-950/80 border border-cyan-800/80 text-cyan-400 text-[11px] font-semibold">
                        Remote
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-4 flex-wrap">
                    <span className="flex items-center gap-1">
                      <MapPin className="size-3 text-slate-500" />
                      {job.location}
                    </span>
                    <span>·</span>
                    <span className="job-type-badge">{job.type}</span>
                    <span>·</span>
                    <span className="job-level-badge">{job.level}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                    {job.extraTagsCount > 0 && (
                      <span className="px-2 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 text-[11px] font-medium">
                        +{job.extraTagsCount}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800/80 text-xs">
                  <span className="text-slate-500 font-medium flex items-center gap-1">
                    <Clock className="size-3" />
                    {job.postedAgo}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedJob(job);
                    }}
                    className="font-semibold text-cyan-400 group-hover:text-cyan-300 flex items-center gap-1 transition-colors cursor-pointer"
                    data-job-action
                  >
                    <span>View Job</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => scrollToSection('jobs')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-violet-700 shadow-sm transition-all hover:border-violet-300 hover:bg-violet-50"
            >
              See More Opportunities
              <ArrowRight className="size-4" />
            </button>
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-16 bg-slate-900/40 border border-slate-800 rounded-2xl">
              <p className="text-slate-400 text-base">
                No opportunities found matching your criteria.
              </p>
              <button
                onClick={() => {
                  setSearchKeyword('');
                  setSearchLocation('');
                  setSelectedLevel('All Levels');
                  setSelectedType('All Types');
                  setSelectedIndustry('All Industries');
                }}
                className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold rounded-xl transition-all cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section
        id="how-it-works"
        className="relative z-10 py-20 bg-slate-950/80 border-t border-slate-800/80"
      >
        <div className="max-w-[1296px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="landing-how-eyebrow text-xs font-bold uppercase tracking-widest text-cyan-400">
              How It Works
            </div>
            <h2 className="text-3xl font-bold text-white tracking-normal leading-9">
              A better hiring process. For everyone.
            </h2>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
              BEXIS structures the hiring process around evidence rather than gut feel, giving
              candidates a fair shot and employers more context for their decisions.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* For Candidates */}
            <div className="landing-how-card bg-[#0f172a] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-6">
                <div className="landing-how-card-header">
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                    For Candidates
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1">Stand out on substance.</h3>
                </div>

                <div className="landing-how-steps space-y-5">
                  {[
                    {
                      num: '1',
                      icon: FileText,
                      title: 'Apply & upload your CV',
                      desc: 'BEXIS reads your CV and extracts your experience, skills, projects, and achievements automatically.',
                    },
                    {
                      num: '2',
                      icon: Search,
                      title: 'Add supporting evidence',
                      desc: 'Link your GitHub, portfolio, or certifications to back up the claims in your CV. Evidence is optional but strengthens your application.',
                    },
                    {
                      num: '3',
                      icon: Brain,
                      title: 'Complete the BEXIS behavioral interview',
                      desc: '48 hours after applying, you receive a behavioral assessment tailored to the specific role. The questions ask about your real experience.',
                    },
                    {
                      num: '4',
                      icon: BarChart2,
                      title: 'Your profile is structured for review',
                      desc: 'BEXIS organises your evidence and assessment responses into a clear profile for the hiring team.',
                    },
                    {
                      num: '5',
                      icon: UserCheck,
                      title: 'Humans make the decision',
                      desc: 'A real person reviews your profile and makes the hiring call. BEXIS provides evidence — not verdicts.',
                    },
                  ].map((step) => {
                    const StepIcon = step.icon;
                    return (
                      <div key={step.num} className="flex items-start gap-4">
                        <div className="size-7 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {step.num}
                        </div>
                        <div>
                          <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
                            <StepIcon className="landing-step-icon size-3.5" />
                            {step.title}
                          </h4>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">{step.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={() => scrollToSection('jobs')}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-400 font-semibold text-sm rounded-xl transition-all cursor-pointer text-center"
              >
                Browse Open Roles
              </button>
            </div>

            {/* For Employers */}
            <div
              id="employers"
              className="landing-how-card landing-how-employer bg-[#0f172a] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-6">
                <div className="landing-how-card-header">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                    For Employers
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1">
                    Hire with structured evidence.
                  </h3>
                </div>

                <div className="landing-how-steps space-y-5">
                  {[
                    {
                      num: '1',
                      icon: Building2,
                      title: 'Set up your company profile',
                      desc: 'Add your mission, values, and hiring philosophy. BEXIS uses this context to personalise every assessment.',
                    },
                    {
                      num: '2',
                      icon: Briefcase,
                      title: 'Create a job with competencies',
                      desc: 'Define the role, responsibilities, and behavioral competencies that matter. BEXIS generates tailored assessment questions automatically.',
                    },
                    {
                      num: '3',
                      icon: Brain,
                      title: 'AI scheduling runs automatically',
                      desc: 'When a candidate applies, BEXIS schedules their behavioral interview 48 hours later. No manual coordination required.',
                    },
                    {
                      num: '4',
                      icon: BarChart2,
                      title: 'Review the Candidate Intelligence Profile',
                      desc: 'Each candidate gets a structured profile: CV analysis, evidence review, behavioral signals, role alignment, and explainable AI insights.',
                    },
                    {
                      num: '5',
                      icon: UserCheck,
                      title: 'Make the decision',
                      desc: 'Shortlist, hold, or reject an application and record your reasoning. BEXIS supports the decision; your team owns it.',
                    },
                  ].map((step) => {
                    const StepIcon = step.icon;
                    return (
                      <div key={step.num} className="flex items-start gap-4">
                        <div className="size-7 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {step.num}
                        </div>
                        <div>
                          <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
                            <StepIcon className="landing-step-icon size-3.5" />
                            {step.title}
                          </h4>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">{step.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <Link
                href="/company/signup"
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-cyan-500/20 text-center block"
              >
                Create Company Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHY BEXIS SECTION */}
      <section
        id="why-bexis"
        className="relative z-10 py-20 bg-slate-950/90 border-t border-slate-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                Why BEXIS
              </div>
              <h2 className="text-3xl font-bold text-white tracking-normal leading-9">
                Hiring is more than a résumé match.
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                BEXIS combines CV analysis, work evidence, behavioral assessment, and role alignment
                to give hiring teams structured evidence for their decisions.
              </p>

              <div className="landing-why-list space-y-3.5 pt-2">
                {[
                  { text: 'CV tells us where someone has been.', icon: FileText },
                  { text: 'Evidence helps show what they have done.', icon: Search },
                  {
                    text: 'Behavioral assessment reveals how they approach situations.',
                    icon: Brain,
                  },
                  { text: 'Role alignment provides relevant context.', icon: ShieldCheck },
                  { text: 'Humans make the final decision.', icon: UserCheck },
                ].map(({ text, icon: ItemIcon }) => (
                  <div key={text} className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="landing-why-icon grid size-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-[#472AF8]">
                      <ItemIcon className="size-4" />
                    </span>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Cards Grid */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              <div className="landing-why-card bg-[#0f172a] border border-slate-800 rounded-2xl p-5 space-y-3 hover:border-cyan-500/30 transition-colors">
                <div className="size-10 rounded-xl bg-cyan-950/60 border border-cyan-800/50 flex items-center justify-center text-cyan-400">
                  <ShieldCheck className="size-5" />
                </div>
                <h4 className="text-sm font-semibold text-white">Explainable AI</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Every insight comes with evidence you can review, not an unexplained score.
                </p>
              </div>

              <div className="landing-why-card bg-[#0f172a] border border-slate-800 rounded-2xl p-5 space-y-3 hover:border-cyan-500/30 transition-colors">
                <div className="size-10 rounded-xl bg-blue-950/60 border border-blue-800/50 flex items-center justify-center text-blue-400">
                  <UserCheck className="size-5" />
                </div>
                <h4 className="text-sm font-semibold text-white">Humans Decide</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  AI supports decisions. Humans always make the final call.
                </p>
              </div>

              <div className="landing-why-card bg-[#0f172a] border border-slate-800 rounded-2xl p-5 space-y-3 hover:border-cyan-500/30 transition-colors">
                <div className="size-10 rounded-xl bg-purple-950/60 border border-purple-800/50 flex items-center justify-center text-purple-400">
                  <BarChart2 className="size-5" />
                </div>
                <h4 className="text-sm font-semibold text-white">Behavioral Signals</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Structured evidence from assessment responses, not guesses.
                </p>
              </div>

              <div className="landing-why-card bg-[#0f172a] border border-slate-800 rounded-2xl p-5 space-y-3 hover:border-cyan-500/30 transition-colors">
                <div className="size-10 rounded-xl bg-emerald-950/60 border border-emerald-800/50 flex items-center justify-center text-emerald-400">
                  <Layers className="size-5" />
                </div>
                <h4 className="text-sm font-semibold text-white">Fair & Transparent</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  No protected-class inferences. Evidence-based only.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="landing-final-cta relative z-10 py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="landing-final-cta-inner relative rounded-3xl bg-gradient-to-r from-cyan-950/80 via-slate-900 to-blue-950/80 border border-cyan-500/30 p-8 sm:p-12 text-center space-y-6 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-1/2 translate-x-1/2 w-[500px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

          <h2 className="text-3xl sm:text-4xl font-bold tracking-normal text-white relative z-10">
            Ready to hire beyond the résumé?
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed relative z-10">
            Set up your company account, define your role, and let BEXIS build a structured,
            evidence-based hiring process in minutes.
          </p>

          <div className="pt-2 relative z-10">
            <Link
              href="/company/signup"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-xl shadow-xl shadow-cyan-500/30 transition-all hover:-translate-y-0.5"
            >
              <span>Create Company Account</span>
              <ArrowRight className="size-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer relative z-10 border-t border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 text-center sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 text-xl font-semibold text-slate-900">
            <Image
              src="/BEXIS LOGO.PNG"
              alt="BEXIS"
              width={34}
              height={34}
              className="object-contain"
            />
            <span>Bexis</span>
          </Link>

          <div className="flex items-center gap-3">
            <a
              href="https://linkedin.com/company/usebexis"
              target="_blank"
              rel="noreferrer"
              aria-label="BEXIS on LinkedIn"
              className="grid size-12 place-items-center rounded-xl border border-violet-200 text-[#472AF8] hover:bg-violet-50"
            >
              <FaLinkedinIn className="size-5" />
            </a>
            <a
              href="https://instagram.com/usebexis"
              target="_blank"
              rel="noreferrer"
              aria-label="BEXIS on Instagram"
              className="grid size-12 place-items-center rounded-xl border border-violet-200 text-[#472AF8] hover:bg-violet-50"
            >
              <FaInstagram className="size-5" />
            </a>
            <a
              href="https://x.com/usebexis"
              target="_blank"
              rel="noreferrer"
              aria-label="BEXIS on X"
              className="grid size-12 place-items-center rounded-xl border border-violet-200 text-[#472AF8] hover:bg-violet-50"
            >
              <FaXTwitter className="size-5" />
            </a>
            <a
              href="https://tiktok.com/@usebexis"
              target="_blank"
              rel="noreferrer"
              aria-label="BEXIS on TikTok"
              className="grid size-12 place-items-center rounded-xl border border-violet-200 text-[#472AF8] hover:bg-violet-50"
            >
              <FaTiktok className="size-5" />
            </a>
          </div>

          <span className="text-sm text-slate-500">@usebexis</span>
          <div className="w-full border-t border-slate-200 pt-5 text-xs text-slate-500">
            © 2026 Bexis. AI provides insight. Evidence provides context. Humans make decisions.
          </div>
        </div>
      </footer>

      {/* JOB DETAILS MODAL */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl max-w-xl w-full p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-900 border border-slate-800 transition-colors"
            >
              <X className="size-5" />
            </button>

            <div className="flex items-center gap-4">
              <div
                className={`size-14 rounded-2xl ${selectedJob.logoBg} border font-bold text-lg flex items-center justify-center shrink-0 shadow-md`}
              >
                {selectedJob.logo}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{selectedJob.title}</h3>
                <p className="text-sm text-cyan-400 font-medium mt-0.5">{selectedJob.company}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-xs text-slate-300">
              <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5">
                <MapPin className="size-3.5 text-slate-400" />
                {selectedJob.location}
              </span>
              <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5">
                <Briefcase className="size-3.5 text-slate-400" />
                {selectedJob.type}
              </span>
              <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5">
                <Building2 className="size-3.5 text-slate-400" />
                {selectedJob.level}
              </span>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Job Overview
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">{selectedJob.description}</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Required Competencies & Skills
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedJob.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-xl bg-cyan-950/60 border border-cyan-800/60 text-cyan-300 text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-500">Posted {selectedJob.postedAgo}</span>
              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedJob(null)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-sm font-semibold rounded-xl transition-all cursor-pointer"
                >
                  Close
                </button>
                <Link
                  href="/candidate/signup"
                  className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-cyan-500/20"
                >
                  Apply Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
