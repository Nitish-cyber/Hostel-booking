import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { RoleBanner } from './RoleBanner';
import { NotificationDrawer } from './NotificationDrawer';

export const AppShell = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Sticky Role Switcher & Environment Indicator */}
      <RoleBanner />

      <div className="flex-1 flex min-h-0">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 lg:pl-72">
          <Topbar
            onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
            onOpenNotifications={() => setNotificationsOpen(true)}
          />

          <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
            <Outlet />
          </main>

          {/* Institutional Portal Footer */}
          <footer className="bg-white border-t border-slate-200 px-6 py-4 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-700">Smart Hostel Allocation & Roommate Matching System</span>
              <span className="text-slate-300">•</span>
              <span>Project P03</span>
            </div>
            <p className="text-slate-400 text-[11px]">
              Institutional Decision Support & Human Review Architecture • Academic Year 2026–27
            </p>
          </footer>
        </div>
      </div>

      {/* Global Notification Drawer */}
      <NotificationDrawer
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />
    </div>
  );
};
