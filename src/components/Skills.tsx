"use client";

import React from "react";
import { useTranslations } from "next-intl";
import SimpleIcon from "./SimpleIcon";
import { getTechIcon } from "@/utils/techIcons";
import ReverseParallax from "./motion/ReverseParallax";
import { useDestinyTooltip } from "./motion/DestinyTooltip";

const STACK_CATEGORIES = [
    {
        key: "Languages",
        items: ["Dart", "Solidity", "TypeScript", "Java", "JavaScript"],
    },
    {
        key: "Frameworks",
        items: ["Flutter", "React", "Express JS", "Hardhat"],
    },
    {
        key: "Tools",
        items: ["Git", "Github", "Gitlab", "Jenkins", "Docker"],
    },
] as const;

const Skills = () => {
    const tAbout = useTranslations("About");
    const tSkills = useTranslations("Skills");
    const tTooltip = useTranslations("Tooltip");
    const { showTooltip, hideTooltip } = useDestinyTooltip();

    return (
        <section
            id="skills"
            className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full"
        >
            <ReverseParallax depth={0.5} rangeX={10} rangeY={7}>
                <h2 className="type-h2 mb-10 sm:mb-12">
                    {tAbout("stackTitle")}
                </h2>
            </ReverseParallax>

            <ReverseParallax depth={0.8} rangeX={10} rangeY={7}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                    {STACK_CATEGORIES.map(({ key, items }) => (
                        <div key={key} className="space-y-3">
                            <h3 className="type-sm font-semibold text-[var(--ink-muted)] border-b border-[var(--line)] pb-2.5">
                                {tSkills(`categories.${key}`)}
                            </h3>
                            <ul className="space-y-1.5">
                                {items.map((name) => {
                                    const icon = getTechIcon(name);
                                    return (
                                        <li
                                            key={name}
                                            onMouseEnter={() =>
                                                showTooltip({
                                                    title: name,
                                                    description: tTooltip(
                                                        `skills.${name}` as Parameters<
                                                            typeof tTooltip
                                                        >[0]
                                                    ),
                                                })
                                            }
                                            onMouseLeave={hideTooltip}
                                            className="group/item flex items-center gap-3 px-2.5 py-2 -mx-2.5 rounded-xl text-[var(--ink)] transition-[background-color,color] duration-150 hover:bg-white/75 hover:text-[var(--accent)]"
                                        >
                                            <span className="w-7 h-7 rounded-lg bg-white/80 border border-[var(--line)] flex items-center justify-center text-[var(--ink-muted)] group-hover/item:border-[var(--accent)]/35 group-hover/item:text-[var(--accent)] transition-colors duration-150 shrink-0">
                                                {icon ? (
                                                    <SimpleIcon
                                                        icon={icon}
                                                        size={14}
                                                    />
                                                ) : (
                                                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                                )}
                                            </span>
                                            <span className="type-body text-sm sm:text-base font-medium">
                                                {name}
                                            </span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </div>
            </ReverseParallax>
        </section>
    );
};

export default Skills;
