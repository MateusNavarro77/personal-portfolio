"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import {
    siFlutter,
    siDart,
    siAndroid,
    siTypescript,
    siReact,
    siOpenjdk,
    siSpringboot,
    siNodedotjs,
    siGit,
    siDocker,
    type SimpleIcon,
} from "simple-icons";
import { Pause, Play } from "lucide-react";
import { M3eIconButton } from "@m3e/react/icon-button";
import { M3eTooltip } from "@m3e/react/tooltip";
import { useTranslations } from "next-intl";
import { usePortfolioTheme } from "./M3eThemeProvider";

interface LogoSpec {
    id: string;
    icon: SimpleIcon;
    color: string;
    position: [number, number, number];
    mobilePosition: [number, number, number];
    rotation: [number, number, number];
    size: number;
    phase: number;
}

const LOGOS: LogoSpec[] = [
    {
        id: "flutter",
        icon: siFlutter,
        color: "#42A5F5",
        position: [-4.2, 0.55, 0.1],
        mobilePosition: [-1.55, 0.65, -0.2],
        rotation: [0.1, 0.22, -0.06],
        size: 0.036,
        phase: 0.2,
    },
    {
        id: "dart",
        icon: siDart,
        color: "#0175C2",
        position: [-2.1, 0.72, -0.35],
        mobilePosition: [-0.78, 0.78, -0.4],
        rotation: [-0.08, 0.16, 0.06],
        size: 0.033,
        phase: 1.1,
    },
    {
        id: "android",
        icon: siAndroid,
        color: "#3DDC84",
        position: [0.0, 0.78, 0.2],
        mobilePosition: [0.0, 0.85, 0.0],
        rotation: [0.08, -0.1, 0.02],
        size: 0.037,
        phase: 2.0,
    },
    {
        id: "typescript",
        icon: siTypescript,
        color: "#3178C6",
        position: [2.1, 0.72, -0.35],
        mobilePosition: [0.78, 0.78, -0.4],
        rotation: [-0.08, -0.16, -0.06],
        size: 0.032,
        phase: 2.9,
    },
    {
        id: "react",
        icon: siReact,
        color: "#00D8FF",
        position: [4.2, 0.55, 0.1],
        mobilePosition: [1.55, 0.65, -0.2],
        rotation: [0.1, -0.22, 0.06],
        size: 0.035,
        phase: 3.7,
    },
    {
        id: "java",
        icon: siOpenjdk,
        color: "#E76F00",
        position: [-3.25, -0.68, -0.15],
        mobilePosition: [-1.2, -0.65, -0.3],
        rotation: [-0.1, 0.18, -0.05],
        size: 0.033,
        phase: 4.5,
    },
    {
        id: "spring-boot",
        icon: siSpringboot,
        color: "#6DB33F",
        position: [-1.1, -0.78, 0.25],
        mobilePosition: [-0.42, -0.75, 0.05],
        rotation: [-0.06, 0.12, 0.04],
        size: 0.034,
        phase: 5.2,
    },
    {
        id: "nodejs",
        icon: siNodedotjs,
        color: "#5FA04E",
        position: [1.1, -0.78, 0.25],
        mobilePosition: [0.42, -0.75, 0.05],
        rotation: [-0.06, -0.12, -0.04],
        size: 0.034,
        phase: 0.8,
    },
    {
        id: "git",
        icon: siGit,
        color: "#F05032",
        position: [3.25, -0.68, -0.15],
        mobilePosition: [1.2, -0.65, -0.3],
        rotation: [-0.1, -0.18, 0.05],
        size: 0.031,
        phase: 1.7,
    },
    {
        id: "docker",
        icon: siDocker,
        color: "#2496ED",
        position: [0.0, -0.12, -0.85],
        mobilePosition: [0.0, -0.05, -0.9],
        rotation: [0.06, 0.08, 0.0],
        size: 0.033,
        phase: 2.6,
    },
];

function createExtrudedSvgGeometry(pathD: string): THREE.ExtrudeGeometry {
    const loader = new SVGLoader();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${pathD}"/></svg>`;
    const parsed = loader.parse(svg);
    const shapes = parsed.paths.flatMap((p) => SVGLoader.createShapes(p));

    const geometry = new THREE.ExtrudeGeometry(shapes, {
        depth: 3.0,
        bevelEnabled: true,
        bevelThickness: 0.55,
        bevelSize: 0.3,
        bevelSegments: 3,
        curveSegments: 14,
    });

    geometry.center();
    geometry.computeVertexNormals();
    return geometry;
}

function TechLogoMesh({
    spec,
    pointerRef,
    isPaused,
}: {
    spec: LogoSpec;
    pointerRef: React.RefObject<{ x: number; y: number }>;
    isPaused: boolean;
}) {
    const groupRef = useRef<THREE.Group>(null);
    const { viewport } = useThree();
    const isNarrow = viewport.width < 6.5;

    const geometry = useMemo(
        () => createExtrudedSvgGeometry(spec.icon.path),
        [spec.icon.path]
    );

    useEffect(() => {
        return () => {
            geometry.dispose();
        };
    }, [geometry]);

    const basePos = isNarrow ? spec.mobilePosition : spec.position;
    const scaleFactor = isNarrow ? spec.size * 0.72 : spec.size;

    useFrame((state, delta) => {
        const group = groupRef.current;
        if (!group) return;

        if (isPaused) {
            group.position.set(basePos[0], basePos[1], basePos[2]);
            group.rotation.set(
                spec.rotation[0],
                spec.rotation[1],
                spec.rotation[2]
            );
            return;
        }

        const t = state.clock.elapsedTime;
        const px = pointerRef.current?.x ?? 0;
        const py = pointerRef.current?.y ?? 0;

        const targetX = basePos[0] + px * 0.22;
        const targetY =
            basePos[1] + py * 0.16 + Math.sin(t * 0.85 + spec.phase) * 0.08;
        const targetZ = basePos[2];

        const lerpAlpha = Math.min(1, delta * 5.0);
        group.position.x = THREE.MathUtils.lerp(
            group.position.x,
            targetX,
            lerpAlpha
        );
        group.position.y = THREE.MathUtils.lerp(
            group.position.y,
            targetY,
            lerpAlpha
        );
        group.position.z = THREE.MathUtils.lerp(
            group.position.z,
            targetZ,
            lerpAlpha
        );

        const targetRotX =
            spec.rotation[0] +
            py * 0.22 +
            Math.cos(t * 0.55 + spec.phase) * 0.05;
        const targetRotY =
            spec.rotation[1] +
            px * 0.28 +
            Math.sin(t * 0.45 + spec.phase) * 0.08;

        group.rotation.x = THREE.MathUtils.lerp(
            group.rotation.x,
            targetRotX,
            lerpAlpha
        );
        group.rotation.y = THREE.MathUtils.lerp(
            group.rotation.y,
            targetRotY,
            lerpAlpha
        );
    });

    return (
        <group ref={groupRef} position={basePos} rotation={spec.rotation}>
            <mesh
                geometry={geometry}
                scale={[scaleFactor, -scaleFactor, scaleFactor]}
            >
                <meshPhysicalMaterial
                    color={spec.color}
                    metalness={0.45}
                    roughness={0.2}
                    clearcoat={0.85}
                    clearcoatRoughness={0.14}
                    envMapIntensity={1.25}
                />
            </mesh>
        </group>
    );
}

export default function HeroTechStage() {
    const t = useTranslations("Hero.stage");
    const { isDark } = usePortfolioTheme();
    const pointerRef = useRef({ x: 0, y: 0 });
    const [reducedMotion, setReducedMotion] = useState(false);
    const [userPaused, setUserPaused] = useState(false);

    useEffect(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        const sync = () => setReducedMotion(reduced.matches);
        sync();
        reduced.addEventListener("change", sync);
        return () => reduced.removeEventListener("change", sync);
    }, []);

    const isPaused = reducedMotion || userPaused;
    const toggleLabel = isPaused ? t("resumeMotion") : t("pauseMotion");

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (isPaused) return;
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x =
            ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerRef.current.y =
            -((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handlePointerLeave = () => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
    };

    return (
        <div
            role="region"
            aria-label={t("regionLabel")}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative w-full h-[230px] sm:h-[270px] lg:h-[300px] select-none"
        >
            <Canvas
                dpr={[1, 1.75]}
                camera={{ position: [0, 0, 5.8], fov: 38 }}
                gl={{
                    alpha: true,
                    antialias: true,
                    powerPreference: "high-performance",
                }}
            >
                <ambientLight intensity={isDark ? 0.85 : 0.9} />
                <hemisphereLight
                    args={["#ffffff", isDark ? "#222222" : "#bdbdbd", 0.7]}
                />
                <directionalLight
                    position={[5, 7, 7]}
                    intensity={1.7}
                    color="#ffffff"
                />
                <directionalLight
                    position={[-5, -4, 4]}
                    intensity={0.95}
                    color="#e5e5e5"
                />

                <Environment resolution={256}>
                    <group rotation={[-Math.PI / 3, 0, 0]}>
                        <Lightformer
                            form="rect"
                            intensity={2.4}
                            position={[0, 5, -5]}
                            scale={[12, 4, 1]}
                            color="#ffffff"
                        />
                        <Lightformer
                            form="rect"
                            intensity={1.5}
                            position={[-6, 2, 2]}
                            scale={[6, 6, 1]}
                            color="#f5f5f5"
                        />
                        <Lightformer
                            form="rect"
                            intensity={1.3}
                            position={[6, -2, 2]}
                            scale={[6, 6, 1]}
                            color="#d4d4d4"
                        />
                    </group>
                </Environment>

                {LOGOS.map((spec) => (
                    <TechLogoMesh
                        key={spec.id}
                        spec={spec}
                        pointerRef={pointerRef}
                        isPaused={isPaused}
                    />
                ))}
            </Canvas>

            {/* Caption + WCAG 2.2.2 Pause/Play control */}
            <div className="absolute inset-x-4 bottom-3 flex items-center justify-between pointer-events-none">
                <p className="type-sm text-[var(--md-sys-color-on-surface-variant)] pointer-events-auto">
                    {t("stageCaption")}
                </p>

                <div className="pointer-events-auto">
                    <M3eIconButton
                        id="hero-stage-motion-btn"
                        variant="tonal"
                        size="small"
                        aria-label={toggleLabel}
                        onClick={() => setUserPaused((p) => !p)}
                    >
                        {isPaused ? (
                            <Play size={16} className="stroke-[2.2]" />
                        ) : (
                            <Pause size={16} className="stroke-[2.2]" />
                        )}
                    </M3eIconButton>
                    <M3eTooltip htmlFor="hero-stage-motion-btn" position="above">
                        {toggleLabel}
                    </M3eTooltip>
                </div>
            </div>
        </div>
    );
}
