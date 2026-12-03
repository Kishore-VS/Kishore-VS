"use client";

import Link from "next/link";
import { NAV_ITEMS } from "@/data/navigation";
import { PROFILE } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0D0B] py-12">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:pl-20 lg:pr-10">
        <div className="flex flex-col justify-between gap-8 border-b border-[#292F29] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-serif text-2xl text-[#F4F4EF]">{PROFILE.name}</p>
            <p className="mt-1.5 font-mono text-xs text-[#A5AAA2]">
              {PROFILE.descriptor}
            </p>
          </div>

          <nav aria-label="Footer shortcuts" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.filter((item) =>
              ["home", "about", "projects", "research", "creative", "contact"].includes(
                item.id
              )
            ).map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5AAA2] transition-colors hover:text-[#F4F4EF]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 font-mono text-[11px] text-[#A5AAA2]/80 sm:flex-row sm:items-center">
          <p>© {currentYear} {PROFILE.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.platform === "email" ? undefined : "_blank"}
                rel={social.platform === "email" ? undefined : "noopener noreferrer"}
                className="transition-colors hover:text-[#F4F4EF]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
