import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { KpiCard } from '../../components/common/KpiCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { CompatibilityScore } from '../../components/matching/CompatibilityScore';
import { AllocationLetterModal } from '../../components/student/AllocationLetterModal';
import {
  FileText,
  Clock,
  ShieldCheck,
  Building2,
  CheckCircle2,
  AlertCircle,
  Download,
  ArrowRight,
  Heart,
  Calendar,
  Sparkles,
  Users
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const StudentDashboard = () => {
  const { students, allocations, systemConfig, acknowledgeAllocation } = useApp();
  const { currentUser } = useAuth();
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  const student = students.find(s => s.id === 'STU-2026-001' || s.name === currentUser.name) || students[0];
  const allocation = allocations.find(a => a.studentId === student.id) || allocations[0];

  const timelineSteps = [
    { label: 'Application Submitted', date: '12 Aug 2026', status: 'completed' },
    { label: 'Eligibility Verified', date: '13 Aug 2026', status: 'completed' },
    { label: 'Preferences Recorded', date: '13 Aug 2026', status: 'completed' },
    { label: 'Allocation Prepared', date: '15 Aug 2026', status: 'completed' },
    { label: 'Warden Review', date: '16 Aug 2026', status: systemConfig.isPublished ? 'completed' : 'current' },
    { label: 'Final Allocation', date: '18 Aug 2026', status: systemConfig.isPublished ? 'completed' : 'pending' }
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title={`Welcome, ${student.name}`}
        subtitle={`${student.programme} • Semester ${student.semester} (${student.academicYear}) • Reg No: ${student.regNo}`}
        badge={<StatusBadge status={student.applicationStatus} size="md" />}
        actions={
          <div className="flex items-center gap-2">
            <Link
              to="/student/application"
              className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View Application Form</span>
            </Link>

            <button
              onClick={() => setIsLetterOpen(true)}
              className="px-3.5 py-2 text-xs font-bold rounded-lg bg-brand-600 text-white hover:bg-brand-700 shadow-sm transition-colors flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Allocation Letter</span>
            </button>
          </div>
        }
      />

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Application Status"
          value={student.applicationStatus}
          subtitle="Cycle 2026–27"
          iconName="Clock"
          accentColor="amber"
          badgeText="Stage 5 of 6"
          badgeType="warning"
        />

        <KpiCard
          title="Institutional Eligibility"
          value={student.eligibilityStatus}
          subtitle="6 of 6 Rules Passed"
          iconName="ShieldCheck"
          accentColor="emerald"
          badgeText="Verified"
          badgeType="success"
        />

        <KpiCard
          title="Draft Allocation"
          value={allocation ? `${allocation.roomNumber}` : 'Draft Ready'}
          subtitle={allocation ? `${allocation.hostelName}` : 'Under Review'}
          iconName="Building2"
          accentColor="brand"
          badgeText={allocation?.bedNumber || 'Bed 3'}
          badgeType="default"
        />

        <KpiCard
          title="Profile Completion"
          value="92%"
          subtitle="All steps completed"
          iconName="CheckCircle2"
          accentColor="indigo"
          badgeText="Ready"
          badgeType="success"
        />
      </div>

      {/* Main 2-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Timeline & Draft Preview */}
        <div className="lg:col-span-2 space-y-6">
          {/* Visual Progress Timeline */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                Hostel Allocation Progress Timeline
              </h3>
              <span className="text-xs font-semibold text-brand-600">Autumn Cycle 2026–27</span>
            </div>

            <div className="relative">
              {/* Desktop Stepper */}
              <div className="hidden sm:grid grid-cols-6 gap-2 text-center text-xs pt-3 pb-1">
                {timelineSteps.map((step, idx) => (
                  <div key={idx} className="relative flex flex-col items-center">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs mb-2 transition-all ${
                        step.status === 'completed'
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : step.status === 'current'
                          ? 'bg-amber-500 text-white ring-4 ring-amber-100 animate-pulse-subtle'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {step.status === 'completed' ? '✓' : idx + 1}
                    </div>
                    <span className={`font-bold leading-tight ${step.status === 'current' ? 'text-amber-800' : 'text-slate-800'}`}>
                      {step.label}
                    </span>
                    <span className="text-[10px] text-slate-400 mt-1">{step.date}</span>
                  </div>
                ))}
              </div>

              {/* Mobile Stepper */}
              <div className="sm:hidden space-y-3 pt-2">
                {timelineSteps.map((step, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] flex-shrink-0 ${
                        step.status === 'completed'
                          ? 'bg-emerald-600 text-white'
                          : step.status === 'current'
                          ? 'bg-amber-500 text-white'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {step.status === 'completed' ? '✓' : idx + 1}
                    </div>
                    <div className="flex-1 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">{step.label}</span>
                      <span className="text-slate-400 text-[11px]">{step.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Current Allocation Preview Card */}
          {allocation && (
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-brand-600 tracking-wider">
                    Allocation Recommendation
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">
                    {allocation.hostelName}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {allocation.blockName} • Room {allocation.roomNumber} ({allocation.bedNumber}) • {allocation.roomType}
                  </p>
                </div>
                <StatusBadge status={allocation.status} size="sm" />
              </div>

              {/* Allocation Basis Explanation */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1 text-xs">
                <span className="font-bold text-slate-700 block">Explainable Allocation Basis:</span>
                <p className="text-slate-600 leading-relaxed italic">
                  "{allocation.allocationBasis}"
                </p>
              </div>

              {/* Permitted Roommates preview */}
              {allocation.roommates?.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Roommates (Permitted View)
                    </h4>
                    <CompatibilityScore score={allocation.compatibilityScore || 91} size="sm" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {allocation.roommates.map((rm, idx) => (
                      <div key={idx} className="p-3 bg-white rounded-lg border border-slate-200 text-xs flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-slate-100 font-bold text-slate-700 flex items-center justify-center text-xs">
                            {rm.name[0]}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{rm.name}</p>
                            <p className="text-[10px] text-slate-500">{rm.routine}</p>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold text-[10px]">
                          {rm.match}% Match
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action row */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between flex-wrap gap-2 text-xs">
                <span className="text-slate-500">
                  Warden review status: <strong className="text-slate-800">{allocation.status}</strong>
                </span>

                <Link
                  to="/student/allocation"
                  className="font-bold text-brand-600 hover:text-brand-800 flex items-center gap-1"
                >
                  <span>View Full Room & Allotment Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Preferences & Important Dates */}
        <div className="space-y-6">
          {/* Hostel Preference Ranking */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Submitted Preferences</h3>
              <Link to="/student/application" className="text-xs font-semibold text-brand-600 hover:underline">
                Edit
              </Link>
            </div>

            <div className="space-y-2 text-xs">
              {['Ganga Hostel (GH-01)', 'Brahmaputra (BH-02)', 'Yamuna Hostel (YH-03)', 'Narmada (NH-05)'].map(
                (pref, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-brand-100 text-brand-700 font-bold flex items-center justify-center text-[10px]">
                        {idx + 1}
                      </span>
                      <span className="font-semibold text-slate-800">{pref}</span>
                    </div>
                    {idx === 0 && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">
                        Drafted
                      </span>
                    )}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Important Institutional Dates */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-brand-600" />
              <span>Important Cycle Dates</span>
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-200">
                <span className="text-slate-600">Application Window</span>
                <span className="font-semibold text-slate-800">10 – 14 Aug 2026</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-200">
                <span className="text-slate-600">Draft Allocation Review</span>
                <span className="font-semibold text-slate-800">15 – 17 Aug 2026</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-200">
                <span className="text-slate-600">Official Publication</span>
                <span className="font-bold text-brand-700">18 Aug 2026</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-200">
                <span className="text-slate-600">Physical Reporting</span>
                <span className="font-semibold text-slate-800">19 – 26 Aug 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Printable Allocation Letter Modal */}
      <AllocationLetterModal
        allocation={allocation}
        student={student}
        isOpen={isLetterOpen}
        onClose={() => setIsLetterOpen(false)}
      />
    </div>
  );
};
