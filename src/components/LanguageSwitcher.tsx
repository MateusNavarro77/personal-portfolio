"use client";

import React, { useTransition } from "react";
import { useLocale } from "next-intl";
import {
    M3eSegmentedButton,
    M3eButtonSegment,
} from "@m3e/react/segmented-button";
import { useRouter, usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const locales = [
    { code: "en", label: "EN", title: "English" },
    { code: "pt-br", label: "PT", title: "Português (Brasil)" },
] as const;

interface LanguageSwitcherProps {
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
        if (!nextLocale || nextLocale === locale) return;
        startTransition(() => {
            router.replace(pathname, { locale: nextLocale, scroll: false });
        });
    };

    return (
        <div
            className={cn(
                "inline-flex items-center",
                isPending && "opacity-60 pointer-events-none",
                className
            )}
            style={
                {
                    "--md-sys-density-scale": "-2",
                    "--m3e-segmented-button-height": "36px",
                    "--m3e-segmented-button-font-size": "13px",
                    "--m3e-segmented-button-padding-start": "12px",
                    "--m3e-segmented-button-padding-end": "12px",
                    "--m3e-segmented-button-selected-container-color":
                        "var(--md-sys-color-primary)",
                    "--m3e-segmented-button-selected-label-text-color":
                        "var(--md-sys-color-on-primary)",
                    "--m3e-segmented-button-unselected-label-text-color":
                        "var(--md-sys-color-on-surface)",
                } as React.CSSProperties
            }
        >
            <M3eSegmentedButton
                hideSelectionIndicator
                aria-label="Language selection"
                disabled={isPending}
                onChange={(e) => {
                    const target = e.currentTarget as unknown as {
                        value?: string | readonly string[] | null;
                    };
                    if (typeof target.value === "string") {
                        switchLocale(target.value);
                    }
                }}
            >
                {locales.map((item) => (
                    <M3eButtonSegment
                        key={item.code}
                        value={item.code}
                        checked={locale === item.code}
                        title={item.title}
                        aria-label={`Switch to ${item.title}`}
                        onClick={() => switchLocale(item.code)}
                    >
                        {item.label}
                    </M3eButtonSegment>
                ))}
            </M3eSegmentedButton>
        </div>
    );
}
