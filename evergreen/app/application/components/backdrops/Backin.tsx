        // // "use client";
        // import * as THREE from "three";

        // import React, { useRef, useState, useMemo } from "react";
        // import { Canvas, useFrame } from "@react-three/fiber";
        // import { Mesh, Vector3, Color } from "three";
        // import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";

        // // Single-file React component (TypeScript)
        // // 1) Drop falls
        // // 2) On impact: splash particle ring expands
        // // 3) Tree builds bottom-up while glowing orange neon
        // // 4) Ground is a white line
        // // 5) Cinematic camera + bloom + vignette
        // //
        // // ---- Config
        // const GROUND_Y = -1.2;
        // const DROP_START_Y = 4;
        // const DROP_RADIUS = 0.12;
        // const TREE_COLOR = "#ff8a00"; // orangish neon

        // // ---- Drop component
        // function Drop({ onImpact }: { onImpact: () => void }) {
        //   const ref = useRef<Mesh | null>(null);
        //   const [hit, setHit] = useState(false);
        //   const vel = useRef(0);

        //   useFrame((state, delta) => {
        //     if (!ref.current || hit) return;
        //     vel.current += -9.8 * delta; // gravity
        //     ref.current.position.y += vel.current * delta;
        //     if (ref.current.position.y - DROP_RADIUS <= GROUND_Y) {
        //       // impact
        //       ref.current.position.y = GROUND_Y + DROP_RADIUS;
        //       setHit(true);
        //       onImpact();
        //     }
        //   });

        //   return (
        //     <mesh ref={ref} position={[0, DROP_START_Y, 0]}>
        //       <sphereGeometry args={[DROP_RADIUS, 16, 16]} />
        //       <meshStandardMaterial
        //         color={new Color("#ffd9b3")}
        //         emissive={new Color("#ffb86b")}
        //         emissiveIntensity={1}
        //         metalness={0.2}
        //         roughness={0.2}
        //       />
        //     </mesh>
        //   );
        // }

        // // ---- Splash particle ring that expands and then fades
        // function Splash({ active }: { active: boolean }) {
        //   const count = 120;
        //   const points = useMemo(
        //     () =>
        //       new Array(count).fill(0).map(() => ({
        //         dir: Math.random() * Math.PI * 2,
        //         r: 0.02 + Math.random() * 0.02,
        //         speed: 1 + Math.random() * 2,
        //       })),
        //     [count]
        //   );

        //   const bufferRef = useRef<THREE.BufferAttribute>(null);

        //   useFrame(({ clock }) => {
        //     if (!bufferRef.current) return;
        //     const positions = bufferRef.current.array as Float32Array;
        //     for (let i = 0; i < count; i++) {
        //       const base = i * 3;
        //       const p = points[i];
        //       const life = active ? Math.min(clock.elapsedTime * p.speed, 1) : 0;
        //       const radius = 0.05 + life * 1.2;
        //       positions[base + 0] = Math.cos(p.dir) * radius;
        //       positions[base + 1] = GROUND_Y + life * 0.02;
        //       positions[base + 2] = Math.sin(p.dir) * radius;
        //     }
        //     bufferRef.current.needsUpdate = true;
        //   });

        //   return (
        //     <points position={[0, 0, 0]}>
        //       <bufferGeometry>
        //         <bufferAttribute
        //           ref={bufferRef}
        //           attach="attributes-position"
        //           args={[new Float32Array(count * 3), 3]}
        //         />
        //       </bufferGeometry>
        //       <pointsMaterial
        //         size={0.04}
        //         sizeAttenuation
        //         color="#ff8a00"
        //         transparent
        //         opacity={0.95}
        //       />
        //     </points>
        //   );
        // }

        // // ---- Tree component: stacked cones that scale up bottom-up
        // function Tree({ progress }: { progress: number }) {
        //   // progress 0..1 controls how much the tree has grown
        //   const layers = [
        //     { radius: 1.6, height: 1.2, y: -0.2 },
        //     { radius: 1.2, height: 1.0, y: 0.6 },
        //     { radius: 0.8, height: 0.9, y: 1.4 },
        //     { radius: 0.4, height: 0.8, y: 2.0 },
        //   ];

        //   return (
        //     <group>
        //       {layers.map((l, idx) => {
        //         // compute per-layer reveal using staggered progress
        //         const start = idx * 0.12;
        //         const end = start + 0.5;
        //         const local = Math.max(0, Math.min(1, (progress - start) / (end - start)));
        //         const scaleY = local;
        //         return (
        //           <mesh key={idx} position={[0, l.y - 0.6 * (1 - local), 0]} scale={[1, scaleY, 1]}>
        //             <coneGeometry args={[l.radius, l.height, 64]} />
        //             <meshStandardMaterial
        //               color={new Color(TREE_COLOR)}
        //               emissive={new Color(TREE_COLOR)}
        //               emissiveIntensity={0.9 * local}
        //               metalness={0.1}
        //               roughness={0.2}
        //             />
        //           </mesh>
        //         );
        //       })}

        //       {/* trunk grows too */}
        //       <mesh position={[0, -0.9 + progress * 0.6, 0]} scale={[1, Math.max(0.001, progress), 1]}> 
        //         <cylinderGeometry args={[0.18, 0.18, 1]} />
        //         <meshStandardMaterial color={new Color("#442b18")} />
        //       </mesh>
        //     </group>
        //   );
        // }

        // // ---- Ground line
        // function GroundLine() {
        //   return (
        //     <mesh position={[0, GROUND_Y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        //       <planeGeometry args={[20, 0.02]} />
        //       <meshBasicMaterial color="#ffffff" />
        //     </mesh>
        //   );
        // }

        // // ---- Scene root
        // export default function RyanBackdrop() {
        //   const [splashActive, setSplashActive] = useState(false);
        //   const [treeProgress, setTreeProgress] = useState(0);
        //   const [sequenceStarted, setSequenceStarted] = useState(false);

        //   // sequence driver: when splashActive becomes true, start tree growth after a short delay
        //   React.useEffect(() => {
        //     if (!splashActive) return;
        //     setSequenceStarted(true);
        //     let t0 = performance.now();
        //     let raf = 0;
        //     const tick = (now: number) => {
        //       const elapsed = (now - t0) / 1000; // seconds
        //       // grow over ~3.5s
        //       const p = Math.min(1, Math.max(0, (elapsed - 0.25) / 3.5));
        //       setTreeProgress(p);
        //       if (p < 1) raf = requestAnimationFrame(tick);
        //     };
        //     raf = requestAnimationFrame(tick);
        //     return () => cancelAnimationFrame(raf);
        //   }, [splashActive]);

        //   // cinematic camera movement using useFrame hook inside a small component
        //   function CameraRig() {
        //     const ref = useRef<Mesh | null>(null);
        //     useFrame(({ clock, camera }) => {
        //       const t = clock.elapsedTime;
        //       // slow dolly-in as tree grows
        //       const dolly = 6 - treeProgress * 2.5; // from 6 -> 3.5
        //       camera.position.lerp(new Vector3(0, 1.2 + treeProgress * 0.4, dolly), 0.05);
        //       camera.lookAt(0, 0.6, 0);
        //     });
        //     return null;
        //   }

        //   return (
        //     <Canvas
        //       camera={{ position: [0, 1.4, 6], fov: 45 }}
        //       style={{ width: "100%", height: "100vh", background: "#020103" }}
        //     >
        //       <ambientLight intensity={0.12} />
        //       <directionalLight position={[5, 8, 5]} intensity={0.6} />

        //       <GroundLine />

        //       {/* Drop which triggers impact */}
        //       {!sequenceStarted && <Drop onImpact={() => setSplashActive(true)} />}

        //       {/* Splash ring (active when splashActive true) */}
        //       <Splash active={splashActive} />

        //       {/* Tree grows according to treeProgress */}
        //       <Tree progress={treeProgress} />

        //       {/* subtle particles/embers around tree that glow once formed */}
        //       <group position={[0, 0.8, 0]}>
        //         {new Array(30).fill(0).map((_, i) => {
        //           const x = (Math.random() - 0.5) * 1.6;
        //           const z = (Math.random() - 0.5) * 1.6;
        //           const delay = Math.random() * 2;
        //           return (
        //             <mesh
        //               key={i}
        //               position={[x, -0.5 + treeProgress * 2.3 + Math.random() * 0.2, z]}
        //               scale={[0.02 + Math.random() * 0.04 * treeProgress, 0.02 + Math.random() * 0.04 * treeProgress, 0.02 + Math.random() * 0.04 * treeProgress]}
        //             >
        //               <sphereGeometry args={[1, 8, 8]} />
        //               <meshStandardMaterial
        //                 color={new Color(TREE_COLOR)}
        //                 emissive={new Color(TREE_COLOR)}
        //                 emissiveIntensity={Math.min(1, treeProgress * 2)}
        //                 metalness={0.3}
        //                 roughness={0.1}
        //               />
        //             </mesh>
        //           );
        //         })}
        //       </group>

        //       <CameraRig />

        //       {/* Postprocessing for the neon bloom and vignette */}
        //       <EffectComposer>
        //         <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={1.6} />
        //         <Vignette eskil={false} offset={0.35} darkness={0.6} />
        //       </EffectComposer>
        //     </Canvas>
        //   );
        // }
