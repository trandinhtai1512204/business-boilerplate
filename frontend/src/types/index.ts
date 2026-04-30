// ── Organization ──────────────────────────────
export interface Organization {
  id: string;
  name: string;
  slug: string;
  plan: 'free' | 'pro' | 'enterprise';
  logoUrl?: string;
  createdAt: string;
  updatedAt: string;
}

// ── User ──────────────────────────────────────
export type UserRole = 'admin' | 'manager' | 'member';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  isVerified: boolean;
  organizationId: string;
  organization: Organization;
  createdAt: string;
  updatedAt: string;
}

// ── Auth ──────────────────────────────────────
export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

// ── Workflow ───────────────────────────────────
export type WorkflowStatus = 'draft' | 'pending' | 'approved' | 'rejected' | 'cancelled';
export type WorkflowType = 'leave_request' | 'expense' | 'purchase' | 'custom';

export interface WorkflowRequest {
  id: string;
  title: string;
  type: WorkflowType | string;
  status: WorkflowStatus;
  data: Record<string, any>;
  notes?: string;
  organizationId: string;
  requesterId: string;
  approverId?: string;
  rejectedReason?: string;
  approvedAt?: string;
  rejectedAt?: string;
  requester: Pick<User, 'id' | 'name' | 'email'>;
  approver?: Pick<User, 'id' | 'name' | 'email'>;
  createdAt: string;
  updatedAt: string;
}

// ── Notification ───────────────────────────────
export type NotificationType =
  | 'workflow_submitted'
  | 'workflow_approved'
  | 'workflow_rejected'
  | 'user_invited'
  | 'system';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  data?: Record<string, any>;
  userId: string;
  createdAt: string;
}

// ── Audit Log ──────────────────────────────────
export interface AuditLog {
  id: string;
  action: string;
  tableName?: string;
  recordId?: string;
  oldData?: Record<string, any>;
  newData?: Record<string, any>;
  ipAddress?: string;
  organizationId?: string;
  userId?: string;
  user?: Pick<User, 'id' | 'name' | 'email'>;
  createdAt: string;
}

// ── API Response ───────────────────────────────
export interface ApiError {
  message: string;
  error: string;
  statusCode: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}