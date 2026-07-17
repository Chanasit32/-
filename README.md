# ทำเนียบรุ่นข้าราชการตำรวจ 🚔

Web Application สำหรับค้นหาทำเนียบรุ่นข้าราชการตำรวจ — สร้างด้วย Next.js 16, Tailwind CSS, และ Framer Motion

---

## 🚀 เริ่มต้นใช้งาน

```bash
# 1. ติดตั้ง dependencies
npm install

# 2. รัน development server
npm run dev

# 3. เปิดเบราว์เซอร์ที่
http://localhost:3000
```

---

## 📊 นำเข้าข้อมูลจากไฟล์ Excel

วางไฟล์ `.xlsx` ไว้ในโฟลเดอร์โปรเจกต์ แล้วรัน:

```bash
node scripts/import-excel.mjs "ชื่อไฟล์.xlsx"

# ตัวอย่าง:
node scripts/import-excel.mjs "ทำเนียบเพชร-ประจวบ-1.xlsx"
```

สคริปต์จะ:
1. อ่านข้อมูลจากชีตแรกของ Excel
2. แสดงรายชื่อคอลัมน์ที่พบ
3. เขียนทับ `src/data/officers.ts` โดยอัตโนมัติ
4. รีเฟรชหน้าเว็บได้เลย (Hot Reload)

### ปรับ Column Mapping

เปิดไฟล์ `scripts/import-excel.mjs` แล้วแก้ `COLUMN_MAP` ให้ตรงกับชื่อ header จริงในไฟล์ Excel ของคุณ:

```js
const COLUMN_MAP = {
  "ชื่อ header ในไฟล์ Excel": "ชื่อ field ใน Officer",
  // ...
};
```

---

## 📁 โครงสร้างโปรเจกต์

```
src/
├── app/
│   ├── globals.css       — Custom styles, glass morphism, animations
│   ├── layout.tsx        — Root layout
│   └── page.tsx          — หน้าหลัก SPA
├── components/
│   ├── Header.tsx        — โลโก้ + ชื่อระบบ + สถิติ
│   ├── SearchBar.tsx     — ค้นหาจากทุกฟิลด์
│   ├── FilterPanel.tsx   — Dropdown: รุ่น, สถานี, สังกัด, สถานะ
│   ├── OfficerCard.tsx   — Card รายชื่อ + animation
│   ├── OfficerModal.tsx  — Side drawer รายละเอียด
│   └── StatsBar.tsx      — แสดงจำนวนผลลัพธ์
├── data/
│   └── officers.ts       — ข้อมูล (แก้ตรงนี้หรือใช้ script import)
├── hooks/
│   └── useSearch.ts      — Logic ค้นหา + กรอง
├── lib/
│   └── utils.ts          — Utility functions
└── types/
    └── officer.ts        — TypeScript interface
```

---

## 🎨 Design System

| ชั้น | สี | ค่า |
|---|---|---|
| พื้นหลัง | Deep Navy | `#050b24` → `#0d1a5a` |
| Card | Glass Navy | `rgba(14,27,86,0.55)` + blur |
| Accent | Metallic Gold | `#d4af37` |
| Text หลัก | White | `#f0f4ff` |
| Text รอง | Navy 300 | `#a5b7ef` |

---

## 🔧 โครงสร้าง Officer Interface

```typescript
interface Officer {
  id: string;
  generation: number;     // รุ่น
  prefix: string;         // ยศ เช่น พ.ต.อ.
  firstName: string;
  lastName: string;
  position: string;       // ตำแหน่ง
  station: string;        // สถานีตำรวจ
  command: string;        // กองบัญชาการ/กองบังคับการ
  province: string;       // จังหวัด
  phone: string;
  lineId?: string;        // optional
  email?: string;         // optional
  badgeNumber?: string;   // เลขประจำตัว
  education?: string;     // การศึกษา
  status: "active" | "retired" | "transferred";
  notes?: string;
  avatar?: string;        // URL รูปภาพ
}
```

---

## 🛠 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Excel Import:** SheetJS (xlsx)
- **Language:** TypeScript
