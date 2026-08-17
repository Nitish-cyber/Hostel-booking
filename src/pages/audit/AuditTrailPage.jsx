import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { AuditTimeline } from '../../components/audit/AuditTimeline';
import { FilterBar } from '../../components/common/FilterBar';
import { FileSpreadsheet, Download, ShieldCheck, Filter } from 'lucide-react';

export const AuditTrailPage = () => {
  const { auditLogs } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterValues, setFilterValues] = useState({
    category: 'All',
    role: 'All'
  });

  const filteredLogs = useMemo(() => {
    return auditLogs.filter(log => {
      if (filterValues.category !== 'All' && log.category !== filterValues.category) return false;
      if (filterValues.role !== 'All' && !log.role.includes(filterValues.role)) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          log.user.toLowerCase().includes(q) ||
          log.action.toLowerCase().includes(q) ||
          log.studentName.toLowerCase().includes(q) ||
          log.reason.toLowerCase().includes(q) ||
          log.hostel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [auditLogs, filterValues, searchQuery]);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Institutional Audit Trail & Governance Log"
        subtitle="Immutable transaction ledger recording every allocation generation, approval, warden override, and policy modification"
        badge={<span className="text-xs font-bold px-2.5 py-1 rounded bg-slate-100 text-slate-800 border border-slate-300">{auditLogs.length} Events Recorded</span>}
        breadcrumbs={['Governance', 'Audit Trail']}
        actions={
          <button
            onClick={() => alert('Simulated CSV Export: Downloaded immutable institutional audit ledger.')}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Audit Trail</span>
          </button>
        }
      />

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search audit events by user, action, student, or reason..."
        filters={[
          {
            key: 'category',
            label: 'Event Category',
            options: ['Approval', 'Override', 'Engine', 'Eligibility', 'Policy', 'Publication']
          },
          {
            key: 'role',
            label: 'User Role',
            options: ['Warden', 'Chief Warden', 'System Engine', 'Hostel Administrator', 'Dean']
          }
        ]}
        activeFilterValues={filterValues}
        onFilterChange={(k, v) => setFilterValues({ ...filterValues, [k]: v })}
        onResetFilters={() => {
          setSearchQuery('');
          setFilterValues({ category: 'All', role: 'All' });
        }}
        totalCount={filteredLogs.length}
      />

      <AuditTimeline logs={filteredLogs} />
    </div>
  );
};
