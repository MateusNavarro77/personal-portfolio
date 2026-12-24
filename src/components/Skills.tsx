"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import {
    M3eSegmentedButton,
    M3eButtonSegment,
} from "@m3e/react/segmented-button";
import { M3eShape } from "@m3e/react/shape";
import SimpleIcon from "./SimpleIcon";
import { getTechBrandColor, getTechIcon } from "@/utils/techIcons";
import { usePortfolioTheme } from "./M3eThemeProvider";

type CategoryKey = "Languages" | "Frameworks" | "Tools";
type FilterKey = "all" | CategoryKey;

const STACK_CATEGORIES: ReadonlyArray<{
    key: CategoryKey;
    shape: "4-sided-cookie" | "gem" | "7-sided-cookie";
    items: readonly string[];
}> = [
    {
        key: "Languages",
        shape: "4-sided-cookie",
        items: ["Dart", "Solidity", "TypeScript", "Java", "JavaScript"],
    },
    {
        key: "Frameworks",
        shape: "gem",
        items: ["Flutter", "React", "Express JS", "Hardhat"],
    },
    {
        key: "Tools",
        shape: "7-sided-cookie",
        items: ["Git", "Github", "Gitlab", "Jenkins", "Docker"],
    },
];

const Skills = () => {
    const tAbout = useTranslations("About");
    const tSkills = useTranslations("Skills");
    const { isDark } = usePortfolioTheme();
    const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

    const visibleItems = STACK_CATEGORIES.filter(
        (cat) => activeFilter === "all" || cat.key === activeFilter
    ).flatMap((cat) =>
        cat.items.map((name) => ({
            name,
            category: cat.key,
            shape: cat.shape,
        }))
    );

    const filterOptions: ReadonlyArray<{ key: FilterKey; label: string }> = [
        { key: "all", label: tSkills("all") },
        { key: "Languages", label: tSkills("categories.Languages") },
        { key: "Frameworks", label: tSkills("categories.Frameworks") },
        { key: "Tools", label: tSkills("categories.Tools") },
    ];

    return (
        <section
            id="skills"
            className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full"
        >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
                <h2 className="type-h2">{tAbout("stackTitle")}</h2>

                <div
                    className="overflow-x-auto pb-1"
                    style={
                        {
                            "--md-sys-density-scale": "-1",
                            "--m3e-segmented-button-font-size": "14px",
                            "--m3e-segmented-button-selected-container-color":
                                "var(--md-sys-color-primary)",
                            "--m3e-segmented-button-selected-label-text-color":
                                "var(--md-sys-color-on-primary)",
                            "--m3e-segmented-button-unselected-label-text-color":
                                "var(--md-sys-color-on-surface)",
                        } as React.CSSProperties
                    }
                >
                    <M3eSegmentedButton
                        hideSelectionIndicator
                        aria-label={tAbout("stackTitle")}
                        onChange={(e) => {
                            const target = e.currentTarget as unknown as {
                                value?: string | readonly string[] | null;
                            };
                            if (typeof target.value === "string") {
                                setActiveFilter(target.value as FilterKey);
                            }
                        }}
                    >
                        {filterOptions.map((opt) => (
                            <M3eButtonSegment
                                key={opt.key}
                                value={opt.key}
                                checked={activeFilter === opt.key}
                                onClick={() => setActiveFilter(opt.key)}
                            >
                                {opt.label}
                            </M3eButtonSegment>
                        ))}
                    </M3eSegmentedButton>
                </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                {visibleItems.map(({ name, shape }) => {
                    const icon = getTechIcon(name);
                    const brandColor = getTechBrandColor(name, isDark);

                    return (
                        <div
                            key={name}
                            className="group rounded-3xl bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] p-5 flex flex-col items-center justify-center gap-3 hover:bg-[var(--md-sys-color-surface-container)] transition-colors duration-150"
                        >
                            <div
                                className="relative shrink-0 flex items-center justify-center w-14 h-14"
                                style={
                                    {
                                        color: brandColor,
                                        "--m3e-shape-size": "56px",
                                        "--m3e-shape-container-color":
                                            "var(--md-sys-color-surface-container-highest)",
                                    } as React.CSSProperties
                                }
                            >
                                <M3eShape
                                    name={shape}
                                    aria-hidden="true"
                                    className="absolute inset-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                                />
                                <span className="relative z-10 flex items-center justify-center pointer-events-none">
                                    {icon ? (
                                        <SimpleIcon icon={icon} size={24} />
                                    ) : (
                                        <span className="w-2.5 h-2.5 rounded-full bg-current" />
                                    )}
                                </span>
                            </div>

                            <h3 className="type-sm font-bold text-center text-[var(--md-sys-color-on-surface)]">
                                {name}
                            </h3>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default Skills;
