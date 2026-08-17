import React from 'react';
import * as LucideIcons from 'lucide-react';

export const KpiCard = ({
  title,
  value,
  subtitle,
  iconName = 'Layers',
  trend,
  trendPositive = true,
  badgeText,
  badgeType = 'default',
  accentColor = 'brand',
  onClick,
  className = ''
}) => {
  const IconComponent = LucideIcons[iconName] || LucideIcons.Layers;

  const accentStyles = {
    brand: 'border-l-brand-600 text-brand-600 bg-brand-50',
    emerald: 'border-l-emerald-600 text-emerald-600 bg-emerald-50',
    amber: 'border-l-amber-600 text-amber-600 bg-amber-50',
    rose: 'border-l-rose-600 text-rose-600 bg-rose-50',
    indigo: 'border-l-indigo-600 text-indigo-600 bg-indigo-50',
    slate: 'border-l-slate-600 text-slate-700 bg-slate-100'
  };

  const badgeStyles = {
    default: 'bg-slate-100 text-slate-700',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    warning: 'bg-amber-50 text-amber-800 border-amber-200',
    danger: 'bg-rose-50 text-rose-700 border-rose-200'
  };

  return (
    <div
      onClick={onClick}
      className={`relative bg-white rounded-xl border border-slate-200 p-5 shadow-card transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:shadow-card-hover hover:border-slate-300' : ''
      } ${className}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl lg:text-3xl font-bold tracking-tight text-slate-900 font-sans">
              {value}
            </span>
            {badgeText && (
              <span className={`text-xs px-2 py-0.5 rounded-md font-medium border ${badgeStyles[badgeType] || badgeStyles.default}`}>
                {badgeText}
              </span>
            )}
          </div>
          {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
        </div>

        <div className={`p-2.5 rounded-lg ${accentStyles[accentColor] || accentStyles.brand}`}>
          <IconComponent className="w-5 h-5" />
        </div>
      </div>

      {trend && (
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs">
          <span className={trendPositive ? 'text-emerald-600 font-medium' : 'text-rose-600 font-medium'}>
            {trendPositive ? '↑' : '↓'} {trend}
          </span>
          <span className="text-slate-400">vs target cycle</span>
        </div>
      )}
    </div>
  );
};
