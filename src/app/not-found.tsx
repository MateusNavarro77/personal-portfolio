"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import MagneticButton from "@/components/motion/MagneticButton";

export default function NotFound() {
    return (
        <main className="min-h-screen w-full bg-[var(--bg)] text-[var(--ink)] flex flex-col justify-center items-center px-4">
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-lg w-full rounded-[28px] glass-panel p-8 sm:p-10"
            >
                <h1 className="type-h2 mb-3">404 - Page Not Found</h1>
                <p className="type-body text-[var(--ink-muted)] mb-8">
                    The page you are looking for doesn&apos;t exist or has been
                    moved.
                </p>

                <MagneticButton strength={5}>
                    <Link
                        href="/"
                        className="destiny-charge-btn group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--ink)] text-white text-sm font-medium hover:bg-[var(--accent)] transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    >
                        <ArrowLeft
                            size={16}
                            className="stroke-[2.2] group-hover:-translate-x-0.5 transition-transform duration-200"
                        />
                        <span>Back to Home</span>
                        <span
                            aria-hidden="true"
                            className="destiny-charge-bar bg-[#60a5fa]"
                        />
                    </Link>
                </MagneticButton>
            </motion.div>
        </main>
    );
}
