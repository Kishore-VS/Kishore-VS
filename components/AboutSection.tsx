"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import type { ProfileData } from "@/data/profile";

export function AboutSection({ profile }: { profile: ProfileData }) {
  return (
    <section
      id="about"
      aria-label="About Me"
      className="border-b border-[#292F29] py-24 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:pl-20 lg:pr-10">
        <SectionHeader
          code="SECTION 01 // ABOUT ME"
          title="Engineering Profile"
          subtitle={`${profile.department} · ${profile.institution}`}
        />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
          >
            <p className="font-serif text-2xl leading-snug text-[#F4F4EF] sm:text-3xl">
              “{profile.about.lead}”
            </p>

            <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-[#A5AAA2]">
              {profile.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col justify-between gap-4"
          >
            <div className="space-y-4">
              {profile.about.pillars.map((pillar) => (
                <div
                  key={pillar.code}
                  className="border border-[#292F29] bg-[#121512] p-5 transition-colors hover:border-[#617B61]/60"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#617B61]">
                    {pillar.code}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl text-[#F4F4EF]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A5AAA2]">
                    {pillar.summary}
                  </p>
                </div>
              ))}
            </div>

            <div className="border border-[#292F29] bg-[#191D19]/60 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#617B61]">
                Current Focus
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#A5AAA2]">
                {profile.availabilityNote}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
