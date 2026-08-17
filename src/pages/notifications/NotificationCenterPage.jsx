import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { Tabs } from '../../components/common/Tabs';
import { StatusBadge } from '../../components/common/StatusBadge';
import {
  Bell,
  Check,
  Megaphone,
  CheckCircle2,
  AlertTriangle,
  Building2,
  ShieldCheck,
  Calendar,
  ExternalLink,
  Plus
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const NotificationCenterPage = () => {
  const { notifications, announcements, markNotificationAsRead, markAllNotificationsAsRead } = useApp();
  const { currentRole } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('Alerts');

  const tabs = [
    { id: 'Alerts', label: 'Institutional Alerts', count: notifications.length },
    { id: 'Announcements', label: 'Campus Hostel Notices', count: announcements.length }
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <SectionHeader
        title="Notification & Announcement Center"
        subtitle={`Live institutional alerts, cycle broadcasts, and administrative notices for ${currentRole}`}
        breadcrumbs={['Communication', 'Notifications']}
        actions={
          activeTab === 'Alerts' ? (
            <button
              onClick={markAllNotificationsAsRead}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center gap-1.5 transition-colors"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Mark All as Read</span>
            </button>
          ) : null
        }
      />

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab: Alerts */}
      {activeTab === 'Alerts' && (
        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => {
                markNotificationAsRead(n.id);
                if (n.link) navigate(n.link);
              }}
              className={`p-4 rounded-xl border bg-white shadow-card hover:shadow-card-hover transition-all cursor-pointer flex items-start justify-between gap-4 text-xs ${
                !n.isRead ? 'border-brand-300 ring-1 ring-brand-400/20' : 'border-slate-200 opacity-80'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2.5 rounded-xl flex-shrink-0 ${
                  n.severity === 'warning'
                    ? 'bg-amber-50 text-amber-600 border border-amber-200'
                    : n.severity === 'success'
                    ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                    : 'bg-brand-50 text-brand-600 border border-brand-200'
                }`}>
                  <Bell className="w-5 h-5" />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-bold text-slate-900 text-sm">{n.title}</h4>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 font-bold text-slate-600 uppercase">
                      {n.category}
                    </span>
                    {!n.isRead && (
                      <span className="px-2 py-0.5 rounded-full bg-brand-600 text-white font-bold text-[10px]">
                        New
                      </span>
                    )}
                  </div>

                  <p className="text-slate-600 leading-relaxed max-w-2xl">{n.message}</p>
                  <span className="text-[11px] text-slate-400 font-mono block pt-1">{n.timestamp}</span>
                </div>
              </div>

              {n.link && (
                <div className="flex-shrink-0 self-center">
                  <span className="text-xs font-bold text-brand-600 hover:text-brand-800 flex items-center gap-1">
                    <span>Open</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Tab: Announcements */}
      {activeTab === 'Announcements' && (
        <div className="space-y-4">
          {announcements.map((ann) => (
            <div key={ann.id} className="p-5 rounded-xl border border-slate-200 bg-white shadow-card space-y-2 text-xs">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Megaphone className="w-4 h-4 text-brand-600 flex-shrink-0" />
                  <h4 className="font-bold text-slate-900 text-sm">{ann.title}</h4>
                </div>
                <span className="px-2 py-0.5 rounded bg-brand-50 text-brand-700 font-bold text-[10px]">
                  {ann.tag}
                </span>
              </div>

              <p className="text-slate-600 leading-relaxed">{ann.content}</p>

              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <span>Issued by: <strong className="text-slate-700">{ann.author}</strong></span>
                <span className="font-mono">{ann.date}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
