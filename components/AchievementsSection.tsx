"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { MediaSlot } from "@/components/MediaSlot";
import type { AchievementItem } from "@/data/achievements";

interface AchievementsSectionProps {
  achievements: AchievementItem[];
  mediaAvailable: Record<string, boolean>;
}

function AchievementCard({
  item,
  idx,
  mediaAvailable,
}: {
  item: AchievementItem;
  idx: number;
  mediaAvailable: Record<string, boolean>;
}) {
  const isFirstPrize = item.award.toLowerCase().includes("first prize");
  const hasPhotoSlot = Boolean(item.imageSlot);
  const imgAvailable = item.imageSlot
    ? Boolean(mediaAvailable[item.imageSlot.src])
    : false;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: idx * 0.05 }}
      className="flex min-w-0 flex-col justify-between border border-[#292F29] bg-[#121512] p-5 transition-colors hover:border-[#617B61]/70 sm:p-6"
    >
      <div>
        {hasPhotoSlot && item.imageSlot && (
          <div className="mb-5">
            <MediaSlot
              src={item.imageSlot.src}
              alt={item.imageSlot.alt}
              available={imgAvailable}
              slotLabel={item.imageSlot.slotLabel}
              slotHint={item.imageSlot.slotHint}
              aspectClass="aspect-[16/10]"
              variant="gallery"
            />
          </div>
        )}

        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
              isFirstPrize
                ? "border-[#617B61] bg-[#314A37]/35 text-[#F4F4EF]"
                : "border-[#292F29] bg-[#0B0D0B] text-[#A5AAA2]"
            }`}
          >
            <Award className="h-3 w-3 text-[#617B61]" aria-hidden="true" />
            {item.award}
          </span>

          {item.year && (
            <span className="font-mono text-[11px] text-[#A5AAA2]">
              {item.year}
            </span>
          )}
        </div>

        <h3 className="mt-3 font-serif text-2xl text-[#F4F4EF]">
          {item.competition}
        </h3>

        {(item.category || item.project || item.institution) && (
          <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-[#617B61]">
            {item.category && <span>{item.category}</span>}
            {item.project && <span>Project: {item.project}</span>}
            {item.institution && <span>{item.institution}</span>}
          </div>
        )}

        <p className="mt-3 text-sm leading-relaxed text-[#A5AAA2]">
          {item.description}
        </p>
      </div>

      {item.prize && (
        <p className="mt-4 border-t border-[#292F29] pt-3 font-mono text-xs text-[#F4F4EF]">
          Award: {item.prize}
        </p>
      )}
    </motion.article>
  );
}

export function AchievementsSection({
  achievements,
  mediaAvailable,
}: AchievementsSectionProps) {
  const photoAchievements = achievements.filter((a) => Boolean(a.imageSlot));
  const textAchievements = achievements.filter((a) => !a.imageSlot);

  return (
    <section
      id="achievements"
      aria-label="Achievements and Competitions"
      className="border-b border-[#292F29] py-24 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:pl-20 lg:pr-10">
        <SectionHeader
          code="SECTION 05 // ACHIEVEMENTS & COMPETITIONS"
          title="Competitions & Recognition"
          subtitle="Verified prizes, national-level finalist appearances, and hardware project showcases."
        />

        {photoAchievements.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2">
            {photoAchievements.map((item, idx) => (
              <AchievementCard
                key={item.id}
                item={item}
                idx={idx}
                mediaAvailable={mediaAvailable}
              />
            ))}
          </div>
        )}

        {textAchievements.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {textAchievements.map((item, idx) => (
              <AchievementCard
                key={item.id}
                item={item}
                idx={idx + photoAchievements.length}
                mediaAvailable={mediaAvailable}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
