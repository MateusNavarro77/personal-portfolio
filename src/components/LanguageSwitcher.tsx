"use client";

import React, { useTransition } from "react";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const locales = [
    { code: "en", label: "EN", title: "English" },
    { code: "pt-br", label: "PT", title: "Português (Brasil)" },
] as const;

interface LanguageSwitcherProps {
    compact?: boolean;
    className?: string;
}

export default function LanguageSwitcher({
    className = "",
}: LanguageSwitcherProps) {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();

    const switchLocale = (nextLocale: string) => {
        if (nextLocale === locale) return;
        startTransition(() => {
            router.replace(pathname, { locale: nextLocale, scroll: false });
        });
    };

    return (
        <div
            role="group"
            aria-label="Language selection"
            className={cn(
                "inline-flex items-center rounded-full border border-[var(--line)] bg-white/75 backdrop-blur-md p-0.5",
                isPending && "opacity-60 pointer-events-none",
                className
            )}
        >
            {locales.map((item) => {
                const isActive = locale === item.code;
                return (
                    <button
                        key={item.code}
                        type="button"
                        onClick={() => switchLocale(item.code)}
                        disabled={isPending}
                        aria-pressed={isActive}
                        aria-label={`Switch to ${item.title}`}
                        title={item.title}
                        className={cn(
                            "px-2.5 py-1 rounded-full text-[13px] font-medium transition-[background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none",
                            isActive
                                ? "bg-[var(--ink)] text-white"
                                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                        )}
                    >
                        {item.label}
                    </button>
                );
            })}
        </div>
    );
}
