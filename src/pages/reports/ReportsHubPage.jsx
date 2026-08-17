import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { Tabs } from '../../components/common/Tabs';
import { REPORTS_DATA } from '../../data/reports';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  FileSpreadsheet,
  Download,
  Printer,
  ShieldCheck,
  Building2,
  Users,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Sparkles
} from 'lucide-react';

export const ReportsHubPage = () => {
  const { metrics, hostels } = useApp();
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = [
    { id: 'Overview', label: 'Executive Governance' },
    { id: 'Occupancy', label: 'Occupancy & Utilization' },
    { id: 'Preferences', label: 'Preference Satisfaction' },
    { id: 'Overrides', label: 'Warden Overrides Audit' },
    { id: 'Programmes', label: 'Programme Breakdown' }
  ];

  const handleExport = (format) => {
    alert(`Simulated Institutional Export: Generated official ${format.toUpperCase()} report with digital seal.`);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Institutional Intelligence & Governance Reports"
        subtitle="Policy-aware analytics, occupancy audits, preference fulfillment, and Senate transparency records"
        breadcrumbs={['Reports', 'Institutional Analytics']}
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleExport('csv')}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>

            <button
              onClick={() => handleExport('pdf')}
              className="px-3.5 py-2 text-xs font-bold rounded-lg bg-brand-600 text-white hover:bg-brand-700 shadow-sm flex items-center gap-1.5 transition-colors"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Export PDF Report</span>
            </button>
          </div>
        }
      />

      {/* Fairness & Governance Callout (Section 40) */}
      <div className="p-5 bg-gradient-to-r from-navy-950 to-navy-900 text-white rounded-2xl border border-navy-800 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-500/20 text-brand-300 text-[11px] font-bold border border-brand-500/30 mb-1.5">
            <Scale className="w-3 h-3" />
            <span>Institutional Governance Standard</span>
          </div>
          <h3 className="text-base font-bold text-white">Allocation Transparency & Traceability Guarantee</h3>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
            "Automated allocation generates an explainable draft recommendation. Authorized officials retain sole responsibility for final review, and 100% of room modifications are permanently recorded with mandatory reasons."
          </p>
        </div>

        <div className="flex items-center gap-4 bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/10 text-xs">
          <div>
            <span className="text-[10px] text-slate-300 uppercase block font-bold">Documented Overrides</span>
            <span className="text-xl font-bold text-emerald-400 font-sans">63 / 63</span>
          </div>
          <div className="border-l border-white/20 pl-4">
            <span className="text-[10px] text-slate-300 uppercase block font-bold">1st Pref Match</span>
            <span className="text-xl font-bold text-brand-300 font-sans">82.0%</span>
          </div>
        </div>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab: Overview */}
      {activeTab === 'Overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Preference Fulfillment */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4">
              <h3 className="text-sm font-bold text-slate-900">Preference Hierarchy Satisfaction</h3>
              <p className="text-xs text-slate-500">Distribution of hostel choices satisfied across 2,034 allocated students</p>

              <div className="space-y-3 pt-2">
                {REPORTS_DATA.preferenceSatisfaction.map((p, idx) => (
                  <div key={idx} className="space-y-1 text-xs">
                    <div className="flex justify-between font-medium">
                      <span className="text-slate-700">{p.name} ({p.count} students)</span>
                      <span className="font-bold text-slate-900 font-mono">{p.percentage}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{ width: `${p.percentage}%`, backgroundColor: p.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Override Distribution */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4">
              <h3 className="text-sm font-bold text-slate-900">Authorized Warden Overrides Breakdown</h3>
              <p className="text-xs text-slate-500">All 63 manual modifications categorized by institutional reason</p>

              <div className="space-y-2.5 pt-2 text-xs">
                {REPORTS_DATA.overrideSummary.categories.map((c, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
                    <span className="font-medium text-slate-800">{c.reason}</span>
                    <span className="font-bold text-brand-700 px-2 py-0.5 rounded bg-brand-50 border border-brand-200">
                      {c.count} cases
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Occupancy */}
      {activeTab === 'Occupancy' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Hostel-wise Capacity & Occupancy Matrix</h3>
              <p className="text-xs text-slate-500">Detailed bed distribution across all 8 residential blocks</p>
            </div>
          </div>

          <div className="h-80 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REPORTS_DATA.occupancyByHostel} margin={{ top: 10, right: 10, left: -10, bottom: 30 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#475569' }} interval={0} angle={-15} textAnchor="end" />
                <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="occupied" name="Occupied Beds" fill="#2563eb" radius={[4, 4, 0, 0]} />
                <Bar dataKey="available" name="Available Beds" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Tab: Preferences */}
      {activeTab === 'Preferences' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Student Choice Analytics</h3>
          <p className="text-xs text-slate-500">Demand concentrations across hostels and room sharing types</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pt-2">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Highest Demand Hostel</span>
              <p className="font-bold text-slate-900 text-sm mt-1">Ganga Hostel (GH-01)</p>
              <p className="text-slate-500 mt-0.5">Received 780 1st-preference choices</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Highest Room Type Demand</span>
              <p className="font-bold text-slate-900 text-sm mt-1">Double & Triple Sharing</p>
              <p className="text-slate-500 mt-0.5">88% of undergraduate applicants</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Underutilized Floor Areas</span>
              <p className="font-bold text-slate-900 text-sm mt-1">Indus Hostel (IH-08) 5th Floor</p>
              <p className="text-slate-500 mt-0.5">70.2% occupancy (238 beds open)</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Overrides */}
      {activeTab === 'Overrides' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Warden Override Governance Audit</h3>
          <p className="text-xs text-slate-500">Traceable justification ledger ensuring compliance with Senate policy</p>

          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>100% of overrides have recorded authorized justifications</span>
            </div>
            <span className="font-mono font-bold text-emerald-800">63 of 63 Documented</span>
          </div>
        </div>
      )}

      {/* Tab: Programmes */}
      {activeTab === 'Programmes' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Programme-wise Allocation Rates</h3>
          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REPORTS_DATA.applicationsByProgramme} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#475569' }} />
                <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="applications" name="Applications" fill="#64748b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="allocated" name="Allocated" fill="#2563eb" radius={[4, 4, 0, 0]} />
                <Bar dataKey="waitlist" name="Waiting List" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};
