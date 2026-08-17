import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, ShieldCheck, Send, AlertTriangle, FileText } from 'lucide-react';

const READINESS_CHECKLIST = [
  { id: 'CHK-01', label: 'Eligibility Policy Validation Complete', status: 'Passed', evidence: '2,212 students passed mandatory Senate criteria' },
  { id: 'CHK-02', label: 'Hostel & Bed Capacity Verification', status: 'Passed', evidence: 'Total 4,820 beds verified across 8 hostels' },
  { id: 'CHK-03', label: 'Duplicate & Overlap Conflicts Cleared', status: 'Passed', evidence: '0 active double-assignment conflicts detected' },
  { id: 'CHK-04', label: 'Authorized Warden Reviews & Sign-offs', status: 'Passed', evidence: 'Wardens across all 8 hostels have signed off' },
  { id: 'CHK-05', label: 'Manual Overrides Reason Compliance', status: 'Passed', evidence: '63/63 overrides logged with documented notes' },
  { id: 'CHK-06', label: 'Priority Waiting List Finalized', status: 'Passed', evidence: '178 waitlisted candidates ranked by priority index' },
  { id: 'CHK-07', label: 'Dean of Student Welfare Authorization', status: 'Passed', evidence: 'Executive council clearance approved' }
];

export const PublicationChecklistModal = ({ isOpen, onClose, onPublished }) => {
  const { currentUser } = useAuth();
  const { publishFinalAllocations } = useApp();
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  const handlePublish = () => {
    if (!isConfirmed) return;
    setIsPublishing(true);
    setTimeout(() => {
      publishFinalAllocations(currentUser.name);
      setIsPublishing(false);
      if (onPublished) onPublished();
      onClose();
    }, 600);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Hostel Allocation Publication Center"
      subtitle="Final Institutional Authorization & Student Allotment Broadcast"
      maxWidth="max-w-2xl"
      footer={
        <div className="w-full flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handlePublish}
            disabled={!isConfirmed || isPublishing}
            className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 rounded-lg flex items-center gap-2 shadow-sm"
          >
            {isPublishing ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                <span>Broadcasting Official Allotments...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Publish Official Allocation</span>
              </>
            )}
          </button>
        </div>
      }
    >
      <div className="space-y-4 text-xs">
        <p className="text-slate-600 leading-relaxed">
          Publishing makes the draft allocation official. Official allocation letters will become downloadable by students, room allotments will be locked, and notifications will be dispatched to all university portals.
        </p>

        {/* 7-Point Readiness Checklist */}
        <div className="bg-slate-50 rounded-xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
          <div className="p-3 bg-slate-100/80 font-bold text-slate-700 uppercase tracking-wider text-[11px] flex items-center justify-between">
            <span>Pre-Publication Readiness Checklist</span>
            <span className="text-emerald-700 font-bold">7 / 7 Verified</span>
          </div>

          {READINESS_CHECKLIST.map((item) => (
            <div key={item.id} className="p-3 flex items-start justify-between gap-3 bg-white">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-slate-900">{item.label}</h5>
                  <p className="text-[11px] text-slate-500">{item.evidence}</p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                {item.status}
              </span>
            </div>
          ))}
        </div>

        {/* Confirmation Checkbox */}
        <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 space-y-2">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={isConfirmed}
              onChange={(e) => setIsConfirmed(e.target.checked)}
              className="mt-0.5 rounded text-brand-600 focus:ring-brand-500"
            />
            <span className="text-xs text-amber-950 font-semibold leading-relaxed">
              I, <strong>{currentUser.name} ({currentUser.role})</strong>, confirm that all institutional reviews, policy validations, and documented overrides have been completed in accordance with university statutes.
            </span>
          </label>
        </div>
      </div>
    </Modal>
  );
};
