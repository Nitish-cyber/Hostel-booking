import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { DataTable } from '../../components/common/DataTable';
import { FilterBar } from '../../components/common/FilterBar';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Tabs } from '../../components/common/Tabs';
import { User, Eye, CheckCircle2, XCircle, Clock, ShieldCheck, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ApplicationsListPage = () => {
  const { students } = useApp();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterValues, setFilterValues] = useState({
    programme: 'All',
    category: 'All',
    gender: 'All'
  });

  const tabCounts = useMemo(() => {
    return {
      All: students.length,
      'Under Verification': students.filter(s => s.applicationStatus === 'Under Verification' || s.eligibilityStatus === 'Pending Verification').length,
      Eligible: students.filter(s => s.eligibilityStatus === 'Eligible').length,
      Ineligible: students.filter(s => s.eligibilityStatus === 'Ineligible').length,
      'Under Warden Review': students.filter(s => s.applicationStatus === 'Under Warden Review' || s.applicationStatus === 'Draft Allocated').length,
      Approved: students.filter(s => s.applicationStatus === 'Approved' || s.applicationStatus === 'Published').length,
      'Waiting List': students.filter(s => s.applicationStatus === 'Waiting List').length
    };
  }, [students]);

  const tabs = [
    { id: 'All', label: 'All Applications', count: tabCounts.All },
    { id: 'Eligible', label: 'Eligible', count: tabCounts.Eligible },
    { id: 'Under Warden Review', label: 'Under Warden Review', count: tabCounts['Under Warden Review'] },
    { id: 'Approved', label: 'Approved / Allocated', count: tabCounts.Approved },
    { id: 'Waiting List', label: 'Waiting List', count: tabCounts['Waiting List'] },
    { id: 'Under Verification', label: 'Pending Verification', count: tabCounts['Under Verification'] },
    { id: 'Ineligible', label: 'Ineligible', count: tabCounts.Ineligible }
  ];

  const filteredStudents = useMemo(() => {
    return students.filter(s => {
      // Tab filter
      if (activeTab === 'Eligible' && s.eligibilityStatus !== 'Eligible') return false;
      if (activeTab === 'Ineligible' && s.eligibilityStatus !== 'Ineligible') return false;
      if (activeTab === 'Under Verification' && s.applicationStatus !== 'Under Verification' && s.eligibilityStatus !== 'Pending Verification') return false;
      if (activeTab === 'Under Warden Review' && s.applicationStatus !== 'Under Warden Review' && s.applicationStatus !== 'Draft Allocated') return false;
      if (activeTab === 'Approved' && s.applicationStatus !== 'Approved' && s.applicationStatus !== 'Published') return false;
      if (activeTab === 'Waiting List' && s.applicationStatus !== 'Waiting List') return false;

      // Dropdown filters
      if (filterValues.programme !== 'All' && !s.programme.includes(filterValues.programme)) return false;
      if (filterValues.category !== 'All' && s.category !== filterValues.category) return false;
      if (filterValues.gender !== 'All' && s.gender !== filterValues.gender) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          s.name.toLowerCase().includes(q) ||
          s.regNo.toLowerCase().includes(q) ||
          s.programme.toLowerCase().includes(q) ||
          (s.allocatedHostelName && s.allocatedHostelName.toLowerCase().includes(q))
        );
      }

      return true;
    });
  }, [students, activeTab, filterValues, searchQuery]);

  const columns = [
    {
      key: 'name',
      title: 'Applicant Student',
      render: (_, s) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-brand-50 text-brand-700 font-bold flex items-center justify-center text-xs">
            {s.name[0]}
          </div>
          <div>
            <span className="font-bold text-slate-900 block">{s.name}</span>
            <span className="text-[11px] text-slate-500 font-mono">{s.regNo}</span>
          </div>
        </div>
      )
    },
    {
      key: 'programme',
      title: 'Programme & Year',
      render: (_, s) => (
        <div>
          <span className="font-medium text-slate-800 block text-xs">{s.programme}</span>
          <span className="text-[11px] text-slate-500">Semester {s.semester} • {s.category}</span>
        </div>
      )
    },
    {
      key: 'distanceKm',
      title: 'Distance / Hometown',
      render: (_, s) => (
        <div>
          <span className="font-semibold text-slate-800 block text-xs">{s.distanceKm} km</span>
          <span className="text-[11px] text-slate-500">{s.homeCity}</span>
        </div>
      )
    },
    {
      key: 'eligibilityStatus',
      title: 'Eligibility',
      render: (_, s) => <StatusBadge status={s.eligibilityStatus} size="xs" />
    },
    {
      key: 'applicationStatus',
      title: 'Lifecycle Status',
      render: (_, s) => <StatusBadge status={s.applicationStatus} size="xs" />
    },
    {
      key: 'allocatedHostelName',
      title: 'Allotment',
      render: (_, s) => (
        s.allocatedHostelName ? (
          <div>
            <span className="font-bold text-slate-900 block text-xs">{s.allocatedHostelName.split(' ')[0]}</span>
            <span className="text-[11px] text-slate-600 font-mono">{s.allocatedRoom} ({s.allocatedBed})</span>
          </div>
        ) : (
          <span className="text-slate-400 italic text-[11px]">{s.waitingReason ? 'Waitlisted' : 'Unallocated'}</span>
        )
      )
    },
    {
      key: 'actions',
      title: 'Action',
      align: 'right',
      render: (_, s) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/applications/${s.id}`);
          }}
          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-brand-600 transition-colors inline-flex items-center gap-1 text-xs font-semibold"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Review</span>
        </button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Hostel Applications Registry"
        subtitle="Comprehensive verification and lifecycle management for student hostel applications"
        breadcrumbs={['Administration', 'Applications']}
        actions={
          <button
            onClick={() => alert('Simulated CSV Export: Downloaded student applications registry.')}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        }
      />

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search applicant by name, roll number, or programme..."
        filters={[
          {
            key: 'programme',
            label: 'Programme',
            options: ['B.Tech', 'M.Tech', 'MBA', 'Ph.D']
          },
          {
            key: 'category',
            label: 'Category',
            options: ['General', 'OBC-NCL', 'SC', 'ST', 'EWS']
          },
          {
            key: 'gender',
            label: 'Gender',
            options: ['Male', 'Female']
          }
        ]}
        activeFilterValues={filterValues}
        onFilterChange={(key, val) => setFilterValues({ ...filterValues, [key]: val })}
        onResetFilters={() => {
          setSearchQuery('');
          setFilterValues({ programme: 'All', category: 'All', gender: 'All' });
        }}
        totalCount={filteredStudents.length}
      />

      <DataTable
        columns={columns}
        data={filteredStudents}
        onRowClick={(s) => navigate(`/applications/${s.id}`)}
        pageSize={12}
      />
    </div>
  );
};
