import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { StatusBadge } from '../../components/common/StatusBadge';
import { PublicationChecklistModal } from '../../components/allocation/PublicationChecklistModal';
import {
  CheckCircle2,
  ShieldCheck,
  Send,
  Download,
  Building2,
  Users,
  FileText,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const PublicationCenterPage = () => {
  const { systemConfig, metrics, resetAllData } = useApp();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [isPubModalOpen, setIsPubModalOpen] = useState(false);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <SectionHeader
        title="Hostel Allocation Publication Center"
        subtitle="Official authorization, final allocation broadcast, and reporting order generation"
        badge={<StatusBadge status={systemConfig.isPublished ? 'Published' : 'Draft Review Phase'} size="md" />}
        breadcrumbs={['Allocation Engine', 'Publication Center']}
      />

      {/* Main Publication Status Banner */}
      <div className={`p-6 rounded-2xl border ${
        systemConfig.isPublished
          ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
          : 'bg-white border-slate-200 shadow-card text-slate-900'
      } space-y-4`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold flex-shrink-0 ${
              systemConfig.isPublished ? 'bg-emerald-600 text-white shadow-md' : 'bg-brand-50 text-brand-600 border border-brand-200'
            }`}>
              {systemConfig.isPublished ? <CheckCircle2 className="w-6 h-6" /> : <Send className="w-6 h-6" />}
            </div>

            <div>
              <h2 className="text-lg font-bold">
                {systemConfig.isPublished ? 'Official Final Allocation is Published!' : 'Draft Allocation Ready for Official Publication'}
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                {systemConfig.isPublished
                  ? `Official orders published on ${systemConfig.publishedDate || '18 Aug 2026'}. Allotment letters active for student download.`
                  : 'All 7 pre-publication verification gates have been cleared by Council of Wardens.'}
              </p>
            </div>
          </div>

          <div>
            {!systemConfig.isPublished ? (
              <button
                onClick={() => setIsPubModalOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md hover:shadow-lg transition-all flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Publish Official Allocation</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-800 font-bold text-xs">
                  Active & Official ✓
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Generated Institutional Artifacts */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-card space-y-4">
        <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
          Simulated Institutional Publication Orders & Reports
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-brand-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-slate-900">Student Official Allotment Order</h4>
                <p className="text-slate-500 mt-0.5">Printable allotment order with security QR hash and reporting guidelines.</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/student/allocation')}
              className="px-2.5 py-1 bg-white border border-slate-300 text-brand-600 hover:bg-slate-50 font-bold rounded-lg"
            >
              Preview
            </button>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <Building2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-slate-900">Hostel Warden Possession Registry</h4>
                <p className="text-slate-500 mt-0.5">Room-by-room resident sign-in ledger for caretakers.</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/reports')}
              className="px-2.5 py-1 bg-white border border-slate-300 text-brand-600 hover:bg-slate-50 font-bold rounded-lg"
            >
              Preview
            </button>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-slate-900">Round 1 Priority Waiting List Report</h4>
                <p className="text-slate-500 mt-0.5">178 prioritized candidates ranked by academic and distance index.</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/waiting-list')}
              className="px-2.5 py-1 bg-white border border-slate-300 text-brand-600 hover:bg-slate-50 font-bold rounded-lg"
            >
              Preview
            </button>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-slate-900">Dean / Senate Governance Audit Summary</h4>
                <p className="text-slate-500 mt-0.5">Complete 63-case override trail with authorized justification notes.</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/audit')}
              className="px-2.5 py-1 bg-white border border-slate-300 text-brand-600 hover:bg-slate-50 font-bold rounded-lg"
            >
              Preview
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      <PublicationChecklistModal
        isOpen={isPubModalOpen}
        onClose={() => setIsPubModalOpen(false)}
        onPublished={() => {}}
      />
    </div>
  );
};
