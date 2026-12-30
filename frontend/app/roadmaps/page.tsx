import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { api } from "@/lib/api";
import { LoadError } from "@/components/LoadError";

export const revalidate = 3600; // corpus changes rarely — serve stale, revalidate hourly

export default async function RoadmapsPage() {
  let roadmaps: Awaited<ReturnType<typeof api.roadmaps>> = [];
  let careers: Awaited<ReturnType<typeof api.careers>> = [];
  try {
    [roadmaps, careers] = await Promise.all([api.roadmaps(), api.careers()]);
  } catch {}

  return (
    <div className="mx-auto max-w-6xl px-5 py-8">
      <h1 className="font-grotesk text-3xl font-bold tracking-tight">Roadmaps</h1>
      <p className="mt-1 text-base" style={{ color: "var(--mut)" }}>Step-by-step paths from +2 to a career.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {roadmaps.map((r) => {
          const career = careers.find((c) => c.slug === r.careerSlug);
          return (
            <Link key={r.careerSlug} href={`/careers/${r.careerSlug}`} className="bento group block p-5 transition hover:-translate-y-0.5 hover:shadow-brand">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-grotesk text-base font-bold">{career?.titleEn ?? r.careerSlug}</h3>
                <ArrowRight size={16} className="mt-1 shrink-0 opacity-0 transition group-hover:opacity-100" style={{ color: "var(--mut)" }} />
              </div>
              <div className="mt-1 text-sm" style={{ color: "var(--mut)" }}>{r.steps.length} steps</div>
              <ol className="mt-3 space-y-1.5">
                {r.steps.slice(0, 4).map((s, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-xs font-bold text-white gradient-btn">{i + 1}</span>
                    <span className="truncate">{s.label}</span>
                  </li>
                ))}
                {r.steps.length > 4 && <li className="text-xs" style={{ color: "var(--mut)" }}>… +{r.steps.length - 4} more</li>}
              </ol>
            </Link>
          );
        })}
      </div>
      {roadmaps.length === 0 && <LoadError what="roadmaps" />}
    </div>
  );
}
