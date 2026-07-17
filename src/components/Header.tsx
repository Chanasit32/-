"use client";

import { motion } from "framer-motion";
import { Shield, Users, Star } from "lucide-react";

interface HeaderProps {
  totalCount: number;
}

export default function Header({ totalCount }: HeaderProps) {
  return (
    <header className="pt-12 pb-4 text-center">
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5"
      >
        <Star className="h-3.5 w-3.5 text-gold-400" />
        <span className="text-xs font-medium tracking-widest text-gold-300 uppercase">
          ระบบทำเนียบรุ่น
        </span>
        <Star className="h-3.5 w-3.5 text-gold-400" />
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
      >
        <div className="mb-3 flex items-center justify-center gap-4">
          {/* Left decorative line */}
          <div className="h-px flex-1 max-w-[100px]" style={{ background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.6))" }} />
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold-500/30 bg-gold-500/10">
            <Shield className="h-7 w-7 text-gold-400" />
          </div>
          {/* Right decorative line */}
          <div className="h-px flex-1 max-w-[100px]" style={{ background: "linear-gradient(90deg, rgba(212,175,55,0.6), transparent)" }} />
        </div>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          <span className="text-white">ทำเนียบรุ่น</span>
          <br className="sm:hidden" />
          <span className="text-gold-gradient ml-2">พรานเพชรประจวบ</span>
        </h1>

        <p className="mt-3 text-sm text-navy-300 sm:text-base">
          ค้นหาข้อมูลตำแหน่ง สถานีตำรวจ และข้อมูลติดต่อ
        </p>
      </motion.div>

      {/* Stats pills */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="mt-6 flex items-center justify-center gap-3"
      >
        <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-navy-200">
          <Users className="h-3.5 w-3.5 text-gold-400" />
          <span>
            <span className="font-semibold text-gold-300">{totalCount}</span> รายชื่อ
          </span>
        </div>
      </motion.div>

      {/* Gold divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="gold-divider mt-10"
      />
    </header>
  );
}
