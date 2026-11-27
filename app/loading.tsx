export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <span className="relative inline-flex h-14 w-14">
          <span className="absolute inset-0 animate-spin rounded-full border-4 border-medical-100 border-t-navy" />
          <span className="absolute inset-[14px] rounded-md bg-medical/20" />
        </span>
        <p className="text-sm font-medium text-ink-muted">Loading…</p>
      </div>
    </div>
  );
}
