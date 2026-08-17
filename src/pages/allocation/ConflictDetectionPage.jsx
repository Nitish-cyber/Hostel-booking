import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { StatusBadge } from '../../components/common/StatusBadge';
import {
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Building2,
  Bed,
  Users,
  RefreshCw,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ConflictDetectionPage = () => {
  const { allocations, students } = useApp();
  const navigate = useNavigate();

  const [isScanning, setIsScanning] = useState(false);

  const mockConflicts = [
    {
      id: 'CONF-01',
      title: 'Low Roommate Compatibility Discrepancy',
      severity: 'Medium',
      hostel: 'Ganga Hostel (GH-01)',
      room: 'Room B-104 (Bed 1)',
      affected: 'Rohan Deshmukh (2024CS0312)',
      detail: '54% score detected. Student follows 5:00 AM early study rhythm in a room predominantly occupied by late-night programmers.',
      actionText: 'Reassign to Early-Riser Wing',
      targetPath: '/allocation/review'
    },
    {
      id: 'CONF-02',
      title: 'Medical Ground Floor Accommodation Notice',
      severity: 'High',
      hostel: 'Brahmaputra Hostel (BH-02)',
      room: 'Room A-104 (Bed 1)',
      affected: 'Vikramaditya Sengupta (2023ME0180)',
      detail: 'Student requires ground floor accommodation for documented respiratory & mobility consideration. Warden override recorded.',
      actionText: 'Review Documented Override',
      targetPath: '/allocation/review'
    },
    {
      id: 'CONF-03',
      title: 'Local Distance Policy Flag Cleared',
      severity: 'Low',
      hostel: 'None (System Pre-Filter)',
      room: 'N/A',
      affected: 'Kabir Mehta (2024EE0175)',
      detail: 'Applicant verified within 18km local radius (< 25km mandatory rule). Prevented from entering allocation pool.',
      actionText: 'Inspect Eligibility Reason',
      targetPath: '/eligibility'
    }
  ];

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Conflict & Integrity Inspector"
        subtitle="Automated checks for duplicate bed assignments, room capacity overflows, and policy exceptions"
        badge={<span className="text-xs font-bold px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">Integrity Passed</span>}
        breadcrumbs={['Allocation Engine', 'Conflict Inspector']}
        actions={
          <button
            onClick={handleScan}
            disabled={isScanning}
            className="px-3.5 py-2 text-xs font-bold rounded-lg bg-brand-600 text-white hover:bg-brand-700 shadow-sm flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
            <span>{isScanning ? 'Scanning System...' : 'Run Integrity Scan'}</span>
          </button>
        }
      />

      {/* Validation Checklist Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl flex items-start gap-3 text-xs">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-emerald-950 text-sm">Capacity Validation Passed</h4>
            <p className="text-emerald-800 mt-0.5">0 rooms over maximum bed capacity.</p>
          </div>
        </div>

        <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl flex items-start gap-3 text-xs">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-emerald-950 text-sm">Duplicate Bed Assignment Cleared</h4>
            <p className="text-emerald-800 mt-0.5">0 duplicate slot assignments detected.</p>
          </div>
        </div>

        <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl flex items-start gap-3 text-xs">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-amber-950 text-sm">3 Attention Cases Flagged</h4>
            <p className="text-amber-800 mt-0.5">Lifestyle schedule mismatches and medical notes.</p>
          </div>
        </div>
      </div>

      {/* Detected Exceptions List */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Active Exception & Integrity Log ({mockConflicts.length} Items)
            </h3>
            <p className="text-xs text-slate-500">
              Proactive system alerts ensuring full governance transparency
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {mockConflicts.map((conf) => (
            <div
              key={conf.id}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-card transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                    {conf.id}
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm">{conf.title}</h4>
                  <StatusBadge status={conf.severity === 'High' ? 'High Priority' : 'Review Required'} size="xs" />
                </div>

                <p className="text-slate-600 font-semibold">
                  Affected: {conf.affected} • Location: {conf.hostel} ({conf.room})
                </p>
                <p className="text-slate-500 leading-relaxed max-w-3xl">{conf.detail}</p>
              </div>

              <div className="flex-shrink-0">
                <button
                  onClick={() => navigate(conf.targetPath)}
                  className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-brand-600 hover:text-brand-800 font-bold hover:bg-slate-50 flex items-center gap-1.5 shadow-xs"
                >
                  <span>{conf.actionText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
