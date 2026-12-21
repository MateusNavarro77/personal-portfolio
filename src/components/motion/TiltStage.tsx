"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltStageProps {
    children: React.ReactNode;
    className?: string;
    maxTiltDeg?: number;
}

/**
 * Subtle damped 3D perspective tilt container for featured stages and project previews.
 * Disabled automatically on touch devices and reduced-motion preferences.
 */
export default function TiltStage({
    children,
    className,
    maxTiltDeg = 2.6,
}: TiltStageProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [enabled, setEnabled] = useState(false);

    const rotX = useMotionValue(0);
    const rotY = useMotionValue(0);
    const springX = useSpring(rotX, { stiffness: 220, damping: 24, mass: 0.5 });
    const springY = useSpring(rotY, { stiffness: 220, damping: 24, mass: 0.5 });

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
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        rotX.set(-py * maxTiltDeg * 2);
        rotY.set(px * maxTiltDeg * 2);
    };

    const handlePointerLeave = () => {
        rotX.set(0);
        rotY.set(0);
    };

    return (
        <div style={{ perspective: "1200px" }} className={cn("w-full", className)}>
            <motion.div
                ref={ref}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                style={
                    enabled
                        ? {
                              rotateX: springX,
                              rotateY: springY,
                              transformStyle: "preserve-3d",
                          }
                        : undefined
                }
                className="w-full h-full"
            >
                {children}
            </motion.div>
        </div>
    );
}
