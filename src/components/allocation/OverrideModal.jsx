import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { AlertTriangle, ArrowRight, ShieldCheck, Check } from 'lucide-react';

export const OverrideModal = ({ allocation, isOpen, onClose, onComplete }) => {
  const { currentUser } = useAuth();
  const { hostels, overrideAllocation } = useApp();

  const [selectedHostelId, setSelectedHostelId] = useState(allocation?.hostelId || 'GH-01');
  const [selectedRoomNumber, setSelectedRoomNumber] = useState('B-104');
  const [selectedBedNumber, setSelectedBedNumber] = useState('Bed 2');
  const [reasonCategory, setReasonCategory] = useState('Approved Medical & Accessibility Accommodation');
  const [customRemarks, setCustomRemarks] = useState('');
  const [policyConfirmed, setPolicyConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!allocation) return null;

  const currentHostel = hostels.find(h => h.id === selectedHostelId) || hostels[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!policyConfirmed) {
      alert('Please confirm that this override complies with institutional policy.');
      return;
    }
    if (!customRemarks.trim()) {
      alert('Please enter a specific documented reason for this override.');
      return;
    }

    setIsSubmitting(true);
    const fullReason = `${reasonCategory}: ${customRemarks}`;

    const updated = overrideAllocation({
      allocationId: allocation.id,
      newHostelId: currentHostel.id,
      newHostelName: currentHostel.name,
      newRoomNumber: selectedRoomNumber,
      newBedNumber: selectedBedNumber,
      newRoomType: 'Triple Sharing',
      reason: fullReason,
      wardenName: currentUser.name
    });

    setIsSubmitting(false);
    if (onComplete) onComplete(updated);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Warden Allocation Override"
      subtitle="Authorized Manual Room Reassignment & Traceable Governance Audit"
      maxWidth="max-w-xl"
      footer={
        <div className="w-full flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-lg"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={!policyConfirmed || !customRemarks.trim() || isSubmitting}
            className="px-4 py-2 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 disabled:opacity-50 disabled:hover:bg-brand-600 rounded-lg flex items-center gap-1.5 shadow-sm"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{isSubmitting ? 'Recording Override...' : 'Submit Authorized Override'}</span>
          </button>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {/* Comparison Box */}
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <div className="p-3 bg-white rounded-lg border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                Current Allotment
              </span>
              <p className="font-bold text-slate-900 mt-1">{allocation.hostelName}</p>
              <p className="text-slate-600 font-mono text-[11px]">
                Room {allocation.roomNumber} • {allocation.bedNumber}
              </p>
            </div>

            <div className="p-3 bg-indigo-50/70 rounded-lg border border-indigo-200">
              <span className="text-[10px] uppercase font-bold text-indigo-600 block">
                Proposed Override Allotment
              </span>
              <p className="font-bold text-indigo-950 mt-1">{currentHostel.name}</p>
              <p className="text-indigo-800 font-mono text-[11px]">
                Room {selectedRoomNumber} • {selectedBedNumber}
              </p>
            </div>
          </div>
        </div>

        {/* Target Hostel & Room Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Target Hostel</label>
            <select
              value={selectedHostelId}
              onChange={(e) => setSelectedHostelId(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium text-slate-800 focus:ring-1 focus:ring-brand-500"
            >
              {hostels.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.code} - {h.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Target Room</label>
            <select
              value={selectedRoomNumber}
              onChange={(e) => setSelectedRoomNumber(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-mono font-medium text-slate-800 focus:ring-1 focus:ring-brand-500"
            >
              <option value="A-104">A-104 (Ground Floor)</option>
              <option value="B-104">B-104 (1st Floor)</option>
              <option value="B-201">B-201 (2nd Floor)</option>
              <option value="C-302">C-302 (3rd Floor)</option>
              <option value="A-401">A-401 (4th Floor)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Target Bed</label>
            <select
              value={selectedBedNumber}
              onChange={(e) => setSelectedBedNumber(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium text-slate-800 focus:ring-1 focus:ring-brand-500"
            >
              <option value="Bed 1">Bed 1 (Available)</option>
              <option value="Bed 2">Bed 2 (Available)</option>
              <option value="Bed 3">Bed 3 (Available)</option>
            </select>
          </div>
        </div>

        {/* Reason Category */}
        <div>
          <label className="block font-bold text-slate-700 mb-1">
            Mandatory Institutional Reason Category *
          </label>
          <select
            value={reasonCategory}
            onChange={(e) => setReasonCategory(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium text-slate-800 focus:ring-1 focus:ring-brand-500"
          >
            <option value="Approved Medical & Accessibility Accommodation">
              Approved Medical & Accessibility Accommodation (e.g. Ground Floor necessity)
            </option>
            <option value="Roommate Lifestyle Compatibility Schedule Conflict">
              Roommate Lifestyle Compatibility Schedule Conflict Resolution
            </option>
            <option value="Department / Laboratory Proximity & Academic Requirement">
              Department / Laboratory Proximity & Academic Requirement
            </option>
            <option value="Hostel Maintenance & Quota Adjustment">
              Hostel Maintenance & Quota Adjustment
            </option>
            <option value="Chief Warden / Disciplinary Administrative Reassignment">
              Chief Warden / Disciplinary Administrative Reassignment
            </option>
          </select>
        </div>

        {/* Detailed Remarks */}
        <div>
          <label className="block font-bold text-slate-700 mb-1">
            Supporting Administrative Note & Justification *
          </label>
          <textarea
            rows={3}
            value={customRemarks}
            onChange={(e) => setCustomRemarks(e.target.value)}
            placeholder="e.g. Changed room because student presented documented Medical Officer certificate for mobility support on Ground Floor..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-brand-500 focus:bg-white transition-all"
            required
          />
        </div>

        {/* Authority & Policy Checkbox */}
        <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 space-y-2">
          <div className="flex items-center justify-between text-[11px] text-amber-900 font-medium">
            <span>Authorizing Official:</span>
            <strong className="font-bold">{currentUser.name} ({currentUser.role})</strong>
          </div>

          <label className="flex items-start gap-2 pt-1 border-t border-amber-200 cursor-pointer">
            <input
              type="checkbox"
              checked={policyConfirmed}
              onChange={(e) => setPolicyConfirmed(e.target.checked)}
              className="mt-0.5 rounded text-brand-600 focus:ring-brand-500"
            />
            <span className="text-[11px] text-amber-950 font-semibold leading-tight">
              I confirm this override follows approved institutional guidelines and will be logged in the permanent audit trail.
            </span>
          </label>
        </div>
      </form>
    </Modal>
  );
};
