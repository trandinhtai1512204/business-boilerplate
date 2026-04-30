'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useNotifications } from '@/hooks/useNotifications';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { NOTIFICATION_TYPE_LABEL } from '@/lib/constants';
import api from '@/lib/api';
import { toast } from 'sonner';

export default function NotificationsPage() {
  const { notifications, unreadCount, loading, markAllAsRead, refetch } = useNotifications();

  const handleMarkAsRead = async (id: string) => {
    await api.patch(`/notifications/${id}/read`);
    refetch();
  };

  const handleDelete = async (id: string) => {
    await api.delete(`/notifications/${id}`);
    toast.success('Đã xóa thông báo');
    refetch();
  };

  return (
    <DashboardLayout title="Thông báo">
      <div className="space-y-5 max-w-3xl">

        {/* Header */}
        <div className="flex items-center justify-between">
          <p className="text-white/50 text-sm">
            {unreadCount > 0 ? `${unreadCount} chưa đọc` : 'Tất cả đã đọc'}
          </p>
          {unreadCount > 0 && (
            <Button
              onClick={markAllAsRead}
              variant="ghost"
              className="text-indigo-400 hover:text-indigo-300 text-sm"
            >
              Đánh dấu tất cả đã đọc
            </Button>
          )}
        </div>

        {/* List */}
        <Card className="bg-white/5 border-white/10">
          <CardContent className="p-0">
            {loading ? (
              <div className="p-4 space-y-3">
                {Array(4).fill(0).map((_, i) => (
                  <Skeleton key={i} className="h-16 rounded-lg bg-white/5" />
                ))}
              </div>
            ) : notifications.length === 0 ? (
              <div className="text-center py-16 text-white/30">
                <p className="text-4xl mb-3">🔔</p>
                <p className="text-sm">Không có thông báo nào</p>
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                {notifications.map(noti => (
                  <div
                    key={noti.id}
                    className={`flex items-start justify-between p-4 hover:bg-white/5 transition-all ${
                      !noti.read ? 'bg-indigo-500/5' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3 flex-1">
                      {/* Unread dot */}
                      <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                        !noti.read ? 'bg-indigo-400' : 'bg-transparent'
                      }`} />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <p className="text-white text-sm font-medium">{noti.title}</p>
                          <span className="text-white/30 text-xs">
                            {NOTIFICATION_TYPE_LABEL[noti.type] ?? noti.type}
                          </span>
                        </div>
                        <p className="text-white/50 text-xs">{noti.message}</p>
                        <p className="text-white/30 text-xs mt-1">
                          {new Date(noti.createdAt).toLocaleString('vi-VN')}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 ml-4 flex-shrink-0">
                      {!noti.read && (
                        <Button
                          size="sm"
                          onClick={() => handleMarkAsRead(noti.id)}
                          className="bg-white/5 text-white/50 hover:bg-white/10 h-7 text-xs"
                        >
                          Đã đọc
                        </Button>
                      )}
                      <Button
                        size="sm"
                        onClick={() => handleDelete(noti.id)}
                        className="bg-red-500/10 text-red-400 hover:bg-red-500/20 h-7 text-xs"
                      >
                        Xóa
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}