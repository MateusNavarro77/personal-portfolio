"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { Menu, X, Download } from "lucide-react";
import { Link } from "@/i18n/routing";
import LanguageSwitcher from "./LanguageSwitcher";
import MagneticButton from "./motion/MagneticButton";
import { cn } from "@/lib/utils";

const Navbar = () => {
    const t = useTranslations("Navbar");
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

    return (
        <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 pointer-events-none">
            <div
                className={cn(
                    "pointer-events-auto max-w-6xl mx-auto px-4 sm:px-5 h-14 flex items-center justify-between gap-4 rounded-2xl lg:rounded-full transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    scrolled
                        ? "bg-white/90 backdrop-blur-xl border border-[var(--line)] shadow-[0_10px_30px_rgba(11,18,32,0.07)]"
                        : "bg-transparent border border-transparent"
                )}
            >
                {/* Brand Wordmark (clean, no blue dot) */}
                <Link
                    href="/"
                    className="inline-flex items-center text-base sm:text-lg font-display font-extrabold tracking-tight text-[var(--ink)] hover:text-[var(--accent)] transition-colors duration-200 whitespace-nowrap"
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
                                    "relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap",
                                    isActive
                                        ? "text-[var(--ink)]"
                                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                                )}
                            >
                                {item.label}
                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        "absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[var(--accent)] transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] origin-left",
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
                <div className="flex items-center gap-2.5 shrink-0">
                    <LanguageSwitcher />

                    <MagneticButton className="hidden sm:inline-flex" strength={5}>
                        <a
                            href={cvUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="destiny-charge-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--ink)] text-white text-[13px] font-medium hover:bg-[var(--accent)] transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] whitespace-nowrap"
                        >
                            <Download size={14} className="stroke-[2.2]" />
                            <span>{t("downloadCv")}</span>
                            <span
                                aria-hidden="true"
                                className="destiny-charge-bar bg-[#60a5fa]"
                            />
                        </a>
                    </MagneticButton>

                    <button
                        type="button"
                        onClick={() => setIsOpen((prev) => !prev)}
                        aria-label="Toggle Menu"
                        aria-expanded={isOpen}
                        className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--line)] bg-white/85 backdrop-blur-md text-[var(--ink)] hover:border-[var(--ink)] transition-colors duration-200 cursor-pointer"
                    >
                        {isOpen ? (
                            <X size={18} className="stroke-[2.2]" />
                        ) : (
                            <Menu size={18} className="stroke-[2.2]" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="pointer-events-auto lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl border border-[var(--line)] bg-white/95 backdrop-blur-xl px-4 pb-5 pt-2 shadow-[0_14px_34px_rgba(11,18,32,0.1)]"
                    >
                        <nav
                            aria-label="Mobile Navigation"
                            className="flex flex-col divide-y divide-[var(--line)]"
                        >
                            {menuItems.map((item) => (
                                <Link
                                    key={item.id}
                                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                    href={item.href as any}
                                    onClick={() => setIsOpen(false)}
                                    className="py-3 text-base font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors duration-200"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>

                        <div className="pt-4 sm:hidden">
                            <a
                                href={cvUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsOpen(false)}
                                className="destiny-charge-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[var(--ink)] text-white text-sm font-medium hover:bg-[var(--accent)] transition-colors duration-200"
                            >
                                <Download size={16} className="stroke-[2.2]" />
                                <span>{t("downloadCv")}</span>
                                <span
                                    aria-hidden="true"
                                    className="destiny-charge-bar bg-[#60a5fa]"
                                />
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
