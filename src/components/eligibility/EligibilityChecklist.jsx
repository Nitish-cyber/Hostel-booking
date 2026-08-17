import React from 'react';
import { CheckCircle2, XCircle, Clock, ShieldCheck, AlertCircle } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { evaluateStudentEligibility } from '../../data/eligibility';

export const EligibilityChecklist = ({ student, evaluation: customEvaluation }) => {
  if (!student) return null;

  const evaluation = customEvaluation || evaluateStudentEligibility(student);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4">
      {/* Overall Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-slate-900">
              Institutional Policy Validation
            </h3>
            <StatusBadge status={evaluation.overallStatus} size="xs" />
          </div>
          <p className="text-xs text-slate-500 mt-1">{evaluation.summary}</p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200">
          <ShieldCheck className="w-4 h-4 text-brand-600" />
          <span>
            {evaluation.passedCount} / {evaluation.totalRules} Rules Satisfied
          </span>
        </div>
      </div>

      {/* Rules Itemized Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
              <th className="py-2.5 px-3">Rule Name & Code</th>
              <th className="py-2.5 px-3">Evaluation Evidence</th>
              <th className="py-2.5 px-3 text-center">Result</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {evaluation.evaluations.map((ev) => (
              <tr key={ev.ruleId} className="hover:bg-slate-50/50">
                <td className="py-3 px-3 font-medium text-slate-900">
                  <div className="flex items-center gap-2">
                    {ev.status === 'Pass' && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    )}
                    {ev.status === 'Fail' && (
                      <XCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                    )}
                    {ev.status === 'Pending' && (
                      <Clock className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    )}
                    <span>{ev.ruleName}</span>
                  </div>
                </td>
                <td className="py-3 px-3 text-slate-600 leading-relaxed">
                  {ev.evidence}
                </td>
                <td className="py-3 px-3 text-center">
                  <StatusBadge status={ev.status} size="xs" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Note about human review */}
      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-2.5 text-xs text-slate-500">
        <AlertCircle className="w-4 h-4 text-slate-400 flex-shrink-0" />
        <span>
          Eligibility validation is an automated pre-check based on institutional Senate regulations. Final allocation remains subject to Warden verification.
        </span>
      </div>
    </div>
  );
};
