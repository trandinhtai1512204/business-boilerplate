'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import api from '@/lib/api';
import { AuditLog } from '@/types';

const ACTION_COLOR: Record<string, string> = {
  CREATE: 'bg-green-500/20 text-green-400',
  UPDATE: 'bg-yellow-500/20 text-yellow-400',
  DELETE: 'bg-red-500/20 text-red-400',
};

const TABLE_LABEL: Record<string, string> = {
  users:             '👥 Users',
  workflow_requests: '🔄 Workflow',
  organizations:     '🏢 Organization',
};

export default function AuditPage() {
  const [logs, setLogs]         = useState<AuditLog[]>([]);
  const [loading, setLoading]   = useState(true);
  const [tableFilter, setTableFilter] = useState('all');

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const url = tableFilter === 'all'
        ? '/audit'
        : `/audit?tableName=${tableFilter}`;
      const res = await api.get(url);
      setLogs(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLogs(); }, [tableFilter]);

  return (
    <DashboardLayout title="Audit Log">
      <div className="space-y-5">

        {/* Filter */}
        <div className="flex items-center justify-between">
          <p className="text-white/50 text-sm">{logs.length} hoạt động</p>
          <Select value={tableFilter} onValueChange={setTableFilter}>
            <SelectTrigger className="bg-white/5 border-white/10 text-white w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-gray-900 border-white/10">
              <SelectItem value="all" className="text-white">Tất cả</SelectItem>
              <SelectItem value="users" className="text-white">👥 Users</SelectItem>
              <SelectItem value="workflow_requests" className="text-white">🔄 Workflow</SelectItem>
              <SelectItem value="organizations" className="text-white">🏢 Organization</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* List */}
        <Card className="bg-white/5 border-white/10">
          <CardContent className="p-0">
            {loading ? (
              <div className="p-4 space-y-3">
                {Array(5).fill(0).map((_, i) => (
                  <Skeleton key={i} className="h-16 rounded-lg bg-white/5" />
                ))}
              </div>
            ) : logs.length === 0 ? (
              <div className="text-center py-16 text-white/30">
                <p className="text-4xl mb-3">📋</p>
                <p className="text-sm">Chưa có hoạt động nào</p>
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                {logs.map(log => (
                  <div key={log.id} className="flex items-start justify-between p-4 hover:bg-white/5 transition-all">

                    {/* Left */}
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <Avatar className="w-8 h-8 flex-shrink-0 mt-0.5">
                        <AvatarFallback className="bg-indigo-500/20 text-indigo-300 text-xs">
                          {log.user?.name?.charAt(0).toUpperCase() ?? '?'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-white text-sm font-medium">
                            {log.user?.name ?? 'System'}
                          </span>
                          <Badge className={ACTION_COLOR[log.action] ?? 'bg-gray-500/20 text-gray-400'}>
                            {log.action}
                          </Badge>
                          <span className="text-white/50 text-xs">
                            {TABLE_LABEL[log.tableName ?? ''] ?? log.tableName}
                          </span>
                        </div>
                        <p className="text-white/30 text-xs mt-1">
                          {log.user?.email}
                        </p>
                      </div>
                    </div>

                    {/* Right */}
                    <div className="text-right flex-shrink-0 ml-4">
                      <p className="text-white/30 text-xs">
                        {new Date(log.createdAt).toLocaleString('vi-VN')}
                      </p>
                      {log.recordId && (
                        <p className="text-white/20 text-xs mt-0.5 font-mono">
                          {log.recordId.slice(0, 8)}...
                        </p>
                      )}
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