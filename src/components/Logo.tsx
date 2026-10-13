import { cn } from "@/lib/utils";

/** Text-only logo. Swap for an <img> or SVG when a real logo is ready. */
export function Logo({
  variant = "dark",
  className,
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const light = variant === "light";
  return (
    <a
      href="#top"
      className="inline-flex items-center gap-2"
      aria-label="Huskara Agro Global, home"
    >
      <img
        src="/logo.webp"
        alt="Huskara Agro Global"
        width={40}
        height={40}
        className="h-10 w-auto"
      />
      <p
        className={cn("inline-flex flex-col leading-none", className)}
        aria-label="Huskara Agro Global, home"
      >
        <span
          className={cn(
            "text-2xl font-extrabold tracking-tight",
            light ? "text-white" : "text-primary",
          )}
        >
          HUSK<span className="text-accent">A</span>RA
        </span>
        <span className="mt-1 flex items-center gap-2">
          <span className="h-0.5 w-5 rounded-full bg-accent" />
          <span
            className={cn(
              "text-[0.62rem] font-semibold uppercase tracking-[0.32em]",
              light ? "text-white/80" : "text-muted-foreground",
            )}
          >
            Agro Global
          </span>
        </span>
      </p>
    </a>
  );
}
