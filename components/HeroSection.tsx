"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { MediaSlot } from "@/components/MediaSlot";
import type { ProfileData } from "@/data/profile";

interface HeroSectionProps {
  profile: ProfileData;
  mediaAvailable: Record<string, boolean>;
}

export function HeroSection({ profile, mediaAvailable }: HeroSectionProps) {
  const portraitAvailable = Boolean(mediaAvailable[profile.portraitSlot.src]);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-b border-[#292F29] pt-24 pb-12 lg:pt-20 lg:pb-14"
    >
      {/* Subtle architectural hairline backdrop */}
      <div
        aria-hidden="true"
        className="hairline-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
      />

      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-5 sm:px-8 lg:pl-20 lg:pr-10">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.85fr)] lg:gap-14">
          {/* Editorial Typography Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 border border-[#292F29] bg-[#121512] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#617B61]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#617B61]" />
                ECE · RF &amp; Antenna Systems
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A5AAA2]">
                {profile.location}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-5xl leading-[0.98] font-normal tracking-tight text-[#F4F4EF] sm:text-6xl xl:text-[5.25rem]"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 border-l border-[#617B61] pl-4 font-mono text-xs leading-relaxed tracking-wider text-[#A5AAA2] sm:text-[13px]"
            >
              {profile.descriptor}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-xl space-y-3"
            >
              <p className="text-lg leading-relaxed text-[#F4F4EF]/95 sm:text-xl">
                {profile.heroStatement}
              </p>
              <p className="text-sm leading-relaxed text-[#A5AAA2] sm:text-base">
                {profile.heroSubStatement}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#617B61] bg-[#314A37]/40 px-6 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F4F4EF] transition-all duration-200 hover:bg-[#314A37]/70 active:scale-[0.99]"
              >
                Explore Projects
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#292F29] bg-[#121512] px-6 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#A5AAA2] transition-all duration-200 hover:border-[#617B61] hover:text-[#F4F4EF] active:scale-[0.99]"
              >
                Contact
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="mt-10 flex flex-wrap items-center gap-5 border-t border-[#292F29] pt-6"
            >
              <a
                href="https://www.linkedin.com/in/kishore-v-s"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#A5AAA2] transition-colors hover:text-[#F4F4EF]"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-[#617B61]" />
                LinkedIn
              </a>
              <a
                href="https://github.com/Kishore-VS"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#A5AAA2] transition-colors hover:text-[#F4F4EF]"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-[#617B61]" />
                GitHub
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-[#A5AAA2] transition-colors hover:text-[#F4F4EF]"
              >
                <Mail className="h-3.5 w-3.5 text-[#617B61]" aria-hidden="true" />
                {profile.email}
              </a>
            </motion.div>
          </div>

          {/* Editorial Rectangular Photograph Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[390px] lg:ml-auto lg:mr-0"
          >
            <div className="border border-[#292F29] bg-[#121512] p-2.5">
              <MediaSlot
                src={profile.portraitSlot.src}
                alt={profile.portraitSlot.alt}
                available={portraitAvailable}
                slotLabel={profile.portraitSlot.slotTitle}
                slotHint={profile.portraitSlot.slotHint}
                aspectClass="aspect-[4/5]"
                variant="portrait"
                objectPosition="object-[46%_25%]"
                priority
                caption={profile.portraitSlot.caption}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Discreet Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.45 }}
        className="relative z-10 mx-auto mt-10 flex w-full max-w-6xl items-center justify-between px-5 sm:px-8 lg:pl-20 lg:pr-10"
      >
        <Link
          href="#about"
          className="group inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A5AAA2] transition-colors hover:text-[#F4F4EF]"
        >
          <span className="flex h-7 w-7 items-center justify-center border border-[#292F29] transition-colors group-hover:border-[#617B61]">
            <ArrowDown className="h-3.5 w-3.5 text-[#617B61]" aria-hidden="true" />
          </span>
          Scroll to Dossier
        </Link>

        <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5AAA2]/70 sm:inline">
          {profile.department}
        </span>
      </motion.div>
    </section>
  );
}
