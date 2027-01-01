import Link from "next/link";
import { MapPin, Globe } from "lucide-react";
import type { College } from "@/lib/api";
import { affiliationColor } from "@/lib/affiliation";
import { CollegeImage } from "./CollegeImage";

export function CollegeCard({ college }: { college: College }) {
  return (
    <Link href={`/colleges/${college.slug}`} className="bento group block overflow-hidden transition hover:-translate-y-0.5 hover:shadow-brand">
      <div className="relative h-28 w-full overflow-hidden">
        <CollegeImage slug={college.slug} name={college.name} affiliation={college.affiliation} logoUrl={college.logoUrl} />
        <span
          className="absolute left-3 top-3 rounded-md px-2 py-0.5 text-xs font-semibold text-white"
          style={{ background: affiliationColor(college.affiliation) }}
        >
          {college.affiliation}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-grotesk text-sm font-bold leading-tight">{college.name}</h3>
        <div className="mt-1 flex items-center gap-1 text-xs" style={{ color: "var(--mut)" }}>
          <MapPin size={12} /> {college.district ?? college.province ?? "Nepal"}
        </div>
        {college.foreignPartner && (
          <div className="mt-1 flex items-center gap-1 text-xs" style={{ color: "var(--warning)" }}>
            <Globe size={12} /> {college.foreignPartner}
          </div>
        )}
      </div>
    </Link>
  );
}
