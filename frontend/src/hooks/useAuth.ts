import { useAuthStore } from '@/store/auth.store';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/lib/constants';

export function useAuth() {
  const { user, token, logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = () => {
    document.cookie = 'token=; path=/; max-age=0';
    logout();
    router.push(ROUTES.LOGIN);
  };

  const isAdmin   = user?.role === 'admin';
  const isManager = user?.role === 'manager';
  const isMember  = user?.role === 'member';
  const canApprove = isAdmin || isManager;

  return {
    user,
    token,
    isAdmin,
    isManager,
    isMember,
    canApprove,
    handleLogout,
  };
}