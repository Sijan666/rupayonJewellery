"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const SESSION_KEY = "rupayon_preloader_shown";

export function BrandLoader() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const alreadyShown = sessionStorage.getItem(SESSION_KEY);
        if (alreadyShown) return;

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setVisible(true);
        sessionStorage.setItem(SESSION_KEY, "1");

        const timer = window.setTimeout(() => {
        setVisible(false);
        }, 1150);

        return () => window.clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
        {visible ? (
            <motion.div
            animate={{ opacity: 1 }}
            aria-label="Loading Rupayon Jewellery"
            aria-live="polite"
            className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-linear-to-br from-surface-bright via-surface to-lavender-light/50 px-6"
            exit={{ opacity: 0 }}
            initial={{ opacity: 1 }}
            role="status"
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
            <div className="relative flex flex-col items-center">
                <div className="relative flex size-24 items-center justify-center">
                <motion.svg
                    animate={{ rotate: 360 }}
                    className="size-24 text-primary/35"
                    fill="none"
                    transition={{
                    duration: 6,
                    ease: "linear",
                    repeat: Infinity,
                    }}
                    viewBox="0 0 96 96"
                >
                    <circle
                    cx="48"
                    cy="48"
                    r="42"
                    stroke="currentColor"
                    strokeDasharray="6 6"
                    strokeWidth="1.25"
                    />
                </motion.svg>

                <motion.div
                    animate={{ scale: [0.96, 1.03, 0.96] }}
                    className="absolute flex size-16 items-center justify-center rounded-full border border-primary/25 bg-surface-bright shadow-peony-sm"
                    transition={{
                    duration: 2.2,
                    ease: "easeInOut",
                    repeat: Infinity,
                    }}
                >
                    <svg
                    className="size-7 text-primary"
                    fill="none"
                    viewBox="0 0 32 32"
                    >
                    <path
                        d="M16 3L27 16L16 29L5 16L16 3Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    />
                    <path
                        d="M16 8.5L22 16L16 23.5L10 16L16 8.5Z"
                        fill="currentColor"
                        fillOpacity="0.14"
                        stroke="currentColor"
                        strokeWidth="1.2"
                    />
                    </svg>
                </motion.div>
                </div>

                <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 text-center"
                initial={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                >
                <p className="font-display text-headline-sm font-semibold tracking-wide text-on-surface">
                    Rupayon Jewellery
                </p>
                <p className="mt-1 font-sans text-label-sm uppercase tracking-[0.26em] text-primary">
                    Fine Craftsmanship
                </p>
                </motion.div>

                <div className="mt-6 h-0.5 w-40 overflow-hidden rounded-full bg-outline-variant/40">
                <motion.div
                    animate={{ x: ["-100%", "100%"] }}
                    className="h-full w-1/2 rounded-full bg-linear-to-r from-primary via-secondary to-primary"
                    transition={{
                    duration: 1.1,
                    ease: "easeInOut",
                    repeat: Infinity,
                    }}
                />
                </div>
            </div>
            </motion.div>
        ) : null}
        </AnimatePresence>
    );
}