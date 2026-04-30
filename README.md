# 🚀 Business Boilerplate

Fullstack boilerplate cho hệ thống quản trị (Admin Dashboard) với kiến trúc tách biệt **Frontend + Backend**.

---

## 🧱 Tech Stack

### 🔹 Backend

* NestJS
* Prisma ORM
* PostgreSQL
* JWT Authentication

### 🔹 Frontend

* Next.js (App Router)
* TypeScript
* TailwindCSS
* Shadcn UI

---

## 📁 Project Structure

```
business-boilerplate/
│
├── backend/        # API server (NestJS)
├── frontend/       # Admin dashboard (Next.js)
├── .gitignore
└── workflow-board.md
```

---

## ⚙️ Setup

### 1. Clone repo

```bash
git clone https://github.com/your-username/business-boilerplate.git
cd business-boilerplate
```

---

### 2. Setup Backend

```bash
cd backend
cp .env.example .env
npm install
npm run start:dev
```

---

### 3. Setup Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

---

## 🔐 Environment Variables

❗ Không commit file `.env`

Sử dụng:

* `.env.example` → template
* `.env` / `.env.local` → chạy local

---

## 🧠 Features

* 🔑 Authentication (JWT)
* 👤 User management
* 🔔 Notifications
* 🧾 Audit logs
* ⚙️ Workflow management

---

## 🧼 Clean Code Rules

* Không commit:

  * `.env`
  * `node_modules`
  * `dist`
* Luôn dùng `.env.example`

---

## 📌 Notes

Project này dùng làm **boilerplate** cho các hệ thống admin nội bộ:

* CRM
* CMS
* Internal tools
# 🚀 Business Boilerplate

![banner](https://capsule-render.vercel.app/api?type=waving&color=0:667eea,100:764ba2&height=200&section=header&text=Business%20Boilerplate&fontSize=40&fontColor=fff)

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![NestJS](https://img.shields.io/badge/NestJS-red)
![TypeScript](https://img.shields.io/badge/TypeScript-blue)

---

## 📸 Preview

![dashboard](./docs/dashboard.png)