export default function Loading() {
  return (
    <div
      className="flex min-h-[50vh] items-center justify-center py-24"
      role="status"
    >
      <div className="flex flex-col items-center gap-4">
        <span
          aria-hidden="true"
          className="size-10 animate-spin rounded-full border-4 border-primary border-t-transparent"
        />
        <p className="font-sans text-body-sm font-medium text-on-surface-variant">
          Loading the collection...
        </p>
      </div>
    </div>
  );
}
