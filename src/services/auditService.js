import { StorageService } from './storageService';

export const AuditService = {
  getLogs() {
    return StorageService.get(StorageService.KEYS.AUDIT_LOGS) || [];
  },

  log(entry) {
    const logs = this.getLogs();
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

    const newLog = {
      id: `AUD-${Date.now().toString().slice(-5)}`,
      timestamp: `${dateStr}, ${timeStr}`,
      date: dateStr,
      time: timeStr,
      user: entry.user || 'System',
      role: entry.role || 'Administrator',
      action: entry.action || 'Record Modified',
      studentId: entry.studentId || '-',
      studentName: entry.studentName || '-',
      hostel: entry.hostel || 'General',
      previousValue: entry.previousValue || '-',
      newValue: entry.newValue || '-',
      reason: entry.reason || 'Routine administrative action',
      status: entry.status || 'Confirmed',
      category: entry.category || 'General'
    };

    logs.unshift(newLog);
    StorageService.set(StorageService.KEYS.AUDIT_LOGS, logs);
    return newLog;
  }
};
