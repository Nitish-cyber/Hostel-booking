import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { StorageService } from '../services/storageService';
import { HostelService } from '../services/hostelService';
import { StudentService } from '../services/studentService';
import { AllocationService } from '../services/allocationService';
import { EligibilityService } from '../services/eligibilityService';
import { CompatibilityService } from '../services/compatibilityService';
import { WaitingListService } from '../services/waitingListService';
import { AuditService } from '../services/auditService';
import { NotificationService } from '../services/notificationService';
import { ReportService } from '../services/reportService';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Initialize storage once on mount
  useEffect(() => {
    StorageService.init();
  }, []);

  const [hostels, setHostels] = useState([]);
  const [students, setStudents] = useState([]);
  const [allocations, setAllocations] = useState([]);
  const [waitingList, setWaitingList] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [systemConfig, setSystemConfig] = useState({});
  const [rules, setRules] = useState([]);
  const [metrics, setMetrics] = useState({});
  const [matchPairs, setMatchPairs] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAllData = useCallback(() => {
    try {
      StorageService.init();
      setHostels(HostelService.getHostels());
      setStudents(StudentService.getStudents());
      setAllocations(AllocationService.getAllocations());
      setWaitingList(WaitingListService.getWaitingList());
      setNotifications(NotificationService.getNotifications());
      setAnnouncements(NotificationService.getAnnouncements());
      setAuditLogs(AuditService.getLogs());
      setSystemConfig(StorageService.get(StorageService.KEYS.SYSTEM_CONFIG) || {});
      setRules(EligibilityService.getRules());
      setMatchPairs(CompatibilityService.getMatchPairs());
      setMetrics(ReportService.getInstitutionalMetrics());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllData();

    // Listen to custom window storage update event for reactive synchronized updates across components
    const handleStorageUpdate = () => {
      loadAllData();
    };
    window.addEventListener('app-storage-update', handleStorageUpdate);
    return () => window.removeEventListener('app-storage-update', handleStorageUpdate);
  }, [loadAllData]);

  // Operations
  const approveAllocation = (id, remarks, wardenName) => {
    const res = AllocationService.approveAllocation(id, remarks, wardenName);
    loadAllData();
    return res;
  };

  const overrideAllocation = (params) => {
    const res = AllocationService.overrideAllocation(params);
    loadAllData();
    return res;
  };

  const holdAllocation = (id, reason, wardenName) => {
    const res = AllocationService.holdAllocation(id, reason, wardenName);
    loadAllData();
    return res;
  };

  const publishFinalAllocations = (publishedBy) => {
    const res = AllocationService.publishFinalAllocations(publishedBy);
    loadAllData();
    return res;
  };

  const generateDraftAllocations = () => {
    const res = AllocationService.generateDraftAllocations();
    loadAllData();
    return res;
  };

  const submitStudentApplication = (studentId, appData) => {
    const res = StudentService.submitApplication(studentId, appData);
    loadAllData();
    return res;
  };

  const resetAllData = () => {
    StorageService.resetToDefault();
    loadAllData();
  };

  const markNotificationAsRead = (id) => {
    NotificationService.markAsRead(id);
    loadAllData();
  };

  const markAllNotificationsAsRead = () => {
    NotificationService.markAllAsRead();
    loadAllData();
  };

  const acknowledgeAllocation = (studentId) => {
    const res = StudentService.acknowledgeAllocation(studentId);
    loadAllData();
    return res;
  };

  return (
    <AppContext.Provider
      value={{
        hostels,
        students,
        allocations,
        waitingList,
        notifications,
        announcements,
        auditLogs,
        systemConfig,
        rules,
        metrics,
        matchPairs,
        loading,
        refreshData: loadAllData,
        resetAllData,
        approveAllocation,
        overrideAllocation,
        holdAllocation,
        publishFinalAllocations,
        generateDraftAllocations,
        submitStudentApplication,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        acknowledgeAllocation
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
