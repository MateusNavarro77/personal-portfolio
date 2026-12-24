"use client";

import React, { useEffect, useRef } from "react";
import { usePortfolioTheme } from "./M3eThemeProvider";

const ASCII_RAMP = ["·", ":", "+", "/", "\\", "#", "░", "▒"] as const;
const CELL_SIZE = 22;
const RADIUS_PX = 160;

export default function HeroAsciiField() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const { isDark } = usePortfolioTheme();
    const isDarkRef = useRef(isDark);

    useEffect(() => {
        isDarkRef.current = isDark;
    }, [isDark]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const parent = canvas.parentElement;
        if (!parent) return;

        const reducedMotionQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );
        const finePointerQuery = window.matchMedia("(pointer: fine)");
        if (reducedMotionQuery.matches || !finePointerQuery.matches) {
            return;
        }

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let cols = 0;
        let rows = 0;
        let energies = new Float32Array(0);
        let rafId: number | null = null;
        let lastPointerX = -9999;
        let lastPointerY = -9999;
        let lastMoveTime = 0;

        const resize = () => {
            const rect = parent.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = Math.max(1, Math.floor(rect.width));
            height = Math.max(1, Math.floor(rect.height));

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            cols = Math.ceil(width / CELL_SIZE) + 1;
            rows = Math.ceil(height / CELL_SIZE) + 1;
            energies = new Float32Array(cols * rows);
        };

        resize();
        const observer = new ResizeObserver(resize);
        observer.observe(parent);

        const drawFrame = () => {
            ctx.clearRect(0, 0, width, height);
            ctx.font =
                '600 13px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            const rgb = isDarkRef.current ? "240, 240, 240" : "24, 24, 24";
            let activeCount = 0;

            for (let r = 0; r < rows; r++) {
                const y = r * CELL_SIZE + CELL_SIZE * 0.5;
                for (let c = 0; c < cols; c++) {
                    const idx = r * cols + c;
                    let energy = energies[idx];
                    if (energy < 0.015) {
                        energies[idx] = 0;
                        continue;
                    }

                    activeCount++;
                    const x = c * CELL_SIZE + CELL_SIZE * 0.5;
                    const charIdx = Math.min(
                        ASCII_RAMP.length - 1,
                        Math.floor(energy * ASCII_RAMP.length)
                    );
                    const alpha = Math.min(0.42, energy * 0.42);
                    ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
                    ctx.fillText(ASCII_RAMP[charIdx], x, y);

                    energy *= 0.91;
                    energies[idx] = energy;
                }
            }

            if (activeCount > 0) {
                rafId = window.requestAnimationFrame(drawFrame);
            } else {
                rafId = null;
                ctx.clearRect(0, 0, width, height);
            }
        };

        const scheduleDraw = () => {
            if (rafId === null) {
                rafId = window.requestAnimationFrame(drawFrame);
            }
        };

        const handlePointerMove = (e: PointerEvent) => {
            if (reducedMotionQuery.matches) return;
            const rect = canvas.getBoundingClientRect();
            const px = e.clientX - rect.left;
            const py = e.clientY - rect.top;

            if (px < -RADIUS_PX || py < -RADIUS_PX || px > width + RADIUS_PX || py > height + RADIUS_PX) {
                return;
            }

            const now = performance.now();
            const dt = Math.max(8, now - lastMoveTime);
            const distMoved =
                lastPointerX < -5000
                    ? 12
                    : Math.hypot(px - lastPointerX, py - lastPointerY);
            const velocityBoost = Math.min(1.0, 0.42 + (distMoved / dt) * 0.35);

            lastPointerX = px;
            lastPointerY = py;
            lastMoveTime = now;

            const minCol = Math.max(0, Math.floor((px - RADIUS_PX) / CELL_SIZE));
            const maxCol = Math.min(cols - 1, Math.ceil((px + RADIUS_PX) / CELL_SIZE));
            const minRow = Math.max(0, Math.floor((py - RADIUS_PX) / CELL_SIZE));
            const maxRow = Math.min(rows - 1, Math.ceil((py + RADIUS_PX) / CELL_SIZE));

            for (let r = minRow; r <= maxRow; r++) {
                const cy = r * CELL_SIZE + CELL_SIZE * 0.5;
                for (let c = minCol; c <= maxCol; c++) {
                    const cx = c * CELL_SIZE + CELL_SIZE * 0.5;
                    const dist = Math.hypot(cx - px, cy - py);
                    if (dist <= RADIUS_PX) {
                        const falloff = Math.pow(1 - dist / RADIUS_PX, 1.35);
                        const nextEnergy = Math.min(1, falloff * velocityBoost);
                        const idx = r * cols + c;
                        if (nextEnergy > energies[idx]) {
                            energies[idx] = nextEnergy;
                        }
                    }
                }
            }

            scheduleDraw();
        };

        window.addEventListener("pointermove", handlePointerMove, {
            passive: true,
        });

        return () => {
            observer.disconnect();
            window.removeEventListener("pointermove", handlePointerMove);
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
            }
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        />
    );
}
