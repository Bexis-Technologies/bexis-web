'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  LayoutGrid,
  FileText,
  Brain,
  FolderCheck,
  Search,
  Settings,
  Bell,
  LogOut,
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowRight,
  ExternalLink,
  Plus,
  Code,
  Layers,
  Globe,
  Award,
  ChevronRight,
  X,
  Play,
  Check,
  User,
  MapPin,
  Briefcase,
  AlertCircle,
  Building2,
  BarChart3,
  ShieldCheck,
} from 'lucide-react';

interface Application {
  id: string;
  roleTitle: string;
  company: string;
  logo: string;
  logoBg: string;
  location: string;
  appliedDate: string;
  currentStage: 'CV Review' | 'AI Interview' | 'Evidence Review' | 'Human Decision';
  stageNumber: number;
  status: 'Under Review' | 'Scheduled' | 'Completed' | 'Shortlisted' | 'Offered';
  nextAction?: string;
  assessmentDeadline?: string;
}

interface EvidenceItem {
  id: string;
  title: string;
  type: 'github' | 'figma' | 'portfolio' | 'certification';
  url: string;
  verifiedCompetency: string;
  verifiedScore: string;
  dateAdded: string;
}

const CANDIDATE_APPLICATIONS: Application[] = [
  {
    id: 'app-1',
    roleTitle: 'Senior Product Manager',
    company: 'TechNova',
    logo: 'TN',
    logoBg: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    location: 'London, UK (Remote)',
    appliedDate: 'Aug 24, 2026',
    currentStage: 'AI Interview',
    stageNumber: 3,
    status: 'Scheduled',
    nextAction: 'Complete AI Behavioral Assessment',
    assessmentDeadline: 'Aug 31, 2026',
  },
  {
    id: 'app-2',
    roleTitle: 'Backend Engineer',
    company: 'CodeCore',
    logo: 'CC',
    logoBg: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    location: 'Berlin, Germany',
    appliedDate: 'Aug 20, 2026',
    currentStage: 'Evidence Review',
    stageNumber: 4,
    status: 'Under Review',
    nextAction: 'Hiring team evaluating GitHub evidence',
  },
  {
    id: 'app-3',
    roleTitle: 'UI/UX Designer',
    company: 'PixelWorks',
    logo: 'PW',
    logoBg: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
    location: 'Amsterdam, Netherlands',
    appliedDate: 'Aug 18, 2026',
    currentStage: 'Human Decision',
    stageNumber: 5,
    status: 'Shortlisted',
    nextAction: 'Final interview invite pending',
  },
];

const CANDIDATE_EVIDENCE: EvidenceItem[] = [
  {
    id: 'ev-1',
    title: 'E-commerce Microservices Architecture',
    type: 'github',
    url: 'github.com/alexrivera/ecommerce-microservices',
    verifiedCompetency: 'Ownership & Systems Design',
    verifiedScore: '92%',
    dateAdded: 'Aug 15, 2026',
  },
  {
    id: 'ev-2',
    title: 'Design System & Component Library',
    type: 'figma',
    url: 'figma.com/@alexrivera/design-system-2026',
    verifiedCompetency: 'Collaboration & Usability',
    verifiedScore: '89%',
    dateAdded: 'Aug 10, 2026',
  },
  {
    id: 'ev-3',
    title: 'AWS Certified Solutions Architect - Professional',
    type: 'certification',
    url: 'credly.com/org/aws/cert/109238',
    verifiedCompetency: 'Cloud Architecture & Reliability',
    verifiedScore: 'Verified',
    dateAdded: 'Jul 28, 2026',
  },
];

export function CandidateDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'applications' | 'assessments' | 'evidence' | 'jobs'>('overview');
  const [showAssessmentModal, setShowAssessmentModal] = useState(false);
  const [assessmentStep, setAssessmentStep] = useState(1);
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<number, string>>({});
  const [isAssessmentSubmitted, setIsAssessmentSubmitted] = useState(false);
  const [showAddEvidenceModal, setShowAddEvidenceModal] = useState(false);
  const [evidenceTitle, setEvidenceTitle] = useState('');
  const [evidenceUrl, setEvidenceUrl] = useState('');
  const [evidenceType, setEvidenceType] = useState<'github' | 'figma' | 'portfolio' | 'certification'>('github');
  const [evidenceList, setEvidenceList] = useState<EvidenceItem[]>(CANDIDATE_EVIDENCE);

  const handleAddEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evidenceTitle || !evidenceUrl) return;

    const newItem: EvidenceItem = {
      id: `ev-${Date.now()}`,
      title: evidenceTitle,
      type: evidenceType,
      url: evidenceUrl,
      verifiedCompetency: 'Pending AI Verification',
      verifiedScore: 'Analyzing...',
      dateAdded: 'Just now',
    };

    setEvidenceList([newItem, ...evidenceList]);
    setEvidenceTitle('');
    setEvidenceUrl('');
    setShowAddEvidenceModal(false);
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100 flex flex-col font-sans">
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-[#0B0F17]/90 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-[1px] shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-[#0B0F17] rounded-[11px] flex items-center justify-center font-bold text-cyan-400 text-xs">
                BX
              </div>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-bold text-white tracking-tight">Bexis</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-800/80 text-cyan-400 font-semibold">
                Candidate
              </span>
            </div>
          </Link>
        </div>

        {/* Header Right Actions */}
        <div className="flex items-center gap-4">
          <button className="relative p-2 text-slate-400 hover:text-white rounded-lg bg-slate-900 border border-slate-800 transition-colors">
            <Bell className="size-4" />
            <span className="absolute top-1.5 right-1.5 size-2 bg-cyan-400 rounded-full animate-ping" />
            <span className="absolute top-1.5 right-1.5 size-2 bg-cyan-400 rounded-full" />
          </button>

          <div className="flex items-center gap-3 pl-2 border-l border-slate-800">
            <div className="size-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-slate-950 font-bold text-xs flex items-center justify-center shadow-md">
              AR
            </div>
            <div className="hidden sm:block">
              <div className="text-xs font-bold text-white leading-none">Alex Rivera</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Senior Product Manager</div>
            </div>
          </div>

          <Link
            href="/"
            className="p-2 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-900 transition-colors"
            title="Log Out"
          >
            <LogOut className="size-4" />
          </Link>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* SIDEBAR NAVIGATION */}
        <aside className="lg:col-span-3 space-y-6">
          {/* User Profile Card */}
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-slate-950 font-extrabold text-base flex items-center justify-center shadow-lg">
                AR
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Alex Rivera</h3>
                <p className="text-xs text-cyan-400 font-medium">Senior Product Manager</p>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-800/80">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Profile Completeness</span>
                <span className="text-cyan-400 font-semibold">88%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-950 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" style={{ width: '88%' }} />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1 text-xs text-emerald-400 font-medium">
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Actively Looking for Roles</span>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="bg-[#0f172a] border border-slate-800 rounded-2xl p-3 space-y-1 shadow-xl">
            {[
              { id: 'overview', label: 'Overview', icon: LayoutGrid, badge: null },
              { id: 'applications', label: 'My Applications', icon: FileText, badge: '3' },
              { id: 'assessments', label: 'AI Assessments', icon: Brain, badge: '1' },
              { id: 'evidence', label: 'Evidence & Portfolio', icon: FolderCheck, badge: `${evidenceList.length}` },
              { id: 'jobs', label: 'Explore Roles', icon: Search, badge: '6' },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-cyan-500/10 border border-cyan-500/40 text-cyan-400'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="size-4" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.badge && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        isActive
                          ? 'bg-cyan-500 text-slate-950'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="lg:col-span-9 space-y-8">
          {/* TAB: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Alert Banner for Pending Assessment */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-950/80 via-[#0a2038] to-blue-950/80 border border-cyan-500/40 p-5 shadow-xl">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-semibold">
                      <Sparkles className="size-3.5" />
                      <span>Pending AI Assessment</span>
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      Senior Product Manager at TechNova
                    </h3>
                    <p className="text-xs text-slate-300">
                      Tailored 48-hr behavioral assessment ready. Complete by{' '}
                      <span className="text-cyan-300 font-semibold">Aug 31, 2026</span>.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAssessmentModal(true)}
                    className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/20 transition-all cursor-pointer flex items-center gap-2 shrink-0"
                  >
                    <Play className="size-3.5 fill-current" />
                    <span>Start Assessment</span>
                  </button>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-4 space-y-1">
                  <div className="text-xs text-slate-400 font-medium">Applications Sent</div>
                  <div className="text-2xl font-bold text-white">3</div>
                  <div className="text-[11px] text-cyan-400 font-semibold">2 Under Review</div>
                </div>
                <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-4 space-y-1">
                  <div className="text-xs text-slate-400 font-medium">AI Assessments</div>
                  <div className="text-2xl font-bold text-cyan-400">1 Scheduled</div>
                  <div className="text-[11px] text-slate-400">48-hr Response window</div>
                </div>
                <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-4 space-y-1">
                  <div className="text-xs text-slate-400 font-medium">Linked Evidence</div>
                  <div className="text-2xl font-bold text-emerald-400">{evidenceList.length} Items</div>
                  <div className="text-[11px] text-emerald-400 font-semibold">Verified by AI</div>
                </div>
                <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-4 space-y-1">
                  <div className="text-xs text-slate-400 font-medium">Shortlists</div>
                  <div className="text-2xl font-bold text-purple-400">1 Role</div>
                  <div className="text-[11px] text-slate-400">PixelWorks</div>
                </div>
              </div>

              {/* Active Applications Section */}
              <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">Active Applications Progress</h3>
                  <button
                    onClick={() => setActiveTab('applications')}
                    className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    View All <ChevronRight className="size-3.5" />
                  </button>
                </div>

                <div className="space-y-4">
                  {CANDIDATE_APPLICATIONS.map((app) => (
                    <div
                      key={app.id}
                      className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-4 hover:border-slate-700 transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`size-10 rounded-xl ${app.logoBg} border font-bold text-xs flex items-center justify-center shrink-0`}
                          >
                            {app.logo}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-white">{app.roleTitle}</h4>
                            <p className="text-xs text-slate-400">
                              {app.company} · {app.location}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold self-start sm:self-center ${
                            app.status === 'Scheduled'
                              ? 'bg-cyan-950 text-cyan-400 border border-cyan-800'
                              : app.status === 'Shortlisted'
                              ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {app.status}
                        </span>
                      </div>

                      {/* 5 Stage Process Tracker */}
                      <div className="grid grid-cols-5 gap-1 text-center py-2 px-1 rounded-lg bg-slate-950/60 border border-slate-800/80 text-[10px]">
                        {[
                          { step: 1, label: 'Apply' },
                          { step: 2, label: 'CV Review' },
                          { step: 3, label: 'AI Interview' },
                          { step: 4, label: 'Evidence' },
                          { step: 5, label: 'Human Call' },
                        ].map((s) => {
                          const isDone = app.stageNumber > s.step;
                          const isCurrent = app.stageNumber === s.step;
                          return (
                            <div key={s.step} className="flex flex-col items-center">
                              <div
                                className={`size-5 rounded-full flex items-center justify-center text-[10px] font-bold mb-1 ${
                                  isDone
                                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                                    : isCurrent
                                    ? 'bg-cyan-500 text-slate-950 font-extrabold'
                                    : 'bg-slate-800 text-slate-500'
                                }`}
                              >
                                {isDone ? '✓' : s.step}
                              </div>
                              <span
                                className={`font-medium ${
                                  isCurrent ? 'text-cyan-400 font-bold' : 'text-slate-400'
                                }`}
                              >
                                {s.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                        <span>Applied: {app.appliedDate}</span>
                        {app.nextAction && (
                          <span className="text-cyan-300 font-medium">
                            Next: {app.nextAction}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Evidence Overview Section */}
              <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white">Supporting Evidence & Portfolios</h3>
                    <p className="text-xs text-slate-400">
                      Evidence attached to your applications to back up your resume.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAddEvidenceModal(true)}
                    className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-400 font-semibold text-xs rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Plus className="size-3.5" />
                    <span>Add Evidence</span>
                  </button>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {evidenceList.map((item) => (
                    <div
                      key={item.id}
                      className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3 flex flex-col justify-between hover:border-slate-700 transition-colors"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          {item.type === 'github' && <Code className="size-4 text-cyan-400" />}
                          {item.type === 'figma' && <Layers className="size-4 text-pink-400" />}
                          {item.type === 'certification' && <Award className="size-4 text-amber-400" />}
                          {item.type === 'portfolio' && <Globe className="size-4 text-emerald-400" />}
                          <span className="text-xs font-bold text-white line-clamp-1">
                            {item.title}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 truncate">{item.url}</p>
                      </div>

                      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                        <span className="text-slate-400">{item.verifiedCompetency}</span>
                        <span className="text-cyan-400 font-bold">{item.verifiedScore}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: MY APPLICATIONS */}
          {activeTab === 'applications' && (
            <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
              <div>
                <h3 className="text-xl font-bold text-white">My Applications</h3>
                <p className="text-xs text-slate-400">
                  Track every role you applied for with evidence and AI assessment statuses.
                </p>
              </div>

              <div className="space-y-4">
                {CANDIDATE_APPLICATIONS.map((app) => (
                  <div
                    key={app.id}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div
                          className={`size-12 rounded-xl ${app.logoBg} border font-bold text-sm flex items-center justify-center shrink-0`}
                        >
                          {app.logo}
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-white">{app.roleTitle}</h4>
                          <p className="text-xs text-slate-400">{app.company} · {app.location}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-400">Applied {app.appliedDate}</span>
                        <span className="px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 text-xs font-semibold">
                          {app.status}
                        </span>
                      </div>
                    </div>

                    {/* Timeline bar */}
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
                      <div className="flex justify-between text-xs font-semibold text-slate-300">
                        <span>Current Stage: {app.currentStage}</span>
                        <span className="text-cyan-400">Stage {app.stageNumber} of 5</span>
                      </div>

                      <div className="grid grid-cols-5 gap-1.5 pt-1">
                        {[1, 2, 3, 4, 5].map((stg) => (
                          <div
                            key={stg}
                            className={`h-2 rounded-full ${
                              stg <= app.stageNumber ? 'bg-cyan-500' : 'bg-slate-800'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {app.status === 'Scheduled' && (
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs text-amber-300 font-medium flex items-center gap-1.5">
                          <AlertCircle className="size-4" />
                          Assessment deadline: {app.assessmentDeadline}
                        </span>
                        <button
                          onClick={() => setShowAssessmentModal(true)}
                          className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl transition-all cursor-pointer"
                        >
                          Launch AI Interview
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: AI ASSESSMENTS */}
          {activeTab === 'assessments' && (
            <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
              <div>
                <h3 className="text-xl font-bold text-white">AI Behavioral Assessments</h3>
                <p className="text-xs text-slate-400">
                  Tailored 48-hour role assessments designed to capture your real problem-solving approach.
                </p>
              </div>

              <div className="space-y-4">
                {/* Active Assessment */}
                <div className="bg-gradient-to-r from-cyan-950/60 to-slate-900 border border-cyan-500/40 rounded-2xl p-5 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 text-[11px] font-bold">
                        Pending Action
                      </span>
                      <h4 className="text-lg font-bold text-white mt-1">
                        Senior Product Manager Assessment
                      </h4>
                      <p className="text-xs text-slate-400">Company: TechNova</p>
                    </div>
                    <button
                      onClick={() => setShowAssessmentModal(true)}
                      className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/20 transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Play className="size-3.5 fill-current" />
                      <span>Take Interview</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-xs bg-slate-950/60 border border-slate-800 p-3 rounded-xl">
                    <div>
                      <span className="text-slate-400 block">Questions</span>
                      <span className="text-white font-bold">3 Behavioral Scenarios</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Estimated Time</span>
                      <span className="text-white font-bold">15 - 20 mins</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Deadline</span>
                      <span className="text-cyan-400 font-bold">Aug 31, 2026</span>
                    </div>
                  </div>
                </div>

                {/* Past Completed Assessments */}
                <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-base font-bold text-white">
                        UI/UX Designer Behavioral Assessment
                      </h4>
                      <p className="text-xs text-slate-400">Company: PixelWorks · Completed Aug 22, 2026</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-xs font-bold">
                      Completed
                    </span>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs space-y-1">
                    <span className="text-amber-300 font-semibold">💡 AI Insight Generated:</span>
                    <p className="text-slate-300 leading-relaxed">
                      High score on Collaboration (91%) and User Research Empathy (88%). Demonstrates strong evidence-backed design decision reasoning.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: EVIDENCE */}
          {activeTab === 'evidence' && (
            <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">Evidence & Portfolio Library</h3>
                  <p className="text-xs text-slate-400">
                    Add repos, Figma prototypes, and credentials. BEXIS extracts verified competency signals for hiring managers.
                  </p>
                </div>
                <button
                  onClick={() => setShowAddEvidenceModal(true)}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Plus className="size-4" />
                  <span>Add New Evidence</span>
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {evidenceList.map((item) => (
                  <div
                    key={item.id}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 hover:border-cyan-500/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                          {item.type === 'github' && <Code className="size-5 text-cyan-400" />}
                          {item.type === 'figma' && <Layers className="size-5 text-pink-400" />}
                          {item.type === 'certification' && <Award className="size-5 text-amber-400" />}
                          {item.type === 'portfolio' && <Globe className="size-5 text-emerald-400" />}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white">{item.title}</h4>
                          <a
                            href={`https://${item.url}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-cyan-400 hover:underline flex items-center gap-1 mt-0.5"
                          >
                            <span>{item.url}</span>
                            <ExternalLink className="size-3" />
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-slate-400 text-[10px] block uppercase font-semibold">
                          Verified Competency
                        </span>
                        <span className="text-slate-200 font-semibold">{item.verifiedCompetency}</span>
                      </div>
                      <span className="px-2.5 py-1 rounded-md bg-cyan-950 border border-cyan-800 text-cyan-400 font-bold text-xs">
                        {item.verifiedScore}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: EXPLORE ROLES */}
          {activeTab === 'jobs' && (
            <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
              <div>
                <h3 className="text-xl font-bold text-white">Explore Roles</h3>
                <p className="text-xs text-slate-400">
                  Apply directly with your BEXIS evidence profile.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Senior Product Manager',
                    company: 'TechNova',
                    logo: 'TN',
                    location: 'London, UK',
                    type: 'Full-time',
                    tags: ['Product Strategy', 'Agile'],
                  },
                  {
                    title: 'Backend Engineer',
                    company: 'CodeCore',
                    logo: 'CC',
                    location: 'Berlin, Germany',
                    type: 'Full-time',
                    tags: ['Python', 'Kubernetes'],
                  },
                  {
                    title: 'Data Analyst',
                    company: 'DataSight',
                    logo: 'DS',
                    location: 'New York, USA',
                    type: 'Full-time',
                    tags: ['SQL', 'Python'],
                  },
                  {
                    title: 'UI/UX Designer',
                    company: 'PixelWorks',
                    logo: 'PW',
                    location: 'Amsterdam, Netherlands',
                    type: 'Contract',
                    tags: ['Figma', 'Prototyping'],
                  },
                ].map((job, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-4 hover:border-slate-700 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 font-bold text-xs flex items-center justify-center">
                          {job.logo}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white">{job.title}</h4>
                          <p className="text-xs text-slate-400">{job.company} · {job.location}</p>
                        </div>
                      </div>
                      <span className="text-xs text-slate-400 font-medium">{job.type}</span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                      <div className="flex gap-1.5">
                        {job.tags.map((t) => (
                          <span key={t} className="px-2 py-0.5 rounded bg-slate-950 text-slate-300 text-[10px]">
                            {t}
                          </span>
                        ))}
                      </div>
                      <button className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-lg transition-all cursor-pointer">
                        Apply Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* AI ASSESSMENT SIMULATOR MODAL */}
      {showAssessmentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl max-w-2xl w-full p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                setShowAssessmentModal(false);
                setIsAssessmentSubmitted(false);
                setAssessmentStep(1);
              }}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-900 border border-slate-800 transition-colors"
            >
              <X className="size-5" />
            </button>

            {!isAssessmentSubmitted ? (
              <>
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 font-bold text-sm flex items-center justify-center">
                    TN
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      BEXIS AI Behavioral Assessment
                    </h3>
                    <p className="text-xs text-cyan-400">
                      Role: Senior Product Manager · TechNova
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 border-y border-slate-800 py-2">
                  <span>Question {assessmentStep} of 3</span>
                  <span className="text-cyan-400 font-semibold">Competency: Ownership & Conflict Resolution</span>
                </div>

                <div className="space-y-4">
                  {assessmentStep === 1 && (
                    <div className="space-y-3">
                      <p className="text-sm font-semibold text-slate-100 leading-relaxed">
                        Scenario 1: Describe a situation where a major product deadline was at risk due to conflicting engineering priorities. How did you handle stakeholder expectations and take ownership of the resolution?
                      </p>
                      <textarea
                        rows={4}
                        placeholder="Detail your approach, how you communicated with stakeholders, and the final outcome..."
                        value={assessmentAnswers[1] || ''}
                        onChange={(e) => setAssessmentAnswers({ ...assessmentAnswers, 1: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:border-cyan-500 outline-none resize-none"
                      />
                    </div>
                  )}

                  {assessmentStep === 2 && (
                    <div className="space-y-3">
                      <p className="text-sm font-semibold text-slate-100 leading-relaxed">
                        Scenario 2: How do you prioritize product features when customer feedback contradicts internal technical constraints? Provide an example of evidence you used to support your decision.
                      </p>
                      <textarea
                        rows={4}
                        placeholder="Describe the trade-off analysis, evidence gathered, and final decision..."
                        value={assessmentAnswers[2] || ''}
                        onChange={(e) => setAssessmentAnswers({ ...assessmentAnswers, 2: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:border-cyan-500 outline-none resize-none"
                      />
                    </div>
                  )}

                  {assessmentStep === 3 && (
                    <div className="space-y-3">
                      <p className="text-sm font-semibold text-slate-100 leading-relaxed">
                        Scenario 3: When a launched feature failed to meet expected engagement metrics, how did you analyze the root cause and adjust the product roadmap?
                      </p>
                      <textarea
                        rows={4}
                        placeholder="Explain the metrics analyzed, team retrospectives, and strategic adjustments made..."
                        value={assessmentAnswers[3] || ''}
                        onChange={(e) => setAssessmentAnswers({ ...assessmentAnswers, 3: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:border-cyan-500 outline-none resize-none"
                      />
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-800">
                  <button
                    disabled={assessmentStep === 1}
                    onClick={() => setAssessmentStep((s) => Math.max(1, s - 1))}
                    className="px-4 py-2 bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold rounded-xl disabled:opacity-40 cursor-pointer"
                  >
                    Previous
                  </button>

                  {assessmentStep < 3 ? (
                    <button
                      onClick={() => setAssessmentStep((s) => Math.min(3, s + 1))}
                      className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold rounded-xl transition-all cursor-pointer"
                    >
                      Next Question →
                    </button>
                  ) : (
                    <button
                      onClick={() => setIsAssessmentSubmitted(true)}
                      className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
                    >
                      Submit Assessment
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="py-8 text-center space-y-4">
                <div className="size-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto text-2xl font-bold">
                  ✓
                </div>
                <h3 className="text-2xl font-bold text-white">Assessment Submitted!</h3>
                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  Your responses have been processed by BEXIS behavioral intelligence. A structured evidence profile has been generated for TechNova&apos;s hiring team.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setShowAssessmentModal(false);
                      setIsAssessmentSubmitted(false);
                      setAssessmentStep(1);
                    }}
                    className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
                  >
                    Back to Dashboard
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ADD EVIDENCE MODAL */}
      {showAddEvidenceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl relative">
            <button
              onClick={() => setShowAddEvidenceModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-900 border border-slate-800"
            >
              <X className="size-4" />
            </button>

            <h3 className="text-lg font-bold text-white">Add Supporting Evidence</h3>

            <form onSubmit={handleAddEvidence} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Evidence Type</label>
                <select
                  value={evidenceType}
                  onChange={(e) => setEvidenceType(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-cyan-500"
                >
                  <option value="github">GitHub Repository</option>
                  <option value="figma">Figma / Design Prototype</option>
                  <option value="portfolio">Portfolio / Case Study</option>
                  <option value="certification">Official Certification</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Title / Project Name</label>
                <input
                  type="text"
                  placeholder="e.g. Realtime Analytics Pipeline"
                  value={evidenceTitle}
                  onChange={(e) => setEvidenceTitle(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-cyan-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">URL / Link</label>
                <input
                  type="text"
                  placeholder="e.g. github.com/username/project"
                  value={evidenceUrl}
                  onChange={(e) => setEvidenceUrl(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-cyan-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddEvidenceModal(false)}
                  className="px-4 py-2 bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold rounded-xl"
                >
                  Save Evidence
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
