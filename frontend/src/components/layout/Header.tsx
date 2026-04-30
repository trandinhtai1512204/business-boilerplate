'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useNotifications } from '@/hooks/useNotifications';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { NOTIFICATION_TYPE_LABEL } from '@/lib/constants';
import api from '@/lib/api';

export function Header({ title }: { title: string }) {
  const { user } = useAuth();
  const { notifications, unreadCount, refetch, markAllAsRead } = useNotifications();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Đóng dropdown khi click ra ngoài
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleMarkAsRead = async (id: string) => {
    await api.patch(`/notifications/${id}/read`);
    refetch();
  };

  const handleDelete = async (id: string) => {
    await api.delete(`/notifications/${id}`);
    refetch();
  };

  return (
    <header className="h-14 border-b border-white/10 bg-gray-950/80 backdrop-blur-sm flex items-center justify-between px-6 sticky top-0 z-30">

      {/* Title */}
      <h1 className="text-white font-semibold text-base">{title}</h1>

      {/* Right */}
      <div className="flex items-center gap-3">

        {/* Notification bell + dropdown */}
        <div className="relative" ref={ref}>
          <button
            onClick={() => setOpen(!open)}
            className="relative w-9 h-9 flex items-center justify-center rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all"
          >
            <span className="text-lg">🔔</span>
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-indigo-500 rounded-full text-[10px] text-white flex items-center justify-center font-medium">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 top-11 w-80 bg-gray-900 border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50">

              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                <span className="text-white font-medium text-sm">Thông báo</span>
                {unreadCount > 0 && (
                  <button
                    onClick={() => { markAllAsRead(); }}
                    className="text-indigo-400 hover:text-indigo-300 text-xs transition-colors"
                  >
                    Đọc tất cả
                  </button>
                )}
              </div>

              {/* List */}
              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="text-center py-8 text-white/30">
                    <p className="text-2xl mb-2">🔔</p>
                    <p className="text-xs">Không có thông báo</p>
                  </div>
                ) : (
                  notifications.slice(0, 10).map(noti => (
                    <div
                      key={noti.id}
                      className={`flex items-start gap-3 px-4 py-3 hover:bg-white/5 transition-all border-b border-white/5 ${
                        !noti.read ? 'bg-indigo-500/5' : ''
                      }`}
                    >
                      {/* Unread dot */}
                      <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                        !noti.read ? 'bg-indigo-400' : 'bg-transparent'
                      }`} />

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-xs font-medium leading-snug">{noti.title}</p>
                        <p className="text-white/40 text-xs mt-0.5 leading-snug truncate">{noti.message}</p>
                        <p className="text-white/25 text-xs mt-1">
                          {new Date(noti.createdAt).toLocaleString('vi-VN')}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col gap-1 flex-shrink-0">
                        {!noti.read && (
                          <button
                            onClick={() => handleMarkAsRead(noti.id)}
                            className="text-indigo-400 hover:text-indigo-300 text-xs transition-colors"
                          >
                            ✓
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(noti.id)}
                          className="text-red-400/50 hover:text-red-400 text-xs transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              {notifications.length > 0 && (
                <div className="px-4 py-2.5 border-t border-white/10 text-center">
                  <span className="text-white/30 text-xs">
                    {notifications.length} thông báo
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Avatar */}
        <Avatar className="w-8 h-8">
          <AvatarFallback className="bg-indigo-500/30 text-indigo-300 text-sm font-medium">
            {user?.name?.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}