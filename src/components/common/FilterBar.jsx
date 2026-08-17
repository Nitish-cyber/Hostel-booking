import React from 'react';
import { Search, X, Filter } from 'lucide-react';

export const FilterBar = ({
  searchQuery = '',
  onSearchChange,
  searchPlaceholder = 'Search by name, registration number, or hostel...',
  filters = [],
  onFilterChange,
  activeFilterValues = {},
  onResetFilters,
  totalCount,
  actions
}) => {
  const hasActiveFilters = 
    searchQuery.trim().length > 0 || 
    Object.values(activeFilterValues).some(v => v && v !== 'All');

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-card mb-5 space-y-3">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search Bar */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full pl-10 pr-10 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange && onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Optional Actions (e.g. Export, Add, Batch Action) */}
        {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
      </div>

      {/* Filter Selectors */}
      {filters.length > 0 && (
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 flex-wrap gap-2 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 font-semibold text-slate-500 uppercase tracking-wider text-[11px]">
              <Filter className="w-3 h-3" /> Filters:
            </span>

            {filters.map((filter) => (
              <div key={filter.key} className="flex items-center">
                <select
                  value={activeFilterValues[filter.key] || 'All'}
                  onChange={(e) => onFilterChange && onFilterChange(filter.key, e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1 text-xs text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-brand-500"
                >
                  <option value="All">{filter.label}: All</option>
                  {filter.options.map((opt) => (
                    <option key={opt.value || opt} value={opt.value || opt}>
                      {opt.label || opt}
                    </option>
                  ))}
                </select>
              </div>
            ))}

            {hasActiveFilters && onResetFilters && (
              <button
                onClick={onResetFilters}
                className="text-brand-600 hover:text-brand-800 font-medium underline px-1.5 py-0.5"
              >
                Reset filters
              </button>
            )}
          </div>

          {totalCount !== undefined && (
            <div className="text-slate-500 font-medium">
              Showing <span className="font-semibold text-slate-900">{totalCount}</span> entries
            </div>
          )}
        </div>
      )}
    </div>
  );
};
