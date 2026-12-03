"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Aperture,
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  Play,
  X,
} from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { MediaSlot } from "@/components/MediaSlot";
import {
  CREATIVE_CATEGORIES,
  CREATIVE_CHANNELS,
  type CreativeCategory,
  type CreativeWorkItem,
} from "@/data/creative";

interface CreativeSectionProps {
  works: CreativeWorkItem[];
  mediaAvailable: Record<string, boolean>;
}

const ASPECT_CLASS_MAP: Record<CreativeWorkItem["aspectRatio"], string> = {
  "4/5": "aspect-[4/5]",
  "16/10": "aspect-[16/10]",
  "1/1": "aspect-square",
};

export function CreativeSection({ works, mediaAvailable }: CreativeSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<CreativeCategory>("All");
  const [activeWork, setActiveWork] = useState<CreativeWorkItem | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const filtered =
    selectedCategory === "All"
      ? works
      : works.filter((w) => w.category === selectedCategory);

  const openModal = (work: CreativeWorkItem) => {
    setActiveWork(work);
    setSlideIndex(0);
  };

  useEffect(() => {
    if (!activeWork) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveWork(null);
      } else if (activeWork.slides && activeWork.slides.length > 1) {
        if (e.key === "ArrowRight") {
          setSlideIndex((prev) => (prev + 1) % activeWork.slides!.length);
        } else if (e.key === "ArrowLeft") {
          setSlideIndex(
            (prev) =>
              (prev - 1 + activeWork.slides!.length) % activeWork.slides!.length
          );
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeWork]);

  const currentModalSrc =
    activeWork?.slides && activeWork.slides.length > 0
      ? activeWork.slides[slideIndex]
      : activeWork?.imageSlot.src ?? "";

  return (
    <section
      id="creative"
      aria-label="Creative Portfolio"
      className="border-b border-[#292F29] py-24 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:pl-20 lg:pr-10">
        <SectionHeader
          code="SECTION 07 // CREATIVE PORTFOLIO"
          title="Visual Design & Media Craft"
          subtitle="Graphic composition, poster series, video editing reels, and visual framing complementing my engineering practice."
        />

        {/* Category Filter Tabs & Creator Channels */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter creative works"
          >
            {CREATIVE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "border-[#617B61] bg-[#314A37]/40 text-[#F4F4EF]"
                      : "border-[#292F29] bg-[#121512] text-[#A5AAA2] hover:border-[#617B61]/60 hover:text-[#F4F4EF]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CREATIVE_CHANNELS.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#292F29] bg-[#121512] px-3 py-1.5 font-mono text-[11px] text-[#A5AAA2] transition-colors hover:border-[#617B61] hover:text-[#F4F4EF]"
            >
              YouTube {CREATIVE_CHANNELS.youtubeHandle}
              <ExternalLink className="h-3 w-3 text-[#617B61]" aria-hidden="true" />
            </a>
            <a
              href={CREATIVE_CHANNELS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#292F29] bg-[#121512] px-3 py-1.5 font-mono text-[11px] text-[#A5AAA2] transition-colors hover:border-[#617B61] hover:text-[#F4F4EF]"
            >
              Instagram {CREATIVE_CHANNELS.instagramHandle}
              <ExternalLink className="h-3 w-3 text-[#617B61]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Curated Gallery Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((work, idx) => {
            const imgAvailable =
              Boolean(work.youtubeId) || Boolean(mediaAvailable[work.imageSlot.src]);
            const isPoster = work.category === "Graphic & Poster";

            return (
              <motion.article
                key={work.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group flex min-w-0 flex-col justify-between border border-[#292F29] bg-[#121512] p-5 transition-colors hover:border-[#617B61]/70"
              >
                <div>
                  <div className="relative">
                    <MediaSlot
                      src={work.imageSlot.src}
                      alt={work.imageSlot.alt}
                      available={imgAvailable}
                      slotLabel={work.imageSlot.slotLabel}
                      slotHint={work.imageSlot.slotHint}
                      aspectClass={ASPECT_CLASS_MAP[work.aspectRatio]}
                      variant="gallery"
                      fit={isPoster ? "contain" : "cover"}
                    />

                    {work.youtubeId && (
                      <button
                        type="button"
                        onClick={() => openModal(work)}
                        aria-label={`Play ${work.title}`}
                        className="absolute inset-0 z-10 flex items-center justify-center bg-[#0B0D0B]/20 transition-colors hover:bg-[#0B0D0B]/35"
                      >
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F4F4EF]/70 bg-[#0B0D0B]/85 text-[#F4F4EF] backdrop-blur-sm transition-transform group-hover:scale-105">
                          <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
                        </span>
                      </button>
                    )}

                    {work.slides && work.slides.length > 1 && (
                      <span className="pointer-events-none absolute bottom-3 left-3 z-10 border border-[#292F29] bg-[#0B0D0B]/88 px-2 py-0.5 font-mono text-[10px] text-[#F4F4EF]">
                        {work.slides.length} Slides
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => openModal(work)}
                      aria-label={`Expand ${work.title}`}
                      className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center border border-[#292F29] bg-[#0B0D0B]/90 text-[#F4F4EF] transition-colors hover:border-[#617B61]"
                    >
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#617B61]">
                      <Aperture className="h-3 w-3" aria-hidden="true" />
                      {work.category}
                    </span>
                    <span className="font-mono text-[11px] text-[#A5AAA2]">
                      {work.year}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-xl leading-snug text-[#F4F4EF]">
                    {work.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A5AAA2]">
                    {work.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#292F29] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {work.tools.slice(0, 3).map((tool) => (
                      <span
                        key={tool}
                        className="border border-[#292F29] bg-[#0B0D0B] px-2 py-0.5 font-mono text-[10px] text-[#A5AAA2]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => openModal(work)}
                    className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F4EF] hover:text-[#617B61]"
                  >
                    {work.youtubeId ? "Watch Edit" : "Expand"}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal (Embedded YouTube Player, Carousel Slides, or Uncropped Poster) */}
      {activeWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeWork.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D0B]/92 p-4 backdrop-blur-md"
          onClick={() => setActiveWork(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-[#292F29] bg-[#121512] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4 border-b border-[#292F29] pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#617B61]">
                  {activeWork.category} · {activeWork.medium}
                </p>
                <h4 className="mt-1 font-serif text-2xl text-[#F4F4EF] sm:text-3xl">
                  {activeWork.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveWork(null)}
                aria-label="Close lightbox"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#292F29] text-[#A5AAA2] hover:border-[#617B61] hover:text-[#F4F4EF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {activeWork.youtubeId ? (
              <div className="relative aspect-video w-full overflow-hidden border border-[#292F29] bg-[#0B0D0B]">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeWork.youtubeId}?rel=0`}
                  title={activeWork.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            ) : (
              <div>
                <MediaSlot
                  src={currentModalSrc}
                  alt={activeWork.imageSlot.alt}
                  available={
                    Boolean(activeWork.slides) ||
                    Boolean(mediaAvailable[activeWork.imageSlot.src])
                  }
                  slotLabel={activeWork.imageSlot.slotLabel}
                  slotHint={activeWork.imageSlot.slotHint}
                  aspectClass={
                    activeWork.category === "Graphic & Poster"
                      ? "aspect-[4/5] max-h-[65vh] mx-auto"
                      : "aspect-[16/10]"
                  }
                  variant="gallery"
                  fit="contain"
                />

                {activeWork.slides && activeWork.slides.length > 1 && (
                  <div className="mt-4 flex items-center justify-between border border-[#292F29] bg-[#0B0D0B] px-4 py-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex(
                          (prev) =>
                            (prev - 1 + activeWork.slides!.length) %
                            activeWork.slides!.length
                        )
                      }
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#A5AAA2] hover:text-[#F4F4EF]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Prev Slide
                    </button>
                    <span className="font-mono text-xs text-[#617B61]">
                      Slide {slideIndex + 1} / {activeWork.slides.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex(
                          (prev) => (prev + 1) % activeWork.slides!.length
                        )
                      }
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#A5AAA2] hover:text-[#F4F4EF]"
                    >
                      Next Slide
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            )}

            <p className="mt-5 text-sm leading-relaxed text-[#A5AAA2]">
              {activeWork.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#292F29] pt-4">
              <div className="flex flex-wrap gap-1.5">
                {activeWork.tools.map((tool) => (
                  <span
                    key={tool}
                    className="border border-[#292F29] bg-[#0B0D0B] px-2.5 py-1 font-mono text-[11px] text-[#A5AAA2]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              {activeWork.externalUrl && (
                <a
                  href={activeWork.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F4F4EF] hover:text-[#617B61]"
                >
                  {activeWork.externalUrl.includes("instagram.com")
                    ? "View Full Carousel on Instagram"
                    : "Watch on YouTube"}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
