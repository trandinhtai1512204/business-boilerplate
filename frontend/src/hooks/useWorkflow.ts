import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { WorkflowRequest } from '@/types';

export function useWorkflow(status?: string) {
  const [requests, setRequests] = useState<WorkflowRequest[]>([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const url = status ? `/workflow?status=${status}` : '/workflow';
      const res = await api.get(url);
      setRequests(res.data);
    } catch (err: any) {
      setError(err.response?.data?.message ?? 'Lỗi tải dữ liệu');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRequests(); }, [status]);

  return { requests, loading, error, refetch: fetchRequests };
}