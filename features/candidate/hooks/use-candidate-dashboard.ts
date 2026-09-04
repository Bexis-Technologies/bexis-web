'use client';

import { useState } from 'react';

import { getCandidateEvidence } from '../service';
import type { CandidateEvidenceRecord } from '../service';

export type DashboardTab = 'overview' | 'applications' | 'assessments' | 'evidence' | 'jobs';

export type EvidenceType = CandidateEvidenceRecord['type'];

export function useCandidateDashboard() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [showAssessmentModal, setShowAssessmentModal] = useState(false);
  const [assessmentStep, setAssessmentStep] = useState(1);
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<number, string>>({});
  const [isAssessmentSubmitted, setIsAssessmentSubmitted] = useState(false);
  const [showAddEvidenceModal, setShowAddEvidenceModal] = useState(false);
  const [evidenceTitle, setEvidenceTitle] = useState('');
  const [evidenceUrl, setEvidenceUrl] = useState('');
  const [evidenceType, setEvidenceType] = useState<EvidenceType>('github');
  const [evidenceList, setEvidenceList] = useState<CandidateEvidenceRecord[]>(getCandidateEvidence);

  const handleAddEvidence = (event: React.FormEvent) => {
    event.preventDefault();
    if (!evidenceTitle.trim() || !evidenceUrl.trim()) return;

    const newItem: CandidateEvidenceRecord = {
      id: `ev-${Date.now()}`,
      title: evidenceTitle.trim(),
      type: evidenceType,
      url: evidenceUrl.trim(),
      description: '',
      verifiedCompetency: 'Pending AI Verification',
      verifiedScore: 'Analyzing...',
      dateAdded: 'Just now',
    };

    setEvidenceList((currentEvidence) => [newItem, ...currentEvidence]);
    setEvidenceTitle('');
    setEvidenceUrl('');
    setShowAddEvidenceModal(false);
  };

  return {
    activeTab,
    setActiveTab,
    showAssessmentModal,
    setShowAssessmentModal,
    assessmentStep,
    setAssessmentStep,
    assessmentAnswers,
    setAssessmentAnswers,
    isAssessmentSubmitted,
    setIsAssessmentSubmitted,
    showAddEvidenceModal,
    setShowAddEvidenceModal,
    evidenceTitle,
    setEvidenceTitle,
    evidenceUrl,
    setEvidenceUrl,
    evidenceType,
    setEvidenceType,
    evidenceList,
    handleAddEvidence,
  };
}
