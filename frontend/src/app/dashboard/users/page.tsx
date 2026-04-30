'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import api from '@/lib/api';
import { User } from '@/types';

const ROLE_COLOR: Record<string, string> = {
  admin:   'bg-purple-500/20 text-purple-400',
  manager: 'bg-blue-500/20 text-blue-400',
  member:  'bg-gray-500/20 text-gray-400',
};

export default function UsersPage() {
  const { isAdmin } = useAuth();
  const [users, setUsers]         = useState<User[]>([]);
  const [loading, setLoading]     = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [deleting, setDeleting]   = useState<string | null>(null);
  const [form, setForm] = useState({ email: '', name: '', role: 'member' });
  const [submitting, setSubmitting] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get('/users');
      setUsers(res.data);
    } catch {
      toast.error('Không thể tải danh sách nhân viên');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await api.post('/users', form);
      toast.success('✅ Tạo tài khoản thành công! Email đã được gửi.');
      setShowCreate(false);
      setForm({ email: '', name: '', role: 'member' });
      fetchUsers();
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? 'Có lỗi xảy ra');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setDeleting(id);
      await api.delete(`/users/${id}`);
      toast.success('Đã xóa nhân viên');
      fetchUsers();
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? 'Có lỗi xảy ra');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <DashboardLayout title="Nhân viên">
      <div className="space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between">
          <p className="text-white/50 text-sm">{users.length} nhân viên</p>
          {isAdmin && (
            <Button
              onClick={() => setShowCreate(true)}
              className="bg-indigo-500 hover:bg-indigo-600 text-white"
            >
              + Thêm nhân viên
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
            ) : users.length === 0 ? (
              <div className="text-center py-16 text-white/30">
                <p className="text-4xl mb-3">👥</p>
                <p className="text-sm">Chưa có nhân viên nào</p>
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                {users.map(user => (
                  <div key={user.id} className="flex items-center justify-between p-4 hover:bg-white/5 transition-all">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-9 h-9">
                        <AvatarFallback className="bg-indigo-500/20 text-indigo-300 text-sm">
                          {user.name?.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-white text-sm font-medium">{user.name}</p>
                        <p className="text-white/40 text-xs">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={ROLE_COLOR[user.role]}>
                        {user.role}
                      </Badge>
                      <p className="text-white/30 text-xs hidden md:block">
                        {new Date(user.createdAt).toLocaleDateString('vi-VN')}
                      </p>
                      {isAdmin && (
                        <Button
                          size="sm"
                          onClick={() => handleDelete(user.id)}
                          disabled={deleting === user.id}
                          className="bg-red-500/10 text-red-400 hover:bg-red-500/20 h-7 text-xs"
                        >
                          {deleting === user.id ? '...' : 'Xóa'}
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

      {/* Create Dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="bg-gray-900 border-white/10 text-white">
          <DialogHeader>
            <DialogTitle>Thêm nhân viên mới</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm text-white/70">Họ tên *</label>
              <Input
                value={form.name}
                onChange={(e) => setForm(p => ({ ...p, name: e.target.value }))}
                placeholder="Nguyễn Văn A"
                className="bg-white/5 border-white/10 text-white placeholder:text-white/30"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm text-white/70">Email *</label>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm(p => ({ ...p, email: e.target.value }))}
                placeholder="nhanvien@company.com"
                className="bg-white/5 border-white/10 text-white placeholder:text-white/30"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm text-white/70">Role</label>
              <Select value={form.role} onValueChange={(v) => setForm(p => ({ ...p, role: v }))}>
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-white/10">
                  <SelectItem value="member" className="text-white">Member</SelectItem>
                  <SelectItem value="manager" className="text-white">Manager</SelectItem>
                  <SelectItem value="admin" className="text-white">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setShowCreate(false)}
                className="text-white/50 hover:text-white"
              >
                Huỷ
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                className="bg-indigo-500 hover:bg-indigo-600 text-white"
              >
                {submitting ? 'Đang tạo...' : 'Tạo tài khoản'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}