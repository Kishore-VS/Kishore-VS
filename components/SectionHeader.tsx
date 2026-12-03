"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  code: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ code, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 border-b border-[#292F29] pb-8 md:mb-16"
    >
      <div className="mb-3 flex items-center gap-3">
        <span className="inline-block h-px w-6 bg-[#617B61]" aria-hidden="true" />
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#617B61]">
          {code}
        </p>
      </div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h2 className="font-serif text-4xl font-normal tracking-tight text-[#F4F4EF] sm:text-5xl">
          {title}
        </h2>
        {subtitle && (
          <p className="max-w-md text-sm leading-relaxed text-[#A5AAA2]">
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}
