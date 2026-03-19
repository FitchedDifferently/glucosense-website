import { cn } from "@/lib/utils";

interface PhoneMockupProps {
  children?: React.ReactNode;
  className?: string;
}

export function PhoneMockup({ children, className }: PhoneMockupProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-[280px] rounded-[40px] border-4 border-white/20 bg-black p-2 shadow-2xl",
        className
      )}
    >
      {/* Notch */}
      <div className="absolute left-1/2 top-0 z-10 h-6 w-28 -translate-x-1/2 rounded-b-2xl bg-black" />
      {/* Screen */}
      <div className="relative overflow-hidden rounded-[32px] bg-surface-dark">
        {children || (
          <div className="flex aspect-[9/19.5] items-center justify-center">
            <div className="text-center text-sm text-muted-foreground">
              <div className="mb-2 text-3xl font-bold text-teal">G</div>
              App Preview
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
