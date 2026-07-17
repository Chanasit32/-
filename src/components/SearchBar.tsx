"use client";

import { useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  resultCount: number;
}

export default function SearchBar({ value, onChange, resultCount }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClear = useCallback(() => {
    onChange("");
    inputRef.current?.focus();
  }, [onChange]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="relative"
    >
      <div
        className={cn(
          "glass-card flex items-center gap-3 px-5 py-4 transition-all duration-300",
          value
            ? "shadow-gold-glow"
            : "shadow-[0_4px_24px_rgba(0,0,0,0.3)]"
        )}
      >
        {/* Search icon */}
        <Search
          className={cn(
            "h-5 w-5 shrink-0 transition-colors duration-200",
            value ? "text-gold-400" : "text-navy-300"
          )}
        />

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          placeholder="ค้นหา ชื่อ-สกุล, รุ่น, ตำแหน่ง, สถานีตำรวจ, เบอร์โทร..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="search-input text-base font-light"
          aria-label="ค้นหาข้าราชการตำรวจ"
          autoComplete="off"
          spellCheck={false}
        />

        {/* Result badge */}
        {value && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="shrink-0 rounded-full bg-gold-500/20 px-2.5 py-0.5 text-xs font-medium text-gold-300"
          >
            {resultCount} รายการ
          </motion.span>
        )}

        {/* Clear button */}
        {value && (
          <motion.button
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0 }}
            onClick={handleClear}
            aria-label="ล้างคำค้นหา"
            className="shrink-0 rounded-lg p-1 text-navy-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </motion.button>
        )}
      </div>

      {/* Animated bottom highlight */}
      <motion.div
        className="absolute bottom-0 left-6 right-6 h-px rounded-full"
        style={{
          background: value
            ? "linear-gradient(90deg, transparent, #d4af37, transparent)"
            : "transparent",
        }}
        animate={{ opacity: value ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}
