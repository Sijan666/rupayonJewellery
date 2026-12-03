"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { Icon } from "@/components/ui/Icon";

const RADIUS = 22;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function BackToTopButton() {
    const lenis = useLenis();
    const circleRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    const updateProgress = useCallback((scroll, limit) => {
        const progress =
        limit > 0 ? Math.min(Math.max(scroll / limit, 0), 1) : 0;

        if (circleRef.current) {
        circleRef.current.style.strokeDashoffset =
            CIRCUMFERENCE - progress * CIRCUMFERENCE;
        }

        setIsVisible(scroll > 300);
    }, []);

    useEffect(() => {
        const isMobile =
        typeof window !== "undefined" && window.innerWidth < 768;

        if (lenis && !isMobile) {
        const updateFromLenis = (instance) => {
            updateProgress(instance.scroll, instance.limit);
        };

        updateFromLenis(lenis);
        lenis.on("scroll", updateFromLenis);

        return () => lenis.off("scroll", updateFromLenis);
        }

        const updateFromNativeScroll = () => {
        const scroll = window.scrollY || document.documentElement.scrollTop;
        const limit =
            document.documentElement.scrollHeight - window.innerHeight;
        updateProgress(scroll, limit);
        };

        updateFromNativeScroll();
        window.addEventListener("scroll", updateFromNativeScroll, {
        passive: true,
        });
        window.addEventListener("resize", updateFromNativeScroll);

        return () => {
        window.removeEventListener("scroll", updateFromNativeScroll);
        window.removeEventListener("resize", updateFromNativeScroll);
        };
    }, [lenis, updateProgress]);

    function handleScrollToTop() {
        if (lenis) {
        lenis.scrollTo(0, { duration: 1.1 });
        } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }

    return (
        <div
        aria-hidden={!isVisible}
        className={`fixed bottom-5 right-4 z-55 transition-[opacity,transform,visibility] duration-300 ease-out motion-reduce:transition-none sm:bottom-8 sm:right-8 ${
            isVisible
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none translate-y-3 opacity-0"
        }`}
        >
        <button
            aria-label="Back to top"
            className="group relative grid size-12 place-items-center rounded-full bg-surface-bright shadow-peony-md transition-shadow duration-300 hover:shadow-peony-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 motion-reduce:transition-none sm:size-14"
            disabled={!isVisible}
            onClick={handleScrollToTop}
            tabIndex={isVisible ? 0 : -1}
            type="button"
        >
            <svg
            aria-hidden="true"
            className="absolute inset-0 size-full -rotate-90 transform"
            viewBox="0 0 50 50"
            >
            <circle
                className="text-primary-fixed"
                cx="25"
                cy="25"
                fill="none"
                r={RADIUS}
                stroke="currentColor"
                strokeWidth="2.5"
            />
            <circle
                className="text-primary transition-[stroke-dashoffset] duration-100 motion-reduce:transition-none"
                cx="25"
                cy="25"
                fill="none"
                r={RADIUS}
                ref={circleRef}
                stroke="currentColor"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE}
                strokeLinecap="round"
                strokeWidth="2.5"
            />
            </svg>
            <span className="relative grid size-9 place-items-center rounded-full bg-surface-container-low text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-on-primary motion-reduce:transition-none sm:size-11">
            <Icon
                aria-hidden="true"
                className="size-4 -rotate-90 transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none sm:size-5"
                name="arrowRight"
            />
            </span>
        </button>
        </div>
    );
}