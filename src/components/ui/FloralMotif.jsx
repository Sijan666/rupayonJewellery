import { cn } from "@/lib/utils";

export function FloralDivider({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center justify-center gap-3 py-2", className)}
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent via-primary/40 to-lavender/70 sm:w-24" />
      <svg
        viewBox="0 0 64 24"
        fill="none"
        className="h-5 w-14 text-primary/75"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M32 3C33.8 7.8 37.5 10.6 42.5 12C37.5 13.4 33.8 16.2 32 21C30.2 16.2 26.5 13.4 21.5 12C26.5 10.6 30.2 7.8 32 3Z"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="12" r="2.2" fill="currentColor" fillOpacity="0.55" />
        <path
          d="M19 12C15.5 9.8 11.5 9.8 8 12C11.5 14.2 15.5 14.2 19 12Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M45 12C48.5 9.8 52.5 9.8 56 12C52.5 14.2 48.5 14.2 45 12Z"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent via-lavender/40 to-primary/70 sm:w-24" />
    </div>
  );
}

export function FloralWatermark({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      fill="none"
      className={cn("pointer-events-none select-none text-lavender/[0.12]", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M100 18C112 56 144 88 182 100C144 112 112 144 100 182C88 144 56 112 18 100C56 88 88 56 100 18Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M100 44C108 68 132 92 156 100C132 108 108 132 100 156C92 132 68 108 44 100C68 92 92 68 100 44Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="100" cy="100" r="10" stroke="currentColor" strokeWidth="1" />
      <path
        d="M44 44C64 54 80 70 90 90M156 44C136 54 120 70 110 90M44 156C64 146 80 130 90 110M156 156C136 146 120 130 110 110"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}
