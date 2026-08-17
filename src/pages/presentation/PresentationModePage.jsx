import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { StatusBadge } from '../../components/common/StatusBadge';
import { CompatibilityScore } from '../../components/matching/CompatibilityScore';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Building2,
  User,
  ShieldCheck,
  HeartHandshake,
  Sliders,
  UserCheck,
  Edit3,
  Clock,
  Send,
  BarChart3,
  ExternalLink,
  RotateCcw
} from 'lucide-react';

const PRESENTATION_STEPS = [
  {
    step: 1,
    title: '1. Institutional Housing Overview',
    subtitle: 'Estate Inventory & Demand Profile',
    icon: Building2,
    route: '/dashboard',
    persona: 'Dean / Student Welfare',
    keyPoints: [
      '8 University residential hostels with 1,460 rooms and 4,820 total bed capacity.',
      'Receives ~2,450 student applications across undergraduate, masters, and research categories.',
      'Replaces opaque spreadsheets with transparent, automated decision support.'
    ],
    demoActionLabel: 'View Executive Dashboard',
    takeaway: 'Gives management 100% visibility over physical inventory and allocation demand.'
  },
  {
    step: 2,
    title: '2. Student Application Submission',
    subtitle: 'Streamlined Multi-Step Preference Lodging',
    icon: User,
    route: '/student/application',
    persona: 'Student (Rahul Sharma)',
    keyPoints: [
      'Rahul Sharma (B.Tech CSE, Sem 4) logs in and completes his application.',
      'Submits ranked hostel preferences (GH-01, BH-02, GH-07) and preferred room sharing types.',
      'Captures non-sensitive daily academic rhythms (Late-night study, quiet environment).'
    ],
    demoActionLabel: 'Inspect Student Application Wizard',
    takeaway: 'User-friendly 7-step wizard with built-in instant validation.'
  },
  {
    step: 3,
    title: '3. Institutional Eligibility Validation',
    subtitle: 'Automated Rule-Based Gatekeeping',
    icon: ShieldCheck,
    route: '/eligibility',
    persona: 'Hostel Administrator',
    keyPoints: [
      'Enforces mandatory Senate rules: Non-local distance (>= 25km), fee clearance, disciplinary record.',
      'Rahul’s distance from Jaipur is verified at 285 km -> Status: Eligible.',
      'Non-eligible candidates (e.g. <25km local residents) are flagged with explainable reasons.'
    ],
    demoActionLabel: 'Inspect Senate Rule Engine',
    takeaway: 'Guarantees that no ineligible candidate can ever be allocated a room.'
  },
  {
    step: 4,
    title: '4. Preference Hierarchy Evaluation',
    subtitle: 'Maximized Choice Satisfaction',
    icon: Sliders,
    route: '/student/application',
    persona: 'Student',
    keyPoints: [
      'Captures 1st, 2nd, 3rd, and 4th preference choices.',
      'Algorithm achieves 82% first-choice satisfaction across the university cohort.',
      'Maintains reservation quotas (OBC, SC, ST, EWS, PWD) without compromising fairness.'
    ],
    demoActionLabel: 'Inspect Preference Ranker',
    takeaway: 'Maximizes student happiness while respecting capacity constraints.'
  },
  {
    step: 5,
    title: '5. Roommate Lifestyle Compatibility',
    subtitle: '5-Dimensional Academic Harmony Scoring',
    icon: HeartHandshake,
    route: '/roommates',
    persona: 'Warden',
    keyPoints: [
      'Evaluates 5 approved factors: Study hours, sleep schedule, room quietness, cleanliness, sharing habits.',
      'Rahul (Night Owl) is paired with Aman Verma (Night Owl) -> 92% Compatibility Score.',
      'Detects low-compatibility conflicts early (e.g. 5 AM early riser vs 3 AM night owl).'
    ],
    demoActionLabel: 'Inspect Compatibility Radar & Pairs',
    takeaway: 'Minimizes mid-semester roommate friction and dispute escalations.'
  },
  {
    step: 6,
    title: '6. Draft Allocation Optimization',
    subtitle: 'Constraint Solver Recommendation',
    icon: Sliders,
    route: '/allocation/draft',
    persona: 'System Administrator',
    keyPoints: [
      'Multi-objective algorithm synthesizes mandatory rules, preferences, capacity, and compatibility.',
      'Generates draft assignment: Rahul Sharma -> Ganga Hostel (GH-01), Room A-204 (Bed 3).',
      'System explicitly maintains this as a DRAFT recommendation awaiting Warden review.'
    ],
    demoActionLabel: 'Inspect Draft Allocations Table',
    takeaway: 'Never implies that AI automatically finalizes official decisions.'
  },
  {
    step: 7,
    title: '7. Authorized Warden Review',
    subtitle: 'Mandatory Human Oversight & Approval',
    icon: UserCheck,
    route: '/allocation/review',
    persona: 'Warden (Dr. K. Ramanathan)',
    keyPoints: [
      'Warden opens Rahul’s proposed assignment.',
      'System provides complete explainability: Why this room was suggested (1st pref, 91% compat, capacity valid).',
      'Warden verifies local physical conditions and approves the recommendation.'
    ],
    demoActionLabel: 'Open Warden Priority Review Queue',
    takeaway: 'Institutional authority and human accountability remain paramount.'
  },
  {
    step: 8,
    title: '8. Documented Warden Override',
    subtitle: 'Traceable Administrative Reassignments',
    icon: Edit3,
    route: '/allocation/review',
    persona: 'Warden',
    keyPoints: [
      'Warden modifies a room assignment (e.g. Ground Floor reassignment for medical accommodation).',
      'System strictly requires a documented institutional reason category and supporting note.',
      'Instantly creates an immutable event in the permanent audit trail.'
    ],
    demoActionLabel: 'Test Documented Override Workflow',
    takeaway: 'Zero silent changes. Every modification is signed and auditable.'
  },
  {
    step: 9,
    title: '9. Transparent Waiting List Management',
    subtitle: 'Fair Unallocated Applicant Priority',
    icon: Clock,
    route: '/waiting-list',
    persona: 'Hostel Administrator',
    keyPoints: [
      '178 unallocated eligible students placed on priority-ranked waiting list.',
      'Every waitlisted student receives an explainable reason (e.g. preferred hostel capacity exhausted).',
      'Dynamic simulator demonstrates auto-allocation as vacancies become available.'
    ],
    demoActionLabel: 'Inspect Priority Waiting List',
    takeaway: 'Eliminates arbitrary waitlist manipulation and student uncertainty.'
  },
  {
    step: 10,
    title: '10. Final Institutional Publication',
    subtitle: 'Official Allotment Orders & Letters',
    icon: Send,
    route: '/allocation/published',
    persona: 'Chief Warden (Prof. S. Sen)',
    keyPoints: [
      'Chief Warden verifies 7-point pre-publication readiness checklist.',
      'Executes one-click official publication: Status updates to Published.',
      'Students immediately receive notification and can download printable official allotment letters.'
    ],
    demoActionLabel: 'Launch Publication Center',
    takeaway: 'Seamless, authoritative, paperless transition to official occupancy.'
  },
  {
    step: 11,
    title: '11. Executive Governance & Senate Intelligence',
    subtitle: 'Holistic Management Dashboard',
    icon: BarChart3,
    route: '/reports',
    persona: 'Dean / Student Welfare',
    keyPoints: [
      'Executive KPI breakdown: 2,034 allocated, 85.1% occupancy, 63/63 documented overrides.',
      'Senate reports for preference fulfillment, category quotas, and block utilization.',
      'Delivers an ironclad institutional governance and audit defense.'
    ],
    demoActionLabel: 'View Senate Governance Reports',
    takeaway: 'Complete decision intelligence for University leadership.'
  }
];

export const PresentationModePage = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const { setRole } = useAuth();
  const navigate = useNavigate();

  const currentStep = PRESENTATION_STEPS[currentStepIndex];

  const handleLaunchStep = () => {
    // Switch to step persona
    if (currentStep.persona.includes('Student')) setRole('Student');
    else if (currentStep.persona.includes('Chief Warden')) setRole('Chief Warden');
    else if (currentStep.persona.includes('Warden')) setRole('Warden');
    else if (currentStep.persona.includes('Dean')) setRole('Dean / Student Welfare');
    else if (currentStep.persona.includes('Hostel Administrator')) setRole('Hostel Administrator');
    else setRole('System Administrator');

    navigate(currentStep.route);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-brand-950 text-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-navy-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold border border-amber-400/30 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Authority Presentation Mode</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Smart Hostel Allocation & Roommate Matching
            </h1>
            <p className="text-xs text-slate-300 mt-1">
              11-Step Executive Walkthrough for Deans, Chief Wardens, and Institutional Leadership
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold px-3 py-1.5 rounded-xl bg-white/10 text-brand-200 border border-white/10">
              Step {currentStepIndex + 1} of {PRESENTATION_STEPS.length}
            </span>
          </div>
        </div>

        {/* Step Progress Pills */}
        <div className="grid grid-cols-11 gap-1 pt-2">
          {PRESENTATION_STEPS.map((s, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStepIndex(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === currentStepIndex
                  ? 'bg-amber-400 ring-2 ring-amber-300'
                  : idx < currentStepIndex
                  ? 'bg-emerald-400'
                  : 'bg-navy-800'
              }`}
              title={s.title}
            />
          ))}
        </div>
      </div>

      {/* Active Step Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-card space-y-6">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 border border-brand-200 flex items-center justify-center font-bold flex-shrink-0">
              <currentStep.icon className="w-6 h-6" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                Active Perspective: {currentStep.persona}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
                {currentStep.title}
              </h2>
              <p className="text-xs text-slate-500 font-semibold">{currentStep.subtitle}</p>
            </div>
          </div>

          <button
            onClick={handleLaunchStep}
            className="px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 flex-shrink-0 transition-all"
          >
            <span>{currentStep.demoActionLabel}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Key Talking Points */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Executive Talking Points & Demonstration Context:
          </h4>
          <div className="space-y-2 text-xs text-slate-700">
            {currentStep.keyPoints.map((pt, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed font-medium">{pt}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Strategic Takeaway Box */}
        <div className="p-4 bg-amber-50/70 rounded-xl border border-amber-200 text-xs">
          <span className="text-[10px] uppercase font-bold text-amber-900 block tracking-wider">
            Institutional Takeaway for Management
          </span>
          <p className="font-bold text-amber-950 text-sm mt-0.5">
            "{currentStep.takeaway}"
          </p>
        </div>

        {/* Navigation Buttons */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={() => setCurrentStepIndex((p) => Math.max(0, p - 1))}
            disabled={currentStepIndex === 0}
            className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-lg flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous Step</span>
          </button>

          <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
            Use arrows or click pills to advance presentation
          </span>

          {currentStepIndex < PRESENTATION_STEPS.length - 1 ? (
            <button
              onClick={() => setCurrentStepIndex((p) => Math.min(PRESENTATION_STEPS.length - 1, p + 1))}
              className="px-5 py-2 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <span>Next Presentation Step</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={() => setCurrentStepIndex(0)}
              className="px-5 py-2 text-xs font-bold text-slate-800 bg-amber-400 hover:bg-amber-500 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restart Presentation</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
