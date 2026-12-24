"use client";

import React from "react";
import dynamic from "next/dynamic";
import { ArrowDownRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { M3eButton } from "@m3e/react/button";
import { M3eShape } from "@m3e/react/shape";
import HeroAsciiField from "./HeroAsciiField";

const HeroTechStage = dynamic(() => import("./HeroTechStage"), {
    ssr: false,
    loading: () => (
        <div className="w-full h-[230px] sm:h-[270px] lg:h-[300px] bg-[var(--md-sys-color-surface-container-low)]" />
    ),
});

const Hero = () => {
    const t = useTranslations("Hero");

    return (
        <section
            id="hero"
            className="relative min-h-[100dvh] w-full flex flex-col justify-between pt-28 sm:pt-32 pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden"
        >
            {/* Reactive ASCII mouse halo field */}
            <HeroAsciiField />
            {/* Subtle architectural M3E shapes in background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-24 opacity-45"
                style={
                    {
                        "--m3e-shape-size": "280px",
                        "--m3e-shape-container-color":
                            "var(--md-sys-color-surface-container)",
                    } as React.CSSProperties
                }
            >
                <M3eShape name="4-sided-cookie" />
            </div>

            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-28 -right-28 opacity-40 hidden sm:block"
                style={
                    {
                        "--m3e-shape-size": "320px",
                        "--m3e-shape-container-color":
                            "var(--md-sys-color-surface-container)",
                    } as React.CSSProperties
                }
            >
                <M3eShape name="soft-burst" />
            </div>

            {/* Monumental Centered Headline + One Primary Action */}
            <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center text-center my-auto pt-4 pb-8 sm:pb-10 reveal-fade-up">
                <h1 className="type-hero mb-5">{t("title")}</h1>

                <p className="type-body text-[var(--md-sys-color-on-surface-variant)] max-w-xl mb-8">
                    {t("description")}
                </p>

                <M3eButton variant="filled" size="medium" href="#experience">
                    <span>{t("viewExperience")}</span>
                    <ArrowDownRight
                        slot="trailing-icon"
                        size={18}
                        className="stroke-[2.2]"
                    />
                </M3eButton>
            </div>

            {/* Contained Monochrome 3D Sculptural Stage inside M3E Surface */}
            <div className="relative z-10 max-w-5xl mx-auto w-full">
                <div className="w-full rounded-[32px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] overflow-hidden">
                    <HeroTechStage />
                </div>
            </div>
        </section>
    );
};

export default Hero;
