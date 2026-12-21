"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

const SECTIONS = [
    { id: "hero", label: "Intro" },
    { id: "skills", label: "Stack" },
    { id: "experience", label: "Experiência" },
    { id: "opensource", label: "Open Source" },
    { id: "projects", label: "Projetos" },
    { id: "about", label: "Sobre" },
    { id: "contact", label: "Contato" },
] as const;

/**
 * Continuous rounded orbital scroll guide connecting all portfolio sections.
 */
export default function ScrollSpine() {
    const { scrollYProgress } = useScroll();
    const scaleProgress = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 26,
        restDelta: 0.001,
    });
    const [activeId, setActiveId] = useState<string>("hero");

    useEffect(() => {
        const observers: IntersectionObserver[] = [];

        SECTIONS.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (!el) return;

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            setActiveId(id);
                        }
                    });
                },
                { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
            );
            observer.observe(el);
            observers.push(observer);
        });

        return () => {
            observers.forEach((obs) => obs.disconnect());
        };
    }, []);

    const isDarkSection = activeId === "contact";

    return (
        <>
            {/* Top progress hairline */}
            <motion.div
                aria-hidden="true"
                style={{ scaleX: scaleProgress, transformOrigin: "0% 50%" }}
                className="fixed top-0 left-0 right-0 h-[2px] bg-[var(--accent)] z-50 pointer-events-none"
            />

            {/* Vertical rounded orbital spine (desktop) */}
            <aside
                aria-hidden="true"
                className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3 pointer-events-none"
            >
                <div className="relative w-1 h-40 rounded-full bg-[var(--line)] overflow-hidden">
                    <motion.div
                        style={{ scaleY: scaleProgress, transformOrigin: "50% 0%" }}
                        className="w-full h-full rounded-full bg-[var(--accent)]"
                    />
                </div>

                <div className="flex flex-col items-center gap-2 pointer-events-auto rounded-full py-2 px-1.5 backdrop-blur-md bg-white/40 border border-[var(--line)]">
                    {SECTIONS.map((sec) => {
                        const isActive = activeId === sec.id;
                        return (
                            <a
                                key={sec.id}
                                href={`#${sec.id}`}
                                aria-label={sec.label}
                                className="group flex items-center justify-center w-4 h-4"
                            >
                                <span
                                    className={cn(
                                        "block rounded-full transition-[transform,background-color,height] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                                        isActive
                                            ? "w-2 h-3.5 bg-[var(--accent)]"
                                            : isDarkSection
                                            ? "w-1.5 h-1.5 bg-white/45 group-hover:bg-white/85"
                                            : "w-1.5 h-1.5 bg-[var(--ink)]/25 group-hover:bg-[var(--ink)]/65"
                                    )}
                                />
                            </a>
                        );
                    })}
                </div>
            </aside>
        </>
    );
}
