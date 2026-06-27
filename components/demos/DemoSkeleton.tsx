export function DemoSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading interactive demo"
      className="overflow-hidden rounded-2xl border border-border bg-surface"
    >
      <div className="flex items-center gap-3 border-b border-border bg-background/70 px-4 py-3 sm:px-5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
        </div>
        <div className="mx-auto h-3 w-24 rounded bg-border" />
      </div>
      <div className="min-h-[12rem] animate-pulse space-y-4 p-5 sm:p-6">
        <div className="h-3 w-2/3 rounded bg-border" />
        <div className="h-3 w-1/2 rounded bg-border" />
        <div className="mt-6 h-24 rounded-xl bg-border/80" />
      </div>
    </div>
  );
}
