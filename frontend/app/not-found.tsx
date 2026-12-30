import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-8">
      <h1 className="font-grotesk text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-1 text-base" style={{ color: "var(--mut)" }}>This page may have moved, or its data may be temporarily unavailable.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/careers" className="btn btn-primary">Browse careers</Link>
        <Link href="/colleges" className="btn">Browse colleges</Link>
      </div>
    </div>
  );
}
