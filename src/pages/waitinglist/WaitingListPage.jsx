import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { DataTable } from '../../components/common/DataTable';
import { FilterBar } from '../../components/common/FilterBar';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Clock, Sparkles, CheckCircle2, AlertCircle, ArrowRight, UserCheck } from 'lucide-react';

export const WaitingListPage = () => {
  const { waitingList } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterValues, setFilterValues] = useState({
    hostel: 'All',
    category: 'All'
  });

  const filteredList = waitingList.filter(s => {
    if (filterValues.hostel !== 'All' && !s.preferredHostel.includes(filterValues.hostel)) return false;
    if (filterValues.category !== 'All' && s.category !== filterValues.category) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        s.studentName.toLowerCase().includes(q) ||
        s.regNo.toLowerCase().includes(q) ||
        s.preferredHostel.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const columns = [
    {
      key: 'rank',
      title: 'Priority Rank',
      render: (_, s) => (
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center text-xs">
            #{s.rank}
          </span>
          <span className="text-[11px] font-mono text-slate-500 font-semibold">{s.id}</span>
        </div>
      )
    },
    {
      key: 'studentName',
      title: 'Applicant Student',
      render: (_, s) => (
        <div>
          <span className="font-bold text-slate-900 block text-xs">{s.studentName}</span>
          <span className="text-[11px] text-slate-500 font-mono">{s.regNo} • {s.programme}</span>
        </div>
      )
    },
    {
      key: 'eligibilityStatus',
      title: 'Eligibility',
      render: (_, s) => <StatusBadge status={s.eligibilityStatus} size="xs" />
    },
    {
      key: 'preferredHostel',
      title: 'Preferred Hostel & Room',
      render: (_, s) => (
        <div>
          <span className="font-bold text-slate-900 block text-xs">{s.preferredHostel}</span>
          <span className="text-[11px] text-slate-500">{s.preferredRoomType}</span>
        </div>
      )
    },
    {
      key: 'reason',
      title: 'Documented Waitlist Reason',
      render: (_, s) => (
        <p className="text-xs text-slate-700 italic max-w-xs leading-relaxed bg-slate-50 p-2 rounded border border-slate-200">
          "{s.reason}"
        </p>
      )
    },
    {
      key: 'waitTimeDays',
      title: 'Wait Duration',
      render: (_, s) => (
        <span className="text-xs text-slate-600 font-medium font-mono">
          {s.waitTimeDays} Days
        </span>
      )
    },
    {
      key: 'status',
      title: 'Queue Status',
      render: (_, s) => <StatusBadge status={s.status} size="xs" />
    }
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Priority Waiting List Management"
        subtitle="Transparent waitlist queue indexed by academic criteria, non-local distance, and room release triggers"
        badge={<span className="text-xs font-bold px-2.5 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200">{waitingList.length} Active in Queue</span>}
        breadcrumbs={['Allocation Engine', 'Waiting List']}
      />

      {/* Vacancy Impact Callout (Section 31) */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 text-blue-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-brand-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-sm">Dynamic Vacancy Release Impact</h4>
            <p className="text-blue-800 mt-0.5">
              <strong>14 students</strong> can be automatically allocated if currently pending verification candidates are resolved or vacated.
            </p>
          </div>
        </div>

        <button
          onClick={() => alert('Simulated Batch Release: Triggered round 2 vacancy optimization.')}
          className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-lg shadow-sm flex items-center gap-1.5 flex-shrink-0 transition-colors"
        >
          <UserCheck className="w-3.5 h-3.5" />
          <span>Simulate Round 2 Release</span>
        </button>
      </div>

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search waitlist by student name, roll number, or hostel..."
        filters={[
          {
            key: 'hostel',
            label: 'Preferred Hostel',
            options: ['Yamuna', 'Brahmaputra', 'Ganga', 'Godavari']
          },
          {
            key: 'category',
            label: 'Category',
            options: ['General', 'OBC-NCL', 'SC', 'ST', 'EWS']
          }
        ]}
        activeFilterValues={filterValues}
        onFilterChange={(k, v) => setFilterValues({ ...filterValues, [k]: v })}
        onResetFilters={() => {
          setSearchQuery('');
          setFilterValues({ hostel: 'All', category: 'All' });
        }}
        totalCount={filteredList.length}
      />

      <DataTable
        columns={columns}
        data={filteredList}
        pageSize={8}
      />
    </div>
  );
};
