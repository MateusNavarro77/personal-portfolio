"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { githubAvatarFaviconUrl } from "@/constants";
import SpotlightSurface from "./motion/SpotlightSurface";
import ReverseParallax from "./motion/ReverseParallax";

const AboutMe = () => {
    const t = useTranslations("About");

    return (
        <section
            id="about"
            className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full border-t border-[var(--line)]"
        >
            <ReverseParallax depth={0.5} rangeX={10} rangeY={7}>
                <h2 className="type-h2 mb-10 sm:mb-12">{t("title")}</h2>
            </ReverseParallax>

            <motion.div
                initial={{ opacity: 0.95, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
            >
                <div className="md:col-span-5 flex justify-start md:justify-center">
                    <ReverseParallax depth={1.1} rangeX={10} rangeY={7}>
                        <SpotlightSurface
                            variant="light"
                            className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-[28px] glass-panel p-2.5"
                        >
                            <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-[var(--surface-muted)]">
                                <Image
                                    src={githubAvatarFaviconUrl}
                                    alt="Mateus Navarro"
                                    fill
                                    className="object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                                />
                            </div>
                        </SpotlightSurface>
                    </ReverseParallax>
                </div>

                <ReverseParallax
                    depth={0.6}
                    rangeX={10}
                    rangeY={7}
                    className="md:col-span-7 space-y-5 text-[var(--ink-muted)]"
                >
                    <p className="type-body text-[var(--ink)]">{t("p1")}</p>
                    <p className="type-body">{t("p2")}</p>
                </ReverseParallax>
            </motion.div>
        </section>
    );
};

export default AboutMe;
