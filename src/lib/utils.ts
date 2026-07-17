import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** แสดงชื่อเต็ม เช่น "พ.ต.อ. สมชาย ใจดีมาก" */
export function fullName(officer: { prefix: string; firstName: string; lastName: string }) {
  return `${officer.prefix} ${officer.firstName} ${officer.lastName}`;
}

/** ตัวอักษรย่อสำหรับ Avatar fallback เช่น "ส.ใ" */
export function initials(firstName: string, lastName: string) {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`;
}

/** แปลง status เป็นข้อความไทย */
export const statusLabel: Record<string, string> = {
  active: "ปฏิบัติการ",
  retired: "เกษียณ",
  transferred: "โอนย้าย",
};

export const statusColor: Record<string, string> = {
  active: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  retired: "bg-slate-500/20 text-slate-300 border-slate-500/30",
  transferred: "bg-amber-500/20 text-amber-300 border-amber-500/30",
};
