"use client";

import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowUpRight, FileText, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import MermaidDiagram from "./MermaidDiagram";

interface ProjectArchitectureDocProps {
    repoUrl: string;
    branch: string;
    docPath: string;
}

const docCache = new Map<string, string>();

function extractOwnerRepo(repoUrl: string): string | null {
    try {
        const parsed = new URL(repoUrl);
        if (parsed.hostname !== "github.com") return null;
        const segments = parsed.pathname.split("/").filter(Boolean);
        if (segments.length < 2) return null;
        return `${segments[0]}/${segments[1].replace(/\.git$/, "")}`;
    } catch {
        return null;
    }
}

function getBaseDir(docPath: string): string {
    const idx = docPath.lastIndexOf("/");
    return idx >= 0 ? docPath.slice(0, idx + 1) : "";
}

function resolveRelativeUrl(
    href: string | undefined,
    ownerRepo: string,
    branch: string,
    baseDir: string,
    isImage: boolean
): string | undefined {
    if (!href) return undefined;
    if (
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("data:")
    ) {
        return href;
    }

    const baseHost = isImage
        ? `https://raw.githubusercontent.com/${ownerRepo}/${branch}/${baseDir}`
        : `https://github.com/${ownerRepo}/blob/${branch}/${baseDir}`;

    try {
        return new URL(href, baseHost).toString();
    } catch {
        return href;
    }
}

export default function ProjectArchitectureDoc({
    repoUrl,
    branch,
    docPath,
}: ProjectArchitectureDocProps) {
    const t = useTranslations("Projects");
    const ownerRepo = extractOwnerRepo(repoUrl);
    const rawUrl = ownerRepo
        ? `https://raw.githubusercontent.com/${ownerRepo}/${branch}/${docPath}`
        : null;
    const blobUrl = ownerRepo
        ? `https://github.com/${ownerRepo}/blob/${branch}/${docPath}`
        : repoUrl;
    const baseDir = getBaseDir(docPath);

    const [fetchState, setFetchState] = useState<{
        url: string;
        content: string | null;
        status: "ready" | "error";
    } | null>(null);

    const cachedContent = rawUrl ? docCache.get(rawUrl) : undefined;
    const isResolvedForCurrentUrl = rawUrl !== null && fetchState?.url === rawUrl;

    const status: "loading" | "ready" | "error" = !rawUrl
        ? "error"
        : cachedContent !== undefined
          ? "ready"
          : isResolvedForCurrentUrl
            ? fetchState.status
            : "loading";

    const content: string | null = !rawUrl
        ? null
        : cachedContent !== undefined
          ? cachedContent
          : isResolvedForCurrentUrl
            ? fetchState.content
            : null;

    useEffect(() => {
        if (!rawUrl || docCache.has(rawUrl)) {
            return;
        }

        const controller = new AbortController();

        fetch(rawUrl, { signal: controller.signal })
            .then((res) => {
                if (!res.ok) {
                    throw new Error(`HTTP ${res.status}`);
                }
                return res.text();
            })
            .then((markdown) => {
                docCache.set(rawUrl, markdown);
                setFetchState({ url: rawUrl, content: markdown, status: "ready" });
            })
            .catch((err: unknown) => {
                if (
                    err instanceof DOMException &&
                    err.name === "AbortError"
                ) {
                    return;
                }
                setFetchState({ url: rawUrl, content: null, status: "error" });
            });

        return () => controller.abort();
    }, [rawUrl]);

    if (status === "loading") {
        return (
            <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] px-4 py-6 text-sm text-[var(--md-sys-color-on-surface-variant)]">
                <Loader2 size={16} className="animate-spin shrink-0" />
                <span>{t("loadingDocs")}</span>
            </div>
        );
    }

    if (status === "error" || !content || !ownerRepo) {
        return (
            <div className="rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] px-4 py-5 space-y-2">
                <p className="type-sm text-[var(--md-sys-color-on-surface-variant)]">
                    {t("docsUnavailable")}
                </p>
                <a
                    href={repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--md-sys-color-on-surface)] underline underline-offset-4 hover:opacity-80"
                >
                    <span>{t("viewDocsOnGithub")}</span>
                    <ArrowUpRight size={14} className="stroke-[2.2]" />
                </a>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] px-3.5 py-2 text-xs text-[var(--md-sys-color-on-surface-variant)]">
                <span className="inline-flex items-center gap-1.5 font-mono truncate">
                    <FileText size={13} className="shrink-0" />
                    <span className="truncate">{docPath}</span>
                </span>
                <a
                    href={blobUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 shrink-0 font-medium text-[var(--md-sys-color-on-surface)] hover:underline underline-offset-4"
                >
                    <span>{t("liveFromGithub")}</span>
                    <ArrowUpRight size={12} className="stroke-[2.2]" />
                </a>
            </div>

            <article className="space-y-4 text-[var(--md-sys-color-on-surface)]">
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                        h1: ({ children }) => (
                            <h3 className="font-display text-2xl font-normal tracking-tight text-[var(--md-sys-color-on-surface)] pt-2">
                                {children}
                            </h3>
                        ),
                        h2: ({ children }) => (
                            <h4 className="font-display text-xl font-normal tracking-tight text-[var(--md-sys-color-on-surface)] pt-4 pb-1 border-b border-[var(--md-sys-color-outline-variant)]">
                                {children}
                            </h4>
                        ),
                        h3: ({ children }) => (
                            <h5 className="text-base font-bold text-[var(--md-sys-color-on-surface)] pt-3">
                                {children}
                            </h5>
                        ),
                        h4: ({ children }) => (
                            <h6 className="text-sm font-bold text-[var(--md-sys-color-on-surface)] pt-2">
                                {children}
                            </h6>
                        ),
                        p: ({ children }) => (
                            <p className="text-[0.95rem] leading-relaxed text-[var(--md-sys-color-on-surface-variant)]">
                                {children}
                            </p>
                        ),
                        ul: ({ children }) => (
                            <ul className="list-disc pl-5 space-y-1.5 text-[0.95rem] leading-relaxed text-[var(--md-sys-color-on-surface-variant)]">
                                {children}
                            </ul>
                        ),
                        ol: ({ children }) => (
                            <ol className="list-decimal pl-5 space-y-1.5 text-[0.95rem] leading-relaxed text-[var(--md-sys-color-on-surface-variant)]">
                                {children}
                            </ol>
                        ),
                        li: ({ children }) => (
                            <li className="pl-0.5">{children}</li>
                        ),
                        blockquote: ({ children }) => (
                            <blockquote className="border-l-2 border-[var(--md-sys-color-outline)] pl-4 italic text-[var(--md-sys-color-on-surface-variant)]">
                                {children}
                            </blockquote>
                        ),
                        hr: () => (
                            <hr className="border-[var(--md-sys-color-outline-variant)] my-4" />
                        ),
                        a: ({ href, children }) => {
                            const resolved = resolveRelativeUrl(
                                href,
                                ownerRepo,
                                branch,
                                baseDir,
                                false
                            );
                            const isExternal = resolved?.startsWith("http");
                            return (
                                <a
                                    href={resolved}
                                    target={isExternal ? "_blank" : undefined}
                                    rel={isExternal ? "noreferrer" : undefined}
                                    className="text-[var(--md-sys-color-on-surface)] underline underline-offset-4 hover:opacity-80"
                                >
                                    {children}
                                </a>
                            );
                        },
                        img: ({ src, alt }) => {
                            const resolved = resolveRelativeUrl(
                                typeof src === "string" ? src : undefined,
                                ownerRepo,
                                branch,
                                baseDir,
                                true
                            );
                            return (
                                <img
                                    src={resolved}
                                    alt={alt ?? ""}
                                    loading="lazy"
                                    className="max-w-full h-auto rounded-xl border border-[var(--md-sys-color-outline-variant)]"
                                />
                            );
                        },
                        table: ({ children }) => (
                            <div className="w-full overflow-x-auto rounded-xl border border-[var(--md-sys-color-outline-variant)]">
                                <table className="w-full border-collapse text-sm">
                                    {children}
                                </table>
                            </div>
                        ),
                        thead: ({ children }) => (
                            <thead className="bg-[var(--md-sys-color-surface-container-low)] text-[var(--md-sys-color-on-surface)]">
                                {children}
                            </thead>
                        ),
                        th: ({ children }) => (
                            <th className="border-b border-[var(--md-sys-color-outline-variant)] px-3 py-2 text-left font-semibold">
                                {children}
                            </th>
                        ),
                        td: ({ children }) => (
                            <td className="border-b border-[var(--md-sys-color-outline-variant)] px-3 py-2 text-[var(--md-sys-color-on-surface-variant)]">
                                {children}
                            </td>
                        ),
                        pre: ({ children }) => {
                            const child = React.Children.only(
                                children
                            ) as React.ReactElement<{
                                className?: string;
                                children?: React.ReactNode;
                            }> | null;
                            const className = child?.props?.className ?? "";
                            const codeText = String(
                                child?.props?.children ?? ""
                            ).replace(/\n$/, "");

                            if (className.includes("language-mermaid")) {
                                return <MermaidDiagram chart={codeText} />;
                            }

                            return (
                                <pre className="w-full overflow-x-auto rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] p-4 text-xs leading-relaxed text-[var(--md-sys-color-on-surface)]">
                                    {children}
                                </pre>
                            );
                        },
                        code: ({ className, children }) => {
                            const isBlock = Boolean(className);
                            if (isBlock) {
                                return (
                                    <code className={className}>
                                        {children}
                                    </code>
                                );
                            }
                            return (
                                <code className="rounded-md bg-[var(--md-sys-color-surface-container)] px-1.5 py-0.5 font-mono text-[0.85em] text-[var(--md-sys-color-on-surface)]">
                                    {children}
                                </code>
                            );
                        },
                    }}
                >
                    {content}
                </ReactMarkdown>
            </article>
        </div>
    );
}
