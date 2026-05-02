import Link from "next/link";

type LogoProps = {
  href?: string;
  name: string;
  tagline?: string;
  imageUrl?: string;
  variant?: "light" | "dark";
  compact?: boolean;
};

export function Logo({
  href = "/",
  name,
  tagline,
  imageUrl,
  variant = "light",
  compact = false,
}: LogoProps) {
  const markClassName =
    variant === "dark"
      ? "border-white/15 bg-white/10 text-white"
      : "border-rose-200 bg-rose-50 text-rose-800";
  const nameClassName =
    variant === "dark" ? "text-white" : "text-stone-900";
  const taglineClassName =
    variant === "dark" ? "text-stone-300" : "text-stone-500";

  return (
    <Link className="inline-flex items-center gap-3" href={href}>
      <span
        className={`flex h-11 w-11 items-center justify-center rounded-full border text-sm font-semibold shadow-sm ${markClassName}`}
        style={
          imageUrl
            ? {
                backgroundImage: `url(${imageUrl})`,
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
              }
            : undefined
        }
      >
        {!imageUrl ? "A8" : <span className="sr-only">{name}</span>}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className={`font-display text-lg font-semibold tracking-[0.12em] ${nameClassName}`}>
          {name}
        </span>
        {!compact && tagline ? (
          <span className={`truncate text-xs ${taglineClassName}`}>{tagline}</span>
        ) : null}
      </span>
    </Link>
  );
}
