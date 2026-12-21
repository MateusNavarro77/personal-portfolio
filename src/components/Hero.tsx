"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import MagneticButton from "./motion/MagneticButton";
import ReverseParallax from "./motion/ReverseParallax";

const HeroTech3DBackdrop = dynamic(
    () => import("./motion/HeroTech3DBackdrop"),
    { ssr: false }
);

const Hero = () => {
    const t = useTranslations("Hero");

    return (
        <section
            id="hero"
            className="relative min-h-[100dvh] w-full flex flex-col justify-between pt-28 sm:pt-32 pb-0 px-4 sm:px-6 lg:px-8 bg-arch-grid overflow-hidden"
        >
            {/* Real Three.js 3D Metallic/Glossy Tech Logos with reverse parallax */}
            <HeroTech3DBackdrop />

            {/* Soft atmospheric radial clearing so headline remains crystal clear */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_50%_at_50%_45%,rgba(242,245,250,0.88),rgba(242,245,250,0.38)_72%,rgba(242,245,250,0.85)_100%)] z-[1]"
            />

            {/* Top / Center Monumental Headline */}
            <ReverseParallax
                depth={0.6}
                rangeX={10}
                rangeY={7}
                className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center text-center my-auto pb-8 sm:pb-12"
            >
                <motion.h1
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="type-hero mb-5"
                >
                    {t("title")}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.45,
                        delay: 0.08,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="type-body text-[var(--ink-muted)] text-base sm:text-lg max-w-xl mb-8"
                >
                    {t("description")}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.45,
                        delay: 0.14,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                >
                    <MagneticButton strength={6}>
                        <Link
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            href={"/#experience" as any}
                            className="destiny-charge-btn group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[var(--accent)] text-white text-sm sm:text-base font-medium hover:bg-[var(--accent-hover)] transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_10px_28px_rgba(0,87,255,0.22)]"
                        >
                            <span>{t("viewExperience")}</span>
                            <ArrowDownRight
                                size={18}
                                className="stroke-[2.2] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform duration-200"
                            />
                            <span
                                aria-hidden="true"
                                className="destiny-charge-bar bg-white/80"
                            />
                        </Link>
                    </MagneticButton>
                </motion.div>
            </ReverseParallax>

            {/* Descending hairline connecting Hero to Stack */}
            <div className="relative z-10 w-full flex justify-center">
                <div
                    aria-hidden="true"
                    className="w-px h-14 bg-gradient-to-b from-[var(--accent)]/50 to-[var(--line)]"
                />
            </div>
        </section>
    );
};

export default Hero;
