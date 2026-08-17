import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { AppShell } from './components/layout/AppShell';

// Pages
import { LandingPage } from './pages/LandingPage';
import { DemoLogin } from './pages/DemoLogin';
import { Dashboard } from './pages/Dashboard';
import { PresentationModePage } from './pages/presentation/PresentationModePage';

// Student Portal
import { StudentDashboard } from './pages/student/StudentDashboard';
import { StudentApplicationPage } from './pages/student/StudentApplicationPage';
import { ApplicationStatusPage } from './pages/student/ApplicationStatusPage';
import { StudentAllocationPage } from './pages/student/StudentAllocationPage';

// Applications
import { ApplicationsListPage } from './pages/applications/ApplicationsListPage';
import { ApplicationDetailPage } from './pages/applications/ApplicationDetailPage';

// Inventory & Eligibility
import { EligibilityPage } from './pages/eligibility/EligibilityPage';
import { HostelInventoryPage } from './pages/inventory/HostelInventoryPage';
import { HostelDetailPage } from './pages/inventory/HostelDetailPage';
import { RoomsBedVisualizerPage } from './pages/inventory/RoomsBedVisualizerPage';

// Matching & Allocation
import { RoommateMatchingPage } from './pages/matching/RoommateMatchingPage';
import { AllocationCyclePage } from './pages/allocation/AllocationCyclePage';
import { DraftAllocationPage } from './pages/allocation/DraftAllocationPage';
import { WardenReviewPage } from './pages/allocation/WardenReviewPage';
import { ConflictDetectionPage } from './pages/allocation/ConflictDetectionPage';
import { PublicationCenterPage } from './pages/allocation/PublicationCenterPage';
import { WaitingListPage } from './pages/waitinglist/WaitingListPage';

// Governance & Analytics
import { ReportsHubPage } from './pages/reports/ReportsHubPage';
import { NotificationCenterPage } from './pages/notifications/NotificationCenterPage';
import { AuditTrailPage } from './pages/audit/AuditTrailPage';
import { ConfigurationPage } from './pages/configuration/ConfigurationPage';

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <Routes>
            {/* Standalone Landing and Login Pages */}
            <Route path="/landing" element={<LandingPage />} />
            <Route path="/login" element={<DemoLogin />} />

            {/* Core Application Inside AppShell */}
            <Route element={<AppShell />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/presentation" element={<PresentationModePage />} />

              {/* Student Portal */}
              <Route path="/student" element={<StudentDashboard />} />
              <Route path="/student/application" element={<StudentApplicationPage />} />
              <Route path="/student/application/status" element={<ApplicationStatusPage />} />
              <Route path="/student/allocation" element={<StudentAllocationPage />} />

              {/* Applications Registry */}
              <Route path="/applications" element={<ApplicationsListPage />} />
              <Route path="/applications/:id" element={<ApplicationDetailPage />} />

              {/* Eligibility & Inventory */}
              <Route path="/eligibility" element={<EligibilityPage />} />
              <Route path="/hostels" element={<HostelInventoryPage />} />
              <Route path="/hostels/:id" element={<HostelDetailPage />} />
              <Route path="/rooms" element={<RoomsBedVisualizerPage />} />

              {/* Roommate Matching & Allocation Engine */}
              <Route path="/roommates" element={<RoommateMatchingPage />} />
              <Route path="/roommates/matching" element={<RoommateMatchingPage />} />
              <Route path="/allocation" element={<AllocationCyclePage />} />
              <Route path="/allocation/cycle" element={<AllocationCyclePage />} />
              <Route path="/allocation/draft" element={<DraftAllocationPage />} />
              <Route path="/allocation/review" element={<WardenReviewPage />} />
              <Route path="/allocation/conflicts" element={<ConflictDetectionPage />} />
              <Route path="/allocation/published" element={<PublicationCenterPage />} />
              <Route path="/waiting-list" element={<WaitingListPage />} />

              {/* Reports, Notifications, Audit & Settings */}
              <Route path="/reports" element={<ReportsHubPage />} />
              <Route path="/reports/:tab" element={<ReportsHubPage />} />
              <Route path="/notifications" element={<NotificationCenterPage />} />
              <Route path="/audit" element={<AuditTrailPage />} />
              <Route path="/configuration" element={<ConfigurationPage />} />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
