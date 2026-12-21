"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import SpotlightSurface from "./motion/SpotlightSurface";
import MagneticButton from "./motion/MagneticButton";
import ReverseParallax from "./motion/ReverseParallax";

const Contact = () => {
    const t = useTranslations("Contact");

    return (
        <section
            id="contact"
            className="w-full bg-[#0B1220] text-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
        >
            <ReverseParallax
                depth={0.8}
                rangeX={10}
                rangeY={7}
                className="max-w-5xl mx-auto w-full"
            >
                <motion.div
                    initial={{ opacity: 0.95, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                    <SpotlightSurface
                        variant="dark"
                        className="rounded-[32px] bg-white/[0.05] backdrop-blur-xl border border-white/12 p-8 sm:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                    >
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
                            <div className="space-y-4 max-w-xl">
                                <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.03em] leading-[1.08] text-white">
                                    {t("title")}
                                </h2>
                                <p className="type-body text-slate-300 text-base sm:text-lg">
                                    {t("description")}
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                                <MagneticButton strength={6}>
                                    <a
                                        href="mailto:mateusnavarro9@gmail.com"
                                        className="destiny-charge-btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[var(--accent)] text-white text-sm sm:text-base font-medium hover:bg-[#1a68ff] transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_10px_28px_rgba(0,87,255,0.35)]"
                                    >
                                        <Mail size={18} className="stroke-[2.2]" />
                                        <span>{t("emailMe")}</span>
                                        <span
                                            aria-hidden="true"
                                            className="destiny-charge-bar bg-white/85"
                                        />
                                    </a>
                                </MagneticButton>

                                <div className="flex items-center gap-5">
                                    <a
                                        href="https://www.linkedin.com/in/mateus-navarro-910673298/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-center gap-1 type-sm font-medium text-slate-300 hover:text-white transition-colors duration-150"
                                    >
                                        <span>LinkedIn</span>
                                        <ArrowUpRight
                                            size={14}
                                            className="stroke-[2.2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150"
                                        />
                                    </a>

                                    <a
                                        href="https://github.com/MateusNavarro77"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-center gap-1 type-sm font-medium text-slate-300 hover:text-white transition-colors duration-150"
                                    >
                                        <span>GitHub</span>
                                        <ArrowUpRight
                                            size={14}
                                            className="stroke-[2.2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150"
                                        />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </SpotlightSurface>
                </motion.div>
            </ReverseParallax>
        </section>
    );
};

export default Contact;
