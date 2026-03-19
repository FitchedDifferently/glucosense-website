import { cn } from "@/lib/utils";

interface LogoMarqueeProps {
  items: readonly string[];
  className?: string;
}

export function LogoMarquee({ items, className }: LogoMarqueeProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div className="absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-background to-transparent" />
      <div className="absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-background to-transparent" />
      <div className="animate-marquee flex w-max gap-12 py-4">
        {[...items, ...items].map((item, i) => (
          <div
            key={`${item}-${i}`}
            className="flex items-center gap-2 text-muted-foreground"
          >
            <span className="whitespace-nowrap text-sm font-medium tracking-wide uppercase">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
