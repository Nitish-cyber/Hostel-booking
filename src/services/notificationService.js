import { StorageService } from './storageService';

export const NotificationService = {
  getNotifications(role = null, userId = null) {
    const notifs = StorageService.get(StorageService.KEYS.NOTIFICATIONS) || [];
    if (!role && !userId) return notifs;
    return notifs.filter(n => {
      if (n.role === 'All') return true;
      if (role && n.role === role) return true;
      if (userId && n.targetUserId === userId) return true;
      return false;
    });
  },

  getAnnouncements() {
    return StorageService.get(StorageService.KEYS.ANNOUNCEMENTS) || [];
  },

  send(notification) {
    const notifs = StorageService.get(StorageService.KEYS.NOTIFICATIONS) || [];
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

    const newNotif = {
      id: `NOTIF-${Date.now().toString().slice(-4)}`,
      role: notification.role || 'All',
      targetUserId: notification.targetUserId || null,
      title: notification.title,
      message: notification.message,
      category: notification.category || 'System',
      timestamp: `${dateStr}, ${timeStr}`,
      isRead: false,
      link: notification.link || '/dashboard',
      severity: notification.severity || 'info'
    };

    notifs.unshift(newNotif);
    StorageService.set(StorageService.KEYS.NOTIFICATIONS, notifs);
    return newNotif;
  },

  markAsRead(id) {
    const notifs = StorageService.get(StorageService.KEYS.NOTIFICATIONS) || [];
    const updated = notifs.map(n => n.id === id ? { ...n, isRead: true } : n);
    StorageService.set(StorageService.KEYS.NOTIFICATIONS, updated);
  },

  markAllAsRead() {
    const notifs = StorageService.get(StorageService.KEYS.NOTIFICATIONS) || [];
    const updated = notifs.map(n => ({ ...n, isRead: true }));
    StorageService.set(StorageService.KEYS.NOTIFICATIONS, updated);
  }
};
