'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ROUTES } from '@/lib/constants';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import { useSidebarStore } from '@/store/sidebar.store';

const NAV_ITEMS = [
  { label: 'Dashboard', href: ROUTES.DASHBOARD, icon: '📊', roles: ['admin', 'manager', 'member'] },
  { label: 'Workflow',  href: ROUTES.WORKFLOW,  icon: '🔄', roles: ['admin', 'manager', 'member'] },
  { label: 'Nhân viên', href: ROUTES.USERS,     icon: '👥', roles: ['admin'] },
  { label: 'Audit Log', href: ROUTES.AUDIT,     icon: '📋', roles: ['admin'] },
  { label: 'Cài đặt',  href: ROUTES.SETTINGS,  icon: '⚙️', roles: ['admin', 'manager', 'member'] },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, handleLogout } = useAuth();
  const { collapsed, toggle } = useSidebarStore();

  const filteredNav = NAV_ITEMS.filter(item =>
    item.roles.includes(user?.role ?? 'member')
  );

  return (
    <aside className={cn(
      'fixed left-0 top-0 h-screen bg-gray-950 border-r border-white/10 flex flex-col z-40 transition-all duration-300',
      collapsed ? 'w-16' : 'w-60'
    )}>

      {/* Logo + Toggle */}
      <div className="px-3 py-4 border-b border-white/10 flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm font-bold">B</span>
            </div>
            <div className="min-w-0">
              <p className="text-white font-semibold text-sm leading-none truncate">Business App</p>
              <p className="text-white/40 text-xs mt-0.5 truncate">{user?.organization?.name}</p>
            </div>
          </div>
        )}

        {collapsed && (
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto">
            <span className="text-white text-sm font-bold">B</span>
          </div>
        )}

        {/* Toggle button */}
        <button
          onClick={toggle} 
          className={cn(
            'w-6 h-6 flex items-center justify-center rounded-md text-white/30 hover:text-white hover:bg-white/5 transition-all flex-shrink-0',
            collapsed && 'mx-auto mt-2'
          )}
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {filteredNav.map(item => {
          const isActive = pathname === item.href ||
            (item.href !== ROUTES.DASHBOARD && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={cn(
                'flex items-center gap-3 px-2 py-2.5 rounded-lg text-sm transition-all duration-150',
                collapsed ? 'justify-center' : '',
                isActive
                  ? 'bg-indigo-500/20 text-indigo-300 font-medium'
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              )}
            >
              <span className="text-base flex-shrink-0">{item.icon}</span>
              {!collapsed && (
                <>
                  <span className="flex-1">{item.label}</span>
                  {isActive && (
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  )}
                </>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User + Logout */}
      <div className="px-2 py-3 border-t border-white/10">
        {!collapsed && (
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg mb-1">
            <div className="w-8 h-8 rounded-full bg-indigo-500/30 flex items-center justify-center flex-shrink-0">
              <span className="text-indigo-300 text-sm font-medium">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-medium truncate">{user?.name}</p>
              <p className="text-white/40 text-xs truncate capitalize">{user?.role}</p>
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          title={collapsed ? 'Đăng xuất' : undefined}
          className={cn(
            'w-full flex items-center gap-3 px-2 py-2.5 rounded-lg text-sm text-white/50 hover:text-red-400 hover:bg-red-500/10 transition-all duration-150',
            collapsed && 'justify-center'
          )}
        >
          <span>🚪</span>
          {!collapsed && 'Đăng xuất'}
        </button>
      </div>
    </aside>
  );
}