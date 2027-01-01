"use client";

import { useEffect, useRef, useState } from "react";
import { ImageIcon } from "lucide-react";
import { googleImagesSearch } from "@/lib/collegeImages";

function ImagesLink({ name }: { name: string }) {
  return (
    <a
      href={googleImagesSearch(name)}
      target="_blank"
      rel="noreferrer"
      className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-md bg-black/55 px-2 py-1 text-xs font-medium text-white hover:bg-black/75"
      title="Search more images on Google"
    >
      <ImageIcon size={12} /> Images
    </a>
  );
}

export function CollegeImage({
  name,
  slug,
  affiliation,
  logoUrl,
  className,
  showImagesLink = false,
}: {
  name: string;
  slug?: string;
  affiliation: string;
  logoUrl?: string;
  className?: string;
  showImagesLink?: boolean; // never inside a <Link> card: nested links
}) {
  // Resolution order (every college always ends on a real <img>):
  //   1. curated logoUrl — set at seed time for colleges with a real
  //      local /assets/college/{slug}.png (points at that file).
  //   2. generated SVG placeholder /assets/college/{slug}.svg — exists for
  //      colleges without a real photo, so there is never a 404.
  const svg = slug ? `/assets/college/${slug}.svg` : null;
  const candidates = [logoUrl, svg].filter(Boolean) as string[];

  // index of the candidate currently shown; advances on error
  const [idx, setIdx] = useState(0);
  const [failed, setFailed] = useState(false);
  const src = candidates[Math.min(idx, candidates.length - 1)] ?? null;
  // ponytail: logos are wide/short — object-contain on white so the full logo
  // stays visible; SVG placeholders are 320x180 fill art so object-cover is fine.
  const isLogo = !!logoUrl && idx === 0 && src === logoUrl;

  const advance = () => (idx < candidates.length - 1 ? setIdx(idx + 1) : setFailed(true));

  // An image that failed before hydration never fires onError — recheck it here.
  const imgRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && !img.naturalWidth) advance();
  }, [src]); // eslint-disable-line react-hooks/exhaustive-deps

  if (src && !failed) {
    return (
      <div className={`relative h-full w-full ${className ?? ""}`}>
        <img
          ref={imgRef}
          src={src}
          alt={`${name} logo`}
          loading="lazy"
          className={isLogo ? "h-full w-full bg-white object-contain p-1.5" : "h-full w-full object-cover"}
          onError={advance}
        />
        {showImagesLink && <ImagesLink name={name} />}
      </div>
    );
  }

  // Last resort when every candidate failed (or no slug at all): initials tile.
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center ${className ?? ""}`}
      style={{ background: "linear-gradient(135deg,#334155,#64748b)" }}
    >
      <span className="font-grotesk text-2xl font-bold text-white/90">
        {name.slice(0, 2).toUpperCase()}
      </span>
      {showImagesLink && <ImagesLink name={name} />}
    </div>
  );
}
