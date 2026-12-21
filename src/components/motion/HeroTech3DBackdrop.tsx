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

interface LogoSpec {
    id: string;
    icon: SimpleIcon;
    color: string;
    position: [number, number, number];
    mobilePosition: [number, number, number];
    rotation: [number, number, number];
    size: number;
    depthFactor: number;
    phase: number;
}

const LOGOS: LogoSpec[] = [
    {
        id: "flutter",
        icon: siFlutter,
        color: "#42A5F5",
        position: [-4.6, 2.0, -0.5],
        mobilePosition: [-1.85, 2.35, -1.2],
        rotation: [0.15, 0.35, -0.1],
        size: 0.044,
        depthFactor: 1.25,
        phase: 0.2,
    },
    {
        id: "dart",
        icon: siDart,
        color: "#0175C2",
        position: [-5.5, -0.1, -1.6],
        mobilePosition: [-2.1, 0.4, -2.0],
        rotation: [-0.1, 0.28, 0.12],
        size: 0.038,
        depthFactor: 0.9,
        phase: 1.4,
    },
    {
        id: "android",
        icon: siAndroid,
        color: "#3DDC84",
        position: [4.6, 2.05, -0.6],
        mobilePosition: [1.85, 2.35, -1.2],
        rotation: [0.12, -0.35, 0.08],
        size: 0.044,
        depthFactor: 1.2,
        phase: 2.3,
    },
    {
        id: "typescript",
        icon: siTypescript,
        color: "#3178C6",
        position: [5.55, 0.0, -1.5],
        mobilePosition: [2.1, 0.35, -2.0],
        rotation: [-0.12, -0.28, -0.1],
        size: 0.036,
        depthFactor: 0.95,
        phase: 3.1,
    },
    {
        id: "react",
        icon: siReact,
        color: "#00D8FF",
        position: [-3.3, 2.85, -2.1],
        mobilePosition: [-1.15, 3.15, -2.4],
        rotation: [0.22, 0.18, 0.05],
        size: 0.036,
        depthFactor: 0.8,
        phase: 4.0,
    },
    {
        id: "java",
        icon: siOpenjdk,
        color: "#E76F00",
        position: [3.35, 2.85, -2.0],
        mobilePosition: [1.2, 3.15, -2.4],
        rotation: [0.18, -0.2, -0.06],
        size: 0.036,
        depthFactor: 0.85,
        phase: 4.9,
    },
    {
        id: "spring-boot",
        icon: siSpringboot,
        color: "#6DB33F",
        position: [-4.45, -1.85, -0.9],
        mobilePosition: [-1.75, -1.4, -1.8],
        rotation: [-0.15, 0.3, -0.08],
        size: 0.038,
        depthFactor: 1.05,
        phase: 0.9,
    },
    {
        id: "nodejs",
        icon: siNodedotjs,
        color: "#5FA04E",
        position: [4.5, -1.8, -0.9],
        mobilePosition: [1.75, -1.4, -1.8],
        rotation: [-0.14, -0.3, 0.08],
        size: 0.038,
        depthFactor: 1.05,
        phase: 2.0,
    },
    {
        id: "git",
        icon: siGit,
        color: "#F05032",
        position: [-2.8, -2.45, -2.2],
        mobilePosition: [-0.95, -2.35, -2.5],
        rotation: [-0.18, 0.22, 0.1],
        size: 0.033,
        depthFactor: 0.7,
        phase: 3.7,
    },
    {
        id: "docker",
        icon: siDocker,
        color: "#2496ED",
        position: [2.85, -2.45, -2.2],
        mobilePosition: [0.95, -2.35, -2.5],
        rotation: [-0.18, -0.22, -0.1],
        size: 0.035,
        depthFactor: 0.72,
        phase: 5.5,
    },
];

function createExtrudedSvgGeometry(pathD: string): THREE.ExtrudeGeometry {
    const loader = new SVGLoader();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${pathD}"/></svg>`;
    const parsed = loader.parse(svg);
    const shapes = parsed.paths.flatMap((p) => SVGLoader.createShapes(p));

    const geometry = new THREE.ExtrudeGeometry(shapes, {
        depth: 3.2,
        bevelEnabled: true,
        bevelThickness: 0.65,
        bevelSize: 0.35,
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
    reducedMotion,
}: {
    spec: LogoSpec;
    pointerRef: React.RefObject<{ x: number; y: number }>;
    reducedMotion: boolean;
}) {
    const groupRef = useRef<THREE.Group>(null);
    const { viewport } = useThree();
    const isNarrow = viewport.width < 7.5;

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

        if (reducedMotion) {
            group.position.set(basePos[0], basePos[1], basePos[2]);
            group.rotation.set(spec.rotation[0], spec.rotation[1], spec.rotation[2]);
            return;
        }

        const t = state.clock.elapsedTime;
        const px = pointerRef.current?.x ?? 0;
        const py = pointerRef.current?.y ?? 0;

        // Reverse parallax: cursor right moves 3D logos left
        const targetX = basePos[0] - px * 0.55 * spec.depthFactor;
        const targetY =
            basePos[1] +
            py * 0.4 * spec.depthFactor +
            Math.sin(t * 0.9 + spec.phase) * 0.11;
        const targetZ = basePos[2];

        const lerpAlpha = Math.min(1, delta * 5.5);
        group.position.x = THREE.MathUtils.lerp(group.position.x, targetX, lerpAlpha);
        group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, lerpAlpha);
        group.position.z = THREE.MathUtils.lerp(group.position.z, targetZ, lerpAlpha);

        const targetRotX =
            spec.rotation[0] + py * 0.25 * spec.depthFactor + Math.cos(t * 0.6 + spec.phase) * 0.06;
        const targetRotY =
            spec.rotation[1] - px * 0.32 * spec.depthFactor + Math.sin(t * 0.5 + spec.phase) * 0.08;

        group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, lerpAlpha);
        group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, lerpAlpha);
    });

    return (
        <group
            ref={groupRef}
            position={basePos}
            rotation={spec.rotation}
        >
            <mesh geometry={geometry} scale={[scaleFactor, -scaleFactor, scaleFactor]}>
                <meshPhysicalMaterial
                    color={spec.color}
                    metalness={0.55}
                    roughness={0.18}
                    clearcoat={0.9}
                    clearcoatRoughness={0.12}
                    envMapIntensity={1.25}
                />
            </mesh>
        </group>
    );
}

/**
 * Real Three.js 3D metallic/glossy tech logos extruded from SVG paths,
 * positioned around the Hero perimeter and reacting in reverse parallax to the cursor.
 */
export default function HeroTech3DBackdrop() {
    const pointerRef = useRef({ x: 0, y: 0 });
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        const fine = window.matchMedia("(pointer: fine)");

        const sync = () => setReducedMotion(reduced.matches);
        sync();
        reduced.addEventListener("change", sync);

        const handlePointerMove = (e: PointerEvent) => {
            if (!fine.matches || reduced.matches) return;
            pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
            pointerRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
        };

        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        return () => {
            reduced.removeEventListener("change", sync);
            window.removeEventListener("pointermove", handlePointerMove);
        };
    }, []);

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
            <Canvas
                dpr={[1, 1.75]}
                camera={{ position: [0, 0, 7.5], fov: 42 }}
                gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
            >
                <ambientLight intensity={0.75} />
                <hemisphereLight args={["#ffffff", "#cbd5e1", 0.65]} />
                <directionalLight position={[6, 8, 8]} intensity={1.8} color="#ffffff" />
                <directionalLight position={[-6, -4, 4]} intensity={0.9} color="#dbeafe" />
                <directionalLight position={[0, 4, -6]} intensity={0.7} color="#ffffff" />

                {/* Local procedural studio reflections (zero external HDRI CDN dependency) */}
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
                            intensity={1.6}
                            position={[-6, 2, 2]}
                            scale={[6, 6, 1]}
                            color="#e0f2fe"
                        />
                        <Lightformer
                            form="rect"
                            intensity={1.4}
                            position={[6, -2, 2]}
                            scale={[6, 6, 1]}
                            color="#f8fafc"
                        />
                    </group>
                </Environment>

                {LOGOS.map((spec) => (
                    <TechLogoMesh
                        key={spec.id}
                        spec={spec}
                        pointerRef={pointerRef}
                        reducedMotion={reducedMotion}
                    />
                ))}
            </Canvas>
        </div>
    );
}
