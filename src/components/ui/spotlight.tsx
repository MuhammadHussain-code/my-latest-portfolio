import { cn } from "@/lib/utils";

interface SpotlightProps {
  className?: string;
  fill?: string;
}

export function Spotlight({ className, fill = "#ffffff" }: SpotlightProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute z-0 h-[160%] w-[120%] animate-spotlight opacity-0 blur-3xl",
        className,
      )}
      style={{
        background: `radial-gradient(circle at 30% 30%, ${fill}2b 0, ${fill}14 22%, transparent 64%)`,
      }}
    />
  );
}
