import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { StatusBadge } from '../../components/common/StatusBadge';
import { EligibilityChecklist } from '../../components/eligibility/EligibilityChecklist';
import { ShieldCheck, CheckCircle2, XCircle, Clock, Sliders, AlertTriangle, UserCheck, Play } from 'lucide-react';

export const EligibilityPage = () => {
  const { rules, students } = useApp();

  // Test sandbox student
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || 'STU-2026-001');
  const activeStudent = students.find(s => s.id === selectedStudentId) || students[0];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Eligibility & Policy Validation Engine"
        subtitle="Transparent institutional Senate rule engine enforcing mandatory constraints before allocation"
        badge={<span className="text-xs font-bold px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">{rules.length} Senate Rules Active</span>}
        breadcrumbs={['Governance', 'Eligibility Engine']}
      />

      {/* Senate Rules Catalog */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Approved Institutional Rule Catalog</h3>
            <p className="text-xs text-slate-500">
              Mandatory and priority rules verified automatically for every hostel applicant
            </p>
          </div>
          <span className="text-xs font-bold text-brand-600">Senate Regulations 2026</span>
        </div>

        <div className="divide-y divide-slate-100 text-xs">
          {rules.map((rule) => (
            <div key={rule.id} className="p-4 hover:bg-slate-50/50 transition-colors space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    {rule.code}
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm">{rule.name}</h4>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-brand-50 text-brand-700 font-semibold">
                    {rule.category}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                    rule.isMandatory ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-blue-50 text-blue-700 border border-blue-200'
                  }`}>
                    {rule.severity}
                  </span>
                  <StatusBadge status={rule.status} size="xs" />
                </div>
              </div>

              <p className="text-slate-600 leading-relaxed max-w-4xl">{rule.description}</p>

              <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-1">
                <span>Authority: <strong className="text-slate-600">{rule.updatedBy}</strong></span>
                <span>Last Updated: <strong className="text-slate-600">{rule.lastUpdated}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Rule Validation Testing Sandbox */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-brand-600" />
              <span>Live Rule Evaluation Sandbox</span>
            </h3>
            <p className="text-xs text-slate-500">
              Select any registered applicant to inspect the itemized rule-checking execution and explainable reasons.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Test Student:</span>
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-bold text-slate-800 focus:ring-1 focus:ring-brand-500"
            >
              {students.slice(0, 15).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.regNo}) - {s.eligibilityStatus}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Render Live Checklist */}
        <EligibilityChecklist student={activeStudent} />
      </div>
    </div>
  );
};
