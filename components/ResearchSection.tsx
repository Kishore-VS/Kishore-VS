"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import type { PublicationItem } from "@/data/research";

interface ResearchSectionProps {
  interests: string[];
  publications: PublicationItem[];
}

export function ResearchSection({
  interests,
  publications,
}: ResearchSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    publications[0]?.id ?? null
  );

  return (
    <section
      id="research"
      aria-label="Research and Publications"
      className="border-b border-[#292F29] bg-[#121512]/35 py-24 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:pl-20 lg:pr-10">
        <SectionHeader
          code="SECTION 06 // RESEARCH & PUBLICATIONS"
          title="Electromagnetics & Academic Output"
          subtitle="Peer-reviewed publications and active antenna simulation inquiries grounding my work in RF and communication systems."
        />

        {/* Research Interests Strip */}
        <div className="mb-10 border border-[#292F29] bg-[#121512] p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#617B61]">
            Primary Research Directions
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {interests.map((interest) => (
              <span
                key={interest}
                className="border border-[#292F29] bg-[#0B0D0B] px-3 py-1.5 font-mono text-xs text-[#F4F4EF]/90"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Publications List */}
        <div className="space-y-5">
          {publications.map((pub, idx) => {
            const isExpanded = expandedId === pub.id;
            return (
              <motion.article
                key={pub.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="border border-[#292F29] bg-[#121512] p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#617B61]">
                    {pub.index}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="border border-[#292F29] bg-[#0B0D0B] px-2.5 py-0.5 font-mono text-[10px] text-[#A5AAA2]">
                      {pub.year}
                    </span>
                    <span className="border border-[#617B61]/70 bg-[#314A37]/25 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#F4F4EF]">
                      {pub.status}
                    </span>
                  </div>
                </div>

                <h3 className="mt-3 font-serif text-2xl leading-snug text-[#F4F4EF] sm:text-3xl">
                  {pub.title}
                </h3>

                <p className="mt-2.5 text-sm text-[#A5AAA2]">
                  {pub.authors.map((author, aIdx) => {
                    const isSelf = author.toLowerCase().includes("kishore");
                    return (
                      <span key={author}>
                        <span
                          className={
                            isSelf
                              ? "font-medium text-[#F4F4EF] underline decoration-[#617B61] underline-offset-4"
                              : ""
                          }
                        >
                          {author}
                        </span>
                        {aIdx < pub.authors.length - 1 ? ", " : ""}
                      </span>
                    );
                  })}
                </p>

                <p className="mt-2 font-mono text-xs text-[#A5AAA2]/90">
                  {pub.venue} · {pub.publisher}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#292F29] pt-4">
                  {pub.doi && (
                    <span className="font-mono text-[11px] text-[#A5AAA2]">
                      DOI: <span className="text-[#F4F4EF]">{pub.doi}</span>
                    </span>
                  )}

                  {pub.url && (
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[#617B61]/70 bg-[#314A37]/25 px-3 py-1.5 font-mono text-[11px] text-[#F4F4EF] transition-colors hover:bg-[#314A37]/60"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      Read Publication
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId((prev) => (prev === pub.id ? null : pub.id))
                    }
                    aria-expanded={isExpanded}
                    className="ml-auto inline-flex min-h-[36px] items-center gap-1.5 border border-[#292F29] bg-[#0B0D0B] px-3 py-1.5 font-mono text-[11px] text-[#A5AAA2] transition-colors hover:border-[#617B61] hover:text-[#F4F4EF]"
                  >
                    {isExpanded ? "Hide Abstract" : "Abstract & Contribution"}
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {isExpanded && (
                  <div className="mt-5 grid gap-5 border-t border-[#292F29] pt-5 md:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#617B61]">
                        Abstract
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#A5AAA2]">
                        {pub.abstract}
                      </p>
                    </div>
                    <div className="border-l border-[#292F29] pl-0 md:pl-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#617B61]">
                        My Contribution
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#F4F4EF]/90">
                        {pub.contribution}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {pub.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-[#292F29] bg-[#0B0D0B] px-2 py-0.5 font-mono text-[10px] text-[#A5AAA2]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
