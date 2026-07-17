"use client";

import { motion } from "framer-motion";
import { Users, Filter, Plus } from "lucide-react";

interface StatsBarProps {
  total: number;
  shown: number;
  hasFilter: boolean;
  onAddNew: () => void;
}

export default function StatsBar({ total, shown, hasFilter, onAddNew }: StatsBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="mt-5 flex items-center justify-between px-1"
    >
      <div className="flex items-center gap-2 text-sm text-navy-300">
        <Users className="h-4 w-4 text-gold-500/70" />
        {hasFilter ? (
          <span>
            แสดง{" "}
            <span className="font-semibold text-gold-300">{shown}</span>
            {" "}จาก{" "}
            <span className="text-white">{total}</span>
            {" "}รายชื่อ
          </span>
        ) : (
          <span>
            รายชื่อทั้งหมด{" "}
            <span className="font-semibold text-gold-300">{total}</span>
            {" "}คน
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        {hasFilter && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 px-2.5 py-1 text-xs text-gold-300"
          >
            <Filter className="h-3 w-3" />
            กำลังกรอง
          </motion.div>
        )}

        <button
          onClick={onAddNew}
          className="flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-gold-500/10 px-3 py-1 text-xs font-medium text-gold-300 transition-all hover:bg-gold-500/20 hover:text-gold-200"
        >
          <Plus className="h-3.5 w-3.5" />
          เพิ่มรายชื่อ
        </button>
      </div>
    </motion.div>
  );
}
