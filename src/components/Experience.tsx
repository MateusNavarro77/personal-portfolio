"use client";

import React from "react";
import { useTranslations } from "next-intl";
import {
    M3eAccordion,
    M3eExpansionPanel,
} from "@m3e/react/expansion-panel";
import { M3eDivider } from "@m3e/react/divider";
import TechTag from "./TechTag";

const Experience = () => {
    const t = useTranslations("Experience");
    const experienceIndices = [0, 1];

    return (
        <section
            id="experience"
            className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-y border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)]"
        >
            <div className="max-w-5xl mx-auto w-full">
                <h2 className="type-h2 mb-10 sm:mb-12">{t("title")}</h2>

                <M3eAccordion
                    multi
                    style={
                        {
                            "--m3e-expansion-panel-container-color":
                                "var(--md-sys-color-surface-container-lowest)",
                            "--m3e-expansion-panel-shape": "20px",
                            "--m3e-expansion-panel-open-shape": "24px",
                            "--m3e-expansion-header-collapsed-height": "auto",
                            "--m3e-expansion-header-expanded-height": "auto",
                            "--m3e-expansion-header-padding-left": "16px",
                            "--m3e-expansion-header-padding-right": "16px",
                        } as React.CSSProperties
                    }
                >
                    {experienceIndices.map((index) => {
                        const rawPoints =
                            (t.raw(`items.${index}.points`) as string[]) || [];
                        const rawTechs =
                            (t.raw(
                                `items.${index}.technologies`
                            ) as string[]) || [];
                        const period = t(`items.${index}.period`);
                        const role = t(`items.${index}.role`);
                        const company = t(`items.${index}.company`);

                        return (
                            <M3eExpansionPanel key={index} open>
                                <div
                                    slot="header"
                                    className="w-full min-w-0 whitespace-normal flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 pr-2 py-3.5 text-left"
                                >
                                    <div className="min-w-0 flex-1 whitespace-normal">
                                        <h3 className="type-body font-bold leading-snug whitespace-normal break-words text-[var(--md-sys-color-on-surface)]">
                                            {role}
                                        </h3>
                                        <p className="type-sm leading-snug whitespace-normal text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
                                            {company}
                                        </p>
                                    </div>
                                    <span className="type-sm leading-snug whitespace-normal text-[var(--md-sys-color-on-surface-variant)] shrink-0">
                                        {period}
                                    </span>
                                </div>

                                <div className="space-y-4 pt-1 pb-2">
                                    <ul className="space-y-2.5 text-[var(--md-sys-color-on-surface-variant)]">
                                        {rawPoints.map((point, pIdx) => (
                                            <li
                                                key={pIdx}
                                                className="type-body flex items-start gap-2.5"
                                            >
                                                <span
                                                    aria-hidden="true"
                                                    className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--md-sys-color-on-surface)] shrink-0"
                                                />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <M3eDivider />

                                    <div className="flex flex-wrap gap-2 pt-1">
                                        {rawTechs.map((tech, tIdx) => (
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
                            </M3eExpansionPanel>
                        );
                    })}
                </M3eAccordion>
            </div>
        </section>
    );
};

export default Experience;
