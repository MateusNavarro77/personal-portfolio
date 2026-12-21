"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

export interface DestinyTooltipData {
    title: string;
    description: string;
    meta?: string;
}

interface DestinyTooltipContextValue {
    showTooltip: (data: DestinyTooltipData) => void;
    hideTooltip: () => void;
}

const DestinyTooltipContext = createContext<DestinyTooltipContextValue>({
    showTooltip: () => {},
    hideTooltip: () => {},
});

export function useDestinyTooltip() {
    return useContext(DestinyTooltipContext);
}

export function DestinyTooltipProvider({ children }: { children: React.ReactNode }) {
    const [enabled, setEnabled] = useState(false);
    const [positioned, setPositioned] = useState(false);
    const [data, setData] = useState<DestinyTooltipData | null>(null);
    const [flipX, setFlipX] = useState(false);
    const [flipY, setFlipY] = useState(false);

    const rawX = useMotionValue(-999);
    const rawY = useMotionValue(-999);
    const x = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.35 });
    const y = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.35 });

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

        const handlePointerMove = (e: PointerEvent) => {
            const cardWidth = 290;
            const cardHeight = 130;
            const offset = 18;

            const shouldFlipX = e.clientX + offset + cardWidth > window.innerWidth - 16;
            const shouldFlipY = e.clientY + offset + cardHeight > window.innerHeight - 16;

            setFlipX(shouldFlipX);
            setFlipY(shouldFlipY);
            setPositioned(true);

            rawX.set(shouldFlipX ? e.clientX - offset : e.clientX + offset);
            rawY.set(shouldFlipY ? e.clientY - offset : e.clientY + offset);
        };

        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        return () => window.removeEventListener("pointermove", handlePointerMove);
    }, [enabled, rawX, rawY]);

    const showTooltip = useCallback(
        (nextData: DestinyTooltipData) => {
            if (!enabled) return;
            setData(nextData);
        },
        [enabled]
    );

    const hideTooltip = useCallback(() => {
        setData(null);
    }, []);

    return (
        <DestinyTooltipContext.Provider value={{ showTooltip, hideTooltip }}>
            {children}

            {enabled && positioned && data && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
                >
                    <motion.div
                        style={{
                            x,
                            y,
                            translateX: flipX ? "-100%" : "0%",
                            translateY: flipY ? "-100%" : "0%",
                        }}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed top-0 left-0 w-[270px] sm:w-[290px] rounded-2xl bg-[#0B1220]/90 backdrop-blur-xl border border-white/15 shadow-[0_18px_48px_rgba(11,18,32,0.28)] px-4 py-3.5 text-white"
                    >
                        <div className="flex items-baseline justify-between gap-3">
                            <p className="font-display text-sm font-semibold text-white leading-snug">
                                {data.title}
                            </p>
                            {data.meta && (
                                <span className="text-xs text-slate-400 tabular-nums shrink-0">
                                    {data.meta}
                                </span>
                            )}
                        </div>

                        <p className="text-[13px] leading-relaxed text-slate-300 mt-1.5">
                            {data.description}
                        </p>
                    </motion.div>
                </div>
            )}
        </DestinyTooltipContext.Provider>
    );
}

interface DestinyInspectableProps extends React.HTMLAttributes<HTMLDivElement> {
    tooltip: DestinyTooltipData;
    children: React.ReactNode;
}

export function DestinyInspectable({
    tooltip,
    className,
    children,
    ...props
}: DestinyInspectableProps) {
    const { showTooltip, hideTooltip } = useDestinyTooltip();

    return (
        <div
            onMouseEnter={() => showTooltip(tooltip)}
            onMouseLeave={hideTooltip}
            className={cn(className)}
            {...props}
        >
            {children}
        </div>
    );
}
