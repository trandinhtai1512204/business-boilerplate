import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Notification } from '@/types';

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount]     = useState(0);
  const [loading, setLoading]             = useState(true);

  const fetchNotifications = async () => {
    try {
      const [notiRes, countRes] = await Promise.all([
        api.get('/notifications'),
        api.get('/notifications/unread-count'),
      ]);
      setNotifications(notiRes.data);
      setUnreadCount(countRes.data.count);
    } finally {
      setLoading(false);
    }
  };

  const markAllAsRead = async () => {
    await api.patch('/notifications/read-all');
    setUnreadCount(0);
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  useEffect(() => { fetchNotifications(); }, []);

  return { notifications, unreadCount, loading, markAllAsRead, refetch: fetchNotifications };
}