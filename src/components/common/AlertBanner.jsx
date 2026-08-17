import React from 'react';
import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

export const AlertBanner = ({
  type = 'info',
  title,
  message,
  children,
  onDismiss,
  className = ''
}) => {
  const configs = {
    info: {
      icon: Info,
      wrapper: 'bg-blue-50/80 border-blue-200 text-blue-900',
      iconColor: 'text-blue-600',
      titleColor: 'text-blue-900',
      bodyColor: 'text-blue-800'
    },
    success: {
      icon: CheckCircle2,
      wrapper: 'bg-emerald-50/80 border-emerald-200 text-emerald-900',
      iconColor: 'text-emerald-600',
      titleColor: 'text-emerald-900',
      bodyColor: 'text-emerald-800'
    },
    warning: {
      icon: AlertTriangle,
      wrapper: 'bg-amber-50/80 border-amber-200 text-amber-900',
      iconColor: 'text-amber-600',
      titleColor: 'text-amber-900',
      bodyColor: 'text-amber-800'
    },
    danger: {
      icon: AlertCircle,
      wrapper: 'bg-rose-50/80 border-rose-200 text-rose-900',
      iconColor: 'text-rose-600',
      titleColor: 'text-rose-900',
      bodyColor: 'text-rose-800'
    }
  };

  const current = configs[type] || configs.info;
  const IconComponent = current.icon;

  return (
    <div className={`border rounded-xl p-4 shadow-xs flex items-start gap-3.5 ${current.wrapper} ${className}`}>
      <IconComponent className={`w-5 h-5 flex-shrink-0 mt-0.5 ${current.iconColor}`} />
      <div className="flex-1 text-xs">
        {title && <h4 className={`font-bold text-sm mb-0.5 ${current.titleColor}`}>{title}</h4>}
        {message && <p className={`leading-relaxed ${current.bodyColor}`}>{message}</p>}
        {children && <div className="mt-2">{children}</div>}
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-slate-400 hover:text-slate-700 p-1 rounded-md transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
