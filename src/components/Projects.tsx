"use client";

import React from "react";
import { useTranslations } from "next-intl";
import ProjectCard from "./ProjectCard";
import ReverseParallax from "./motion/ReverseParallax";
import { githubRootUrl } from "@/constants";

const PROJECTS_METADATA = [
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
        live: "#",
    },
    {
        featured: false,
        tech: ["Flutter", "BLoC", "Dart", "SQLite", "Web3dart"],
        github: `${githubRootUrl}/kriptum`,
        preview: "https://opengraph.githubassets.com/1/MateusNavarro77/kriptum",
        live: "#",
    },
    {
        featured: false,
        tech: ["Java", "Spring Boot", "PostgreSQL", "Docker", "DevSecOps"],
        github: `${githubRootUrl}/projeto-cybersec-taskmanager`,
        preview:
            "https://opengraph.githubassets.com/1/MateusNavarro77/projeto-cybersec-taskmanager",
        live: "#",
    },
    {
        featured: false,
        tech: ["Bun", "TypeScript", "React", "Ethereum", "Viem", "OpenTUI"],
        github: `${githubRootUrl}/ethereum-wallet-cli`,
        preview:
            "https://raw.githubusercontent.com/MateusNavarro77/ethereum-wallet-cli/refs/heads/main/screenshots/thumbnail.png",
        live: "#",
    },
];

const Projects = () => {
    const t = useTranslations("Projects");

    return (
        <section
            id="projects"
            className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
        >
            <ReverseParallax depth={0.5} rangeX={10} rangeY={7}>
                <h2 className="type-h2 mb-12 sm:mb-14">{t("title")}</h2>
            </ReverseParallax>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
                {PROJECTS_METADATA.map((project, index) => {
                    const isFullWidth =
                        project.featured || index === PROJECTS_METADATA.length - 1;
                    const colSpanClass = isFullWidth
                        ? "md:col-span-12 flex flex-col"
                        : "md:col-span-6 flex flex-col";

                    return (
                        <ReverseParallax
                            key={project.github}
                            depth={isFullWidth ? 0.85 : 1.0}
                            rangeX={10}
                            rangeY={7}
                            className={colSpanClass}
                        >
                            <ProjectCard
                                index={index}
                                featured={project.featured}
                                tech={project.tech}
                                github={project.github}
                                preview={project.preview}
                                playStore={project.playStore}
                                landingPage={project.landingPage}
                                packageId={project.packageId}
                                live={project.live}
                            />
                        </ReverseParallax>
                    );
                })}
            </div>
        </section>
    );
};

export default Projects;
