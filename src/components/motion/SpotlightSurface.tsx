"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

interface SpotlightSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: "light" | "dark";
    children: React.ReactNode;
}

/**
 * Interactive surface that updates CSS custom properties (--mx, --my) on pointer move
 * to render a smooth radial cobalt spotlight and border sheen without React re-renders.
 */
export default function SpotlightSurface({
    variant = "light",
    className,
    children,
    ...props
}: SpotlightSurfaceProps) {
    const ref = useRef<HTMLDivElement>(null);

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };

    const handlePointerLeave = () => {
        const el = ref.current;
        if (!el) return;
        el.style.setProperty("--mx", "-999px");
        el.style.setProperty("--my", "-999px");
    };

    return (
        <div
            ref={ref}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className={cn("spotlight-surface group relative overflow-hidden", className)}
            {...props}
        >
            {/* Radial spotlight fill */}
            <div
                aria-hidden="true"
                className={cn(
                    "pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    variant === "dark" ? "spotlight-glow-dark" : "spotlight-glow-light"
                )}
            />
            {/* Border sheen */}
            <div
                aria-hidden="true"
                className={cn(
                    "pointer-events-none absolute inset-0 rounded-[inherit] p-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    variant === "dark" ? "spotlight-border-dark" : "spotlight-border-light"
                )}
                style={{
                    WebkitMask:
                        "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                }}
            />
            <div className="relative z-10 h-full">{children}</div>
        </div>
    );
}
