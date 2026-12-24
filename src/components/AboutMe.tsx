"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { M3eShape } from "@m3e/react/shape";
import { githubAvatarFaviconUrl } from "@/constants";

const AboutMe = () => {
    const t = useTranslations("About");
    const [hovered, setHovered] = useState(false);

    return (
        <section
            id="about"
            className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full border-t border-[var(--md-sys-color-outline-variant)]"
        >
            <h2 className="type-h2 mb-10 sm:mb-12">{t("title")}</h2>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
                <div className="md:col-span-5 flex justify-start md:justify-center">
                    <div
                        onMouseEnter={() => setHovered(true)}
                        onMouseLeave={() => setHovered(false)}
                        className="relative"
                        style={
                            {
                                "--m3e-shape-size": "240px",
                                "--m3e-shape-container-color":
                                    "var(--md-sys-color-surface-container-high)",
                            } as React.CSSProperties
                        }
                    >
                        <M3eShape
                            name={hovered ? "12-sided-cookie" : "7-sided-cookie"}
                            className="block w-60 h-60 sm:w-64 sm:h-64"
                        >
                            <Image
                                src={githubAvatarFaviconUrl}
                                alt="Mateus Navarro"
                                width={256}
                                height={256}
                                className="w-full h-full object-cover"
                            />
                        </M3eShape>
                    </div>
                </div>

                <div className="md:col-span-7 space-y-5 text-[var(--md-sys-color-on-surface-variant)]">
                    <p className="type-body text-[var(--md-sys-color-on-surface)]">
                        {t("p1")}
                    </p>
                    <p className="type-body">{t("p2")}</p>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
