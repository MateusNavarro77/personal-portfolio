"use client";

import React from "react";
import { ArrowLeft } from "lucide-react";
import { M3eCard } from "@m3e/react/card";
import { M3eButton } from "@m3e/react/button";
import { M3eThemeProvider } from "@/components/M3eThemeProvider";

export default function NotFound() {
    return (
        <M3eThemeProvider>
            <main className="min-h-screen w-full bg-[var(--md-sys-color-background)] text-[var(--md-sys-color-on-background)] flex flex-col justify-center items-center px-4">
                <div className="max-w-lg w-full">
                    <M3eCard
                        variant="outlined"
                        className="w-full"
                        style={
                            {
                                "--m3e-card-shape": "28px",
                                "--m3e-card-padding": "32px",
                            } as React.CSSProperties
                        }
                    >
                        <div slot="content" className="space-y-4">
                            <h1 className="type-h2">404 - Page Not Found</h1>
                            <p className="type-body text-[var(--md-sys-color-on-surface-variant)]">
                                The page you are looking for doesn&apos;t exist
                                or has been moved.
                            </p>
                            <div className="pt-2">
                                <M3eButton variant="filled" size="medium" href="/">
                                    <ArrowLeft
                                        slot="icon"
                                        size={16}
                                        className="stroke-[2.2]"
                                    />
                                    <span>Back to Home</span>
                                </M3eButton>
                            </div>
                        </div>
                    </M3eCard>
                </div>
            </main>
        </M3eThemeProvider>
    );
}
