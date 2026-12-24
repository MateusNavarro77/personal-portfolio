"use client";

import React, { useRef, useState } from "react";
import {
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    Globe,
    Layers,
    Smartphone,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { M3eCarousel, M3eCarouselItem } from "@m3e/react/carousel";
import type { M3eCarouselElement } from "@m3e/web/carousel";
import { M3eButton } from "@m3e/react/button";
import { M3eIconButton } from "@m3e/react/icon-button";
import { M3eDialog, M3eDialogAction } from "@m3e/react/dialog";
import { M3eDivider } from "@m3e/react/divider";
import TechTag from "./TechTag";
import ProjectArchitectureDoc from "./ProjectArchitectureDoc";
import { githubRootUrl } from "@/constants";

interface ProjectArchitectureDocs {
    branch: string;
    paths: Record<string, string>;
}

interface ProjectMetadata {
    featured: boolean;
    tech: string[];
    github: string;
    preview: string;
    playStore?: string;
    landingPage?: string;
    packageId?: string;
    architectureDocs?: ProjectArchitectureDocs;
}

const PROJECTS_METADATA: ProjectMetadata[] = [
    {
        featured: true,
        tech: [
            "Flutter",
            "Dart",
            "Clean Architecture",
            "Provider",
            "SoLoud",
            "Fastlane",
            "GitHub Actions",
        ],
        github: `${githubRootUrl}/metronome`,
        preview:
            "https://raw.githubusercontent.com/MateusNavarro77/metronome/main/android/fastlane/metadata/android/pt-BR/images/featureGraphic.png",
        playStore:
            "https://play.google.com/store/apps/details?id=com.mateusnavarro77.metronome",
        landingPage: "https://mateusnavarro77.github.io/metronome/",
        packageId: "com.mateusnavarro77.metronome",
        architectureDocs: {
            branch: "main",
            paths: {
                en: "docs/ARCHITECTURE-EN.md",
                "pt-br": "docs/ARCHITECTURE-PT.md",
            },
        },
    },
    {
        featured: false,
        tech: ["Flutter", "BLoC", "Dart", "SQLite", "Web3dart"],
        github: `${githubRootUrl}/kriptum`,
        preview: "https://opengraph.githubassets.com/1/MateusNavarro77/kriptum",
    },
    {
        featured: false,
        tech: ["Java", "Spring Boot", "PostgreSQL", "Docker", "DevSecOps"],
        github: `${githubRootUrl}/projeto-cybersec-taskmanager`,
        preview:
            "https://opengraph.githubassets.com/1/MateusNavarro77/projeto-cybersec-taskmanager",
    },
    {
        featured: false,
        tech: ["Bun", "TypeScript", "React", "Ethereum", "Viem", "OpenTUI"],
        github: `${githubRootUrl}/ethereum-wallet-cli`,
        preview:
            "https://raw.githubusercontent.com/MateusNavarro77/ethereum-wallet-cli/refs/heads/main/screenshots/thumbnail.png",
    },
];

const Projects = () => {
    const t = useTranslations("Projects");
    const locale = useLocale();
    const carouselRef = useRef<M3eCarouselElement | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [dialogIndex, setDialogIndex] = useState<number | null>(null);

    const activeMeta = PROJECTS_METADATA[activeIndex] ?? PROJECTS_METADATA[0];
    const activeTitle = t(`items.${activeIndex}.title`);
    const activeDescription = t(`items.${activeIndex}.description`);

    const dialogMeta =
        dialogIndex !== null ? PROJECTS_METADATA[dialogIndex] : null;
    const dialogTitle =
        dialogIndex !== null ? t(`items.${dialogIndex}.title`) : "";
    const dialogDescription =
        dialogIndex !== null ? t(`items.${dialogIndex}.description`) : "";
    const dialogDocPath = dialogMeta?.architectureDocs?.paths[locale] ?? null;

    const handlePrev = () => {
        carouselRef.current?.movePrevious();
    };

    const handleNext = () => {
        carouselRef.current?.moveNext();
    };

    return (
        <section
            id="projects"
            className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-[var(--md-sys-color-outline-variant)]"
        >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-8 sm:mb-10">
                <h2 className="type-h2">{t("title")}</h2>

                <div className="flex items-center gap-2 shrink-0 ml-auto">
                    <span className="type-sm text-[var(--md-sys-color-on-surface-variant)] tabular-nums mr-1">
                        {activeIndex + 1} / {PROJECTS_METADATA.length}
                    </span>
                    <M3eIconButton
                        variant="tonal"
                        size="small"
                        aria-label={t("prevProject")}
                        onClick={handlePrev}
                    >
                        <ChevronLeft size={18} className="stroke-[2.2]" />
                    </M3eIconButton>
                    <M3eIconButton
                        variant="tonal"
                        size="small"
                        aria-label={t("nextProject")}
                        onClick={handleNext}
                    >
                        <ChevronRight size={18} className="stroke-[2.2]" />
                    </M3eIconButton>
                </div>
            </div>

            {/* M3E Hero Carousel */}
            <div
                className="w-full mb-6"
                style={
                    {
                        "--m3e-carousel-height": "340px",
                        "--m3e-carousel-item-width": "620px",
                        "--m3e-carousel-item-scrim-opacity": "0.74",
                        "--m3e-carousel-item-shape": "28px",
                    } as React.CSSProperties
                }
            >
                <M3eCarousel
                    ref={carouselRef}
                    variant="hero"
                    selectedIndex={activeIndex}
                    aria-label={t("title")}
                    onChange={(e) => {
                        const target = e.currentTarget as unknown as {
                            selectedIndex?: number;
                        };
                        if (typeof target.selectedIndex === "number") {
                            setActiveIndex(target.selectedIndex);
                        }
                    }}
                >
                    {PROJECTS_METADATA.map((project, index) => {
                        const title = t(`items.${index}.title`);
                        const subtitle = project.packageId
                            ? `${t("publishedOnPlayStore")} · ${project.packageId}`
                            : project.tech.slice(0, 3).join(" · ");

                        return (
                            <M3eCarouselItem
                                key={project.github}
                                label={title}
                                onClick={() => {
                                    setActiveIndex(index);
                                    setDialogIndex(index);
                                }}
                            >
                                <img
                                    src={project.preview}
                                    alt={title}
                                    loading="lazy"
                                    className={
                                        project.featured
                                            ? "w-full h-full object-cover bg-white"
                                            : "w-full h-full object-contain bg-white"
                                    }
                                />
                                <span slot="title" className="font-display">
                                    {title}
                                </span>
                                <span slot="subtitle">{subtitle}</span>
                            </M3eCarouselItem>
                        );
                    })}
                </M3eCarousel>
            </div>

            {/* Active Project Summary & Click-to-Expand Technical Details */}
            <div className="rounded-[28px] bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] p-5 sm:p-7 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <h3 className="type-h2">{activeTitle}</h3>
                    {activeMeta.packageId && (
                        <p className="type-sm text-[var(--md-sys-color-on-surface-variant)]">
                            {t("publishedOnPlayStore")} · {activeMeta.packageId}
                        </p>
                    )}
                </div>

                <p className="type-body text-[var(--md-sys-color-on-surface-variant)]">
                    {activeDescription}
                </p>

                <div className="flex flex-wrap gap-2">
                    {activeMeta.tech.map((tech, tIdx) => (
                        <TechTag
                            key={tech}
                            name={tech}
                            shape={tIdx % 2 === 0 ? "4-sided-cookie" : "gem"}
                        />
                    ))}
                </div>

                <M3eDivider />

                <div className="flex flex-wrap items-center gap-3">
                    <M3eButton
                        variant="filled"
                        size="small"
                        onClick={() => setDialogIndex(activeIndex)}
                    >
                        <Layers
                            slot="icon"
                            size={15}
                            className="stroke-[2.2]"
                        />
                        <span>{t("details")}</span>
                    </M3eButton>

                    {activeMeta.playStore ? (
                        <M3eButton
                            variant="tonal"
                            size="small"
                            href={activeMeta.playStore}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Smartphone
                                slot="icon"
                                size={15}
                                className="stroke-[2.2]"
                            />
                            <span>{t("playStore")}</span>
                        </M3eButton>
                    ) : (
                        <M3eButton
                            variant="tonal"
                            size="small"
                            href={activeMeta.github}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <span>{t("code")}</span>
                            <ArrowUpRight
                                slot="trailing-icon"
                                size={15}
                                className="stroke-[2.2]"
                            />
                        </M3eButton>
                    )}
                </div>
            </div>

            {/* Technical Details Dialog for Any Selected Project */}
            {dialogMeta && (
                <M3eDialog
                    open={dialogIndex !== null}
                    dismissible
                    closeLabel={t("close")}
                    onClosed={() => setDialogIndex(null)}
                    onCancel={() => setDialogIndex(null)}
                    style={
                        {
                            "--m3e-dialog-max-width":
                                dialogMeta.architectureDocs
                                    ? "min(960px, 92vw)"
                                    : "680px",
                            "--m3e-dialog-shape": "28px",
                        } as React.CSSProperties
                    }
                >
                    <span slot="header" className="font-display text-xl">
                        {dialogTitle}
                    </span>

                    <div className="space-y-5 py-1">
                        <div className="relative w-full aspect-[2/1] rounded-2xl overflow-hidden border border-[var(--md-sys-color-outline-variant)] bg-white">
                            <img
                                src={dialogMeta.preview}
                                alt={dialogTitle}
                                className="w-full h-full object-contain"
                            />
                        </div>

                        <p className="type-body text-[var(--md-sys-color-on-surface-variant)]">
                            {dialogDescription}
                        </p>

                        {dialogMeta.architectureDocs && dialogDocPath && (
                            <div className="space-y-4">
                                <M3eDivider />
                                <ProjectArchitectureDoc
                                    repoUrl={dialogMeta.github}
                                    branch={dialogMeta.architectureDocs.branch}
                                    docPath={dialogDocPath}
                                />
                            </div>
                        )}

                        <M3eDivider />

                        <div className="space-y-2.5">
                            <p className="type-sm text-[var(--md-sys-color-on-surface)]">
                                {t("stack")}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {dialogMeta.tech.map((tech, tIdx) => (
                                    <TechTag
                                        key={tech}
                                        name={tech}
                                        shape={
                                            tIdx % 2 === 0
                                                ? "4-sided-cookie"
                                                : "gem"
                                        }
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2.5 pt-1">
                            {dialogMeta.playStore && (
                                <M3eButton
                                    variant="filled"
                                    size="small"
                                    href={dialogMeta.playStore}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <Smartphone
                                        slot="icon"
                                        size={15}
                                        className="stroke-[2.2]"
                                    />
                                    <span>{t("playStore")}</span>
                                </M3eButton>
                            )}

                            {dialogMeta.landingPage && (
                                <M3eButton
                                    variant="tonal"
                                    size="small"
                                    href={dialogMeta.landingPage}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <Globe
                                        slot="icon"
                                        size={15}
                                        className="stroke-[2.2]"
                                    />
                                    <span>{t("landingPage")}</span>
                                </M3eButton>
                            )}

                            <M3eButton
                                variant="outlined"
                                size="small"
                                href={dialogMeta.github}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <span>{t("code")}</span>
                                <ArrowUpRight
                                    slot="trailing-icon"
                                    size={15}
                                    className="stroke-[2.2]"
                                />
                            </M3eButton>
                        </div>
                    </div>

                    <div slot="actions">
                        <M3eButton variant="text" autoFocus>
                            <M3eDialogAction returnValue="close">
                                {t("close")}
                            </M3eDialogAction>
                        </M3eButton>
                    </div>
                </M3eDialog>
            )}
        </section>
    );
};

export default Projects;
