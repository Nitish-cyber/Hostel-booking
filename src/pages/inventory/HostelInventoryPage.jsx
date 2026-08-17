import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { KpiCard } from '../../components/common/KpiCard';
import { HostelCard } from '../../components/inventory/HostelCard';
import { FilterBar } from '../../components/common/FilterBar';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Building2, Bed, Users, ShieldAlert, Wrench, CheckCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const HostelInventoryPage = () => {
  const { hostels, metrics } = useApp();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterValues, setFilterValues] = useState({
    type: 'All',
    status: 'All'
  });

  const donutData = [
    { name: 'Occupied Beds', value: metrics.totalOccupied || 4102, color: '#2563eb' },
    { name: 'Available Beds', value: metrics.totalAvailable || 718, color: '#10b981' },
    { name: 'Reserved Quota', value: metrics.totalReserved || 168, color: '#8b5cf6' },
    { name: 'Maintenance', value: metrics.totalMaintenance || 74, color: '#ef4444' }
  ];

  const filteredHostels = hostels.filter(h => {
    if (filterValues.type !== 'All' && !h.type.includes(filterValues.type)) return false;
    if (filterValues.status !== 'All' && h.status !== filterValues.status) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        h.name.toLowerCase().includes(q) ||
        h.code.toLowerCase().includes(q) ||
        h.type.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Hostel & Room Inventory Dashboard"
        subtitle="Physical capacity management, floor configurations, and live room/bed utilization"
        breadcrumbs={['Estates & Housing', 'Hostel Inventory']}
        actions={
          <button
            onClick={() => navigate('/rooms')}
            className="px-3.5 py-2 text-xs font-bold rounded-lg bg-brand-600 text-white hover:bg-brand-700 shadow-sm flex items-center gap-1.5 transition-colors"
          >
            <Bed className="w-3.5 h-3.5" />
            <span>Open Room & Bed Visualizer</span>
          </button>
        }
      />

      {/* KPI Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Hostels</span>
          <span className="text-2xl font-bold text-slate-900 font-sans">{hostels.length}</span>
          <span className="text-[10px] text-slate-500 block mt-0.5">12 Wings</span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Rooms</span>
          <span className="text-2xl font-bold text-slate-900 font-sans">1,460</span>
          <span className="text-[10px] text-slate-500 block mt-0.5">Across all blocks</span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Beds</span>
          <span className="text-2xl font-bold text-slate-900 font-sans">{metrics.totalCapacity || 4820}</span>
          <span className="text-[10px] text-slate-500 block mt-0.5">Physical capacity</span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Occupied</span>
          <span className="text-2xl font-bold text-blue-700 font-sans">{metrics.totalOccupied || 4102}</span>
          <span className="text-[10px] text-blue-600 font-semibold block mt-0.5">{metrics.overallOccupancyRate || 85.1}% Rate</span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Available</span>
          <span className="text-2xl font-bold text-emerald-700 font-sans">{metrics.totalAvailable || 718}</span>
          <span className="text-[10px] text-emerald-600 font-semibold block mt-0.5">Ready for allotment</span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Maintenance / Reserved</span>
          <span className="text-2xl font-bold text-amber-700 font-sans">{(metrics.totalReserved || 168) + (metrics.totalMaintenance || 74)}</span>
          <span className="text-[10px] text-slate-500 block mt-0.5">Quotas & repairs</span>
        </div>
      </div>

      {/* Donut Chart & Overview Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-3">
          <h3 className="text-sm font-bold text-slate-900">Campus Occupancy Overview</h3>
          <p className="text-xs text-slate-500">Live bed distribution across entire university housing estate</p>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {donutData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-slate-900 text-white px-3 py-1.5 rounded-lg text-xs shadow-lg">
                          <p className="font-bold">{payload[0].name}</p>
                          <p className="text-brand-300 font-semibold">{payload[0].value.toLocaleString()} Beds</p>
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
            {donutData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600 font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900 font-mono">{item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Strategic Capacity Highlights */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Hostel Allocation Pressure & Capacity Alerts</h3>
            <p className="text-xs text-slate-500">Real-time estate insights for allocation planners</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 text-xs">
              <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200">
                <div className="flex items-center gap-2 text-amber-900 font-bold">
                  <Building2 className="w-4 h-4 text-amber-600" />
                  <span>Brahmaputra (BH-02) Nearing Capacity</span>
                </div>
                <p className="text-amber-800 mt-1 leading-relaxed text-[11px]">
                  BH-02 has reached 95.3% occupancy. Only 29 beds remaining across Senior Boys wings.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
                <div className="flex items-center gap-2 text-emerald-900 font-bold">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Freshmen Narmada (NH-05) Space Available</span>
                </div>
                <p className="text-emerald-800 mt-1 leading-relaxed text-[11px]">
                  NH-05 currently has 120 available slots ready to absorb incoming semester batches.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200">
                <div className="flex items-center gap-2 text-blue-900 font-bold">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span>Women's Hostels (YH-03 & KH-04)</span>
                </div>
                <p className="text-blue-800 mt-1 leading-relaxed text-[11px]">
                  High preference demand. 94 available beds remaining across undergraduate and research suites.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Wrench className="w-4 h-4 text-slate-600" />
                  <span>Routine Maintenance Active</span>
                </div>
                <p className="text-slate-600 mt-1 leading-relaxed text-[11px]">
                  74 beds temporarily offline for monsoon electrical and plumbing overhaul.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Updated live with localStorage simulation</span>
            <button
              onClick={() => navigate('/rooms')}
              className="text-brand-600 font-bold hover:text-brand-800 flex items-center gap-1"
            >
              <span>Explore Interactive Floor Plan Visualizer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Hostel Cards Catalog */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">
            University Residential Hostels ({filteredHostels.length})
          </h3>
          <span className="text-xs text-slate-500">Click any hostel to view block & floor inventory</span>
        </div>

        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchPlaceholder="Search hostel by name, code, or type..."
          filters={[
            {
              key: 'type',
              label: 'Hostel Type',
              options: ['Boys', 'Girls', 'Co-Ed']
            },
            {
              key: 'status',
              label: 'Status',
              options: ['Operational', 'Near Capacity']
            }
          ]}
          activeFilterValues={filterValues}
          onFilterChange={(k, v) => setFilterValues({ ...filterValues, [k]: v })}
          onResetFilters={() => {
            setSearchQuery('');
            setFilterValues({ type: 'All', status: 'All' });
          }}
          totalCount={filteredHostels.length}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredHostels.map((hostel) => (
            <HostelCard
              key={hostel.id}
              hostel={hostel}
              onSelect={(h) => navigate(`/hostels/${h.id}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
