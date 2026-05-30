/**
 * Renders a product image, or a generated placeholder when none is set.
 * Plain <img> is used (no remote-domain config needed for arbitrary URLs).
 */
export function ProductImage({
  src,
  name,
  className = "",
}: {
  src: string | null;
  name: string;
  className?: string;
}) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={name} className={`object-cover ${className}`} />;
  }
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
  return (
    <div
      className={`grid place-items-center bg-gradient-to-br from-ink-800 to-ink-950 ${className}`}
    >
      <span className="font-mono text-4xl font-black tracking-tight text-ink-600">
        {initials || "??"}
      </span>
    </div>
  );
}
