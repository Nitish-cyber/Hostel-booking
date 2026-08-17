import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { StatusBadge } from '../../components/common/StatusBadge';
import { EligibilityChecklist } from '../../components/eligibility/EligibilityChecklist';
import { CompatibilityRadar } from '../../components/matching/CompatibilityRadar';
import { OverrideModal } from '../../components/allocation/OverrideModal';
import {
  User,
  ShieldCheck,
  Building2,
  Bed,
  CheckCircle2,
  Edit3,
  Check,
  AlertCircle,
  Heart,
  ArrowLeft,
  FileText
} from 'lucide-react';

export const ApplicationDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { students, allocations, approveAllocation } = useApp();

  const [isOverrideOpen, setIsOverrideOpen] = useState(false);

  const student = students.find(s => s.id === id || s.regNo === id) || students[0];
  const allocation = allocations.find(a => a.studentId === student.id);

  const handleApprove = () => {
    if (allocation) {
      approveAllocation(allocation.id, 'Verified and approved on detail review.');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <SectionHeader
        title={`Application Review: ${student.name}`}
        subtitle={`${student.programme} • Reg No: ${student.regNo}`}
        badge={<StatusBadge status={student.applicationStatus} size="md" />}
        breadcrumbs={['Applications', student.name]}
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/applications')}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Registry</span>
            </button>

            {allocation && allocation.status !== 'Approved' && (
              <button
                onClick={handleApprove}
                className="px-4 py-1.5 text-xs font-bold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Approve Allotment</span>
              </button>
            )}

            {allocation && (
              <button
                onClick={() => setIsOverrideOpen(true)}
                className="px-4 py-1.5 text-xs font-bold rounded-lg bg-brand-600 text-white hover:bg-brand-700 shadow-sm flex items-center gap-1.5"
              >
                <Edit3 className="w-4 h-4" />
                <span>Modify / Override</span>
              </button>
            )}
          </div>
        }
      />

      {/* Student Profile Particulars Grid */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          Student Information & Academic Record
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Name & Gender</span>
            <span className="font-bold text-slate-900">{student.name} ({student.gender})</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Registration No</span>
            <span className="font-bold text-slate-900 font-mono">{student.regNo}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Programme / Semester</span>
            <span className="font-bold text-slate-900">{student.programme}, Sem {student.semester}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Category / CGPA</span>
            <span className="font-bold text-slate-900">{student.category} (CGPA: {student.cgpa})</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Hometown & Distance</span>
            <span className="font-bold text-slate-900">{student.homeCity} ({student.distanceKm} km)</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Fee Clearance</span>
            <span className="font-bold text-emerald-700">{student.feeStatus}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Disciplinary Record</span>
            <span className="font-bold text-slate-900">{student.disciplinaryClearance}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Medical Consideration</span>
            <span className="font-bold text-slate-900">{student.medicalConsiderations}</span>
          </div>
        </div>
      </div>

      {/* Institutional Policy Validation */}
      <EligibilityChecklist student={student} />

      {/* Allocation Status Card if draft prepared */}
      {allocation && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600">
                Current Allotment Recommendation
              </span>
              <h3 className="text-base font-bold text-slate-900 mt-0.5">
                {allocation.hostelName}
              </h3>
              <p className="text-xs text-slate-500 font-mono">
                {allocation.blockName} • Room {allocation.roomNumber} ({allocation.bedNumber}) • {allocation.roomType}
              </p>
            </div>
            <StatusBadge status={allocation.status} size="sm" />
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1 text-xs">
            <span className="font-bold text-slate-800 block">System Recommendation Basis:</span>
            <p className="text-slate-600 leading-relaxed italic">
              "{allocation.allocationBasis}"
            </p>
          </div>
        </div>
      )}

      {/* Multidimensional Lifestyle Radar */}
      <CompatibilityRadar
        breakdown={[
          { subject: 'Study Schedule', score: 92, fullMark: 100 },
          { subject: 'Sleep Routine', score: 85, fullMark: 100 },
          { subject: 'Room Environment', score: 90, fullMark: 100 },
          { subject: 'Cleanliness', score: 88, fullMark: 100 },
          { subject: 'Social Habits', score: 89, fullMark: 100 }
        ]}
        studentAName={student.name}
        studentBName="Roommate Pool"
      />

      {/* Override Modal */}
      {allocation && (
        <OverrideModal
          allocation={allocation}
          isOpen={isOverrideOpen}
          onClose={() => setIsOverrideOpen(false)}
          onComplete={() => navigate('/allocation/review')}
        />
      )}
    </div>
  );
};
