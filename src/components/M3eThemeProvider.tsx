"use client";

import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useSyncExternalStore,
} from "react";
import { M3eTheme } from "@m3e/react/theme";
import type { M3eThemeElement } from "@m3e/web/theme";

export type PortfolioScheme = "light" | "dark";

interface PortfolioThemeContextValue {
    scheme: PortfolioScheme;
    isDark: boolean;
    setScheme: (scheme: PortfolioScheme) => void;
    toggleScheme: () => void;
}

const STORAGE_KEY = "portfolio-theme";
const THEME_EVENT = "portfolio-theme-change";

const PortfolioThemeContext = createContext<PortfolioThemeContextValue>({
    scheme: "light",
    isDark: false,
    setScheme: () => {},
    toggleScheme: () => {},
});

function readStoredScheme(): PortfolioScheme {
    try {
        return localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light";
    } catch {
        return "light";
    }
}

function getServerSnapshot(): PortfolioScheme {
    return "light";
}

function subscribeTheme(callback: () => void) {
    const onStorage = (e: StorageEvent) => {
        if (e.key === STORAGE_KEY) callback();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener(THEME_EVENT, callback);
    return () => {
        window.removeEventListener("storage", onStorage);
        window.removeEventListener(THEME_EVENT, callback);
    };
}

function applySchemeToDocument(next: PortfolioScheme) {
    if (typeof document === "undefined") return;
    document.documentElement.dataset.theme = next;
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
        meta.setAttribute("content", next);
    }
}

export function M3eThemeProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const themeRef = useRef<M3eThemeElement | null>(null);
    const scheme = useSyncExternalStore(
        subscribeTheme,
        readStoredScheme,
        getServerSnapshot
    );

    const setScheme = useCallback((next: PortfolioScheme) => {
        if (typeof document !== "undefined") {
            document.documentElement.classList.add("theme-switching");
        }
        applySchemeToDocument(next);
        if (themeRef.current) {
            themeRef.current.scheme = next;
        }
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // Ignore storage errors
        }
        window.dispatchEvent(new Event(THEME_EVENT));
        if (typeof window !== "undefined") {
            window.requestAnimationFrame(() => {
                window.requestAnimationFrame(() => {
                    document.documentElement.classList.remove("theme-switching");
                });
            });
        }
    }, []);

    const toggleScheme = useCallback(() => {
        const next: PortfolioScheme =
            readStoredScheme() === "dark" ? "light" : "dark";
        setScheme(next);
    }, [setScheme]);

    useEffect(() => {
        applySchemeToDocument(scheme);
    }, [scheme]);

    return (
        <PortfolioThemeContext.Provider
            value={{
                scheme,
                isDark: scheme === "dark",
                setScheme,
                toggleScheme,
            }}
        >
            <M3eTheme
                ref={themeRef}
                color="#111111"
                variant="monochrome"
                scheme={scheme}
                motion="expressive"
                strongFocus
            >
                {children}
            </M3eTheme>
        </PortfolioThemeContext.Provider>
    );
}

export function usePortfolioTheme() {
    return useContext(PortfolioThemeContext);
}
