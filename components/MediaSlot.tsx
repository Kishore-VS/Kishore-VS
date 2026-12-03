"use client";

import { useId } from "react";
import Image from "next/image";
import { ImagePlus } from "lucide-react";
import { ProjectWireframe } from "@/components/ProjectWireframes";
import { withBasePath } from "@/lib/url";
import type { ProjectDiagramKind } from "@/data/projects";

interface MediaSlotProps {
  src: string;
  alt: string;
  available: boolean;
  slotLabel: string;
  slotHint: string;
  aspectClass?: string;
  variant?: "portrait" | "technical" | "gallery";
  fit?: "cover" | "contain";
  objectPosition?: string;
  priority?: boolean;
  caption?: string;
  fallbackDiagram?: ProjectDiagramKind;
  compactWireframe?: boolean;
}

export function MediaSlot({
  src,
  alt,
  available,
  slotLabel,
  slotHint,
  aspectClass = "aspect-[4/3]",
  variant = "technical",
  fit = "cover",
  objectPosition = "object-center",
  priority = false,
  caption,
  fallbackDiagram,
  compactWireframe = false,
}: MediaSlotProps) {
  const uid = useId().replace(/:/g, "");
  const patternId = `grid-${variant}-${uid}`;

  if (available) {
    if (!available && fallbackDiagram && fallbackDiagram !== "none") {
    return (
      <div className={`relative w-full min-w-0 ${aspectClass}`}>
        <ProjectWireframe kind={fallbackDiagram} compact={compactWireframe} />
      </div>
    );
  }

  return (
      <figure className="group relative overflow-hidden border border-[#292F29] bg-[#121512]">
        <div
          className={`relative w-full overflow-hidden ${aspectClass} ${
            fit === "contain" ? "bg-[#0B0D0B]" : ""
          }`}
        >
          <Image
            src={withBasePath(src)}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
            className={`transition-all duration-700 ${
              fit === "contain"
                ? "object-contain p-2"
                : `object-cover ${objectPosition}`
            } ${
              variant === "portrait"
                ? "portrait-grade group-hover:scale-[1.015]"
                : fit === "contain"
                  ? "group-hover:scale-[1.01]"
                  : "brightness-95 contrast-[1.03] group-hover:scale-[1.02]"
            }`}
          />
          {fit !== "contain" && (
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 ${
                variant === "portrait"
                  ? "bg-gradient-to-t from-[#0B0D0B]/70 via-[#0B0D0B]/5 to-[#0B0D0B]/15"
                  : "bg-gradient-to-t from-[#0B0D0B]/50 via-transparent to-transparent"
              }`}
            />
          )}
        </div>
        {caption && (
          <figcaption className="border-t border-[#292F29] bg-[#121512]/90 px-4 py-2.5 font-mono text-[11px] tracking-wider text-[#A5AAA2]">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  if (!available && fallbackDiagram && fallbackDiagram !== "none") {
    return (
      <div className={`relative w-full min-w-0 ${aspectClass}`}>
        <ProjectWireframe kind={fallbackDiagram} compact={compactWireframe} />
      </div>
    );
  }

  return (
    <div
      className={`group relative flex w-full min-w-0 flex-col justify-between overflow-hidden border border-[#292F29] bg-[#121512] p-5 ${aspectClass}`}
      aria-label={`${slotLabel}: ${alt}`}
    >
      {/* Architectural corner registration marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-[#617B61]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-[#617B61]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#617B61]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#617B61]/60"
      />

      {/* Subtle architectural / wave motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 260"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        fill="none"
      >
        <defs>
          <pattern
            id={patternId}
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              stroke="#292F29"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="320" height="260" fill={`url(#${patternId})`} />
        {variant === "portrait" ? (
          <>
            <circle
              cx="160"
              cy="130"
              r="58"
              stroke="#314A37"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
            <circle
              cx="160"
              cy="130"
              r="94"
              stroke="#617B61"
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />
            <path
              d="M36 196 Q 110 156, 160 176 T 284 152"
              stroke="#617B61"
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <line
              x1="160"
              y1="24"
              x2="160"
              y2="236"
              stroke="#292F29"
              strokeWidth="0.9"
            />
          </>
        ) : (
          <>
            <line
              x1="0"
              y1="130"
              x2="320"
              y2="130"
              stroke="#314A37"
              strokeOpacity="0.65"
              strokeWidth="0.9"
              strokeDasharray="4 4"
            />
            <line
              x1="160"
              y1="0"
              x2="160"
              y2="260"
              stroke="#314A37"
              strokeOpacity="0.65"
              strokeWidth="0.9"
              strokeDasharray="4 4"
            />
          </>
        )}
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 border border-[#292F29] bg-[#0B0D0B]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#617B61]">
          <ImagePlus className="h-3 w-3" aria-hidden="true" />
          {slotLabel}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5AAA2]/70">
          {variant === "portrait" ? "4:5 Frame" : "Media Ready"}
        </span>
      </div>

      <div className="relative z-10 mt-auto border border-[#292F29]/90 bg-[#0B0D0B]/88 p-3.5 backdrop-blur-xs">
        <p className="font-mono text-[11px] leading-relaxed break-words text-[#A5AAA2]">
          {slotHint}
        </p>
        {caption && (
          <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#617B61]">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}
