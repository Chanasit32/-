#!/usr/bin/env node
/**
 * scripts/import-excel.mjs
 * ─────────────────────────────────────────────────────────
 * แปลงไฟล์ Excel (.xlsx/.xls) หรือ CSV เป็น JSON array
 * และเขียนทับ src/data/officers.ts โดยอัตโนมัติ
 *
 * วิธีใช้:
 *   node scripts/import-excel.mjs <path-to-file>
 *
 * ตัวอย่าง:
 *   node scripts/import-excel.mjs "ทำเนียบเพชร-ประจวบ-1.xlsx"
 *
 * ─── คอลัมน์ที่รองรับในไฟล์ Excel ──────────────────────
 * ปรับชื่อคอลัมน์ใน COLUMN_MAP ให้ตรงกับหัว column ในไฟล์จริง
 */

import * as XLSX from "xlsx";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT = path.join(__dirname, "../src/data/officers.ts");

// ── แมปชื่อคอลัมน์ในไฟล์ Excel → ชื่อ field ใน Officer ──
// ปรับตรงนี้ให้ตรงกับ header จริงในไฟล์ของคุณ
const COLUMN_MAP = {
  // ชื่อ header ใน Excel        : ชื่อ field ใน Officer
  "รุ่น":                         "generation",
  "ยศ":                           "prefix",
  "ชื่อ":                          "firstName",
  "นามสกุล":                      "lastName",
  "ตำแหน่ง":                      "position",
  "สถานีตำรวจ":                   "station",
  "สถานี":                        "station",
  "กองบัญชาการ":                  "command",
  "กองบังคับการ":                 "command",
  "สังกัด":                       "command",
  "จังหวัด":                      "province",
  "เบอร์โทร":                     "phone",
  "โทรศัพท์":                     "phone",
  "เบอร์":                        "phone",
  "LINE ID":                      "lineId",
  "ไลน์":                         "lineId",
  "อีเมล":                        "email",
  "Email":                        "email",
  "เลขประจำตัว":                  "badgeNumber",
  "การศึกษา":                     "education",
  "สถานะ":                        "status",
  "หมายเหตุ":                     "notes",
};

const STATUS_MAP = {
  "ปฏิบัติการ": "active",
  "ปฏิบัติงาน": "active",
  "active":      "active",
  "เกษียณ":      "retired",
  "retired":     "retired",
  "โอนย้าย":     "transferred",
  "transferred": "transferred",
};

function mapRow(row, index) {
  const officer = {
    id: String(index + 1).padStart(3, "0"),
    generation: 1,
    prefix: "",
    firstName: "",
    lastName: "",
    position: "",
    station: "",
    command: "",
    province: "",
    phone: "",
    status: "active",
  };

  for (const [excelCol, fieldName] of Object.entries(COLUMN_MAP)) {
    const value = row[excelCol];
    if (value === undefined || value === null || value === "") continue;
    const strVal = String(value).trim();

    if (fieldName === "generation") {
      // รองรับ "รุ่นที่ 1", "1", "รุ่น 1"
      const num = parseInt(strVal.replace(/[^0-9]/g, ""), 10);
      if (!isNaN(num)) officer.generation = num;
    } else if (fieldName === "status") {
      officer.status = STATUS_MAP[strVal] ?? "active";
    } else {
      officer[fieldName] = strVal;
    }
  }

  return officer;
}

function generateTS(officers) {
  const json = JSON.stringify(officers, null, 2)
    // แปลง double-quote keys เป็น unquoted keys เพื่อให้ดูสวยงาม
    .replace(/"([a-zA-Z_][a-zA-Z0-9_]*)"\s*:/g, "$1:");

  return `import type { Officer } from "@/types/officer";

/**
 * ข้อมูลนำเข้าจาก Excel โดย scripts/import-excel.mjs
 * วันที่นำเข้า: ${new Date().toLocaleDateString("th-TH", {
   year: "numeric", month: "long", day: "numeric",
   hour: "2-digit", minute: "2-digit"
 })}
 */
export const officers: Officer[] = ${json};

/** รายการรุ่นที่ไม่ซ้ำ สำหรับ dropdown */
export const uniqueGenerations = [
  ...new Set(officers.map((o) => o.generation)),
].sort((a, b) => a - b);

/** รายการสถานีตำรวจที่ไม่ซ้ำ สำหรับ dropdown */
export const uniqueStations = [...new Set(officers.map((o) => o.station))].sort();

/** รายการกองบัญชาการ/กองบังคับการที่ไม่ซ้ำ */
export const uniqueCommands = [...new Set(officers.map((o) => o.command))].sort();
`;
}

// ── Main ────────────────────────────────────────────────
const filePath = process.argv[2];
if (!filePath) {
  console.error("❌  ระบุ path ไฟล์ด้วย เช่น:");
  console.error("   node scripts/import-excel.mjs ทำเนียบเพชร-ประจวบ-1.xlsx");
  process.exit(1);
}

const absPath = path.resolve(process.cwd(), filePath);
if (!fs.existsSync(absPath)) {
  console.error(`❌  ไม่พบไฟล์: ${absPath}`);
  process.exit(1);
}

console.log(`📂  อ่านไฟล์: ${absPath}`);

const wb = XLSX.readFile(absPath, { cellDates: true });
const sheetName = wb.SheetNames[0];
const ws = wb.Sheets[sheetName];
const rows = XLSX.utils.sheet_to_json(ws, { defval: "" });

console.log(`📊  Sheet "${sheetName}": พบ ${rows.length} แถว`);

if (rows.length === 0) {
  console.error("❌  ไม่พบข้อมูลในชีต");
  process.exit(1);
}

// แสดง header ที่พบเพื่อให้ปรับ COLUMN_MAP ได้
const headers = Object.keys(rows[0]);
console.log("🔑  คอลัมน์ที่พบ:", headers.join(", "));

const officers = rows.map((row, i) => mapRow(row, i));
const mapped = officers.filter((o) => o.firstName || o.lastName);

console.log(`✅  แมปข้อมูลได้ ${mapped.length} รายชื่อ`);

const tsContent = generateTS(mapped);
fs.writeFileSync(OUTPUT, tsContent, "utf8");

console.log(`💾  เขียนไฟล์สำเร็จ: ${OUTPUT}`);
console.log("🚀  รัน npm run dev แล้วรีเฟรชหน้าเว็บได้เลย");
