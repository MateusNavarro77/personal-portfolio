"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { M3eButton } from "@m3e/react/button";
import { M3eIconButton } from "@m3e/react/icon-button";
import { M3eTooltip } from "@m3e/react/tooltip";
import { M3eDivider } from "@m3e/react/divider";
import { Link } from "@/i18n/routing";
import LanguageSwitcher from "./LanguageSwitcher";
import { usePortfolioTheme } from "./M3eThemeProvider";
import { cn } from "@/lib/utils";

const Navbar = () => {
    const t = useTranslations("Navbar");
    const { isDark, toggleScheme } = usePortfolioTheme();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState<string>("");

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const ids = [
            "skills",
            "experience",
            "opensource",
            "projects",
            "about",
            "contact",
        ];
        const observers: IntersectionObserver[] = [];

        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;
            const obs = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            setActiveSection(id);
                        }
                    });
                },
                { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
            );
            obs.observe(el);
            observers.push(obs);
        });

        return () => observers.forEach((obs) => obs.disconnect());
    }, []);

    const menuItems = [
        { id: "skills", href: "/#skills", label: t("skills") },
        { id: "experience", href: "/#experience", label: t("experience") },
        { id: "opensource", href: "/#opensource", label: t("openSource") },
        { id: "projects", href: "/#projects", label: t("projects") },
        { id: "about", href: "/#about", label: t("about") },
        { id: "contact", href: "/#contact", label: t("contact") },
    ];

    const cvUrl =
        "https://github.com/MateusNavarro77/curriculum/releases/download/latest/Mateus_Navarro_CV_PT.pdf";

    const themeLabel = isDark ? t("toggleThemeLight") : t("toggleThemeDark");

    return (
        <header className="fixed top-0 left-0 right-0 z-20 px-3 sm:px-6 pt-3 pointer-events-none">
            <div
                className={cn(
                    "pointer-events-auto max-w-6xl mx-auto px-2.5 min-[380px]:px-4 sm:px-5 h-14 flex items-center justify-between gap-1.5 min-[380px]:gap-3 rounded-2xl lg:rounded-full transition-[background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    scrolled
                        ? "bg-[var(--md-sys-color-surface-container)]/95 backdrop-blur-md border border-[var(--md-sys-color-outline-variant)] shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
                        : "bg-transparent border border-transparent"
                )}
            >
                {/* Brand Wordmark */}
                <Link
                    href="/"
                    className="inline-flex items-center text-base min-[380px]:text-lg sm:text-xl font-display tracking-tight text-[var(--md-sys-color-on-surface)] hover:opacity-75 transition-opacity duration-200 whitespace-nowrap"
                >
                    <span>Mateus Navarro</span>
                </Link>

                {/* Desktop Single-Line Links */}
                <nav
                    aria-label="Main Navigation"
                    className="hidden lg:flex items-center gap-5"
                >
                    {menuItems.map((item) => {
                        const isActive = activeSection === item.id;
                        return (
                            <Link
                                key={item.id}
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                href={item.href as any}
                                className={cn(
                                    "relative py-1 text-sm font-semibold transition-colors duration-200 whitespace-nowrap",
                                    isActive
                                        ? "text-[var(--md-sys-color-on-surface)]"
                                        : "text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]"
                                )}
                            >
                                {item.label}
                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        "absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[var(--md-sys-color-on-surface)] transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] origin-left",
                                        isActive
                                            ? "scale-x-100 opacity-100"
                                            : "scale-x-0 opacity-0"
                                    )}
                                />
                            </Link>
                        );
                    })}
                </nav>

                {/* Right Controls */}
                <div className="flex items-center gap-1.5 min-[380px]:gap-2 shrink-0">
                    <div className="hidden min-[420px]:inline-flex">
                        <LanguageSwitcher />
                    </div>

                    <M3eIconButton
                        id="theme-toggle-btn"
                        variant="tonal"
                        size="small"
                        toggle
                        selected={isDark}
                        aria-label={themeLabel}
                        onClick={toggleScheme}
                    >
                        {isDark ? (
                            <Sun size={17} className="stroke-[2.2]" />
                        ) : (
                            <Moon size={17} className="stroke-[2.2]" />
                        )}
                    </M3eIconButton>
                    <M3eTooltip htmlFor="theme-toggle-btn" position="below">
                        {themeLabel}
                    </M3eTooltip>

                    <div className="hidden sm:inline-flex">
                        <M3eButton
                            variant="filled"
                            size="small"
                            href={cvUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Download
                                slot="icon"
                                size={15}
                                className="stroke-[2.2]"
                            />
                            {t("downloadCv")}
                        </M3eButton>
                    </div>

                    <div className="lg:hidden inline-flex">
                        <M3eIconButton
                            variant="outlined"
                            size="small"
                            onClick={() => setIsOpen((prev) => !prev)}
                            aria-label={isOpen ? t("closeMenu") : t("openMenu")}
                            aria-expanded={isOpen}
                        >
                            {isOpen ? (
                                <X size={18} className="stroke-[2.2]" />
                            ) : (
                                <Menu size={18} className="stroke-[2.2]" />
                            )}
                        </M3eIconButton>
                    </div>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {isOpen && (
                <div className="pointer-events-auto lg:hidden max-w-6xl mx-auto mt-2 rounded-3xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] px-5 pb-5 pt-3 shadow-[0_14px_34px_rgba(0,0,0,0.16)]">
                    <nav
                        aria-label="Mobile Navigation"
                        className="flex flex-col"
                    >
                        {menuItems.map((item, idx) => (
                            <React.Fragment key={item.id}>
                                <Link
                                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                    href={item.href as any}
                                    onClick={() => setIsOpen(false)}
                                    className="py-3 text-base font-semibold text-[var(--md-sys-color-on-surface)] hover:opacity-75 transition-opacity duration-200"
                                >
                                    {item.label}
                                </Link>
                                {idx < menuItems.length - 1 && <M3eDivider />}
                            </React.Fragment>
                        ))}
                    </nav>

                    <div className="pt-4 space-y-3 sm:hidden">
                        <div className="min-[420px]:hidden flex justify-start">
                            <LanguageSwitcher />
                        </div>
                        <M3eButton
                            variant="filled"
                            size="medium"
                            href={cvUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsOpen(false)}
                            className="w-full"
                        >
                            <Download
                                slot="icon"
                                size={16}
                                className="stroke-[2.2]"
                            />
                            {t("downloadCv")}
                        </M3eButton>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
