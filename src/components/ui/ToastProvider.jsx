"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
    } from "react";
    import { AnimatePresence, motion } from "motion/react";
    import { Icon } from "@/components/ui/Icon";

    const ToastContext = createContext(null);

    const luxuryEase = [0.16, 1, 0.3, 1];

    export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);
    const timersRef = useRef(new Map());

    const dismissToast = useCallback((id) => {
        const existingTimer = timersRef.current.get(id);
        if (existingTimer) {
        window.clearTimeout(existingTimer);
        timersRef.current.delete(id);
        }
        setToasts((prev) => prev.filter((item) => item.id !== id));
    }, []);

    const showToast = useCallback(
        ({ title, description, variant = "default", duration = 3200 }) => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

        setToasts((prev) => {
            const next = [...prev, { id, title, description, variant }];
            return next.slice(-3);
        });

        const timer = window.setTimeout(() => {
            dismissToast(id);
        }, duration);

        timersRef.current.set(id, timer);
        return id;
        },
        [dismissToast]
    );

    useEffect(() => {
        const timers = timersRef.current;
        return () => {
        timers.forEach((timer) => window.clearTimeout(timer));
        timers.clear();
        };
    }, []);

    return (
        <ToastContext.Provider value={{ showToast, dismissToast }}>
        {children}

        <div
            aria-live="polite"
            className="pointer-events-none fixed bottom-4 right-4 z-95 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2.5 sm:bottom-6 sm:right-6"
        >
            <AnimatePresence initial={false}>
            {toasts.map((toast) => {
                const iconName =
                toast.variant === "wishlist"
                    ? "heartFilled"
                    : toast.variant === "bag"
                    ? "bag"
                    : toast.variant === "error"
                        ? "close"
                        : "check";

                const badgeStyles =
                toast.variant === "error"
                    ? "bg-error/12 text-error border-error/25"
                    : toast.variant === "wishlist"
                    ? "bg-secondary/15 text-secondary border-secondary/25"
                    : "bg-primary/12 text-primary border-primary/25";

                return (
                <motion.div
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="pointer-events-auto relative flex items-start gap-3 overflow-hidden rounded-2xl border border-outline-variant/80 bg-surface-bright/95 p-3.5 shadow-drawer backdrop-blur-md"
                    exit={{ opacity: 0, y: 12, scale: 0.96 }}
                    initial={{ opacity: 0, y: 18, scale: 0.96 }}
                    key={toast.id}
                    layout
                    role="status"
                    transition={{ duration: 0.28, ease: luxuryEase }}
                >
                    <span
                    aria-hidden="true"
                    className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border ${badgeStyles}`}
                    >
                    <Icon className="size-4" name={iconName} />
                    </span>

                    <div className="min-w-0 flex-1 pr-1">
                    <p className="font-sans text-label-md font-semibold text-on-surface">
                        {toast.title}
                    </p>
                    {toast.description ? (
                        <p className="mt-0.5 line-clamp-2 font-sans text-body-xs text-on-surface-variant">
                        {toast.description}
                        </p>
                    ) : null}
                    </div>

                    <button
                    aria-label="Dismiss notification"
                    className="rounded-full p-1 text-on-surface-variant transition hover:bg-surface-container-low hover:text-on-surface"
                    onClick={() => dismissToast(toast.id)}
                    type="button"
                    >
                    <Icon className="size-3.5" name="close" />
                    </button>
                </motion.div>
                );
            })}
            </AnimatePresence>
        </div>
        </ToastContext.Provider>
    );
    }

    export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error("useToast must be used within a ToastProvider");
    }
    return context;
}