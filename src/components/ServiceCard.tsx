"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface ServiceCardProps {
  title: string;
  desc: string;
  id: string;
  onClick?: (id: string) => void;
}

export default function ServiceCard({
  title,
  desc,
  id,
  onClick,
}: ServiceCardProps) {
  return (
    <motion.button
      onClick={() => onClick?.(id)}
      className="border border-white/[0.08] rounded-2xl md:rounded-[28px] p-5 md:p-8 flex flex-col gap-3 md:gap-8 min-h-auto md:min-h-auto group hover:border-[#6C63FF]/50 hover:bg-white/[0.03] transition-all duration-500 cursor-pointer relative overflow-hidden text-left"
      style={{
        background: "rgba(255,255,255,0.015)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
      }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.2 }}
      whileHover={{
        scale: 1.02,
        y: -4,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      aria-label={`Learn more about ${title}`}
    >
      {/* Glow effect on hover */}
      <div className="relative inset-0 bg-[#6C63FF]/0 group-hover:bg-[#6C63FF]/5 transition-all duration-500" />

      <div className="relative z-10">
        <div className="w-10 h-10 mb-6 md:w-11 md:h-11 rounded-full border border-white/10 flex items-center justify-center text-white/30 group-hover:bg-[#6C63FF] group-hover:text-white group-hover:border-[#6C63FF] transition-all duration-500 flex-shrink-0">
          <ArrowRight
            size={16}
            className="md:hidden transition-transform duration-500 group-hover:rotate-[90deg]"
          />
          <ArrowRight
            size={18}
            className="hidden md:block transition-transform duration-500 group-hover:rotate-[90deg]"
          />
        </div>
        <div className="space-y-2 md:space-y-3">
          <h4 className="text-white font-bold text-sm md:text-[16px] leading-tight group-hover:text-[#6C63FF] transition-colors duration-300">
            {title}
          </h4>
          <p className="text-gray-500 text-xs md:text-[13px] leading-relaxed font-light transition-colors duration-300 group-hover:text-gray-400">
            {desc}
          </p>
        </div>
      </div>
    </motion.button>
  );
}
