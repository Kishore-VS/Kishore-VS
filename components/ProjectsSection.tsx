"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { MediaSlot } from "@/components/MediaSlot";
import type { ProjectItem, ProjectStatusType } from "@/data/projects";

interface ProjectsSectionProps {
  projects: ProjectItem[];
  mediaAvailable: Record<string, boolean>;
}

const STATUS_BADGE_STYLE: Record<ProjectStatusType, string> = {
  simulation: "border-[#617B61]/70 bg-[#314A37]/25 text-[#F4F4EF]",
  research: "border-[#617B61] bg-[#314A37]/45 text-[#F4F4EF]",
  hardware: "border-[#292F29] bg-[#191D19] text-[#A5AAA2]",
  concept: "border-[#292F29] bg-[#0B0D0B] text-[#A5AAA2]",
};

export function ProjectsSection({
  projects,
  mediaAvailable,
}: ProjectsSectionProps) {
  const [showArchive, setShowArchive] = useState(false);

  const flagshipProjects = projects.filter((p) => p.priorityTier === "flagship");
  const primaryProjects = projects.filter((p) => p.priorityTier === "primary");
  const archiveProjects = projects.filter((p) => p.priorityTier === "archive");

  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className="border-b border-[#292F29] py-24 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:pl-20 lg:pr-10">
        <SectionHeader
          code="SECTION 03 // FEATURED PROJECTS"
          title="Selected Engineering Works"
          subtitle="RF and antenna engineering leads the portfolio, supported by radar control mechanics and deterministic embedded hardware prototypes."
        />

        {/* Flagship Tier: RF & Antenna Projects */}
        <div className="space-y-8">
          {flagshipProjects.map((project, idx) => {
            const imgAvailable = Boolean(mediaAvailable[project.imageSlot.src]);
            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group overflow-hidden border border-[#292F29] bg-[#121512] transition-colors duration-300 hover:border-[#617B61]/75"
              >
                <div className="grid gap-0 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)]">
                  <div className="flex min-w-0 items-center border-b border-[#292F29] bg-[#0B0D0B]/35 p-4 sm:p-6 lg:border-r lg:border-b-0">
                    <MediaSlot
                      src={project.imageSlot.src}
                      alt={project.imageSlot.alt}
                      available={imgAvailable}
                      slotLabel={project.imageSlot.slotLabel}
                      slotHint={project.imageSlot.slotHint}
                      aspectClass="aspect-[4/3]"
                      variant="technical"
                      fallbackDiagram={project.diagramKind}
                      compactWireframe
                    />
                  </div>

                  <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#617B61]">
                          {project.index} · {project.category}
                        </span>
                        <span
                          className={`border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${STATUS_BADGE_STYLE[project.statusType]}`}
                        >
                          {project.statusLabel}
                        </span>
                      </div>

                      <h3 className="mt-3 font-serif text-3xl font-normal text-[#F4F4EF] sm:text-4xl">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="transition-colors hover:text-[#A5AAA2]"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#A5AAA2] sm:text-[15px]">
                        {project.shortDescription}
                      </p>

                      {project.metrics && (
                        <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-[#292F29] py-4">
                          {project.metrics.map((metric) => (
                            <div key={metric.label}>
                              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5AAA2]/80">
                                {metric.label}
                              </dt>
                              <dd className="mt-0.5 font-mono text-xs text-[#F4F4EF]">
                                {metric.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      <ul className="mt-4 space-y-1.5">
                        {project.highlights.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#A5AAA2]"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#617B61]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#292F29] pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#292F29] bg-[#0B0D0B] px-2 py-0.5 font-mono text-[10px] text-[#A5AAA2]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#617B61]/80 bg-[#314A37]/25 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F4EF] transition-all hover:bg-[#314A37]/60"
                      >
                        View Project
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Primary Hardware & Radar Projects (03 - 06) */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {primaryProjects.map((project, idx) => {
            const imgAvailable = Boolean(mediaAvailable[project.imageSlot.src]);
            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group flex min-w-0 flex-col justify-between border border-[#292F29] bg-[#121512] p-5 transition-colors duration-300 hover:border-[#617B61]/70 sm:p-6"
              >
                <div>
                  <MediaSlot
                    src={project.imageSlot.src}
                    alt={project.imageSlot.alt}
                    available={imgAvailable}
                    slotLabel={project.imageSlot.slotLabel}
                    slotHint={project.imageSlot.slotHint}
                    aspectClass="aspect-[16/10]"
                    variant="technical"
                    fallbackDiagram={project.diagramKind}
                    compactWireframe
                  />

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#617B61]">
                      {project.index} · {project.year}
                    </span>
                    <span
                      className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] ${STATUS_BADGE_STYLE[project.statusType]}`}
                    >
                      {project.statusLabel}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-2xl text-[#F4F4EF]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-[#A5AAA2]"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#A5AAA2]">
                    {project.shortDescription}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {project.highlights.slice(0, 2).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#A5AAA2]"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#617B61]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#292F29] pt-4">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#292F29] bg-[#0B0D0B] px-2 py-0.5 font-mono text-[10px] text-[#A5AAA2]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F4EF] transition-colors hover:text-[#617B61]"
                    >
                      View Engineering Dossier
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A5AAA2] hover:text-[#F4F4EF]"
                      >
                        Repo
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Additional Verified Engineering Projects Toggle (Uncrowded Homepage) */}
        {archiveProjects.length > 0 && (
          <div className="mt-10 border border-[#292F29] bg-[#121512]/70">
            <button
              type="button"
              onClick={() => setShowArchive((prev) => !prev)}
              aria-expanded={showArchive}
              className="flex w-full min-h-[52px] items-center justify-between px-6 py-4 text-left transition-colors hover:bg-[#191D19]/70"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#617B61]">
                  Extended Technical Archive
                </span>
                <p className="mt-0.5 font-serif text-xl text-[#F4F4EF]">
                  Additional Embedded, Edge AI &amp; Instrumentation Projects ({archiveProjects.length})
                </p>
              </div>
              <span className="flex h-8 w-8 items-center justify-center border border-[#292F29] text-[#A5AAA2]">
                {showArchive ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>

            {showArchive && (
              <div className="grid gap-4 border-t border-[#292F29] p-6 md:grid-cols-2">
                {archiveProjects.map((project) => {
                  const archiveImgAvailable = Boolean(
                    mediaAvailable[project.imageSlot.src]
                  );
                  return (
                    <div
                      key={project.slug}
                      className="flex min-w-0 flex-col justify-between border border-[#292F29] bg-[#0B0D0B] p-5"
                    >
                      <div>
                        {(archiveImgAvailable ||
                          project.diagramKind !== "none") && (
                          <div className="mb-4">
                            <MediaSlot
                              src={project.imageSlot.src}
                              alt={project.imageSlot.alt}
                              available={archiveImgAvailable}
                              slotLabel={project.imageSlot.slotLabel}
                              slotHint={project.imageSlot.slotHint}
                              aspectClass="aspect-[16/10]"
                              variant="technical"
                              fallbackDiagram={project.diagramKind}
                              compactWireframe
                            />
                          </div>
                        )}
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#617B61]">
                            {project.index}
                          </span>
                          <span className="font-mono text-[10px] text-[#A5AAA2]">
                            {project.statusLabel}
                          </span>
                        </div>
                        <h4 className="mt-2 font-serif text-xl text-[#F4F4EF]">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="hover:text-[#A5AAA2]"
                          >
                            {project.title}
                          </Link>
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-[#A5AAA2]">
                          {project.shortDescription}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#292F29] pt-3">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="border border-[#292F29] px-2 py-0.5 font-mono text-[10px] text-[#A5AAA2]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[#F4F4EF] hover:text-[#617B61]"
                        >
                          Details
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
