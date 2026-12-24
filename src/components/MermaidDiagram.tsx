"use client";

import React, { useEffect, useId, useRef, useState } from "react";

interface MermaidDiagramProps {
    chart: string;
}

function getIsDarkTheme(): boolean {
    if (typeof document === "undefined") return false;
    if (document.documentElement.dataset.theme === "dark") return true;
    const meta = document.querySelector('meta[name="color-scheme"]');
    return meta?.getAttribute("content") === "dark";
}

export default function MermaidDiagram({ chart }: MermaidDiagramProps) {
    const reactId = useId();
    const renderCounter = useRef(0);
    const [svg, setSvg] = useState<string | null>(null);
    const [error, setError] = useState(false);
    const [isDark, setIsDark] = useState<boolean>(getIsDarkTheme);

    useEffect(() => {
        const updateTheme = () => setIsDark(getIsDarkTheme());
        updateTheme();

        const observer = new MutationObserver(updateTheme);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["data-theme"],
        });

        const meta = document.querySelector('meta[name="color-scheme"]');
        let metaObserver: MutationObserver | null = null;
        if (meta) {
            metaObserver = new MutationObserver(updateTheme);
            metaObserver.observe(meta, {
                attributes: true,
                attributeFilter: ["content"],
            });
        }

        return () => {
            observer.disconnect();
            metaObserver?.disconnect();
        };
    }, []);

    useEffect(() => {
        let cancelled = false;
        const safeBaseId = reactId.replace(/[^a-zA-Z0-9_-]/g, "");
        renderCounter.current += 1;
        const renderId = `mermaid-${safeBaseId}-${renderCounter.current}`;

        async function renderChart() {
            try {
                const mermaid = (await import("mermaid")).default;
                mermaid.initialize({
                    startOnLoad: false,
                    theme: isDark ? "dark" : "neutral",
                    securityLevel: "strict",
                    fontFamily: "inherit",
                });

                const { svg: renderedSvg } = await mermaid.render(
                    renderId,
                    chart.trim()
                );

                if (!cancelled) {
                    setSvg(renderedSvg);
                    setError(false);
                }
            } catch {
                if (!cancelled) {
                    setSvg(null);
                    setError(true);
                }
                const orphan = document.getElementById(`d${renderId}`);
                orphan?.remove();
            }
        }

        renderChart();

        return () => {
            cancelled = true;
        };
    }, [chart, isDark, reactId]);

    if (error) {
        return (
            <pre className="w-full overflow-x-auto rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] p-4 text-xs leading-relaxed text-[var(--md-sys-color-on-surface)]">
                <code>{chart}</code>
            </pre>
        );
    }

    if (!svg) {
        return (
            <div className="w-full h-32 rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] animate-pulse" />
        );
    }

    return (
        <div
            className="w-full overflow-x-auto rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-lowest)] p-4 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-none"
            dangerouslySetInnerHTML={{ __html: svg }}
        />
    );
}
