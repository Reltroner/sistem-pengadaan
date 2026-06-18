Berikut **roadmap implementasi engineer dari Chunk 1.1 sampai target Snapshot Design Architecture Phase 1** untuk **M1 — Procurement & Negosiasi Management**, dengan fondasi tetap siap untuk scale ke flow besar: **SPK Input → Negosiasi → Approval → PO Vendor → Delivery → BAST → Invoice/FP → AR/SP2D**. Roadmap ini memakai struktur yang sudah kamu definisikan: **App Shell → Feature Modules → Workflow Engine Layer → Data Access Layer → Mock Database**, dan M1 diposisikan sebagai **bounded module / logical microservice boundary** di dalam Frontend Prototype Architecture. fileciteturn0file0

---

# Target Phase 1

## Target utama Phase 1

Phase 1 bukan langsung membangun semua modul end-to-end. Target Phase 1 adalah:

> **membangun pondasi frontend modular untuk SPK Input sebagai root transaction, tetapi desainnya sudah siap menjadi jalur procurement penuh sampai AR/SP2D.**

Artinya, output Phase 1 harus sudah bisa mendemonstrasikan:

```txt
Sales/TLS input SPK
→ sistem generate nomor SPK
→ data SPK tersimpan di mock repository
→ status workflow berubah dari DRAFT ke SUBMITTED
→ dashboard summary ikut berubah
→ audit log tercatat
→ notification prototype terbentuk
→ SPK siap masuk tahap Negosiasi di Phase 2
```

---

# Prinsip arsitektur yang wajib dikunci sejak Chunk 1.1

Jangan bangun Phase 1 sebagai halaman form biasa. Bangun sebagai **transaction workflow foundation**.

```txt
SPK bukan sekadar form.
SPK adalah root transaction entity.
```

Semua modul berikutnya akan mengikuti SPK:

```txt
SPK
→ Procurement Items
→ Vendor Offers
→ Negotiation Session
→ Price Comparison
→ Approval Request
→ PO Draft
→ Delivery
→ BAST
→ Invoice/FP
→ AR/SP2D
```

Jadi sejak awal, engineer harus menghindari struktur seperti:

```txt
/spk/create hanya simpan form lokal
```

Yang benar:

```txt
SPKForm
→ useSPK()
→ spk.service.ts
→ spk.repository/mock
→ workflow.service.ts
→ audit.service.ts
→ notification.service.ts
→ dashboard-projection.service.ts
```

---

# Roadmap Chunk Phase 1

## Chunk 1.1 — Project Foundation & Architecture Skeleton

### Tujuan

Membuat fondasi project supaya seluruh modul berikutnya masuk ke struktur yang rapi, bukan tumbuh liar.

### Deliverables

```txt
- Setup Next.js / React / TypeScript
- Setup Tailwind CSS
- Setup route awal
- Setup folder architecture
- Setup base layout AppShell
- Setup navigation placeholder
- Setup shared types
- Setup mock data convention
```

### Folder awal yang dibuat

```txt
src/
├── app/
│   ├── dashboard/
│   ├── spk/
│   │   ├── list/
│   │   ├── create/
│   │   └── [spkId]/
│   ├── procurement/
│   │   ├── overview/
│   │   └── pipeline/
│   └── prototype-role-switcher/
│
├── components/
│   ├── layout/
│   ├── workflow/
│   ├── data-display/
│   └── forms/
│
├── features/
│   └── procurement-negotiation/
│
├── lib/
│   ├── workflow/
│   ├── rbac/
│   ├── events/
│   ├── audit/
│   └── mock-api/
│
├── stores/
└── types/
```

### Acceptance criteria

```txt
- App bisa jalan
- Sidebar tampil
- Topbar tampil
- Route dashboard tersedia
- Route /spk/create tersedia
- Route /spk/list tersedia
- Tidak ada business logic di page component
```

---

## Chunk 1.2 — App Shell, Sidebar, Topbar, dan Navigation Contract

### Tujuan

Membuat kerangka aplikasi yang menjadi rumah untuk semua modul.

### Deliverables

```txt
components/layout/
├── AppShell.tsx
├── Sidebar.tsx
├── Topbar.tsx
├── Breadcrumbs.tsx
└── PageContainer.tsx
```

### Navigation awal

```txt
Dashboard
Procurement & Negotiation
  - SPK Input
  - SPK List
  - Procurement Overview
  - Procurement Pipeline
Negotiation
Approval
PO Vendor
Delivery
BAST
Invoice/FP
AR/SP2D
Reports
Settings
Role Switcher
```

### Prinsip penting

Walaupun Phase 1 baru SPK Input, sidebar harus sudah memperlihatkan jalur besar agar stakeholder melihat bahwa sistem ini bukan form tunggal.

### Acceptance criteria

```txt
- User bisa pindah Dashboard → SPK Input → SPK List
- Menu future module terlihat tetapi boleh disabled / coming soon
- Layout responsive minimum untuk desktop dan tablet
```

---

## Chunk 1.3 — Domain Types & Contract First

### Tujuan

Mengunci kontrak data sebelum UI terlalu jauh dibangun.

### Deliverables

```txt
features/procurement-negotiation/types/
├── spk.types.ts
├── procurement-item.types.ts
├── vendor.types.ts
├── vendor-offer.types.ts
├── negotiation.types.ts
├── procurement-workflow.types.ts
└── procurement-audit.types.ts
```

### Minimal type untuk Phase 1

```ts
export type SPKStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "IN_NEGOTIATION"
  | "WAITING_APPROVAL"
  | "APPROVED"
  | "REJECTED"
  | "CANCELLED";

export type ProcurementStage =
  | "SPK_INPUT"
  | "NEGOTIATION"
  | "APPROVAL"
  | "PO_VENDOR"
  | "DELIVERY"
  | "BAST"
  | "INVOICE_FP"
  | "AR_SP2D"
  | "CLOSED";

export type SPKRecord = {
  id: string;
  spkNumber: string;
  customerName: string;
  customerInstitution: string;
  projectTitle: string;
  contractValue: number;
  salesPicId: string;
  salesPicName: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  status: SPKStatus;
  currentStage: ProcurementStage;
  spkDate: string;
  createdAt: string;
  updatedAt: string;
};
```

### Acceptance criteria

```txt
- Semua data SPK memakai type yang sama
- Tidak ada field SPK random langsung di component
- Field SPK sudah siap dipakai untuk negotiation, approval, PO, dan reports
```

---

## Chunk 1.4 — Mock Repository & Replaceable Data Access Layer

### Tujuan

Membuat mock API yang nanti bisa diganti real API tanpa membongkar UI.

### Deliverables

```txt
features/procurement-negotiation/mock/
├── spk.mock.ts
├── procurement-activities.mock.ts
└── users.mock.ts

features/procurement-negotiation/services/
├── spk.service.ts
├── spk.repository.ts
└── procurement-dashboard.service.ts
```

### Pattern wajib

```txt
UI Component
→ Hook
→ Service
→ Repository
→ Mock Data
```

Jangan:

```txt
UI Component langsung import spk.mock.ts
```

### Acceptance criteria

```txt
- SPK list membaca data dari spk.service.ts
- SPK create menyimpan data lewat spk.service.ts
- Mock data tidak bocor langsung ke page
- Struktur siap diganti menjadi REST API adapter
```

---

## Chunk 1.5 — Workflow Engine Foundation

### Tujuan

Membuat sistem status dan transisi sejak Phase 1.

### Deliverables

```txt
lib/workflow/
├── workflow.types.ts
├── workflow.config.ts
├── workflow.transitions.ts
└── workflow.guards.ts
```

### Workflow awal M1

```txt
SPK_DRAFT
→ SPK_SUBMITTED
→ NEGOTIATION_OPEN
→ VENDOR_OFFERS_COLLECTED
→ VENDOR_SELECTED
→ NEGOTIATION_SUBMITTED
→ WAITING_MANAGER_APPROVAL
```

Untuk Phase 1, yang aktif baru:

```txt
SPK_DRAFT
→ SPK_SUBMITTED
```

Tetapi transition config sudah menyiapkan tahap berikutnya.

### Acceptance criteria

```txt
- Submit SPK tidak hanya mengubah boolean
- Submit SPK harus lewat workflow transition
- Transition invalid ditolak
- Current stage bisa ditampilkan di UI
```

---

## Chunk 1.6 — RBAC Prototype & Role Switcher

### Tujuan

Membuat role switcher agar demo bisa diuji dari perspektif Sales, Manager, Finance, Owner, dan Admin.

### Deliverables

```txt
stores/auth.store.ts

lib/rbac/
├── roles.ts
├── permissions.ts
└── can.ts

app/prototype-role-switcher/
```

### Role Phase 1

```txt
Sales/TLS
Manager
Finance
Owner/Direktur
Admin
```

### Permission awal SPK

```txt
Sales:
- create own SPK
- edit own draft SPK
- submit own SPK
- view own SPK

Manager:
- view team SPK

Finance:
- view procurement value

Owner:
- view all SPK

Admin:
- full access
```

### Acceptance criteria

```txt
- Sales bisa create SPK
- Manager tidak bisa create SPK
- Owner bisa lihat semua SPK
- Dashboard summary berubah sesuai role
```

---

## Chunk 1.7 — SPK Input Page UI

### Tujuan

Membangun halaman utama Phase 1: **SPK Input**.

### Route

```txt
/spk/create
```

### Components

```txt
features/procurement-negotiation/components/
├── SPKForm.tsx
├── SPKHeader.tsx
├── SPKDocumentUpload.tsx
├── SPKItemTable.tsx
├── OutputDigitalCard.tsx
├── ProcurementNextActionPanel.tsx
└── ProcurementStatusBadge.tsx
```

### Field minimum SPK Input

```txt
- Nama instansi/customer
- Judul proyek/pengadaan
- Nomor SPK otomatis
- Tanggal SPK
- Nilai kontrak
- PIC Sales/TLS
- Prioritas
- Catatan internal
- Upload dokumen SPK prototype
```

### Action

```txt
Save Draft
Submit SPK
Reset
```

### Acceptance criteria

```txt
- Form validasi berjalan
- Save Draft menghasilkan status DRAFT
- Submit SPK menghasilkan status SUBMITTED
- Nomor SPK otomatis terbentuk
- Setelah submit, user diarahkan ke SPK Detail
```

---

## Chunk 1.8 — SPK List & SPK Detail

### Tujuan

Membuat monitoring dasar untuk SPK yang sudah dibuat.

### Routes

```txt
/spk/list
/spk/[spkId]
```

### SPK List components

```txt
SPKTable
SPKStatusBadge
SPKPriorityBadge
SPKFilterBar
```

### SPK Detail components

```txt
SPKDetailHeader
WorkflowStepper
ProcurementNextActionPanel
SPKMetadataCard
SPKDocumentPreview
ActivityTimeline
RelatedNegotiationCard
```

### Acceptance criteria

```txt
- SPK yang dibuat muncul di list
- Klik SPK membuka detail
- Detail menunjukkan status, stage, owner action, dan next action
- Jika status SUBMITTED, next action mengarah ke Negosiasi Phase 2
```

---

## Chunk 1.9 — Audit Trail Foundation

### Tujuan

Setiap action penting harus meninggalkan jejak.

### Deliverables

```txt
lib/audit/
├── audit.types.ts
└── audit.service.ts

features/procurement-negotiation/services/
└── procurement-audit.service.ts
```

### Event audit Phase 1

```txt
SPK_CREATED
SPK_DRAFT_SAVED
SPK_SUBMITTED
SPK_UPDATED
DOCUMENT_UPLOADED
```

### Acceptance criteria

```txt
- Saat SPK dibuat, audit log tercatat
- Saat SPK disubmit, audit log tercatat
- SPK Detail menampilkan ActivityTimeline
- Audit log punya actor, action, timestamp, entityId
```

---

## Chunk 1.10 — Notification Prototype

### Tujuan

Membuat simulasi notification agar sistem terlihat workflow-driven.

### Deliverables

```txt
stores/notification.store.ts

features/procurement-negotiation/services/
└── procurement-notification.service.ts
```

### Notification Phase 1

```txt
SPK Submitted
→ notify Manager / Negotiator

SPK Draft Saved
→ notify Sales only

SPK Needs Revision
→ placeholder untuk Phase 3
```

### Acceptance criteria

```txt
- Setelah submit SPK, notification muncul di Topbar
- Notification berisi source entity SPK
- Klik notification bisa diarahkan ke SPK Detail
```

---

## Chunk 1.11 — Dashboard Projection Phase 1

### Tujuan

Dashboard mulai membaca data dari transaksi SPK, bukan static mock kosong.

### Components

```txt
DashboardSummaryCards
WorkflowPipelineChart
RecentActivityTimeline
PendingApprovalWidget placeholder
```

### Metric Phase 1

```txt
Total SPK
Draft SPK
Submitted SPK
In Negotiation
Waiting Approval
High Value Procurement
Recent Activities
```

### RBAC dashboard

```txt
Sales:
- total SPK miliknya
- draft miliknya
- submitted miliknya

Manager:
- SPK tim
- waiting review placeholder

Owner:
- semua SPK
- high-value procurement
- total pipeline value
```

### Acceptance criteria

```txt
- Dashboard berubah setelah SPK dibuat
- Summary mengikuti role aktif
- Recent activity mengambil data audit/procurement activity
- Metric future module boleh placeholder tetapi struktur datanya sudah ada
```

---

## Chunk 1.12 — Phase 1 Snapshot Hardening

### Tujuan

Menjadikan Phase 1 siap demo kepada owner/client.

### Checklist hardening

```txt
- Empty state
- Loading state
- Error state
- Form validation
- Responsive layout
- Status badge konsisten
- Navigation konsisten
- Demo seed data
- No dead button tanpa label coming soon
- No business logic di UI component
- No mock data direct import dari page
```

### Demo scenario Phase 1

```txt
1. Login sebagai Sales lewat Role Switcher
2. Buka Dashboard
3. Dashboard menunjukkan Total SPK awal
4. Buka SPK Input
5. Isi SPK baru
6. Save Draft
7. Lihat SPK muncul di list sebagai DRAFT
8. Buka detail SPK
9. Submit SPK
10. Status berubah menjadi SUBMITTED
11. Workflow stepper pindah dari SPK Input menuju Negosiasi
12. Audit log bertambah
13. Notification muncul
14. Dashboard summary ikut berubah
15. Switch role ke Manager / Owner
16. Dashboard visibility berubah sesuai RBAC
```

---

# Snapshot Architecture Phase 1

Target visual architecture setelah Chunk 1.12:

```txt
Frontend Prototype Architecture
e-Procurement & Sales Management System

┌──────────────────────────────────────────────┐
│ App Shell                                    │
│ Sidebar | Topbar | Role Switcher | Notify    │
└──────────────────────────────────────────────┘
                    │
                    ▼
┌──────────────────────────────────────────────┐
│ M1 Procurement & Negotiation Management      │
│ SPK Input | SPK List | SPK Detail            │
└──────────────────────────────────────────────┘
                    │
                    ▼
┌──────────────────────────────────────────────┐
│ Workflow Engine Layer                        │
│ Stage | Status | Transition | Next Action    │
└──────────────────────────────────────────────┘
                    │
                    ▼
┌──────────────────────────────────────────────┐
│ Shared Platform Layer                        │
│ RBAC | Audit | Notification | Dashboard      │
└──────────────────────────────────────────────┘
                    │
                    ▼
┌──────────────────────────────────────────────┐
│ Data Access Layer                            │
│ Service | Repository | Mock API Adapter      │
└──────────────────────────────────────────────┘
                    │
                    ▼
┌──────────────────────────────────────────────┐
│ Mock Database                                │
│ SPK | Users | Audit | Notifications          │
└──────────────────────────────────────────────┘
```

---

# Boundary supaya Phase 1 tidak merusak Phase 2–7

## 1. SPK harus menjadi root transaction

Jangan simpan data SPK sebagai form state terpisah. SPK harus punya ID yang nanti dipakai semua modul:

```txt
spkId
→ negotiationId
→ approvalId
→ poId
→ deliveryId
→ bastId
→ invoiceId
→ arId
```

## 2. Workflow stage harus global

Jangan bikin status SPK hanya untuk halaman SPK.

Yang benar:

```ts
currentStage: "SPK_INPUT" | "NEGOTIATION" | "APPROVAL" | "PO_VENDOR" | "DELIVERY" | "BAST" | "INVOICE_FP" | "AR_SP2D";
```

Dengan begitu, saat Phase 2 dibangun, engineer tinggal mengaktifkan stage berikutnya.

## 3. Dashboard jangan hardcode

Dashboard harus membaca projection service.

```txt
procurement-dashboard.service.ts
```

Bukan:

```txt
const totalSPK = 12
```

## 4. RBAC jangan ditanam di component

Jangan:

```tsx
{role === "SALES" && <Button />}
```

Lebih baik:

```tsx
{can(role, "spk:create") && <Button />}
```

## 5. Event harus dibuat sejak awal

Setiap action penting harus menghasilkan event:

```txt
SPK_CREATED
SPK_SUBMITTED
NEGOTIATION_OPENED
APPROVAL_REQUIRED
PO_DRAFT_CREATED
DELIVERY_STARTED
BAST_CONFIRMED
INVOICE_GENERATED
SP2D_ISSUED
AR_CLOSED
```

Walaupun Phase 1 baru memakai dua atau tiga event, struktur event ini menjaga sistem tetap scalable.

---

# Definition of Done Phase 1

Phase 1 dianggap selesai jika engineer bisa membuktikan ini:

```txt
[Architecture]
- Folder modular sudah terbentuk
- Service layer terpisah dari UI
- Mock repository replaceable
- Workflow config tersedia
- RBAC config tersedia
- Audit dan notification service tersedia

[Feature]
- Sales bisa create SPK
- Sales bisa save draft
- Sales bisa submit SPK
- SPK muncul di list
- SPK detail menampilkan status dan workflow
- Dashboard ikut berubah
- Audit trail tercatat
- Notification muncul

[Scalability]
- Negotiation route sudah disiapkan
- Approval route sudah disiapkan
- PO handoff structure sudah disiapkan
- Reports extension tidak mengganggu M1
- Semua future module bisa memakai spkId sebagai root reference
```

---

# Roadmap setelah Phase 1

Setelah Phase 1 selesai, lanjutannya natural seperti ini:

```txt
Phase 2 — Negosiasi
- Vendor Offer
- Vendor Comparison Matrix
- Negotiation Notes
- Selected Vendor
- Submit to Approval

Phase 3 — Approval
- Approval Inbox
- Manager approval
- Finance verification
- Director threshold approval
- Reject / revision flow

Phase 4 — PO Vendor
- Generate PO
- Send to vendor
- Vendor confirmation
- AP preliminary tracking

Phase 5 — Delivery
- Input resi
- Ekspedisi
- Tracking status
- Deadline alert

Phase 6 — BAST
- Upload BAST
- Confirmation
- Delivered status
- Lock for invoice

Phase 7 — Invoice/FP → AR/SP2D
- Invoice generator
- Faktur pajak panel
- SP2D tracking
- Outstanding AR
- Cashflow projection
- Reports export Excel/PDF
```

---

# Kesimpulan engineering

Untuk Chunk 1.1 sampai Phase 1, fokusnya bukan “membuat halaman SPK Input saja”.

Fokus sebenarnya adalah:

> **membangun fondasi workflow transaction system dengan SPK sebagai root entity.**

Kalau Phase 1 dibangun benar, maka Phase 2 sampai Phase 7 tidak perlu membongkar ulang arsitektur. Engineer cukup menambahkan module baru di atas fondasi yang sama:

```txt
Feature Module
→ Hook
→ Service
→ Repository/API Adapter
→ Workflow Event
→ Audit
→ Notification
→ Dashboard Projection
```

Dengan pola ini, sistem tetap **modular, scalable, maintainable, dan reliable**, walaupun saat ini masih berupa **frontend prototype**.