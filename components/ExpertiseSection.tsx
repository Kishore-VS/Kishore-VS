"use client";

import { motion } from "framer-motion";
import { Radio, Cpu, Code2, Film } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import type { ExpertiseCategory } from "@/data/expertise";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "rf-antenna": Radio,
  embedded: Cpu,
  programming: Code2,
  creative: Film,
};

export function ExpertiseSection({
  categories,
}: {
  categories: ExpertiseCategory[];
}) {
  return (
    <section
      id="expertise"
      aria-label="Technical Expertise"
      className="border-b border-[#292F29] bg-[#121512]/35 py-24 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:pl-20 lg:pr-10">
        <SectionHeader
          code="SECTION 02 // TECHNICAL EXPERTISE"
          title="Disciplines & Capabilities"
          subtitle="Structured across electromagnetic engineering, deterministic embedded platforms, software integration, and creative visual media."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {categories.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.id] ?? Radio;
            return (
              <motion.article
                key={cat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`flex flex-col justify-between border bg-[#121512] p-6 sm:p-7 ${
                  cat.primary
                    ? "border-[#617B61]/70 md:col-span-2"
                    : "border-[#292F29]"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#617B61]">
                        {cat.code}
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl text-[#F4F4EF] sm:text-3xl">
                        {cat.title}
                      </h3>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#292F29] bg-[#0B0D0B] text-[#617B61]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A5AAA2]">
                    {cat.subtitle}
                  </p>

                  <ul
                    className={`mt-6 grid gap-2.5 ${
                      cat.primary ? "sm:grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {cat.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-[#F4F4EF]/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#617B61]"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-[#292F29] pt-5">
                  {cat.tools.map((tool) => (
                    <span
                      key={tool}
                      className="border border-[#292F29] bg-[#0B0D0B] px-2.5 py-1 font-mono text-[11px] text-[#A5AAA2]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
