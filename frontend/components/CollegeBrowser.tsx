"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { College } from "@/lib/api";
import { CollegeCard } from "@/components/CollegeCard";

// ponytail: 12 cards per page — enough to scan, few enough to stay fast.
const PAGE = 12;

export function CollegeBrowser({ colleges }: { colleges: College[] }) {
  const [q, setQ] = useState("");
  const [province, setProvince] = useState("All");
  const [aff, setAff] = useState("All");
  const [visible, setVisible] = useState(PAGE);

  const provinces = ["All", ...Array.from(new Set(colleges.map((c) => c.province).filter(Boolean) as string[])).sort()];
  const affiliations = ["All", ...Array.from(new Set(colleges.map((c) => c.affiliation))).sort()];

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return colleges.filter(
      (c) =>
        (province === "All" || c.province === province) &&
        (aff === "All" || c.affiliation === aff) &&
        (!term || c.name.toLowerCase().includes(term) || (c.district ?? "").toLowerCase().includes(term) || (c.affiliation ?? "").toLowerCase().includes(term))
    );
  }, [colleges, q, province, aff]);

  // New search/filter restarts from the first page.
  useEffect(() => setVisible(PAGE), [q, province, aff]);

  return (
    <div>
      <div className="z-30 -mx-5 mb-5 border-b px-5 py-3 backdrop-blur-md sm:sticky sm:top-[65px]" style={{ background: "color-mix(in srgb, var(--bg) 85%, transparent)", borderColor: "var(--line)" }}>
        <div className="relative mb-3">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--mut)" }} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search colleges or districts…"
            className="field w-full pl-9"
          />
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <select value={province} onChange={(e) => setProvince(e.target.value)} className="field">
            {provinces.map((p) => <option key={p} value={p}>{p === "All" ? "All provinces" : p}</option>)}
          </select>
          <select value={aff} onChange={(e) => setAff(e.target.value)} className="field">
            {affiliations.map((a) => <option key={a} value={a}>{a === "All" ? "All affiliations" : a}</option>)}
          </select>
          <span className="text-sm" style={{ color: "var(--mut)" }}>Showing {Math.min(visible, filtered.length)} of {filtered.length}</span>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-8 text-sm" style={{ color: "var(--mut)" }}>No colleges match your filters.</p>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.slice(0, visible).map((c) => <CollegeCard key={c.slug} college={c} />)}
          </div>
          {visible < filtered.length && (
            <div className="mt-6 text-center">
              <button
                onClick={() => setVisible((v) => v + PAGE)}
                className="btn"
              >
                Show more ({filtered.length - visible} left)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
