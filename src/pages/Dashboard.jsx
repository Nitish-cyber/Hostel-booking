import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { SectionHeader } from '../components/common/SectionHeader';
import { KpiCard } from '../components/common/KpiCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { GenerationSimulationModal } from '../components/allocation/GenerationSimulationModal';
import { PublicationChecklistModal } from '../components/allocation/PublicationChecklistModal';
import {
  Users,
  ShieldCheck,
  Building2,
  Bed,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Sparkles,
  Sliders,
  Send,
  FileSpreadsheet,
  ArrowRight,
  PieChart as PieIcon,
  BarChart2
} from 'lucide-react';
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
  Cell,
  LineChart,
  Line
} from 'recharts';
import { Link, useNavigate } from 'react-router-dom';

export const Dashboard = () => {
  const { metrics, hostels, allocations, systemConfig } = useApp();
  const { currentRole, currentUser } = useAuth();
  const navigate = useNavigate();

  const [isSimModalOpen, setIsSimModalOpen] = useState(false);
  const [isPubModalOpen, setIsPubModalOpen] = useState(false);

  // If role is Student, auto redirect to Student Portal
  if (currentRole === 'Student') {
    // Render student quick link or executive summary
  }

  // Chart data
  const occupancyChartData = hostels.map(h => ({
    name: h.code,
    fullName: h.name,
    Occupied: h.occupied,
    Available: h.available,
    rate: h.occupancyRate || Math.round((h.occupied / h.capacity) * 100)
  }));

  const preferenceData = [
    { name: '1st Preference', value: 82, color: '#10b981' },
    { name: '2nd Preference', value: 13, color: '#3b82f6' },
    { name: '3rd Preference', value: 3.5, color: '#f59e0b' },
    { name: 'Alternative Offer', value: 1.5, color: '#8b5cf6' }
  ];

  const categoryDistributionData = [
    { name: 'General', count: 980 },
    { name: 'OBC-NCL', count: 620 },
    { name: 'SC', count: 340 },
    { name: 'ST', count: 180 },
    { name: 'EWS', count: 210 },
    { name: 'PWD', count: 82 }
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Hostel Allocation Control Center"
        subtitle={`Institutional Governance & Allocation Decision Support • ${systemConfig.academicYear} ${systemConfig.cycleStatus}`}
        badge={<StatusBadge status={systemConfig.cycleStatus} size="md" />}
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSimModalOpen(true)}
              className="px-3.5 py-2 text-xs font-bold rounded-lg bg-brand-600 text-white hover:bg-brand-700 shadow-sm flex items-center gap-1.5 transition-colors"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Run Allocation Solver</span>
            </button>

            <button
              onClick={() => setIsPubModalOpen(true)}
              className="px-3.5 py-2 text-xs font-bold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm flex items-center gap-1.5 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Publication Center</span>
            </button>
          </div>
        }
      />

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Total Applications"
          value={metrics.totalApplications?.toLocaleString() || '2,450'}
          subtitle="All academic programmes"
          iconName="Users"
          accentColor="brand"
          trend="12% vs last cycle"
          trendPositive={true}
          onClick={() => navigate('/applications')}
        />

        <KpiCard
          title="Eligible Students"
          value={metrics.eligibleStudents?.toLocaleString() || '2,212'}
          subtitle="Passed 6 Senate criteria"
          iconName="ShieldCheck"
          accentColor="emerald"
          badgeText="90.3% Validated"
          badgeType="success"
          onClick={() => navigate('/eligibility')}
        />

        <KpiCard
          title="Draft Allocations"
          value={metrics.allocatedStudents?.toLocaleString() || '2,034'}
          subtitle="Recommended by engine"
          iconName="Building2"
          accentColor="indigo"
          badgeText="82% 1st Choice"
          badgeType="default"
          onClick={() => navigate('/allocation/draft')}
        />

        <KpiCard
          title="Available Bed Slots"
          value={metrics.totalAvailable?.toLocaleString() || '718'}
          subtitle={`Overall Occupancy: ${metrics.overallOccupancyRate || 85.1}%`}
          iconName="Bed"
          accentColor="amber"
          badgeText={`${hostels.length} Hostels`}
          badgeType="warning"
          onClick={() => navigate('/hostels')}
        />
      </div>

      {/* Secondary KPI Highlights */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Waiting List</span>
            <span className="text-xl font-bold text-amber-700">{metrics.waitingListCount || 178}</span>
          </div>
          <span className="text-xs px-2 py-0.5 rounded bg-amber-50 text-amber-800 font-bold">Priority Active</span>
        </div>

        <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Warden Overrides</span>
            <span className="text-xl font-bold text-slate-900">{metrics.totalOverrides || 63}</span>
          </div>
          <span className="text-xs px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold">100% Documented</span>
        </div>

        <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">1st Pref Fulfilled</span>
            <span className="text-xl font-bold text-emerald-600">82.0%</span>
          </div>
          <span className="text-xs px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold">High Target</span>
        </div>

        <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Cycle Completion</span>
            <span className="text-xl font-bold text-brand-600">86.4%</span>
          </div>
          <span className="text-xs px-2 py-0.5 rounded bg-blue-50 text-blue-800 font-bold">Review Stage</span>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Hostel-wise Occupancy Bar Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Hostel Inventory Occupancy Distribution
              </h3>
              <p className="text-xs text-slate-500">
                Live capacity and bed availability across all 8 university residential blocks
              </p>
            </div>
            <Link to="/hostels" className="text-xs font-semibold text-brand-600 hover:underline">
              View All Hostels →
            </Link>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={occupancyChartData} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-900 text-white p-3 rounded-lg text-xs shadow-xl space-y-1">
                          <p className="font-bold">{data.fullName}</p>
                          <p className="text-emerald-400 font-medium">Occupied: {data.Occupied}</p>
                          <p className="text-blue-300 font-medium">Available: {data.Available}</p>
                          <p className="text-amber-300 font-bold">Occupancy: {data.rate}%</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="Occupied" fill="#2563eb" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Available" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Col: Preference Satisfaction Donut Chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Student Preference Fulfillment
            </h3>
            <p className="text-xs text-slate-500">
              82% of eligible applicants secured their top-ranked hostel choice
            </p>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={preferenceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {preferenceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-slate-900 text-white px-3 py-1.5 rounded-lg text-xs shadow-lg">
                          <p className="font-bold">{payload[0].name}</p>
                          <p className="text-emerald-300">{payload[0].value}% of applicants</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-xs pt-2 border-t border-slate-100">
            {preferenceData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600 font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900 font-mono">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Authority Callout & Quick Action Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/allocation/review"
          className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl hover:bg-amber-50 hover:shadow-card-hover transition-all flex items-start gap-3 text-xs group"
        >
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-bold text-amber-950 text-sm group-hover:text-brand-700 transition-colors">
              Warden Priority Queue
            </h4>
            <p className="text-amber-800 mt-0.5 leading-relaxed">
              12 flagged cases require review: schedule mismatches, medical notes & quota requests.
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-amber-700 group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          to="/roommates"
          className="p-4 bg-purple-50/70 border border-purple-200 rounded-xl hover:bg-purple-50 hover:shadow-card-hover transition-all flex items-start gap-3 text-xs group"
        >
          <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-bold text-purple-950 text-sm group-hover:text-brand-700 transition-colors">
              Roommate Compatibility
            </h4>
            <p className="text-purple-800 mt-0.5 leading-relaxed">
              Analyze multi-factor radar alignments, quiet hour preferences & conflict exceptions.
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-purple-700 group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          to="/audit"
          className="p-4 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 hover:shadow-card-hover transition-all flex items-start gap-3 text-xs group"
        >
          <FileSpreadsheet className="w-5 h-5 text-slate-700 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-bold text-slate-950 text-sm group-hover:text-brand-700 transition-colors">
              Audit & Governance Trail
            </h4>
            <p className="text-slate-600 mt-0.5 leading-relaxed">
              100% of allocation modifications and overrides are recorded with mandatory reasons.
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-700 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Modals */}
      <GenerationSimulationModal
        isOpen={isSimModalOpen}
        onClose={() => setIsSimModalOpen(false)}
        onComplete={() => navigate('/allocation/draft')}
      />

      <PublicationChecklistModal
        isOpen={isPubModalOpen}
        onClose={() => setIsPubModalOpen(false)}
        onPublished={() => navigate('/allocation/published')}
      />
    </div>
  );
};
