"use client";

import React from "react";
import { ArrowUpRight, GitMerge } from "lucide-react";
import { useTranslations } from "next-intl";
import { M3eCard } from "@m3e/react/card";
import { M3eButton } from "@m3e/react/button";
import { M3eShape } from "@m3e/react/shape";
import TechTag from "./TechTag";

interface OpenSourceItem {
    repository: string;
    prNumber: number;
    prUrl: string;
    title: string;
    description: string;
    technologies: string[];
}

interface RepoBrand {
    logo: string;
    alt: string;
    shape: "soft-burst" | "7-sided-cookie";
}

const REPO_BRANDS: Record<string, RepoBrand> = {
    "immich-app/immich": {
        logo: "https://avatars.githubusercontent.com/u/109746326?v=4",
        alt: "Immich",
        shape: "soft-burst",
    },
    "felangel/bloc": {
        logo: "https://raw.githubusercontent.com/felangel/bloc/master/docs/src/assets/bloc.svg",
        alt: "BLoC",
        shape: "7-sided-cookie",
    },
};

const OpenSource = () => {
    const t = useTranslations("OpenSource");
    const rawItems = (t.raw("items") as OpenSourceItem[]) || [];

    return (
        <section
            id="opensource"
            className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
        >
            <h2 className="type-h2 mb-10 sm:mb-12">{t("title")}</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {rawItems.map((item, idx) => {
                    const brand = REPO_BRANDS[item.repository] || {
                        logo: "",
                        alt: item.repository,
                        shape: idx % 2 === 0 ? "soft-burst" : "7-sided-cookie",
                    };

                    return (
                        <M3eCard
                            key={item.prUrl}
                            variant="filled"
                            className="w-full h-full"
                            style={
                                {
                                    "--m3e-card-shape": "32px",
                                    "--m3e-card-padding": "24px",
                                } as React.CSSProperties
                            }
                        >
                            <div
                                slot="content"
                                className="h-full flex flex-col justify-between gap-6"
                            >
                                <div className="space-y-5">
                                    {/* Top Bento Emblem Row: Brand Logo in M3E Shape + #PR Stamp */}
                                    <div className="flex items-center justify-between gap-4">
                                        <div
                                            className="relative shrink-0 w-[68px] h-[68px] flex items-center justify-center"
                                            style={
                                                {
                                                    "--m3e-shape-size": "68px",
                                                    "--m3e-shape-container-color":
                                                        "#ffffff",
                                                } as React.CSSProperties
                                            }
                                        >
                                            <M3eShape
                                                name={brand.shape}
                                                aria-hidden="true"
                                                className="absolute inset-0"
                                            />
                                            {brand.logo && (
                                                <img
                                                    src={brand.logo}
                                                    alt={brand.alt}
                                                    className="relative z-10 w-10 h-10 object-contain rounded-lg"
                                                />
                                            )}
                                        </div>

                                        <div className="text-right">
                                            <p className="font-display text-2xl sm:text-[1.75rem] leading-none text-[var(--md-sys-color-on-surface)] tabular-nums">
                                                #{item.prNumber}
                                            </p>
                                            <p className="inline-flex items-center gap-1 type-sm text-[var(--md-sys-color-on-surface-variant)] mt-1">
                                                <GitMerge
                                                    size={14}
                                                    className="stroke-[2.2]"
                                                />
                                                <span>{t("merged")}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Repository & PR Copy */}
                                    <div className="space-y-2">
                                        <a
                                            href={`https://github.com/${item.repository}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="type-sm text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] underline-offset-4 hover:underline transition-colors duration-150 inline-block"
                                        >
                                            {item.repository}
                                        </a>

                                        <h3 className="type-body font-bold text-[var(--md-sys-color-on-surface)]">
                                            {item.title}
                                        </h3>

                                        <p className="type-body text-[var(--md-sys-color-on-surface-variant)]">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Bottom Row: Colorful Tech Tags + Tactile PR CTA */}
                                <div className="pt-4 border-t border-[var(--md-sys-color-outline-variant)] flex flex-col gap-4">
                                    <div className="flex flex-wrap gap-2">
                                        {item.technologies.map((tech, tIdx) => (
                                            <TechTag
                                                key={tech}
                                                name={tech}
                                                shape={
                                                    tIdx % 2 === 0
                                                        ? "gem"
                                                        : "4-sided-cookie"
                                                }
                                            />
                                        ))}
                                    </div>

                                    <div>
                                        <M3eButton
                                            variant="filled"
                                            size="small"
                                            href={item.prUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            <span>{t("viewPr")}</span>
                                            <ArrowUpRight
                                                slot="trailing-icon"
                                                size={15}
                                                className="stroke-[2.2]"
                                            />
                                        </M3eButton>
                                    </div>
                                </div>
                            </div>
                        </M3eCard>
                    );
                })}
            </div>
        </section>
    );
};

export default OpenSource;
