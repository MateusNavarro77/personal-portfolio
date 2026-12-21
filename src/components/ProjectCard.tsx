"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Smartphone } from "lucide-react";
import { useTranslations } from "next-intl";
import SpotlightSurface from "./motion/SpotlightSurface";
import TiltStage from "./motion/TiltStage";
import { useDestinyTooltip } from "./motion/DestinyTooltip";
import { cn } from "@/lib/utils";

interface ProjectHighlight {
    label: string;
    text: string;
}

interface ProjectCardProps {
    index: number;
    featured?: boolean;
    tech: string[];
    github: string;
    preview: string;
    playStore?: string;
    landingPage?: string;
    packageId?: string;
    live: string;
}

const ProjectCard = ({
    index,
    featured = false,
    tech,
    github,
    preview,
    playStore,
    landingPage,
    packageId,
    live,
}: ProjectCardProps) => {
    const t = useTranslations("Projects");
    const { showTooltip, hideTooltip } = useDestinyTooltip();

    const title = t(`items.${index}.title`);
    const description = t(`items.${index}.description`);
    const rawHighlights = featured
        ? ((t.raw(`items.${index}.highlights`) as ProjectHighlight[]) || [])
        : [];
    const hasLive = live && live !== "#";
    const primaryHref = playStore || landingPage || (hasLive ? live : github);

    return (
        <motion.article
            initial={{ opacity: 0.95, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
                duration: 0.35,
                delay: (index % 2) * 0.06,
                ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full flex flex-col"
        >
            <TiltStage maxTiltDeg={featured ? 1.5 : 2.2} className="h-full">
                <SpotlightSurface
                    variant="light"
                    className="h-full rounded-[28px] glass-panel p-5 sm:p-7 flex flex-col justify-between"
                >
                    <div>
                        <a
                            href={primaryHref}
                            target="_blank"
                            rel="noreferrer"
                            data-cursor="link"
                            data-cursor-label={t("cursorView")}
                            onMouseEnter={() =>
                                showTooltip({
                                    title,
                                    description:
                                        description.length > 130
                                            ? `${description.slice(0, 127)}...`
                                            : description,
                                    meta: packageId || tech.slice(0, 3).join(" · "),
                                })
                            }
                            onMouseLeave={hideTooltip}
                            style={{
                                aspectRatio: featured ? "1024 / 500" : "2 / 1",
                            }}
                            className="block relative w-full rounded-2xl overflow-hidden border border-[var(--line)] bg-white/80 mb-6 group/img"
                        >
                            <Image
                                src={preview}
                                alt={title}
                                fill
                                sizes={
                                    featured
                                        ? "(max-width: 768px) 100vw, 960px"
                                        : "(max-width: 768px) 100vw, 55vw"
                                }
                                className={cn(
                                    "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/img:scale-[1.02]",
                                    featured ? "object-cover" : "object-contain"
                                )}
                            />
                        </a>

                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                            <h3
                                className={cn(
                                    "font-display font-bold tracking-tight text-[var(--ink)]",
                                    featured ? "text-2xl sm:text-3xl" : "text-xl"
                                )}
                            >
                                {title}
                            </h3>

                            {packageId && (
                                <p className="type-sm font-medium text-[var(--accent)]">
                                    {t("publishedOnPlayStore")} · {packageId}
                                </p>
                            )}
                        </div>

                        <p className="type-body text-[var(--ink-muted)] mb-5">
                            {description}
                        </p>

                        {rawHighlights.length > 0 && (
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-5 mb-5 border-t border-[var(--line)]">
                                {rawHighlights.map((item) => (
                                    <div key={item.label} className="md:col-span-6 space-y-1.5">
                                        <h4 className="font-display text-sm font-semibold text-[var(--ink)]">
                                            {item.label}
                                        </h4>
                                        <p className="type-body text-sm text-[var(--ink-muted)] leading-relaxed">
                                            {item.text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="pt-4 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="type-sm text-[var(--ink-muted)]">
                            {tech.join(" · ")}
                        </p>

                        <div className="flex items-center flex-wrap gap-2.5 shrink-0">
                            {playStore && (
                                <a
                                    href={playStore}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="destiny-charge-btn group/play inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[var(--accent)] type-sm font-semibold text-white hover:bg-[var(--accent-hover)] transition-colors duration-150"
                                >
                                    <Smartphone size={14} className="stroke-[2.2]" />
                                    <span>{t("playStore")}</span>
                                    <ArrowUpRight
                                        size={15}
                                        className="stroke-[2.2] group-hover/play:translate-x-0.5 group-hover/play:-translate-y-0.5 transition-transform duration-150"
                                    />
                                    <span
                                        aria-hidden="true"
                                        className="destiny-charge-bar bg-white/80"
                                    />
                                </a>
                            )}

                            {landingPage && (
                                <a
                                    href={landingPage}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="destiny-charge-btn group/lp inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/75 border border-[var(--line)] type-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)] hover:border-[var(--accent)]/40 transition-colors duration-150"
                                >
                                    <Globe size={14} className="stroke-[2.2]" />
                                    <span>{t("landingPage")}</span>
                                    <ArrowUpRight
                                        size={15}
                                        className="stroke-[2.2] group-hover/lp:translate-x-0.5 group-hover/lp:-translate-y-0.5 transition-transform duration-150"
                                    />
                                    <span
                                        aria-hidden="true"
                                        className="destiny-charge-bar bg-[var(--accent)]"
                                    />
                                </a>
                            )}

                            <a
                                href={github}
                                target="_blank"
                                rel="noreferrer"
                                className="destiny-charge-btn group/link inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white/75 border border-[var(--line)] type-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)] hover:border-[var(--accent)]/40 transition-colors duration-150"
                            >
                                <span>{t("code")}</span>
                                <ArrowUpRight
                                    size={15}
                                    className="stroke-[2.2] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-150"
                                />
                                <span
                                    aria-hidden="true"
                                    className="destiny-charge-bar bg-[var(--accent)]"
                                />
                            </a>

                            {hasLive && (
                                <a
                                    href={live}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="destiny-charge-btn group/live inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[var(--accent-soft)] type-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors duration-150"
                                >
                                    <span>{t("live")}</span>
                                    <ArrowUpRight
                                        size={15}
                                        className="stroke-[2.2] group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5 transition-transform duration-150"
                                    />
                                    <span
                                        aria-hidden="true"
                                        className="destiny-charge-bar bg-[var(--accent)]"
                                    />
                                </a>
                            )}
                        </div>
                    </div>
                </SpotlightSurface>
            </TiltStage>
        </motion.article>
    );
};

export default ProjectCard;
