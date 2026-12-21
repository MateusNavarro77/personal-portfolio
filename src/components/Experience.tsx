"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useTranslations } from "next-intl";
import ReverseParallax from "./motion/ReverseParallax";

const Experience = () => {
    const t = useTranslations("Experience");
    const experienceIndices = [0, 1];
    const timelineRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ["start 75%", "end 65%"],
    });

    const railScaleY = useSpring(scrollYProgress, {
        stiffness: 160,
        damping: 26,
        restDelta: 0.001,
    });

    return (
        <section
            id="experience"
            className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-y border-[var(--line)] bg-white/40 backdrop-blur-sm"
        >
            <div className="max-w-5xl mx-auto w-full">
                <ReverseParallax depth={0.5} rangeX={10} rangeY={7}>
                    <h2 className="type-h2 mb-12 sm:mb-16">{t("title")}</h2>
                </ReverseParallax>

                <div ref={timelineRef} className="relative">
                    {/* Continuous Vertical Rail: left-aligned on mobile, centered in middle column on md+ */}
                    <div
                        aria-hidden="true"
                        className="absolute top-2 bottom-2 left-[11px] md:left-[221px] w-[2px] bg-[var(--line)] rounded-full overflow-hidden"
                    >
                        <motion.div
                            style={{
                                scaleY: railScaleY,
                                transformOrigin: "50% 0%",
                            }}
                            className="w-full h-full bg-[var(--accent)] rounded-full"
                        />
                    </div>

                    <div className="space-y-14 sm:space-y-16">
                        {experienceIndices.map((index) => {
                            const rawPoints =
                                (t.raw(`items.${index}.points`) as string[]) ||
                                [];
                            const rawTechs =
                                (t.raw(
                                    `items.${index}.technologies`
                                ) as string[]) || [];
                            const period = t(`items.${index}.period`);

                            return (
                                <ReverseParallax
                                    key={index}
                                    depth={0.8}
                                    rangeX={10}
                                    rangeY={7}
                                >
                                    <motion.article
                                        initial={{ opacity: 0.95, y: 12 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: "some" }}
                                        transition={{
                                            duration: 0.35,
                                            delay: index * 0.06,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                        className="group relative pl-9 md:pl-0 md:grid md:grid-cols-[190px_32px_1fr] md:gap-x-4 items-start"
                                    >
                                        {/* Desktop Left Column: Period */}
                                        <div className="hidden md:block text-right pt-1 pr-2">
                                            <span className="type-sm font-medium text-[var(--ink-muted)] group-hover:text-[var(--ink)] transition-colors duration-200">
                                                {period}
                                            </span>
                                        </div>

                                        {/* Center Rail Column: Circular Node + Fluid Horizontal Connector */}
                                        <div
                                            aria-hidden="true"
                                            className="absolute left-0 top-1.5 md:static md:pt-2 flex items-center justify-center"
                                        >
                                            <span className="relative z-10 w-3 h-3 rounded-full bg-white border-2 border-[var(--accent)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125" />
                                            <span className="hidden md:block absolute left-1/2 ml-1.5 w-6 h-px bg-[var(--line)] group-hover:bg-[var(--accent)]/60 transition-colors duration-200" />
                                        </div>

                                        {/* Right Column: Cardless Open Editorial Content */}
                                        <div className="md:pl-4">
                                            <span className="md:hidden block type-sm font-medium text-[var(--ink-muted)] mb-1">
                                                {period}
                                            </span>

                                            <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors duration-200">
                                                {t(`items.${index}.role`)}
                                            </h3>

                                            <p className="type-sm font-semibold text-[var(--accent)] mt-0.5 mb-4">
                                                {t(`items.${index}.company`)}
                                            </p>

                                            <ul className="space-y-2.5 mb-4 text-[var(--ink-muted)]">
                                                {rawPoints.map(
                                                    (point, pIdx) => (
                                                        <li
                                                            key={pIdx}
                                                            className="type-body flex items-start gap-2.5"
                                                        >
                                                            <span
                                                                aria-hidden="true"
                                                                className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--ink-muted)]/55 shrink-0"
                                                            />
                                                            <span>{point}</span>
                                                        </li>
                                                    )
                                                )}
                                            </ul>

                                            <p className="type-sm text-[var(--ink-muted)] pt-3 border-t border-[var(--line)] max-w-[65ch]">
                                                {rawTechs.join(" · ")}
                                            </p>
                                        </div>
                                    </motion.article>
                                </ReverseParallax>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
