"use client";

import React from "react";
import { useTranslations } from "next-intl";

const Footer = () => {
    const t = useTranslations("Footer");
    const year = new Date().getFullYear();

    return (
        <footer className="w-full bg-[#0B1220] text-slate-400 border-t border-white/10">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-center justify-center sm:justify-between">
                <p className="type-sm text-slate-400">
                    © {year} Mateus Navarro. {t("rights")}
                </p>
            </div>
        </footer>
    );
};

export default Footer;
