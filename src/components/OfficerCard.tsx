"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Award, ChevronRight } from "lucide-react";
import { cn, fullName, initials, statusLabel, statusColor } from "@/lib/utils";
import type { Officer } from "@/types/officer";

interface OfficerCardProps {
  officer: Officer;
  index: number;
  onClick: () => void;
}

/** Staggered card entrance — แต่ละ Card เลื่อนขึ้นมาทีละชิ้น */
const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.06,
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

/** สีประจำรุ่น (หมุนเวียน) สำหรับ Avatar */
const generationHues = [
  "from-gold-500/30 to-gold-700/20",
  "from-blue-500/30 to-blue-700/20",
  "from-purple-500/30 to-purple-700/20",
  "from-emerald-500/30 to-emerald-700/20",
];

export default function OfficerCard({ officer, index, onClick }: OfficerCardProps) {
  const hue = generationHues[(officer.generation - 1) % generationHues.length];

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -4, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      onClick={onClick}
      className="officer-card glass-card group cursor-pointer"
      aria-label={`ดูข้อมูล ${fullName(officer)}`}
    >
      {/* Shimmer overlay on hover */}
      <div className="shimmer-overlay" aria-hidden />

      <div className="p-5">
        {/* ── Top row: generation badge + status ── */}
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded-lg border border-gold-500/30 bg-gold-500/10 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-gold-300">
            รุ่นที่ {officer.generation}
          </span>
          <span className={cn("status-badge", statusColor[officer.status])}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {statusLabel[officer.status]}
          </span>
        </div>

        {/* ── Avatar + Name ── */}
        <div className="flex items-center gap-3.5">
          {officer.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={officer.avatar}
              alt={fullName(officer)}
              className="h-14 w-14 rounded-xl object-cover ring-2 ring-gold-500/30"
            />
          ) : (
            <div
              className={cn(
                "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-lg font-bold text-white ring-2 ring-gold-500/20",
                hue
              )}
            >
              {initials(officer.firstName, officer.lastName)}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium text-gold-400/80">
              {officer.prefix}
            </p>
            <p className="truncate text-base font-semibold text-white">
              {officer.firstName} {officer.lastName}
            </p>
          </div>
        </div>

        {/* ── Divider ── */}
        <div className="gold-divider my-4" />

        {/* ── Info rows ── */}
        <div className="space-y-2.5 text-sm">
          <div className="flex items-start gap-2 text-navy-200">
            <Award className="mt-0.5 h-4 w-4 shrink-0 text-gold-500/70" />
            <span className="line-clamp-2">{officer.position}</span>
          </div>
          <div className="flex items-start gap-2 text-navy-200">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500/70" />
            <span className="line-clamp-2">{officer.station}</span>
          </div>
          <div className="flex items-center gap-2 text-navy-200">
            <Phone className="h-4 w-4 shrink-0 text-gold-500/70" />
            <span className="font-mono tracking-wide">{officer.phone}</span>
          </div>
        </div>

        {/* ── See more ── */}
        <div className="mt-4 flex items-center justify-end gap-1 text-xs text-gold-500/60 transition-all duration-200 group-hover:text-gold-400">
          <span>ดูรายละเอียด</span>
          <ChevronRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </div>
      </div>

      {/* Bottom gold accent line */}
      <div
        className="h-[2px] w-full transition-all duration-300 group-hover:opacity-100 opacity-0"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.6) 30%, rgba(212,175,55,0.6) 70%, transparent 100%)",
        }}
      />
    </motion.article>
  );
}
