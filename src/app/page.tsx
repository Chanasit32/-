"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearch } from "@/hooks/useSearch";
import { useOfficers } from "@/hooks/useOfficers";
import { uniqueGenerations, uniqueStations, uniqueCommands } from "@/data/officers";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import FilterPanel from "@/components/FilterPanel";
import OfficerCard from "@/components/OfficerCard";
import OfficerModal from "@/components/OfficerModal";
import OfficerFormModal from "@/components/OfficerFormModal";
import StatsBar from "@/components/StatsBar";
import type { Officer } from "@/types/officer";

export default function HomePage() {
  const { officers, addOfficer, updateOfficer } = useOfficers();

  const { results, filters, setSearch, setFilter, resetFilters, hasActiveFilters } =
    useSearch(officers);

  // modal: ดูรายละเอียด
  const [selected, setSelected] = useState<Officer | null>(null);
  // modal: แก้ไข / เพิ่มใหม่
  const [editTarget, setEditTarget] = useState<Officer | "new" | null>(null);

  function handleSave(data: Omit<Officer, "id">) {
    if (editTarget === "new") {
      addOfficer(data);
    } else if (editTarget) {
      updateOfficer(editTarget.id, data);
      // อัปเดต selected ถ้ากำลังดูอยู่ให้ reflect ทันที
      setSelected((prev) => (prev?.id === editTarget.id ? { ...editTarget, ...data } : prev));
    }
    setEditTarget(null);
  }

  return (
    <main className="min-h-screen page-enter">
      {/* ── Background decorative blobs ── */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-gold-500/5 blur-[120px]" />
        <div className="absolute top-1/3 -right-32 h-[500px] w-[500px] rounded-full bg-navy-600/30 blur-[140px]" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-gold-700/8 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <Header totalCount={officers.length} />

        {/* ── Search + Filter section ── */}
        <section className="mt-10 space-y-4">
          <SearchBar value={filters.search} onChange={setSearch} resultCount={results.length} />
          <FilterPanel
            filters={filters}
            generations={uniqueGenerations}
            stations={uniqueStations}
            commands={uniqueCommands}
            onFilter={setFilter}
            onReset={resetFilters}
            hasActive={hasActiveFilters}
          />
        </section>

        {/* ── Stats bar ── */}
        <StatsBar
          total={officers.length}
          shown={results.length}
          hasFilter={hasActiveFilters}
          onAddNew={() => setEditTarget("new")}
        />

        {/* ── Results grid ── */}
        <section className="mt-6" aria-label="รายชื่อข้าราชการตำรวจ">
          <AnimatePresence mode="wait">
            {results.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-24 text-navy-300"
              >
                <span className="text-5xl">🔍</span>
                <p className="mt-4 text-lg font-medium">ไม่พบข้อมูลที่ค้นหา</p>
                <p className="mt-1 text-sm text-navy-400">ลองปรับคำค้นหาหรือตัวกรอง</p>
                {hasActiveFilters && (
                  <button onClick={resetFilters} className="btn-gold mt-6">
                    ล้างตัวกรองทั้งหมด
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              >
                {results.map((officer, index) => (
                  <OfficerCard
                    key={officer.id}
                    officer={officer}
                    index={index}
                    onClick={() => setSelected(officer)}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>

      {/* ── Detail modal ── */}
      <AnimatePresence>
        {selected && !editTarget && (
          <OfficerModal
            officer={selected}
            onClose={() => setSelected(null)}
            onEdit={(o) => {
              setSelected(null);
              setEditTarget(o);
            }}
          />
        )}
      </AnimatePresence>

      {/* ── Add / Edit form modal ── */}
      <AnimatePresence>
        {editTarget !== null && (
          <OfficerFormModal
            officer={editTarget === "new" ? undefined : editTarget}
            onSave={handleSave}
            onClose={() => setEditTarget(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
