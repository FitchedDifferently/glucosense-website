export function AuroraBackground({ children }: { children?: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="aurora-blob absolute -left-1/4 -top-1/4 h-[600px] w-[600px] rounded-full bg-teal/20 blur-[100px]" />
        <div className="aurora-blob absolute -right-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-purple/20 blur-[100px]" />
        <div className="aurora-blob absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-teal-dark/15 blur-[100px]" />
        <div className="aurora-blob absolute -bottom-1/4 right-1/4 h-[450px] w-[450px] rounded-full bg-pink/10 blur-[100px]" />
      </div>
      {children}
    </div>
  );
}
