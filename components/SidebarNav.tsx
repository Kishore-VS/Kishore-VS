"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Aperture,
  Award,
  BookOpen,
  Briefcase,
  Compass,
  Layers,
  Mail,
  Menu,
  Radio,
  User,
  X,
} from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import { PROFILE } from "@/data/profile";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  home: Compass,
  about: User,
  expertise: Layers,
  projects: Radio,
  experience: Briefcase,
  achievements: Award,
  research: BookOpen,
  creative: Aperture,
  contact: Mail,
};

export function SidebarNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [homeActiveId, setHomeActiveId] = useState<string>("home");
  const activeId = isHome
    ? homeActiveId
    : pathname.startsWith("/projects")
      ? "projects"
      : "home";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);
  const isPanelExpanded = isHovered || isFocusedWithin;
  const navRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const clickLockRef = useRef<{ id: string; until: number } | null>(null);

  const handleNavItemClick = useCallback((id: string) => {
    if (isHome) {
      clickLockRef.current = { id, until: Date.now() + 800 };
      setHomeActiveId(id);
    }
  }, [isHome]);

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    let rafId = 0;

    const computeActiveSection = () => {
      const lock = clickLockRef.current;
      if (lock && Date.now() < lock.until) {
        return;
      }
      clickLockRef.current = null;

      const elements = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      if (elements.length === 0) return;

      const probeY = window.innerHeight * 0.3;

      // Pick the section spanning the upper-third viewport probe line
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          setHomeActiveId((prev) => (prev === el.id ? prev : el.id));
          return;
        }
      }

      // Only fall back to the bottom-most section when scrolled all the way down
      const nearBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4;
      if (nearBottom) {
        const last = elements[elements.length - 1];
        setHomeActiveId((prev) => (prev === last.id ? prev : last.id));
        return;
      }

      // Default to first section above probe line if at very top
      if (window.scrollY < 40) {
        const first = elements[0];
        setHomeActiveId((prev) => (prev === first.id ? prev : first.id));
      }
    };

    const scheduleUpdate = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeActiveSection);
    };

    computeActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [isHome]);

  useEffect(() => {
    if (!mobileOpen) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const activeItem =
    NAV_ITEMS.find((item) => item.id === activeId) ?? NAV_ITEMS[0];

  const handleDesktopArrowKey = (
    event: React.KeyboardEvent<HTMLAnchorElement>,
    index: number
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = (index + 1) % NAV_ITEMS.length;
      navRefs.current[next]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const prev = (index - 1 + NAV_ITEMS.length) % NAV_ITEMS.length;
      navRefs.current[prev]?.focus();
    }
  };

  return (
    <>
      {/* Desktop Floating Left Sidebar (Expands on Hover or Focus) */}
      <aside
        aria-label="Primary section navigation"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsFocusedWithin(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsFocusedWithin(false);
          }
        }}
        className="fixed top-1/2 left-5 z-40 hidden -translate-y-1/2 lg:block xl:left-7"
      >
        <nav
          className={`flex flex-col gap-1 overflow-hidden rounded-2xl border bg-[#121512]/92 p-2 shadow-[0_18px_48px_rgba(0,0,0,0.55)] backdrop-blur-md transition-[width,border-color,background-color] duration-250 ease-out ${
            isPanelExpanded
              ? "w-[228px] border-[#617B61]/60 bg-[#121512]/96"
              : "w-[54px] border-[#292F29]"
          }`}
        >
          <ul className="flex flex-col gap-1" role="list">
            {NAV_ITEMS.map((item, idx) => {
              const Icon = ICON_MAP[item.id] ?? Compass;
              const isActive = activeId === item.id;

              return (
                <li key={item.id} className="relative">
                  <Link
                    ref={(el) => {
                      navRefs.current[idx] = el;
                    }}
                    href={item.href}
                    onClick={() => handleNavItemClick(item.id)}
                    aria-label={`${item.shortCode} ${item.label}`}
                    aria-current={isActive ? "location" : undefined}
                    onKeyDown={(e) => handleDesktopArrowKey(e, idx)}
                    className={`group relative flex h-9 w-full items-center rounded-xl transition-colors duration-150 ${
                      isActive
                        ? "border border-[#617B61]/70 bg-[#314A37]/35 text-[#F4F4EF]"
                        : "border border-transparent text-[#A5AAA2] hover:border-[#292F29] hover:bg-[#191D19] hover:text-[#F4F4EF]"
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 h-4 w-[2px] rounded-full bg-[#617B61]"
                      />
                    )}
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <span
                      className={`flex min-w-0 flex-1 items-center justify-between gap-2 whitespace-nowrap pr-2.5 transition-opacity duration-200 ${
                        isPanelExpanded
                          ? "opacity-100"
                          : "pointer-events-none opacity-0"
                      }`}
                    >
                      <span className="truncate font-sans text-xs font-medium">
                        {item.label}
                      </span>
                      <span
                        className={`font-mono text-[10px] ${
                          isActive ? "text-[#617B61]" : "text-[#A5AAA2]/65"
                        }`}
                      >
                        {item.shortCode}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* Mobile & Tablet Compact Top Navigation Bar */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#292F29] bg-[#0B0D0B]/92 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/#home"
            className="flex items-center gap-3"
            onClick={() => {
              handleNavItemClick("home");
              setMobileOpen(false);
            }}
          >
            <span className="flex h-8 w-8 items-center justify-center border border-[#292F29] bg-[#121512] font-mono text-[10px] tracking-widest text-[#F4F4EF]">
              {PROFILE.monogram}
            </span>
            <div className="flex flex-col">
              <span className="font-serif text-base leading-tight text-[#F4F4EF]">
                {PROFILE.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#617B61]">
                {activeItem.shortCode} / {activeItem.label}
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-11 w-11 items-center justify-center border border-[#292F29] bg-[#121512] text-[#F4F4EF] transition-colors hover:border-[#617B61]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Accessible Mobile Menu Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            className="fixed inset-0 top-14 z-50 overflow-y-auto border-t border-[#292F29] bg-[#0B0D0B]/98 px-5 py-6 backdrop-blur-lg"
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#617B61]">
                Navigation Index
              </p>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#292F29] px-3 font-mono text-[11px] uppercase tracking-wider text-[#A5AAA2] hover:border-[#617B61] hover:text-[#F4F4EF]"
              >
                Close
              </button>
            </div>

            <ul className="divide-y divide-[#292F29]/70 border-y border-[#292F29]" role="list">
              {NAV_ITEMS.map((item) => {
                const Icon = ICON_MAP[item.id] ?? Compass;
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => {
                        handleNavItemClick(item.id);
                        setMobileOpen(false);
                      }}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex min-h-[48px] items-center justify-between py-3 transition-colors ${
                        isActive ? "text-[#F4F4EF]" : "text-[#A5AAA2] hover:text-[#F4F4EF]"
                      }`}
                    >
                      <span className="flex items-center gap-3.5">
                        <Icon
                          className={`h-4 w-4 ${
                            isActive ? "text-[#617B61]" : "text-[#A5AAA2]/70"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-serif text-xl">{item.label}</span>
                      </span>
                      <span className="font-mono text-[11px] text-[#617B61]">
                        {item.shortCode}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/#projects"
                onClick={() => {
                  handleNavItemClick("projects");
                  setMobileOpen(false);
                }}
                className="flex min-h-[44px] items-center justify-center border border-[#617B61] bg-[#314A37]/30 px-4 font-mono text-xs uppercase tracking-widest text-[#F4F4EF]"
              >
                Featured RF & Hardware Projects
              </Link>
              <Link
                href="/#contact"
                onClick={() => {
                  handleNavItemClick("contact");
                  setMobileOpen(false);
                }}
                className="flex min-h-[44px] items-center justify-center border border-[#292F29] bg-[#121512] px-4 font-mono text-xs uppercase tracking-widest text-[#A5AAA2]"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
