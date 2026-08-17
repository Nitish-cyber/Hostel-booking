import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { StatusBadge } from '../../components/common/StatusBadge';
import { CompatibilityScore } from '../../components/matching/CompatibilityScore';
import { AllocationLetterModal } from '../../components/student/AllocationLetterModal';
import {
  Building2,
  Bed,
  CheckCircle2,
  Download,
  Check,
  ShieldCheck,
  Users,
  MapPin,
  Calendar,
  AlertCircle,
  FileCheck
} from 'lucide-react';

export const StudentAllocationPage = () => {
  const { students, allocations, acknowledgeAllocation, systemConfig } = useApp();
  const { currentUser } = useAuth();
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);

  const student = students.find(s => s.id === 'STU-2026-001' || s.name === currentUser.name) || students[0];
  const allocation = allocations.find(a => a.studentId === student.id) || allocations[0];

  const handleAcknowledge = () => {
    acknowledgeAllocation(student.id);
    setAcknowledged(true);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <SectionHeader
        title="Hostel Allocation Result"
        subtitle={`Official allotment summary for ${student.name} • Reg No: ${student.regNo}`}
        badge={<StatusBadge status={allocation ? allocation.status : 'Draft Allocated'} size="md" />}
        breadcrumbs={['Student Portal', 'Allocation Result']}
        actions={
          <button
            onClick={() => setIsLetterOpen(true)}
            className="px-4 py-2 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download Allocation Letter</span>
          </button>
        }
      />

      {/* Main Allocation Showcase Box */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
        {/* Banner */}
        <div className="bg-gradient-to-r from-navy-900 to-navy-800 text-white p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-brand-300 uppercase tracking-wider">
                Allotted Accommodation
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                {allocation?.hostelName || 'Ganga Hostel (GH-01)'}
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                {allocation?.blockName || 'Block A'} • Floor {allocation?.floor || 2} • {allocation?.roomType || 'Triple Sharing'}
              </p>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-xs text-slate-300 block">Room & Bed Slot</span>
              <div className="mt-1 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/20">
                <span className="text-2xl font-black font-mono text-white">
                  {allocation?.roomNumber || 'A-204'}
                </span>
                <span className="text-sm font-bold text-brand-300">
                  ({allocation?.bedNumber || 'Bed 3'})
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Particulars & Breakdown */}
        <div className="p-6 space-y-6 text-xs">
          {/* Allocation Basis Card */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-900 uppercase tracking-wider text-[11px]">
              <ShieldCheck className="w-4 h-4 text-brand-600" />
              <span>Official Allocation Basis & Governance Note</span>
            </div>
            <p className="text-slate-700 leading-relaxed italic bg-white p-3 rounded-lg border border-slate-200">
              "{allocation?.allocationBasis || 'Highest available preference satisfying institutional eligibility and capacity constraints.'}"
            </p>
          </div>

          {/* Grid Information */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Hostel Type</span>
              <span className="font-bold text-slate-900 text-sm">Undergraduate Boys</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Preference Met</span>
              <span className="font-bold text-emerald-700 text-sm">1st Choice (Top Ranked)</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Compatibility Score</span>
              <div className="mt-0.5">
                <CompatibilityScore score={allocation?.compatibilityScore || 91} size="sm" />
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Allotment Order</span>
              <span className="font-bold text-slate-900 text-sm">CUTS/HA/2026/8492</span>
            </div>
          </div>

          {/* Roommates Permitted View */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Co-Occupants in Room {allocation?.roomNumber || 'A-204'}
              </h4>
              <span className="text-[11px] text-slate-400">
                Non-sensitive information visible according to privacy policy
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {allocation?.roommates?.map((rm, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-white rounded-xl border border-slate-200 flex items-center justify-between shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand-50 text-brand-700 font-bold flex items-center justify-center text-xs">
                      {rm.name[0]}
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900">{rm.name}</h5>
                      <p className="text-[10px] text-slate-500 font-mono">{rm.regNo} • {rm.bed}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">
                      {rm.match}% Compatible
                    </span>
                    <p className="text-[10px] text-slate-400 mt-0.5">{rm.routine}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Acknowledge & Possession Action */}
          <div className="p-4 bg-brand-50/50 rounded-xl border border-brand-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-bold text-slate-900">Acknowledge Hostel Allocation</h4>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Confirm your acceptance of room {allocation?.roomNumber} and intent to complete physical reporting within 7 days.
              </p>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={handleAcknowledge}
                disabled={acknowledged}
                className={`px-4 py-2 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all ${
                  acknowledged
                    ? 'bg-emerald-600 text-white cursor-default'
                    : 'bg-brand-600 hover:bg-brand-700 text-white shadow-sm'
                }`}
              >
                <Check className="w-4 h-4" />
                <span>{acknowledged ? 'Allocation Acknowledged ✓' : 'Acknowledge Allocation'}</span>
              </button>

              <button
                onClick={() => setIsLetterOpen(true)}
                className="px-3.5 py-2 text-xs font-semibold bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-lg flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Letter Preview</span>
              </button>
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
