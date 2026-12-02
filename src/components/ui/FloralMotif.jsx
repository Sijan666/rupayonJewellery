import { cn } from "@/lib/utils";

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
