"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { GraduationCap, Moon, Sun, Compass, Menu, X, MapPin, Route, Map as MapIcon, BookOpen, Users, FileCheck2 } from "lucide-react";

const links = [
  { href: "/careers", label: "Careers", icon: BookOpen },
  { href: "/colleges", label: "Colleges", icon: MapPin },
  { href: "/map", label: "Map", icon: MapIcon },
  { href: "/roadmaps", label: "Roadmaps", icon: Route },
  { href: "/entrance", label: "Exams", icon: FileCheck2 },
  { href: "/alumni", label: "Alumni", icon: Users },
];

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [pathname]);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b backdrop-blur-md" style={{ background: "color-mix(in srgb, var(--bg) 85%, transparent)", borderColor: "var(--line)" }}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl gradient-btn text-white">
            <GraduationCap size={18} />
          </span>
          <span className="leading-tight">
            <span className="block font-grotesk text-lg font-bold tracking-tight">Mero<span className="text-brand">Bhawishya</span></span>
            <span className="hidden text-xs sm:block lg:hidden xl:block font-medium" style={{ color: "var(--mut)" }}>shaping future of every nepali sprout</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 text-sm lg:flex" style={{ color: "var(--mut)" }}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? "page" : undefined} className="flex items-center gap-1.5 transition hover:text-[var(--ink)] aria-[current=page]:font-semibold aria-[current=page]:text-brand">
              <l.icon size={15} /> {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link href="/eligibility" className="btn hidden sm:inline-flex">
            <Compass size={16} /> Check eligibility
          </Link>
          <button
            aria-label="Toggle dark mode"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="btn w-10 px-0"
          >
            {mounted && theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="btn w-10 px-0 lg:hidden"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div id="mobile-menu" className="grid grid-cols-2 gap-1 border-t px-5 py-3 text-sm sm:grid-cols-3 lg:hidden" style={{ background: "var(--bg)", borderColor: "var(--line)" }}>
          {[...links, { href: "/eligibility", label: "Check eligibility", icon: Compass }].map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)} aria-current={isActive(l.href) ? "page" : undefined} className="flex items-center gap-2 rounded-lg px-2 py-3 hover:bg-[var(--surface)] aria-[current=page]:font-semibold aria-[current=page]:text-brand">
              <l.icon size={16} /> {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
