import { api } from "@/lib/api";
import { LoadError } from "@/components/LoadError";
import { CollegeBrowser } from "@/components/CollegeBrowser";

export const revalidate = 3600; // corpus changes rarely — serve stale, revalidate hourly

export default async function CollegesPage() {
  let colleges: Awaited<ReturnType<typeof api.colleges>> = [];
  try { colleges = await api.colleges(); } catch {}

  return (
    <div className="mx-auto max-w-6xl px-5 py-8">
      <h1 className="font-grotesk text-3xl font-bold tracking-tight">Colleges in Nepal</h1>
      <p className="mt-1 text-base" style={{ color: "var(--mut)" }}>Search by name or district, and filter by province or affiliation. Amber = foreign-affiliated.</p>

      {colleges.length === 0 ? (
        <LoadError what="colleges" />
      ) : (
        <CollegeBrowser colleges={colleges} />
      )}
    </div>
  );
}
