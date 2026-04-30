'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAuth } from '@/hooks/useAuth';
import { useWorkflow } from '@/hooks/useWorkflow';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { WORKFLOW_STATUS_COLOR, WORKFLOW_STATUS_LABEL, ROUTES } from '@/lib/constants';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, isAdmin, canApprove } = useAuth();
  const { requests, loading } = useWorkflow();

  const pending   = requests.filter(r => r.status === 'pending').length;
  const approved  = requests.filter(r => r.status === 'approved').length;
  const total     = requests.length;

  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-6">

        {/* Welcome */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarFallback className="bg-indigo-500/30 text-indigo-300 font-semibold">
                {user?.name?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-lg font-semibold text-white">
                Xin chào, {user?.name} 👋
              </h2>
              <p className="text-white/50 text-sm">
                {user?.organization?.name} · <span className="capitalize">{user?.role}</span>
              </p>
            </div>
          </div>
          <Link href={ROUTES.WORKFLOW_NEW}>
            <Button className="bg-indigo-500 hover:bg-indigo-600 text-white">
              + Tạo request
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {loading ? (
            Array(3).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-28 rounded-xl bg-white/5" />
            ))
          ) : (
            <>
              <Card className="bg-white/5 border-white/10 text-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-white/50 font-normal">Tổng requests</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{total}</p>
                  <p className="text-white/40 text-xs mt-1">Tất cả thời gian</p>
                </CardContent>
              </Card>

              <Card className="bg-yellow-500/10 border-yellow-500/20 text-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-yellow-400/70 font-normal">Chờ duyệt</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-yellow-400">{pending}</p>
                  <p className="text-yellow-400/40 text-xs mt-1">Cần xử lý</p>
                </CardContent>
              </Card>

              <Card className="bg-green-500/10 border-green-500/20 text-white">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-green-400/70 font-normal">Đã duyệt</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-green-400">{approved}</p>
                  <p className="text-green-400/40 text-xs mt-1">Hoàn thành</p>
                </CardContent>
              </Card>
            </>
          )}
        </div>

        {/* Recent requests */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-white text-base">Requests gần đây</CardTitle>
            <Link href={ROUTES.WORKFLOW}>
              <Button variant="ghost" className="text-white/50 hover:text-white text-sm h-8">
                Xem tất cả →
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                {Array(3).fill(0).map((_, i) => (
                  <Skeleton key={i} className="h-12 rounded-lg bg-white/5" />
                ))}
              </div>
            ) : requests.length === 0 ? (
              <div className="text-center py-8 text-white/30">
                <p className="text-3xl mb-2">📭</p>
                <p className="text-sm">Chưa có request nào</p>
              </div>
            ) : (
              <div className="space-y-2">
                {requests.slice(0, 5).map(req => (
                  <Link key={req.id} href={`${ROUTES.WORKFLOW}/${req.id}`}>
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-all cursor-pointer">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-indigo-500/20 text-indigo-300 text-xs">
                            {req.requester?.name?.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-white text-sm font-medium">{req.title}</p>
                          <p className="text-white/40 text-xs">{req.requester?.name}</p>
                        </div>
                      </div>
                      <Badge className={WORKFLOW_STATUS_COLOR[req.status]}>
                        {WORKFLOW_STATUS_LABEL[req.status]}
                      </Badge>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick actions */}
        {(canApprove || isAdmin) && (
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              {canApprove && (
                <Link href={`${ROUTES.WORKFLOW}?status=pending`}>
                  <Button variant="outline" className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10">
                    ⏳ Duyệt requests ({pending})
                  </Button>
                </Link>
              )}
              {isAdmin && (
                <Link href={ROUTES.USERS}>
                  <Button variant="outline" className="border-purple-500/30 text-purple-400 hover:bg-purple-500/10">
                    👥 Quản lý nhân viên
                  </Button>
                </Link>
              )}
              {isAdmin && (
                <Link href={ROUTES.AUDIT}>
                  <Button variant="outline" className="border-white/20 text-white/50 hover:bg-white/5">
                    📋 Audit Log
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>
        )}

      </div>
    </DashboardLayout>
  );
}