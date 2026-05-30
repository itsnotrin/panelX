const STYLES: Record<string, string> = {
  PENDING: "border-yellow-500/50 text-yellow-400",
  PAID: "border-acid/60 text-acid",
  SHIPPED: "border-sky-500/50 text-sky-400",
  DELIVERED: "border-zinc-500/50 text-zinc-300",
  CANCELLED: "border-flux/50 text-flux",
  AWAITING: "border-yellow-500/50 text-yellow-400",
  CONFIRMED: "border-acid/60 text-acid",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`chip ${STYLES[status] ?? "border-ink-600 text-zinc-400"}`}>
      {status}
    </span>
  );
}
