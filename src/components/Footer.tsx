"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { M3eDivider } from "@m3e/react/divider";

const Footer = () => {
    const t = useTranslations("Footer");
    const year = new Date().getFullYear();

    return (
        <footer className="w-full bg-[var(--md-sys-color-inverse-surface)] text-[var(--md-sys-color-inverse-on-surface)]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <M3eDivider
                    style={
                        {
                            "--m3e-divider-color":
                                "color-mix(in srgb, var(--md-sys-color-inverse-on-surface) 18%, transparent)",
                        } as React.CSSProperties
                    }
                />
                <div className="py-8 flex items-center justify-center sm:justify-between">
                    <p className="type-sm text-[var(--md-sys-color-inverse-on-surface)]/75">
                        © {year} Mateus Navarro. {t("rights")}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
