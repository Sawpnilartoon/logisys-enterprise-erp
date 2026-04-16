# 🚛 LogiSys ERP: Ultimate Logistics Management System

**LogiSys ERP** is a professional, enterprise-grade Logistics Inquiry & Vendor Quote Management System. Built with a focus on high-end user experience, role-based security, and operational efficiency.

---

## 🚀 Key Features

- **🔐 Robust Auth System**: Role-based access control (Admin, Manager, Operator, Viewer) with persistent sessions.
- **📊 Interactive Dashboard**: Real-time summary cards for inquiries, quotes, and vendors.
- **📝 Inquiry Management**: Full flow from creation to approval with status tracking.
- **💰 Vendor Quote System**: Request quotes from multiple vendors, review, and approve.
- **👤 User & Role Management**: Administrative tools to create users, define roles, and map permissions.
- **🏢 Branch-wise Access**: Define granular permissions per branch (Mumbai, Delhi, Bangalore, etc.).
- **📑 Advanced Reporting**: Filterable reports for inquiries and quotes with CSV export.
- **🖨️ Print-Ready Layouts**: One-click printable inquiry and quote details.
- **📱 Modern UX**: Built with **shadcn/ui**, Tailwind CSS, and Lucide icons for a premium feel.

---

## 🛠️ Technical Stack

- **Frontend**: React JS (Functional Components + Hooks)
- **State Management**: Redux Toolkit (with LocalStorage persistence)
- **Styling**: Tailwind CSS & shadcn/ui
- **Icons**: Lucide React
- **Validation**: Zod + React Hook Form
- **Routing**: React Router v7

---

## 🔐 1. Accessing the System (Demo Credentials)

Use these credentials to experience how the interface adapts to different roles.

> [!IMPORTANT]
> **Common Password for ALL users:** `password`

| Role            | Email ID            | Key Capability                                    |
| :-------------- | :------------------ | :------------------------------------------------ |
| **🛡️ Admin**    | `admin@logisys.com` | Full Control: Security, Users, Roles & All Data   |
| **👨‍💼 Manager**  | `vikram.m@test.com` | Operations Lead: Approvals, Rejections, Reports   |
| **👨‍💼 Manager**  | `deepak.m@test.com` | Operations Lead: Approvals, Rejections, Reports   |
| **🧑‍💻 Operator** | `anita.o@test.com`  | Data Expert: Create Inquiries & Add Vendor Quotes |
| **🧑‍💻 Operator** | `suresh.o@test.com` | Data Expert: Create Inquiries & Add Vendor Quotes |
| **👁️ Viewer**   | `priya.v@test.com`  | Monitoring: Read-only access to all modules       |

---

## 🛰️ 2. The 3-Step Success Workflow

### Phase 1: Create an Inquiry (Opening the Job)

- **Action**: Go to **Inquiries** and click **[+ New Inquiry]**.
- **Why?** To record a new transport request from a customer.
- **Status**: `Pending` 🟡.

### Phase 2: Add Vendor Quotes (Getting Rates)

- **Action**: Go to **Vendor Quotes** and click **[+ Add Vendor Quote]**.
- **Why?** To record what price a vendor is offering for the job.
- **Status**: `Quoted` 🔵.

### Phase 3: Selection & Approval (Finalizing)

- **Action**: A **Manager** reviews the quotes and clicks **[✓ Approve]**.
- **Why?** To select the best price and close the deal.
- **Status**: `Approved` 🟢.

---

## 🛠️ 3. Pro Productivity Features

- **🔍 Search & Find**: Every table has a **Live Search Bar**. Type a customer name or Inquiry ID to filter results instantly.
- **📄 Pagination**: Lists are divided into clean pages (5 items/page) to maintain performance.
- **🖨️ Professional Printing**: Click **[👁️ View]** then **[🖨️ Print]** for a clean physical copy.
- **📊 CSV Export**: Use the **Reports** module to download data for Excel analysis.

---

## 📂 Project Structure

```text
src/
├── components/          # Reusable UI Components (shadcn/ui)
│   ├── layout/          # AppLayout, Header, Sidebar
│   └── ui/              # Atom-level UI elements
├── pages/               # Feature-based Modules
│   ├── dashboard/       # Real-time Stats
│   ├── inquiry/         # Inquiry Logic
│   ├── vendorQuotes/    # Pricing & Approval
│   └── users/           # RBAC & Role Mapping
├── store/               # Redux Global State (erpSlice)
└── routes/              # Allpath.js & PrivateRoute logic
```

---

## ⚙️ Setup & Installation

1.  **Install dependencies**:
    ```bash
    npm install
    ```
2.  **Start the development server**:
    ```bash
    npm start
    ```
3.  **Produce a build**:
    ```bash
    npm run build
    ```

---

> [!TIP]
> **Pro Tip for Demo**: Log in as `operator`, add a new Inquiry. Log out and in as `manager` to approve it!

---
