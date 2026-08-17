import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { DataTable } from '../../components/common/DataTable';
import { FilterBar } from '../../components/common/FilterBar';
import { StatusBadge } from '../../components/common/StatusBadge';
import { CompatibilityScore } from '../../components/matching/CompatibilityScore';
import { AllocationExplanationDrawer } from '../../components/allocation/AllocationExplanationDrawer';
import { OverrideModal } from '../../components/allocation/OverrideModal';
import { Eye, Edit3, Check, Pause, Download, Sliders, ShieldCheck } from 'lucide-react';

export const DraftAllocationPage = () => {
  const { allocations, approveAllocation, holdAllocation } = useApp();
  const { currentUser } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterValues, setFilterValues] = useState({
    hostel: 'All',
    status: 'All',
    category: 'All'
  });

  const [selectedAllocation, setSelectedAllocation] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [overrideTarget, setOverrideTarget] = useState(null);

  const handleRowClick = (alloc) => {
    setSelectedAllocation(alloc);
    setIsDrawerOpen(true);
  };

  const handleApprove = (alloc) => {
    approveAllocation(alloc.id, 'Approved by Warden without change.', currentUser.name);
    if (selectedAllocation?.id === alloc.id) {
      setSelectedAllocation({ ...selectedAllocation, status: 'Approved' });
    }
  };

  const handleHold = (alloc) => {
    const reason = window.prompt('Enter reason to hold allocation:', 'Further document verification required');
    if (reason) {
      holdAllocation(alloc.id, reason, currentUser.name);
      if (selectedAllocation?.id === alloc.id) {
        setSelectedAllocation({ ...selectedAllocation, status: 'Held', remarks: `Put on hold: ${reason}` });
      }
    }
  };

  const filteredAllocations = useMemo(() => {
    return allocations.filter(a => {
      if (filterValues.hostel !== 'All' && !a.hostelName.includes(filterValues.hostel)) return false;
      if (filterValues.status !== 'All' && a.status !== filterValues.status) return false;
      if (filterValues.category !== 'All' && a.category !== filterValues.category) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          a.studentName.toLowerCase().includes(q) ||
          a.regNo.toLowerCase().includes(q) ||
          a.hostelName.toLowerCase().includes(q) ||
          a.roomNumber.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [allocations, filterValues, searchQuery]);

  const columns = [
    {
      key: 'studentName',
      title: 'Student & Reg No',
      render: (_, a) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-brand-50 text-brand-700 font-bold flex items-center justify-center text-xs">
            {a.studentName[0]}
          </div>
          <div>
            <span className="font-bold text-slate-900 block">{a.studentName}</span>
            <span className="text-[11px] text-slate-500 font-mono">{a.regNo}</span>
          </div>
        </div>
      )
    },
    {
      key: 'eligibilityStatus',
      title: 'Eligibility',
      render: (_, a) => <StatusBadge status={a.eligibilityStatus} size="xs" />
    },
    {
      key: 'preferenceMatchScore',
      title: 'Pref Match',
      render: (_, a) => (
        <div>
          <span className="font-bold text-slate-900 block text-xs">{a.preferenceMatchScore || 92}%</span>
          <span className="text-[11px] text-slate-500">Choice #{a.preferenceRankFulfilled || 1}</span>
        </div>
      )
    },
    {
      key: 'compatibilityScore',
      title: 'Compatibility',
      render: (_, a) => <CompatibilityScore score={a.compatibilityScore || 88} size="sm" />
    },
    {
      key: 'hostelName',
      title: 'Assigned Hostel',
      render: (_, a) => (
        <div>
          <span className="font-bold text-slate-900 block text-xs">{a.hostelName}</span>
          <span className="text-[11px] text-slate-500">{a.blockName}</span>
        </div>
      )
    },
    {
      key: 'roomNumber',
      title: 'Room & Bed',
      render: (_, a) => (
        <div className="font-mono text-xs">
          <span className="font-bold text-slate-900 block">{a.roomNumber}</span>
          <span className="text-[11px] text-slate-500">{a.bedNumber} ({a.roomType})</span>
        </div>
      )
    },
    {
      key: 'status',
      title: 'Warden Status',
      render: (_, a) => <StatusBadge status={a.status} size="xs" />
    },
    {
      key: 'actions',
      title: 'Actions',
      align: 'right',
      render: (_, a) => (
        <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => handleRowClick(a)}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-brand-600"
            title="Explain Decision"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>

          {a.status !== 'Approved' && (
            <button
              onClick={() => handleApprove(a)}
              className="p-1.5 rounded-lg border border-emerald-200 text-emerald-700 hover:bg-emerald-50"
              title="Approve Allotment"
            >
              <Check className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            onClick={() => setOverrideTarget(a)}
            className="p-1.5 rounded-lg border border-indigo-200 text-indigo-700 hover:bg-indigo-50"
            title="Manual Override"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Draft Allocation Review Table"
        subtitle="Transparent algorithmic recommendation queue subject to authorized human sign-off"
        badge={<span className="text-xs font-bold px-2.5 py-1 rounded bg-brand-50 text-brand-700 border border-brand-200">{filteredAllocations.length} Allocations Listed</span>}
        breadcrumbs={['Allocation Engine', 'Draft Allocation']}
        actions={
          <button
            onClick={() => alert('Simulated CSV Export: Downloaded Draft Allocation Dataset.')}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Table</span>
          </button>
        }
      />

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search draft allocations by student, hostel, room, or reg no..."
        filters={[
          {
            key: 'hostel',
            label: 'Hostel',
            options: ['Ganga', 'Brahmaputra', 'Yamuna', 'Kaveri', 'Narmada', 'Saraswati', 'Godavari', 'Indus']
          },
          {
            key: 'status',
            label: 'Status',
            options: ['Suggested', 'Approved', 'Review Required', 'Modified', 'Held']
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
          setFilterValues({ hostel: 'All', status: 'All', category: 'All' });
        }}
        totalCount={filteredAllocations.length}
      />

      <DataTable
        columns={columns}
        data={filteredAllocations}
        onRowClick={handleRowClick}
        pageSize={10}
      />

      {/* Side Explanation Drawer */}
      <AllocationExplanationDrawer
        allocation={selectedAllocation}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onOpenOverride={(alloc) => {
          setIsDrawerOpen(false);
          setOverrideTarget(alloc);
        }}
        onApprove={handleApprove}
        onHold={handleHold}
      />

      {/* Override Modal */}
      {overrideTarget && (
        <OverrideModal
          allocation={overrideTarget}
          isOpen={Boolean(overrideTarget)}
          onClose={() => setOverrideTarget(null)}
          onComplete={(updated) => {
            setSelectedAllocation(updated);
          }}
        />
      )}
    </div>
  );
};
