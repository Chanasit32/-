"use client";

import { useState, useCallback, useEffect } from "react";
import { officers as staticOfficers } from "@/data/officers";
import type { Officer } from "@/types/officer";

const STORAGE_KEY = "police-directory-officers";

function loadFromStorage(): Officer[] {
  if (typeof window === "undefined") return staticOfficers;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return staticOfficers;
    const parsed: Officer[] = JSON.parse(stored);
    // ถ้า static data อัปเดตมีจำนวนมากกว่า ให้ใช้ static เป็น base แล้ว merge การแก้ไข
    // (สำหรับ simplicity ใน version นี้ ใช้ stored ทั้งหมด)
    return parsed;
  } catch {
    return staticOfficers;
  }
}

function generateId(): string {
  return `officer-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * hook สำหรับจัดการรายชื่อข้าราชการตำรวจ
 * — โหลดจาก localStorage (ถ้ามี) หรือจาก static data
 * — บันทึกลง localStorage ทุกครั้งที่มีการเปลี่ยนแปลง
 */
export function useOfficers() {
  const [officers, setOfficers] = useState<Officer[]>(loadFromStorage);

  // persist ลง localStorage ทุกครั้งที่ officers เปลี่ยน
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(officers));
    } catch {
      // ignore quota errors
    }
  }, [officers]);

  /** เพิ่มรายชื่อใหม่ */
  const addOfficer = useCallback((data: Omit<Officer, "id">) => {
    const newOfficer: Officer = { ...data, id: generateId() };
    setOfficers((prev) => [...prev, newOfficer]);
    return newOfficer;
  }, []);

  /** แก้ไขรายชื่อที่มีอยู่ */
  const updateOfficer = useCallback(
    (id: string, data: Partial<Omit<Officer, "id">>) => {
      setOfficers((prev) =>
        prev.map((o) => (o.id === id ? { ...o, ...data } : o))
      );
    },
    []
  );

  /** ลบรายชื่อ (สำรองไว้ใช้ในอนาคต) */
  const deleteOfficer = useCallback((id: string) => {
    setOfficers((prev) => prev.filter((o) => o.id !== id));
  }, []);

  /** รีเซ็ตกลับสู่ข้อมูลต้นฉบับจาก static data */
  const resetToStatic = useCallback(() => {
    setOfficers(staticOfficers);
  }, []);

  return { officers, addOfficer, updateOfficer, deleteOfficer, resetToStatic };
}
