'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useWorkflow } from '@/hooks/useWorkflow';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Dialog, DialogContent, DialogHeader,
  DialogTitle, DialogFooter,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { WORKFLOW_STATUS_COLOR, WORKFLOW_STATUS_LABEL, WORKFLOW_TYPE_LABEL, ROUTES } from '@/lib/constants';
import { WorkflowRequest } from '@/types';
import { toast } from 'sonner';
import api from '@/lib/api';
import Link from 'next/link';

type StatusFilter = 'all' | 'pending' | 'approved' | 'rejected' | 'cancelled';

export default function WorkflowPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [selected, setSelected] = useState<WorkflowRequest | null>(null);
  const [action, setAction] = useState<'approve' | 'reject' | null>(null);
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { requests, loading, refetch } = useWorkflow(
    statusFilter === 'all' ? undefined : statusFilter
  );
  const { canApprove, user } = useAuth();

  const handleAction = async () => {
    if (!selected || !action) return;
    try {
      setSubmitting(true);
      await api.patch(`/workflow/${selected.id}/status`, {
        status: action === 'approve' ? 'approved' : 'rejected',
        rejectedReason: reason || undefined,
      });
      toast.success(action === 'approve' ? '✅ Đã duyệt request' : '❌ Đã từ chối request');
      setSelected(null);
      setAction(null);
      setReason('');
      refetch();
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? 'Có lỗi xảy ra');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = async (id: string) => {
    try {
      await api.delete(`/workflow/${id}/cancel`);
      toast.success('🚫 Đã huỷ request');
      refetch();
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? 'Có lỗi xảy ra');
    }
  };

  return (
    <DashboardLayout title="Workflow">
      <div className="space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between">
          <Tabs value={statusFilter} onValueChange={(v) => setStatusFilter(v as StatusFilter)}>
            <TabsList className="bg-white/5 border border-white/10">
              <TabsTrigger value="all">Tất cả</TabsTrigger>
              <TabsTrigger value="pending">⏳ Chờ duyệt</TabsTrigger>
              <TabsTrigger value="approved">✅ Đã duyệt</TabsTrigger>
              <TabsTrigger value="rejected">❌ Từ chối</TabsTrigger>
            </TabsList>
          </Tabs>

          <Link href={ROUTES.WORKFLOW_NEW}>
            <Button className="bg-indigo-500 hover:bg-indigo-600 text-white">
              + Tạo request
            </Button>
          </Link>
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
            ) : requests.length === 0 ? (
              <div className="text-center py-16 text-white/30">
                <p className="text-4xl mb-3">📭</p>
                <p className="text-sm">Không có request nào</p>
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                {requests.map(req => (
                  <div key={req.id} className="flex items-center justify-between p-4 hover:bg-white/5 transition-all">

                    {/* Left */}
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <Avatar className="w-9 h-9 flex-shrink-0">
                        <AvatarFallback className="bg-indigo-500/20 text-indigo-300 text-sm">
                          {req.requester?.name?.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="text-white text-sm font-medium truncate">{req.title}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-white/40 text-xs">{req.requester?.name}</span>
                          <span className="text-white/20 text-xs">·</span>
                          <span className="text-white/40 text-xs">
                            {WORKFLOW_TYPE_LABEL[req.type] ?? req.type}
                          </span>
                          <span className="text-white/20 text-xs">·</span>
                          <span className="text-white/40 text-xs">
                            {new Date(req.createdAt).toLocaleDateString('vi-VN')}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-2 flex-shrink-0 ml-4">
                      <Badge className={WORKFLOW_STATUS_COLOR[req.status]}>
                        {WORKFLOW_STATUS_LABEL[req.status]}
                      </Badge>

                      {/* Approve/Reject — admin/manager */}
                      {canApprove && req.status === 'pending' && (
                        <>
                          <Button
                            size="sm"
                            onClick={() => { setSelected(req); setAction('approve'); }}
                            className="bg-green-500/20 text-green-400 hover:bg-green-500/30 h-7 text-xs"
                          >
                            Duyệt
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => { setSelected(req); setAction('reject'); }}
                            className="bg-red-500/20 text-red-400 hover:bg-red-500/30 h-7 text-xs"
                          >
                            Từ chối
                          </Button>
                        </>
                      )}

                      {/* Cancel — người tạo */}
                      {req.requesterId === user?.id && req.status === 'pending' && (
                        <Button
                          size="sm"
                          onClick={() => handleCancel(req.id)}
                          className="bg-white/5 text-white/40 hover:bg-white/10 h-7 text-xs"
                        >
                          Huỷ
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Approve/Reject Dialog */}
      <Dialog open={!!selected} onOpenChange={() => { setSelected(null); setAction(null); setReason(''); }}>
        <DialogContent className="bg-gray-900 border-white/10 text-white">
          <DialogHeader>
            <DialogTitle>
              {action === 'approve' ? '✅ Xác nhận duyệt' : '❌ Xác nhận từ chối'}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3">
            <p className="text-white/60 text-sm">
              Request: <span className="text-white font-medium">{selected?.title}</span>
            </p>
            {action === 'reject' && (
              <div>
                <label className="text-sm text-white/70 mb-1.5 block">Lý do từ chối</label>
                <Textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Nhập lý do từ chối..."
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/30 resize-none"
                  rows={3}
                />
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => { setSelected(null); setAction(null); }}
              className="text-white/50 hover:text-white"
            >
              Huỷ
            </Button>
            <Button
              onClick={handleAction}
              disabled={submitting}
              className={action === 'approve'
                ? 'bg-green-500 hover:bg-green-600 text-white'
                : 'bg-red-500 hover:bg-red-600 text-white'
              }
            >
              {submitting ? 'Đang xử lý...' : action === 'approve' ? 'Xác nhận duyệt' : 'Xác nhận từ chối'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}