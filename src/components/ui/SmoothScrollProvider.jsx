"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";

function ScrollResetOnRouteChange() {
    const pathname = usePathname();
    const lenis = useLenis();

    useEffect(() => {
        if (lenis) {
        lenis.scrollTo(0, { immediate: true });
        } else {
        window.scrollTo(0, 0);
        }
    }, [pathname, lenis]);

    return null;
    }

    export function SmoothScrollProvider({ children }) {
    return (
        <ReactLenis
        options={{
            lerp: 0.09,
            duration: 1.2,
            smoothWheel: true,
            syncTouch: false,
        }}
        root
        >
        <ScrollResetOnRouteChange />
        {children}
        </ReactLenis>
    );
}