import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div role="status" className="flex min-h-[60vh] items-center justify-center gap-2 text-sm" style={{ color: "var(--mut)" }}>
      <Loader2 size={16} className="animate-spin" /> Loading…
    </div>
  );
}
