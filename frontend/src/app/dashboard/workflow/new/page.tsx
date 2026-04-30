'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ROUTES, WORKFLOW_TYPE_LABEL } from '@/lib/constants';
import { toast } from 'sonner';
import api from '@/lib/api';

export default function NewWorkflowPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '',
    type: 'custom',
    notes: '',
    reason: '',
    fromDate: '',
    toDate: '',
    amount: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const data: Record<string, any> = {};
      if (form.type === 'leave_request') {
        data.fromDate = form.fromDate;
        data.toDate   = form.toDate;
        data.reason   = form.reason;
      } else if (form.type === 'expense' || form.type === 'purchase') {
        data.amount = form.amount;
        data.reason = form.reason;
      } else {
        data.reason = form.reason;
      }

      await api.post('/workflow', {
        title: form.title,
        type:  form.type,
        notes: form.notes || undefined,
        data,
      });

      toast.success('🎉 Tạo request thành công!');
      router.push(ROUTES.WORKFLOW);
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Tạo Request Mới">
      <div className="max-w-2xl">
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="text-white text-base">Thông tin request</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Title */}
              <div className="space-y-1.5">
                <label className="text-sm text-white/70">Tiêu đề *</label>
                <Input
                  value={form.title}
                  onChange={(e) => setForm(p => ({ ...p, title: e.target.value }))}
                  placeholder="VD: Xin nghỉ phép 2 ngày"
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/30"
                  required
                />
              </div>

              {/* Type */}
              <div className="space-y-1.5">
                <label className="text-sm text-white/70">Loại request *</label>
                <Select value={form.type} onValueChange={(v) => setForm(p => ({ ...p, type: v }))}>
                  <SelectTrigger className="bg-white/5 border-white/10 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-white/10">
                    {Object.entries(WORKFLOW_TYPE_LABEL).map(([value, label]) => (
                      <SelectItem key={value} value={value} className="text-white hover:bg-white/10">
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Dynamic fields */}
              {form.type === 'leave_request' && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm text-white/70">Từ ngày</label>
                    <Input
                      type="date"
                      value={form.fromDate}
                      onChange={(e) => setForm(p => ({ ...p, fromDate: e.target.value }))}
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm text-white/70">Đến ngày</label>
                    <Input
                      type="date"
                      value={form.toDate}
                      onChange={(e) => setForm(p => ({ ...p, toDate: e.target.value }))}
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                </div>
              )}

              {(form.type === 'expense' || form.type === 'purchase') && (
                <div className="space-y-1.5">
                  <label className="text-sm text-white/70">Số tiền (VNĐ)</label>
                  <Input
                    type="number"
                    value={form.amount}
                    onChange={(e) => setForm(p => ({ ...p, amount: e.target.value }))}
                    placeholder="VD: 500000"
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30"
                  />
                </div>
              )}

              {/* Reason */}
              <div className="space-y-1.5">
                <label className="text-sm text-white/70">Lý do</label>
                <Textarea
                  value={form.reason}
                  onChange={(e) => setForm(p => ({ ...p, reason: e.target.value }))}
                  placeholder="Mô tả lý do..."
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/30 resize-none"
                  rows={3}
                />
              </div>

              {/* Notes */}
              <div className="space-y-1.5">
                <label className="text-sm text-white/70">Ghi chú thêm</label>
                <Textarea
                  value={form.notes}
                  onChange={(e) => setForm(p => ({ ...p, notes: e.target.value }))}
                  placeholder="Ghi chú cho người duyệt..."
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/30 resize-none"
                  rows={2}
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => router.push(ROUTES.WORKFLOW)}
                  className="text-white/50 hover:text-white"
                >
                  Huỷ
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white flex-1"
                >
                  {loading ? 'Đang tạo...' : '🚀 Tạo request'}
                </Button>
              </div>

            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}