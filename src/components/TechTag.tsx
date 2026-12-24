"use client";

import React from "react";
import { M3eShape } from "@m3e/react/shape";
import SimpleIcon from "./SimpleIcon";
import { getTechBrandColor, getTechIcon } from "@/utils/techIcons";
import { usePortfolioTheme } from "./M3eThemeProvider";
import { cn } from "@/lib/utils";

type TechShape = "4-sided-cookie" | "gem" | "7-sided-cookie" | "circle";

interface TechTagProps {
    name: string;
    shape?: TechShape;
    size?: "sm" | "md";
    className?: string;
}

export default function TechTag({
    name,
    shape = "4-sided-cookie",
    size = "sm",
    className,
}: TechTagProps) {
    const { isDark } = usePortfolioTheme();
    const icon = getTechIcon(name);
    const brandColor = getTechBrandColor(name, isDark);
    const shapePx = size === "md" ? 32 : 28;
    const iconPx = size === "md" ? 16 : 14;

    return (
        <span
            className={cn(
                "inline-flex items-center gap-2 pr-3 pl-1.5 py-1 rounded-full bg-[var(--md-sys-color-surface-container-high)] border border-[var(--md-sys-color-outline-variant)]/70",
                className
            )}
        >
            <span
                className="relative shrink-0 flex items-center justify-center"
                style={
                    {
                        width: `${shapePx}px`,
                        height: `${shapePx}px`,
                        color: brandColor,
                        "--m3e-shape-size": `${shapePx}px`,
                        "--m3e-shape-container-color":
                            "var(--md-sys-color-surface-container-lowest)",
                    } as React.CSSProperties
                }
            >
                <M3eShape
                    name={shape}
                    aria-hidden="true"
                    className="absolute inset-0"
                />
                <span className="relative z-10 flex items-center justify-center pointer-events-none">
                    {icon ? (
                        <SimpleIcon icon={icon} size={iconPx} />
                    ) : (
                        <span className="w-2 h-2 rounded-full bg-current" />
                    )}
                </span>
            </span>

            <span className="type-sm font-semibold text-[var(--md-sys-color-on-surface)] whitespace-nowrap">
                {name}
            </span>
        </span>
    );
}
