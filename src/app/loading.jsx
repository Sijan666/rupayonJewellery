export default function Loading() {
  return (
    <div
      aria-live="polite"
      className="relative flex min-h-[68vh] flex-col items-center justify-center overflow-hidden px-6 py-24"
      role="status"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative flex flex-col items-center">
        <div className="relative flex size-24 items-center justify-center">
          <svg
            aria-hidden="true"
            className="size-24 animate-spin text-primary/35 [animation-duration:7s]"
            fill="none"
            viewBox="0 0 96 96"
          >
            <circle
              cx="48"
              cy="48"
              r="42"
              stroke="currentColor"
              strokeDasharray="4 6"
              strokeWidth="1.25"
            />
          </svg>

          <span
            aria-hidden="true"
            className="absolute inset-3 animate-spin rounded-full border-[1.5px] border-secondary/20 border-t-primary [animation-duration:1.3s]"
          />

          <div className="absolute flex size-14 items-center justify-center rounded-full border border-primary/20 bg-surface-bright shadow-peony-sm">
            <svg
              aria-hidden="true"
              className="size-6 text-primary"
              fill="none"
              viewBox="0 0 32 32"
            >
              <path
                d="M16 3L27 16L16 29L5 16L16 3Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M16 9L21.5 16L16 23L10.5 16L16 9Z"
                fill="currentColor"
                fillOpacity="0.15"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </div>
        </div>

        <p className="mt-5 font-display text-headline-sm font-semibold tracking-wide text-on-surface">
          Rupayon Jewellery
        </p>

        <p className="mt-1 font-sans text-label-sm font-semibold uppercase tracking-[0.24em] text-primary">
          Curating collection
        </p>

        <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
          <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
          <span className="size-1.5 animate-bounce rounded-full bg-secondary [animation-delay:-0.15s]" />
          <span className="size-1.5 animate-bounce rounded-full bg-primary" />
        </div>
      </div>
    </div>
  );
}