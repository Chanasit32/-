"use client";

import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FilterState } from "@/types/officer";
import { statusLabel } from "@/lib/utils";

interface FilterPanelProps {
  filters: FilterState;
  generations: number[];
  stations: string[];
  commands: string[];
  onFilter: (key: Exclude<keyof FilterState, "search">, value: string) => void;
  onReset: () => void;
  hasActive: boolean;
}

interface SelectProps {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
  placeholder: string;
}

function GoldSelect({ label, value, options, onChange, placeholder }: SelectProps) {
  return (
    <div className="relative min-w-[160px] flex-1">
      <label className="mb-1.5 block text-xs font-medium text-navy-300/80">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "w-full appearance-none rounded-xl border px-3 py-2.5 pr-8 text-sm",
            "bg-navy-900/60 backdrop-blur-sm transition-all duration-200",
            "focus:outline-none focus:ring-1",
            value
              ? "border-gold-500/50 text-white focus:ring-gold-500/40 focus:border-gold-400"
              : "border-white/10 text-navy-300 focus:ring-navy-400/40 focus:border-white/20"
          )}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-navy-900 text-white">
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className={cn(
            "pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors",
            value ? "text-gold-400" : "text-navy-400"
          )}
        />
      </div>
    </div>
  );
}

export default function FilterPanel({
  filters,
  generations,
  stations,
  commands,
  onFilter,
  onReset,
  hasActive,
}: FilterPanelProps) {
  const generationOpts = generations.map((g) => ({
    value: String(g),
    label: `รุ่นที่ ${g}`,
  }));

  const stationOpts = stations.map((s) => ({ value: s, label: s }));
  const commandOpts = commands.map((c) => ({ value: c, label: c }));
  const statusOpts = Object.entries(statusLabel).map(([k, v]) => ({
    value: k,
    label: v,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="glass-card p-4"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium text-navy-200">
          <SlidersHorizontal className="h-4 w-4 text-gold-400" />
          <span>ตัวกรองขั้นสูง</span>
          {hasActive && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-500 text-[10px] font-bold text-navy-950"
            >
              !
            </motion.span>
          )}
        </div>

        <AnimatePresence>
          {hasActive && (
            <motion.button
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              onClick={onReset}
              className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-navy-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
              ล้างทั้งหมด
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap gap-3">
        <GoldSelect
          label="รุ่น"
          value={filters.generation}
          options={generationOpts}
          onChange={(v) => onFilter("generation", v)}
          placeholder="ทุกรุ่น"
        />
        <GoldSelect
          label="สถานีตำรวจ"
          value={filters.station}
          options={stationOpts}
          onChange={(v) => onFilter("station", v)}
          placeholder="ทุกสถานี"
        />
        <GoldSelect
          label="กองบัญชาการ / กองบังคับการ"
          value={filters.command}
          options={commandOpts}
          onChange={(v) => onFilter("command", v)}
          placeholder="ทุกสังกัด"
        />
        <GoldSelect
          label="สถานะ"
          value={filters.status}
          options={statusOpts}
          onChange={(v) => onFilter("status", v)}
          placeholder="ทุกสถานะ"
        />
      </div>
    </motion.div>
  );
}
