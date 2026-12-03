"use client";

import { motion } from "motion/react";

const luxuryEase = [0.16, 1, 0.3, 1];


export function Reveal({
    children,
    delay = 0,
    duration = 0.95,
    yOffset = 22,
    className = "",
}) {
    return (
        <motion.div
        initial={{ opacity: 0, y: yOffset, filter: "blur(5px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
            duration,
            delay,
            ease: luxuryEase,
        }}
        className={className}
        >
        {children}
        </motion.div>
    );
}


export function StaggerGroup({
    children,
    staggerDelay = 0.12,
    delayChildren = 0.1,
    className = "",
}) {
    return (
        <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={{
            hidden: {},
            visible: {
            transition: {
                staggerChildren: staggerDelay,
                delayChildren,
            },
            },
        }}
        className={className}
        >
        {children}
        </motion.div>
    );
}


export function StaggerItem({ children, className = "" }) {
    return (
        <motion.div
        variants={{
            hidden: { opacity: 0, y: 24, scale: 0.97 },
            visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.85,
                ease: luxuryEase,
            },
            },
        }}
        className={className}
        >
        {children}
        </motion.div>
    );
}


export function ImageReveal({ children, delay = 0.1, className = "" }) {
    return (
        <motion.div
        initial={{ opacity: 0, scale: 1.07 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
            duration: 1.15,
            delay,
            ease: luxuryEase,
        }}
        className={`overflow-hidden ${className}`}
        >
        {children}
        </motion.div>
    );
}