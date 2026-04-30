'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/store/auth.store';
import { useSidebarStore } from '@/store/sidebar.store';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { cn } from '@/lib/utils';

export function DashboardLayout({ children, title = 'Dashboard' }: {
  children: React.ReactNode;
  title?: string;
}) {
  const { init } = useAuthStore();
  const { collapsed } = useSidebarStore();

  useEffect(() => { init(); }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-white flex">
      <Sidebar />
      <div className={cn(
        'flex-1 flex flex-col min-h-screen transition-all duration-300',
        collapsed ? 'ml-16' : 'ml-60'
      )}>
        <Header title={title} />
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}