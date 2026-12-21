"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GitMerge } from "lucide-react";
import { useTranslations } from "next-intl";
import SpotlightSurface from "./motion/SpotlightSurface";
import ReverseParallax from "./motion/ReverseParallax";
import { useDestinyTooltip } from "./motion/DestinyTooltip";

interface OpenSourceItem {
    repository: string;
    prNumber: number;
    prUrl: string;
    title: string;
    description: string;
    technologies: string[];
}

const OpenSource = () => {
    const t = useTranslations("OpenSource");
    const { showTooltip, hideTooltip } = useDestinyTooltip();
    const rawItems = (t.raw("items") as OpenSourceItem[]) || [];

    return (
        <section
            id="opensource"
            className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-[var(--line)] bg-white/40 backdrop-blur-sm"
        >
            <div className="max-w-5xl mx-auto w-full">
                <ReverseParallax depth={0.5} rangeX={10} rangeY={7}>
                    <h2 className="type-h2 mb-12 sm:mb-14">{t("title")}</h2>
                </ReverseParallax>

                <div className="space-y-6">
                    {rawItems.map((item, index) => (
                        <ReverseParallax
                            key={item.prUrl}
                            depth={0.85}
                            rangeX={10}
                            rangeY={7}
                        >
                            <motion.div
                                initial={{ opacity: 0.95, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{
                                    duration: 0.35,
                                    delay: index * 0.06,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                onMouseEnter={() =>
                                    showTooltip({
                                        title: item.repository,
                                        meta: `PR #${item.prNumber}`,
                                        description: item.title,
                                    })
                                }
                                onMouseLeave={hideTooltip}
                            >
                                <SpotlightSurface
                                    variant="light"
                                    className="rounded-[24px] glass-panel p-6 sm:p-8"
                                >
                                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-3">
                                        <div className="space-y-1.5">
                                            <div className="flex items-center gap-3 flex-wrap">
                                                <a
                                                    href={`https://github.com/${item.repository}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="type-sm font-medium text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors duration-150"
                                                >
                                                    {item.repository}
                                                </a>
                                                <span className="type-sm text-[var(--ink-muted)]">
                                                    #{item.prNumber}
                                                </span>
                                                <span className="inline-flex items-center gap-1 type-sm font-medium text-emerald-700">
                                                    <GitMerge
                                                        size={14}
                                                        className="stroke-[2.2]"
                                                    />
                                                    <span>{t("merged")}</span>
                                                </span>
                                            </div>

                                            <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[var(--ink)]">
                                                {item.title}
                                            </h3>
                                        </div>

                                        <a
                                            href={item.prUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            data-cursor="link"
                                            data-cursor-label="PR"
                                            className="destiny-charge-btn group/link inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-[var(--line)] type-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)] hover:border-[var(--accent)]/40 transition-colors duration-150 shrink-0"
                                        >
                                            <span>{t("viewPr")}</span>
                                            <ArrowUpRight
                                                size={15}
                                                className="stroke-[2.2] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-150"
                                            />
                                            <span
                                                aria-hidden="true"
                                                className="destiny-charge-bar bg-[var(--accent)]"
                                            />
                                        </a>
                                    </div>

                                    <p className="type-body text-[var(--ink-muted)] mb-4">
                                        {item.description}
                                    </p>

                                    <p className="type-sm text-[var(--ink-muted)]">
                                        {item.technologies.join(" · ")}
                                    </p>
                                </SpotlightSurface>
                            </motion.div>
                        </ReverseParallax>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OpenSource;
