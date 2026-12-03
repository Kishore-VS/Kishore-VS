"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import type { ExperienceEntry } from "@/data/experience";

export function ExperienceSection({
  entries,
}: {
  entries: ExperienceEntry[];
}) {
  return (
    <section
      id="experience"
      aria-label="Experience and Internships"
      className="border-b border-[#292F29] bg-[#121512]/35 py-24 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:pl-20 lg:pr-10">
        <SectionHeader
          code="SECTION 04 // EXPERIENCE & INTERNSHIPS"
          title="Industrial & Radar Exposure"
          subtitle="Applied engineering internships bridging meteorological radar instrumentation and precision manufacturing automation."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Animated Vertical Timeline Spine */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0 }}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-1.5 w-px bg-[#292F29] sm:left-3"
          />

          <div className="space-y-8">
            {entries.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative border border-[#292F29] bg-[#121512] p-6 sm:p-8"
              >
                {/* Timeline Marker Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-8 -left-[25px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#617B61] bg-[#0B0D0B] sm:-left-[35px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#617B61]" />
                </span>

                <div className="flex flex-col justify-between gap-3 border-b border-[#292F29] pb-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#617B61]">
                      {`${entry.order} // ${entry.type}`}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl text-[#F4F4EF] sm:text-3xl">
                      {entry.organization}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#A5AAA2]">
                      {entry.role}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="font-mono text-xs text-[#F4F4EF]">{entry.period}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#A5AAA2]/80">
                      {entry.location}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#A5AAA2]">
                  {entry.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {entry.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[#F4F4EF]/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#617B61]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#292F29] pt-4">
                  <div className="flex flex-wrap gap-2">
                    {entry.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#292F29] bg-[#0B0D0B] px-2.5 py-1 font-mono text-[11px] text-[#A5AAA2]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {entry.repoUrl && (
                    <a
                      href={entry.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F4F4EF] transition-colors hover:text-[#617B61]"
                    >
                      IMD_GUI- Repository
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
