import React from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { StatusBadge } from '../../components/common/StatusBadge';
import { CheckCircle2, Clock, ShieldCheck, Building2, UserCheck, AlertCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ApplicationStatusPage = () => {
  const { students, allocations, systemConfig } = useApp();
  const { currentUser } = useAuth();

  const student = students.find(s => s.id === 'STU-2026-001' || s.name === currentUser.name) || students[0];
  const allocation = allocations.find(a => a.studentId === student.id) || allocations[0];

  const verificationStages = [
    {
      id: 1,
      title: 'Application Lodged & Received',
      date: '12 Aug 2026, 10:15 AM',
      status: 'Passed',
      desc: 'Online hostel preference submission form received and registered in Central University Database.'
    },
    {
      id: 2,
      title: 'Institutional Eligibility Verification',
      date: '13 Aug 2026, 02:30 PM',
      status: 'Passed',
      desc: 'Automatic clearance of distance criterion (285km), fee payments, and proctorial disciplinary check.'
    },
    {
      id: 3,
      title: 'Preference & Category Priority Verified',
      date: '13 Aug 2026, 05:45 PM',
      status: 'Passed',
      desc: 'Ranked choices (GH-01, BH-02, GH-07) and floor preferences verified against available capacity matrix.'
    },
    {
      id: 4,
      title: 'Draft Allocation Recommendation',
      date: '15 Aug 2026, 04:30 PM',
      status: 'Passed',
      desc: `Constraint solver matched Ganga Hostel (GH-01), Room A-204 (Bed 3) with 91% roommate compatibility.`
    },
    {
      id: 5,
      title: 'Authorized Warden Review',
      date: '16 Aug 2026, 11:42 AM',
      status: systemConfig.isPublished ? 'Passed' : 'In Progress',
      desc: 'Warden Dr. K. Ramanathan reviewing allocation draft, verifying special conditions, and preparing sign-off.'
    },
    {
      id: 6,
      title: 'Official Final Publication',
      date: systemConfig.isPublished ? (systemConfig.publishedDate || '18 Aug 2026') : 'Scheduled for 18 Aug 2026',
      status: systemConfig.isPublished ? 'Passed' : 'Pending',
      desc: systemConfig.isPublished
        ? 'Official hostel allotment order published and active for physical possession.'
        : 'Allotment order awaiting Chief Warden Council final publication trigger.'
    }
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <SectionHeader
        title="Application Status & Checkpoints"
        subtitle={`Tracking verification lifecycle for ${student.name} • Reg No: ${student.regNo}`}
        badge={<StatusBadge status={student.applicationStatus} size="md" />}
        breadcrumbs={['Student Portal', 'Application Status']}
      />

      {/* Main Status Timeline Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-card space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Institutional Verification Checkpoints
            </h3>
            <p className="text-xs text-slate-500">
              Every stage is recorded with timestamped validation evidence.
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
            Cycle 2026–27
          </span>
        </div>

        {/* Vertical Timeline */}
        <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 before:h-full before:w-0.5 before:bg-slate-200">
          {verificationStages.map((stage) => {
            const isPassed = stage.status === 'Passed';
            const isInProgress = stage.status === 'In Progress';

            return (
              <div key={stage.id} className="relative flex items-start gap-4 pl-1">
                {/* Node icon */}
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 z-10 ${
                    isPassed
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : isInProgress
                      ? 'bg-amber-500 text-white ring-4 ring-amber-100 animate-pulse-subtle'
                      : 'bg-slate-100 text-slate-400 border border-slate-300'
                  }`}
                >
                  {isPassed ? '✓' : stage.id}
                </div>

                {/* Content Box */}
                <div className="flex-1 bg-slate-50/70 p-4 rounded-xl border border-slate-200 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <h4 className="font-bold text-slate-900 text-sm">{stage.title}</h4>
                    <span className="text-[11px] text-slate-400 font-mono">{stage.date}</span>
                  </div>

                  <p className="text-slate-600 leading-relaxed mt-1">{stage.desc}</p>

                  <div className="mt-2 pt-2 border-t border-slate-200/60 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 font-medium">Checkpoint #{stage.id}</span>
                    <StatusBadge status={stage.status} size="xs" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Link to room details */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <Link
            to="/student"
            className="text-xs font-semibold text-slate-600 hover:text-slate-900"
          >
            ← Back to Student Dashboard
          </Link>

          <Link
            to="/student/allocation"
            className="text-xs font-bold text-brand-600 hover:text-brand-800 flex items-center gap-1"
          >
            <span>View Allocation Result</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
