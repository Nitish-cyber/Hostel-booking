import React from 'react';
import { Drawer } from '../common/Drawer';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Bell, Check, ExternalLink, ShieldCheck, FileText, AlertTriangle, Building2, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const NotificationDrawer = ({ isOpen, onClose }) => {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead } = useApp();
  const { currentRole } = useAuth();
  const navigate = useNavigate();

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Allocation': return CheckCircle2;
      case 'Eligibility': return ShieldCheck;
      case 'Inventory': return Building2;
      case 'Review': return AlertTriangle;
      default: return Bell;
    }
  };

  const getSeverityStyle = (severity) => {
    switch (severity) {
      case 'warning': return 'border-l-amber-500 bg-amber-50/40';
      case 'success': return 'border-l-emerald-500 bg-emerald-50/40';
      case 'danger': return 'border-l-rose-500 bg-rose-50/40';
      default: return 'border-l-brand-500 bg-blue-50/30';
    }
  };

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Notification Center"
      subtitle={`Live Institutional Alerts for ${currentRole}`}
      footer={
        <div className="w-full flex items-center justify-between">
          <button
            onClick={markAllNotificationsAsRead}
            className="text-xs text-brand-600 hover:text-brand-800 font-semibold flex items-center gap-1"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Mark all as read</span>
          </button>
          <button
            onClick={() => {
              onClose();
              navigate('/notifications');
            }}
            className="text-xs font-semibold px-3 py-1.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800"
          >
            View Full Center
          </button>
        </div>
      }
    >
      <div className="space-y-3">
        {notifications.length === 0 ? (
          <p className="text-center text-xs text-slate-400 py-10">No notifications at this time.</p>
        ) : (
          notifications.map((n) => {
            const Icon = getCategoryIcon(n.category);
            return (
              <div
                key={n.id}
                onClick={() => {
                  markNotificationAsRead(n.id);
                  if (n.link) {
                    onClose();
                    navigate(n.link);
                  }
                }}
                className={`p-3.5 rounded-xl border border-slate-200 border-l-4 text-xs cursor-pointer transition-all hover:shadow-card-hover ${getSeverityStyle(
                  n.severity
                )} ${!n.isRead ? 'ring-1 ring-brand-500/20' : 'opacity-80'}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-slate-700 flex-shrink-0" />
                    <h4 className="font-bold text-slate-900">{n.title}</h4>
                  </div>
                  {!n.isRead && (
                    <span className="w-2 h-2 rounded-full bg-brand-600 flex-shrink-0" />
                  )}
                </div>

                <p className="text-slate-600 mt-1 leading-relaxed">{n.message}</p>

                <div className="mt-2 pt-2 border-t border-slate-200/50 flex items-center justify-between text-[10px] text-slate-400">
                  <span>{n.category}</span>
                  <span>{n.timestamp}</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </Drawer>
  );
};
