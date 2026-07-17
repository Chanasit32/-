"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { X, Save, UserPlus, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Officer } from "@/types/officer";

// ─── Types ────────────────────────────────────────────────────────────────────

interface OfficerFormModalProps {
  /** ถ้ามี officer → edit mode; ถ้าไม่มี → add mode */
  officer?: Officer;
  onSave: (data: Omit<Officer, "id">) => void;
  onClose: () => void;
}

type FormData = Omit<Officer, "id">;

// ─── Constants ────────────────────────────────────────────────────────────────

const PREFIXES = [
  "พล.ต.อ.",
  "พล.ต.ท.",
  "พล.ต.ต.",
  "พ.ต.อ.",
  "พ.ต.ท.",
  "พ.ต.ต.",
  "ร.ต.อ.",
  "ร.ต.ท.",
  "ร.ต.ต.",
  "ด.ต.",
  "จ.ส.ต.",
  "ส.ต.อ.",
  "ส.ต.ท.",
  "ส.ต.ต.",
  "ว่าที่ พ.ต.อ.",
  "ว่าที่ พ.ต.ท.",
  "ว่าที่ พ.ต.ต.",
];

const STATUS_OPTIONS: { value: Officer["status"]; label: string }[] = [
  { value: "active", label: "ปฏิบัติการ" },
  { value: "retired", label: "เกษียณ / อดีต" },
  { value: "transferred", label: "โอนย้าย / ลาออก" },
];

const EMPTY_FORM: FormData = {
  generation: 0,
  prefix: "พ.ต.อ.",
  firstName: "",
  lastName: "",
  position: "",
  station: "",
  command: "",
  province: "",
  phone: "",
  status: "active",
  lineId: "",
  email: "",
  badgeNumber: "",
  education: "",
  notes: "",
  avatar: "",
};

// ─── Sub-components ───────────────────────────────────────────────────────────

interface FieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}

function Field({ label, required, error, children }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-navy-300/80">
        {label}
        {required && <span className="ml-1 text-gold-400">*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-white/10 bg-navy-900/60 px-3 py-2.5 text-sm text-white placeholder-navy-400 backdrop-blur-sm transition-all focus:border-gold-500/50 focus:outline-none focus:ring-1 focus:ring-gold-500/30";

const selectCls =
  "w-full appearance-none rounded-xl border border-white/10 bg-navy-900/60 px-3 py-2.5 text-sm text-white backdrop-blur-sm transition-all focus:border-gold-500/50 focus:outline-none focus:ring-1 focus:ring-gold-500/30";

// ─── Main Component ───────────────────────────────────────────────────────────

export default function OfficerFormModal({ officer, onSave, onClose }: OfficerFormModalProps) {
  const isEdit = !!officer;

  const [form, setForm] = useState<FormData>(() => {
    if (!officer) return EMPTY_FORM;
    return {
      generation: officer.generation,
      prefix: officer.prefix,
      firstName: officer.firstName,
      lastName: officer.lastName,
      position: officer.position,
      station: officer.station,
      command: officer.command,
      province: officer.province,
      phone: officer.phone,
      status: officer.status,
      lineId: officer.lineId ?? "",
      email: officer.email ?? "",
      badgeNumber: officer.badgeNumber ?? "",
      education: officer.education ?? "",
      notes: officer.notes ?? "",
      avatar: officer.avatar ?? "",
    };
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  // ปิดด้วย Escape
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [handleKey]);

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate(): boolean {
    const errs: Partial<Record<keyof FormData, string>> = {};
    if (!form.firstName.trim()) errs.firstName = "กรุณาระบุชื่อ";
    if (!form.lastName.trim()) errs.lastName = "กรุณาระบุนามสกุล";
    if (!form.generation || form.generation <= 0) errs.generation = "กรุณาระบุรุ่น (ตัวเลข > 0)";
    if (!form.position.trim()) errs.position = "กรุณาระบุตำแหน่ง";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    // clean optional empty strings → undefined
    const payload: FormData = {
      ...form,
      lineId: form.lineId?.trim() || undefined,
      email: form.email?.trim() || undefined,
      badgeNumber: form.badgeNumber?.trim() || undefined,
      education: form.education?.trim() || undefined,
      notes: form.notes?.trim() || undefined,
      avatar: form.avatar?.trim() || undefined,
    };
    onSave(payload);
  }

  return (
    <>
      {/* Backdrop */}
      <motion.div
        key="form-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />

      {/* Drawer */}
      <motion.aside
        key="form-drawer"
        initial={{ x: "100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: "100%", opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed right-0 top-0 z-50 flex h-full w-full max-w-lg flex-col"
        aria-label={isEdit ? "แก้ไขข้อมูล" : "เพิ่มรายชื่อใหม่"}
        role="dialog"
        aria-modal
      >
        <div className="flex h-full flex-col overflow-hidden border-l border-gold-500/20 bg-navy-950/95 backdrop-blur-2xl">
          {/* Header */}
          <div className="shrink-0 border-b border-white/8 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold-500/15 text-gold-400">
                  {isEdit ? <Pencil className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">
                    {isEdit ? "แก้ไขข้อมูล" : "เพิ่มรายชื่อใหม่"}
                  </h2>
                  {isEdit && (
                    <p className="text-xs text-navy-400">
                      {officer.prefix} {officer.firstName} {officer.lastName}
                    </p>
                  )}
                </div>
              </div>
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-navy-300 transition-all hover:bg-white/10 hover:text-white"
                aria-label="ปิด"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Scrollable body — div scrolls, form is just a wrapper */}
          <div className="flex-1 min-h-0 overflow-y-auto">
          <form
            id="officer-form"
            onSubmit={handleSubmit}
            className="px-6 py-5 space-y-5"
            noValidate
          >
            {/* ─── Section: ข้อมูลส่วนตัว ─── */}
            <fieldset className="space-y-4">
              <legend className="text-xs font-semibold uppercase tracking-widest text-gold-500/60 pb-1">
                ข้อมูลส่วนตัว
              </legend>

              {/* ยศ + รุ่น */}
              <div className="grid grid-cols-2 gap-3">
                <Field label="ยศ" required>
                  <select
                    className={selectCls}
                    value={form.prefix}
                    onChange={(e) => set("prefix", e.target.value)}
                  >
                    {PREFIXES.map((p) => (
                      <option key={p} value={p} className="bg-navy-900">
                        {p}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="รุ่นที่" required error={errors.generation}>
                  <input
                    type="number"
                    min={1}
                    className={cn(inputCls, errors.generation && "border-red-500/60")}
                    placeholder="เช่น 52"
                    value={form.generation || ""}
                    onChange={(e) => set("generation", parseInt(e.target.value) || 0)}
                  />
                </Field>
              </div>

              {/* ชื่อ + นามสกุล */}
              <div className="grid grid-cols-2 gap-3">
                <Field label="ชื่อ" required error={errors.firstName}>
                  <input
                    type="text"
                    className={cn(inputCls, errors.firstName && "border-red-500/60")}
                    placeholder="ชื่อจริง"
                    value={form.firstName}
                    onChange={(e) => set("firstName", e.target.value)}
                  />
                </Field>

                <Field label="นามสกุล" required error={errors.lastName}>
                  <input
                    type="text"
                    className={cn(inputCls, errors.lastName && "border-red-500/60")}
                    placeholder="นามสกุล"
                    value={form.lastName}
                    onChange={(e) => set("lastName", e.target.value)}
                  />
                </Field>
              </div>
            </fieldset>

            {/* ─── Section: ข้อมูลราชการ ─── */}
            <fieldset className="space-y-4">
              <legend className="text-xs font-semibold uppercase tracking-widest text-gold-500/60 pb-1">
                ข้อมูลราชการ
              </legend>

              <Field label="ตำแหน่ง" required error={errors.position}>
                <input
                  type="text"
                  className={cn(inputCls, errors.position && "border-red-500/60")}
                  placeholder="เช่น ผกก.สภ.เมืองประจวบฯ"
                  value={form.position}
                  onChange={(e) => set("position", e.target.value)}
                />
              </Field>

              <Field label="สถานีตำรวจ">
                <input
                  type="text"
                  className={inputCls}
                  placeholder="เช่น สภ.เมืองประจวบคีรีขันธ์"
                  value={form.station}
                  onChange={(e) => set("station", e.target.value)}
                />
              </Field>

              <Field label="กองบัญชาการ / กองบังคับการ">
                <input
                  type="text"
                  className={inputCls}
                  placeholder="เช่น ตำรวจภูธรจังหวัดประจวบฯ"
                  value={form.command}
                  onChange={(e) => set("command", e.target.value)}
                />
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="จังหวัด">
                  <input
                    type="text"
                    className={inputCls}
                    placeholder="เช่น ประจวบคีรีขันธ์"
                    value={form.province}
                    onChange={(e) => set("province", e.target.value)}
                  />
                </Field>

                <Field label="สถานะ" required>
                  <select
                    className={selectCls}
                    value={form.status}
                    onChange={(e) => set("status", e.target.value as Officer["status"])}
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value} className="bg-navy-900">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Field label="เลขประจำตัว">
                  <input
                    type="text"
                    className={inputCls}
                    placeholder="Badge number"
                    value={form.badgeNumber}
                    onChange={(e) => set("badgeNumber", e.target.value)}
                  />
                </Field>

                <Field label="การศึกษา">
                  <input
                    type="text"
                    className={inputCls}
                    placeholder="เช่น รร.นรต. รุ่นที่ 52"
                    value={form.education}
                    onChange={(e) => set("education", e.target.value)}
                  />
                </Field>
              </div>
            </fieldset>

            {/* ─── Section: ข้อมูลติดต่อ ─── */}
            <fieldset className="space-y-4">
              <legend className="text-xs font-semibold uppercase tracking-widest text-gold-500/60 pb-1">
                ข้อมูลติดต่อ
              </legend>

              <Field label="เบอร์โทรศัพท์">
                <input
                  type="tel"
                  className={inputCls}
                  placeholder="0xx-xxx-xxxx"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                />
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="LINE ID">
                  <input
                    type="text"
                    className={inputCls}
                    placeholder="line_id"
                    value={form.lineId}
                    onChange={(e) => set("lineId", e.target.value)}
                  />
                </Field>

                <Field label="อีเมล">
                  <input
                    type="email"
                    className={inputCls}
                    placeholder="email@police.go.th"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                  />
                </Field>
              </div>
            </fieldset>

            {/* ─── Section: หมายเหตุ ─── */}
            <fieldset className="space-y-4">
              <legend className="text-xs font-semibold uppercase tracking-widest text-gold-500/60 pb-1">
                หมายเหตุ
              </legend>

              <Field label="หมายเหตุ">
                <textarea
                  rows={3}
                  className={cn(inputCls, "resize-none")}
                  placeholder="บันทึกเพิ่มเติม…"
                  value={form.notes}
                  onChange={(e) => set("notes", e.target.value)}
                />
              </Field>
            </fieldset>
          </form>
          </div>

          {/* Footer */}
          <div className="shrink-0 border-t border-white/8 px-6 py-4">
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-medium text-navy-300 transition-all hover:bg-white/10 hover:text-white"
              >
                ยกเลิก
              </button>
              <button
                form="officer-form"
                type="submit"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gold-500 py-2.5 text-sm font-semibold text-navy-950 transition-all hover:bg-gold-400 active:scale-[0.98]"
              >
                <Save className="h-4 w-4" />
                {isEdit ? "บันทึกการแก้ไข" : "เพิ่มรายชื่อ"}
              </button>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
