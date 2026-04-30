// ── Routes ────────────────────────────────────
export const ROUTES = {
  LOGIN:         '/login',
  DASHBOARD:     '/dashboard',
  USERS:         '/dashboard/users',
  WORKFLOW:      '/dashboard/workflow',
  WORKFLOW_NEW:  '/dashboard/workflow/new',
  NOTIFICATIONS: '/dashboard/notifications',
  AUDIT:         '/dashboard/audit',
  SETTINGS:      '/dashboard/settings',
} as const;

// ── Roles ─────────────────────────────────────
export const ROLES = {
  ADMIN:   'admin',
  MANAGER: 'manager',
  MEMBER:  'member',
} as const;

// ── Workflow ───────────────────────────────────
export const WORKFLOW_STATUS_LABEL: Record<string, string> = {
  draft:     '📝 Nháp',
  pending:   '⏳ Chờ duyệt',
  approved:  '✅ Đã duyệt',
  rejected:  '❌ Từ chối',
  cancelled: '🚫 Đã huỷ',
};

export const WORKFLOW_STATUS_COLOR: Record<string, string> = {
  draft:     'bg-gray-100 text-gray-600',
  pending:   'bg-yellow-100 text-yellow-700',
  approved:  'bg-green-100 text-green-700',
  rejected:  'bg-red-100 text-red-700',
  cancelled: 'bg-gray-100 text-gray-500',
};

export const WORKFLOW_TYPE_LABEL: Record<string, string> = {
  leave_request: '🏖️ Xin nghỉ phép',
  expense:       '💰 Chi phí',
  purchase:      '🛒 Mua hàng',
  custom:        '📋 Khác',
};

// ── Pagination ────────────────────────────────
export const DEFAULT_PAGE_SIZE = 10;

// ── Notification ──────────────────────────────
export const NOTIFICATION_TYPE_LABEL: Record<string, string> = {
  workflow_submitted: 'Request mới',
  workflow_approved:  'Request được duyệt',
  workflow_rejected:  'Request bị từ chối',
  user_invited:       'Lời mời tham gia',
  system:             'Thông báo hệ thống',
};