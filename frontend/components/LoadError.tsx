export function LoadError({ what }: { what: string }) {
  return <p className="mt-8 text-sm" style={{ color: "var(--mut)" }}>We couldn&apos;t load {what} right now. Please try again in a little while.</p>;
}
