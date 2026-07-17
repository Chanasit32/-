"use client";

import { useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  X,
  Phone,
  Mail,
  MessageSquare,
  MapPin,
  Award,
  BookOpen,
  Hash,
  Shield,
  StickyNote,
  Pencil,
} from "lucide-react";
import { cn, fullName, initials, statusLabel, statusColor } from "@/lib/utils";
import type { Officer } from "@/types/officer";

interface OfficerModalProps {
  officer: Officer;
  onClose: () => void;
  onEdit: (officer: Officer) => void;
}

interface InfoRowProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  mono?: boolean;
  copyable?: boolean;
}

function InfoRow({ icon, label, value, mono, copyable }: InfoRowProps) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3 py-3">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold-500/10 text-gold-400">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-navy-400">{label}</p>
        <p
          className={cn(
            "mt-0.5 text-sm text-white",
            mono && "font-mono tracking-wide",
            copyable && "cursor-pointer transition-colors hover:text-gold-300"
          )}
          onClick={copyable ? () => navigator.clipboard?.writeText(value) : undefined}
          title={copyable ? "คลิกเพื่อคัดลอก" : undefined}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

const generationHues = [
  "from-gold-500/30 to-gold-700/20",
  "from-blue-500/30 to-blue-700/20",
  "from-purple-500/30 to-purple-700/20",
  "from-emerald-500/30 to-emerald-700/20",
];

export default function OfficerModal({ officer, onClose, onEdit }: OfficerModalProps) {
  const hue = generationHues[(officer.generation - 1) % generationHues.length];

  // Close on Escape key
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    // Prevent background scroll
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [handleKey]);

  return (
    <>
      {/* ── Backdrop ── */}
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />

      {/* ── Drawer / Modal ── */}
      <motion.aside
        key="drawer"
        initial={{ x: "100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: "100%", opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col"
        aria-label={`รายละเอียด ${fullName(officer)}`}
        role="dialog"
        aria-modal
      >
        {/* Glass panel */}
        <div className="flex h-full flex-col overflow-hidden border-l border-gold-500/20 bg-navy-950/95 backdrop-blur-2xl">
          {/* ── Header ── */}
          <div className="relative overflow-hidden p-6 pb-0">
            {/* Gradient blob */}
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full opacity-30 blur-3xl"
              style={{ background: "radial-gradient(circle, #d4af37 0%, transparent 70%)" }}
              aria-hidden
            />

            {/* Close button */}
            <div className="mb-5 flex justify-end">
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-navy-300 transition-all hover:bg-white/10 hover:text-white"
                aria-label="ปิด"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Profile section */}
            <div className="flex items-center gap-4">
              {officer.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={officer.avatar}
                  alt={fullName(officer)}
                  className="h-20 w-20 rounded-2xl object-cover ring-2 ring-gold-500/40"
                />
              ) : (
                <div
                  className={cn(
                    "flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl font-bold text-white ring-2 ring-gold-500/30",
                    hue
                  )}
                >
                  {initials(officer.firstName, officer.lastName)}
                </div>
              )}

              <div>
                <p className="text-sm font-medium text-gold-400">{officer.prefix}</p>
                <h2 className="mt-0.5 text-xl font-bold text-white">
                  {officer.firstName} {officer.lastName}
                </h2>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <span className="rounded-lg border border-gold-500/30 bg-gold-500/10 px-2 py-0.5 text-xs font-semibold text-gold-300">
                    รุ่นที่ {officer.generation}
                  </span>
                  <span className={cn("status-badge", statusColor[officer.status])}>
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {statusLabel[officer.status]}
                  </span>
                </div>
              </div>
            </div>

            {/* Gold divider */}
            <div className="gold-divider mt-6" />
          </div>

          {/* ── Scrollable body ── */}
          <div className="flex-1 overflow-y-auto px-6 pb-6">
            {/* Position section */}
            <div className="mt-4">
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-gold-500/60">
                ข้อมูลราชการ
              </p>
              <div className="divide-y divide-white/5 rounded-xl border border-white/8 bg-white/3">
                <InfoRow
                  icon={<Award className="h-4 w-4" />}
                  label="ตำแหน่ง"
                  value={officer.position}
                />
                <InfoRow
                  icon={<Shield className="h-4 w-4" />}
                  label="สถานีตำรวจ"
                  value={officer.station}
                />
                <InfoRow
                  icon={<MapPin className="h-4 w-4" />}
                  label="กองบัญชาการ / กองบังคับการ"
                  value={officer.command}
                />
                {officer.badgeNumber && (
                  <InfoRow
                    icon={<Hash className="h-4 w-4" />}
                    label="เลขประจำตัว"
                    value={officer.badgeNumber}
                    mono
                  />
                )}
                {officer.education && (
                  <InfoRow
                    icon={<BookOpen className="h-4 w-4" />}
                    label="การศึกษา"
                    value={officer.education}
                  />
                )}
              </div>
            </div>

            {/* Contact section */}
            <div className="mt-5">
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-gold-500/60">
                ข้อมูลติดต่อ
              </p>
              <div className="divide-y divide-white/5 rounded-xl border border-white/8 bg-white/3">
                <InfoRow
                  icon={<Phone className="h-4 w-4" />}
                  label="เบอร์โทรศัพท์"
                  value={officer.phone}
                  mono
                  copyable
                />
                {officer.lineId && (
                  <InfoRow
                    icon={<MessageSquare className="h-4 w-4" />}
                    label="LINE ID"
                    value={officer.lineId}
                    mono
                    copyable
                  />
                )}
                {officer.email && (
                  <InfoRow
                    icon={<Mail className="h-4 w-4" />}
                    label="อีเมล"
                    value={officer.email}
                    copyable
                  />
                )}
              </div>
            </div>

            {/* Notes section */}
            {officer.notes && (
              <div className="mt-5">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-gold-500/60">
                  หมายเหตุ
                </p>
                <div className="rounded-xl border border-white/8 bg-white/3 p-4">
                  <div className="flex items-start gap-3">
                    <StickyNote className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                    <p className="text-sm leading-relaxed text-navy-200">{officer.notes}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ── Footer ── */}
          <div className="border-t border-white/8 px-6 py-4">
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-medium text-navy-300 transition-all hover:bg-white/10 hover:text-white"
              >
                ปิด
              </button>
              <button
                onClick={() => onEdit(officer)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gold-500/40 bg-gold-500/10 py-2.5 text-sm font-medium text-gold-300 transition-all hover:bg-gold-500/20 hover:text-gold-200"
              >
                <Pencil className="h-4 w-4" />
                แก้ไขข้อมูล
              </button>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
