export default function Loading() {
  return (
    <div className="flex min-h-[42vh] items-center justify-center" role="status" aria-live="polite">
      <div className="flex items-center gap-3 text-sm text-ink-muted">
        <span className="h-2 w-2 animate-pulse rounded-full bg-accent motion-reduce:animate-none" />
        <span>Loading</span>
      </div>
    </div>
  );
}
