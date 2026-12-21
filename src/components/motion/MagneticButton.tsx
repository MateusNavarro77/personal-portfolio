"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
    children: React.ReactNode;
    className?: string;
    strength?: number;
}

/**
 * Wraps primary interactive CTAs with a subtle damped magnetic pull toward the pointer.
 * Automatically disabled on touch/coarse pointers and reduced-motion preferences.
 */
export default function MagneticButton({
    children,
    className,
    strength = 6,
}: MagneticButtonProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [enabled, setEnabled] = useState(false);

    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.35 });
    const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.35 });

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

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!enabled || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        x.set(Math.max(-strength, Math.min(strength, relX * strength * 2)));
        y.set(Math.max(-strength, Math.min(strength, relY * strength * 2)));
    };

    const handlePointerLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={enabled ? { x: springX, y: springY } : undefined}
            className={cn("inline-flex", className)}
        >
            {children}
        </motion.div>
    );
}
