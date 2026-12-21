"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
    motion,
    useMotionValue,
    useSpring,
    useTransform,
    type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface PointerParallaxContextValue {
    enabled: boolean;
    nx: MotionValue<number>;
    ny: MotionValue<number>;
}

const PointerParallaxContext = createContext<PointerParallaxContextValue | null>(
    null
);

/**
 * Provides shared normalized pointer springs (-1..1) across the entire page
 * with a single window pointermove listener and zero React re-renders per frame.
 */
export function PointerParallaxProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [enabled, setEnabled] = useState(false);

    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);
    const nx = useSpring(rawX, { stiffness: 110, damping: 24, mass: 0.6 });
    const ny = useSpring(rawY, { stiffness: 110, damping: 24, mass: 0.6 });

    useEffect(() => {
        const fine = window.matchMedia("(pointer: fine)");
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        const sync = () => setEnabled(fine.matches && !reduced.matches);
        sync();
        fine.addEventListener("change", sync);
        reduced.addEventListener("change", sync);
        return () => {
            fine.removeEventListener("change", sync);
            reduced.removeEventListener("change", sync);
        };
    }, []);

    useEffect(() => {
        if (!enabled) return;
        const onMove = (e: PointerEvent) => {
            rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
            rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
    }, [enabled, rawX, rawY]);

    return (
        <PointerParallaxContext.Provider value={{ enabled, nx, ny }}>
            {children}
        </PointerParallaxContext.Provider>
    );
}

interface ReverseParallaxProps {
    children: React.ReactNode;
    depth?: number;
    rangeX?: number;
    rangeY?: number;
    className?: string;
}

/**
 * Destiny 2-inspired reverse parallax wrapper: moving the cursor right shifts
 * elements subtly left, creating layered orbital depth across sections.
 */
export default function ReverseParallax({
    children,
    depth = 1,
    rangeX = 10,
    rangeY = 7,
    className,
}: ReverseParallaxProps) {
    const ctx = useContext(PointerParallaxContext);
    const fallbackX = useMotionValue(0);
    const fallbackY = useMotionValue(0);

    const x = useTransform(
        ctx?.nx ?? fallbackX,
        (v) => -v * rangeX * depth
    );
    const y = useTransform(
        ctx?.ny ?? fallbackY,
        (v) => -v * rangeY * depth
    );

    if (!ctx?.enabled) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div style={{ x, y }} className={cn(className)}>
            {children}
        </motion.div>
    );
}
