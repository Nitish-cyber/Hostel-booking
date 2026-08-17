import React from 'react';
import * as LucideIcons from 'lucide-react';

export const EmptyState = ({
  iconName = 'Inbox',
  title = 'No records found',
  description = 'There are no active entries matching your specified institutional criteria.',
  actionText,
  onAction,
  className = ''
}) => {
  const IconComponent = LucideIcons[iconName] || LucideIcons.Inbox;

  return (
    <div className={`bg-white rounded-xl border border-dashed border-slate-300 p-12 text-center flex flex-col items-center justify-center max-w-xl mx-auto my-6 ${className}`}>
      <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mb-4">
        <IconComponent className="w-6 h-6" />
      </div>
      <h3 className="text-base font-semibold text-slate-900">{title}</h3>
      <p className="text-xs text-slate-500 mt-1 max-w-md leading-relaxed">{description}</p>
      {actionText && onAction && (
        <button
          onClick={onAction}
          className="mt-5 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-brand-600 rounded-lg hover:bg-brand-700 transition-colors shadow-sm"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};
