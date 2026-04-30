# 🗂️ Business App Boilerplate — Workflow Board

> **Mục tiêu:** Xây dựng một bộ khung (boilerplate) cho Internal Business Tools, có thể tái sử dụng cho nhiều doanh nghiệp.
> **Stack:** Next.js · NestJS · Supabase · PostgreSQL
> **Nguyên tắc:** Module hóa cao · Multi-tenancy từ đầu 

---

## 📌 Decisions Log

| Câu hỏi | Quyết định |
|---|---|
| Tech stack? | Next.js (FE) · NestJS (BE) · PostgreSQL · Supabase |
| Backend riêng? | ✅ NestJS — toàn bộ business logic, REST API, Guards, Interceptors |
| Modules core? | Auth · Dashboard · Workflow · Notifications · Audit Log · Users |
| Multi-tenancy? | ✅ Có — `organizations` table từ đầu |
| AI Integration? | ✅ Có — module AI Assistant ở giai đoạn Features |
| Audit Log? | ✅ Postgres Trigger tự động |
| Realtime? | ✅ Supabase Realtime cho Notifications + Workflow |

---

## 🏗️ Tầng 1 — Frontend (Next.js)

> Giao diện người dùng, routing, SSR/SSG, UI components — **không kiêm API logic**

### 🗺️ Design Hệ thống
- [ ] Wireframe layout tổng thể (sidebar, header, main content)
- [ ] Design system: màu sắc, typography, components cơ bản
- [ ] Cấu trúc thư mục Next.js (`app/`, `components/`, `lib/`, `hooks/`)
- [ ] Cấu hình API client gọi sang NestJS (axios/fetch + base URL)

### ⚙️ Core UI Modules
- [ ] **Auth pages** — Login, Register, Forgot password
- [ ] **Dashboard** — KPIs, biểu đồ, activity feed
- [ ] **User & Team Management** — Danh sách user, invite, phân quyền
- [ ] **Notification Center** — Bell icon, danh sách thông báo realtime

### 🔧 Feature UI
- [ ] **Approval Workflow UI** — Submit request, danh sách pending, approve/reject
- [ ] **Audit Log UI** — Timeline hoạt động, filter theo user/action
- [ ] **AI Assistant UI** — Chat box hoặc inline suggestion

---

## 🏗️ Tầng 2 — Backend (NestJS)

> Toàn bộ business logic, REST API, xác thực, tích hợp bên ngoài — **NestJS độc lập, không phụ thuộc Next.js**

### 🗺️ Architecture
- [ ] Cấu trúc thư mục NestJS theo module (`auth/`, `users/`, `workflow/`, `notifications/`...)
- [ ] Guards — JWT Auth Guard, Roles Guard, Tenant Guard
- [ ] Interceptors — Logging, Transform response format chuẩn
- [ ] Exception filters — Global error handling

### ⚙️ Core Backend Modules
- [ ] **Auth Module** — Supabase Auth + JWT verify, refresh token
- [ ] **Roles & Permissions** — RBAC: admin · manager · member
- [ ] **Multi-tenancy Guard** — Mỗi request tự động gắn `organization_id`
- [ ] **User Management API** — CRUD users, invite by email
- [ ] **Audit Log** — Postgres Trigger tự ghi log + API để query

### 🔧 Feature Backend
- [ ] **Workflow Engine** — Tạo request → assign approver → notify → update status
- [ ] **Notification Service** — Supabase Realtime + email (Resend/SendGrid)
- [ ] **AI Integration API** — Gọi Claude/OpenAI để validate request trước khi submit

---

## 🏗️ Tầng 3 — Database & Infrastructure (Supabase / Postgres)

> Schema, bảo mật dữ liệu, hạ tầng

### 🗺️ Schema Design
- [ ] **`organizations`** — id, name, slug, plan, created_at
- [ ] **`users`** — id, org_id, email, role, avatar, created_at
- [ ] **`workflow_requests`** — id, org_id, requester_id, approver_id, type, status, data (jsonb)
- [ ] **`notifications`** — id, user_id, type, message, read, created_at
- [ ] **`audit_logs`** — id, org_id, user_id, action, table_name, record_id, old_data, new_data, created_at

### ⚙️ Security & Performance
- [ ] **Row Level Security (RLS)** — Mỗi user chỉ đọc/ghi data của `organization` mình
- [ ] **Postgres Triggers** — Tự động insert vào `audit_logs` khi có thay đổi
- [ ] **Indexes** — Trên `org_id`, `user_id`, `created_at` cho các bảng lớn

### 🔧 Infra & DevOps
- [ ] **Supabase Realtime** — Enable cho bảng `notifications` và `workflow_requests`
- [ ] **Environment config** — `.env.local` cho dev, Vercel env cho production
- [ ] **Deploy pipeline** — Vercel (Next.js FE) · Railway/Render (NestJS BE) · Supabase (DB + Auth + Storage)

---

## 🚀 Ship

- [ ] Documentation — Hướng dẫn cài đặt, cấu hình, mở rộng module
- [ ] Demo app — Version demo để pitch khách hàng freelance
- [ ] Quyết định mô hình phân phối — Open source / Bán template / SaaS
