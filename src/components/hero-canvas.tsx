"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { heroPointer } from "@/lib/hero-scroll";

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Studio reflection without a PMREM pass: one small gradient, mapped as an environment. */
function Studio() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    // one studio environment, generated once: this is what makes the ceramic read as ceramic
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 1.15;
    pmrem.dispose();
    return () => {
      scene.environment = null;
      env.dispose();
    };
  }, [gl, scene]);
  return null;
}

/** Cream stage plane, matching the page exactly, so the form has something to sit on. */
function useDark() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const read = () => setDark(document.documentElement.dataset.theme === "dark");
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return dark;
}

function Stage({ tint }: { tint: string }) {
  const { size, camera } = useThree();
  const dark = useDark();
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const ctx = c.getContext("2d")!;
    const base = dark ? "#061423" : tint;
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 256, 256);
    const g = ctx.createRadialGradient(128, 112, 6, 128, 112, 125);
    g.addColorStop(0, dark ? "#0d2337" : "#f4ebdd");
    g.addColorStop(0.4, dark ? "#081a29" : "#f8f2e9");
    g.addColorStop(0.72, base);
    g.addColorStop(1, base);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [tint, dark]);
  const plane = useMemo(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const dist = Math.abs(cam.position.z) + 2.6;
    const h = 2 * Math.tan((cam.fov * Math.PI) / 360) * dist;
    return { w: h * (size.width / size.height) + 0.4, h: h + 0.4 };
  }, [camera, size.width, size.height]);
  // In dark the page itself is the backdrop; a painted plane reads as a panel with seams.
  if (dark) return null;
  return (
    <mesh position={[0, 0, -2.6]} scale={[plane.w, plane.h, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}

/** A soft shadow under the form, baked once into a texture instead of a shadow map. */
function ContactShadow() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 63);
    g.addColorStop(0, "rgba(28,38,52,0.22)");
    g.addColorStop(0.3, "rgba(28,38,52,0.15)");
    g.addColorStop(0.62, "rgba(28,38,52,0.05)");
    g.addColorStop(1, "rgba(28,38,52,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  return (
    <mesh position={[0, -1.0, -0.6]} scale={[1.55, 0.36, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

/** The scan, still: a slow turn and a float, nothing driven by scroll. */
function Enamel({
  side,
  plain,
  stacked,
  onReady,
  onModel,
}: {
  side: 1 | -1;
  plain?: boolean;
  stacked?: boolean;
  onReady?: () => void;
  onModel?: () => void;
}) {
  const group = useRef<THREE.Group>(null);
  const form = useRef<THREE.Group>(null);

  const [model, setModel] = useState<THREE.Object3D | null>(null);
  const ready = useRef(false);
  const drawn = useRef(0);

  useEffect(() => {
    let alive = true;
    new GLTFLoader().load("/media/tooth.glb", (gltf) => {
      if (!alive) return;
      const root = gltf.scene;
      const box = new THREE.Box3().setFromObject(root);
      const size3 = new THREE.Vector3();
      const centre = new THREE.Vector3();
      box.getSize(size3);
      box.getCenter(centre);
      root.position.sub(centre);
      root.scale.setScalar(1.62 / Math.max(size3.x, size3.y, size3.z));
      root.rotation.set(0.62, 0.3, 0.08);
      root.position.y -= 0.04;
      root.position.x += 0.14;
      root.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        const src = mesh.material as THREE.MeshStandardMaterial;
        // Keep the scan's own normal map: that is where the grooves and cusp ridges live.
        // The sectioned-pulp base colour it ships with is replaced by the enamel tone.
        const enamel = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(plain ? "#fffaf3" : "#fff5e4"),
          normalMap: src?.normalMap ?? null,
          normalScale: new THREE.Vector2(2.2, 2.2),
          roughness: 0.34,
          side: THREE.DoubleSide,
          metalness: 0,
          clearcoat: 0.9,
          clearcoatRoughness: 0.12,
          envMapIntensity: 1.25,
          sheen: 0.35,
          sheenColor: new THREE.Color("#fff1e0"),
        });
        mesh.geometry.computeVertexNormals();
        mesh.geometry.attributes.normal.needsUpdate = true;
        mesh.material = enamel;
        if (src?.map) src.map.dispose();
      });
      setModel(root);
      onModel?.();
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plain]);

  const { size } = useThree();
  const compact = stacked;
  const baseScale = compact ? 1.0 : 1.02;
  // stacked: the tooth keeps the portrait company at any band width, instead of drifting into dead space
  const aspect = size.width / Math.max(1, size.height);
  const stackX = size.width < 520 ? 0.5 : 0.5 + 0.62 * (aspect - 1.1);
  const baseX = compact ? -side * stackX : side * 0.42;

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.getElapsedTime();
    const px = heroPointer.x;
    const py = heroPointer.y;

    const idle = reduced() ? 0 : 1;
    // idle: a slow turn plus a float, big enough to read under a thumb
    g.rotation.y = Math.PI + 0.34 + Math.sin(t * 0.4) * 0.46 * idle + px * 0.34;
    g.rotation.x = THREE.MathUtils.lerp(
      g.rotation.x,
      -0.2 - py * 0.16 + Math.sin(t * 0.31) * 0.05 * idle,
      0.06,
    );
    g.position.x = THREE.MathUtils.lerp(g.position.x, baseX + px * 0.2, 0.05);
    g.position.y = THREE.MathUtils.lerp(
      g.position.y,
      (compact ? -0.2 : 0.02) - py * 0.09 + Math.sin(t * 0.85) * 0.07 * idle,
      0.06,
    );
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, baseScale, 0.08));

    if (form.current && !reduced()) form.current.rotation.z = 0.16 + Math.sin(t * 0.34) * 0.05;

    // a real frame with the tooth in it: only then may the still be swapped out
    if (model && !ready.current) {
      drawn.current += 1;
      if (drawn.current > 1) {
        ready.current = true;
        onReady?.();
      }
    }
  });

  return (
    <group ref={group} position={[baseX, 0.02, 0]} scale={baseScale}>
      <group ref={form} rotation={[0, 0, 0.16]} scale={[1, 1, 0.74]}>
        {model ? <primitive object={model} /> : null}
      </group>
    </group>
  );
}

export default function HeroCanvas({
  tint = "#faf7f2",
  side = 1,
  transparent = false,
  stacked = false,
  active = true,
  dpr = 1.5,
  onReady,
  onModel,
}: {
  tint?: string;
  side?: 1 | -1;
  transparent?: boolean;
  stacked?: boolean;
  active?: boolean;
  dpr?: number;
  onReady?: () => void;
  onModel?: () => void;
}) {
  return (
    <Canvas
      dpr={[1, dpr]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 6.6], fov: 34 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance", stencil: false, depth: true, preserveDrawingBuffer: true }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 0.96;
      }}
      style={{ width: "100%", height: "100%" }}
    >
      <Studio />
      {transparent ? null : <Stage tint={tint} />}
      <ambientLight intensity={transparent ? 0.28 : 0.34} />
      <directionalLight position={[3.4, 4.4, 4]} intensity={transparent ? 1.9 : 2.35} color="#fff8ef" />
      <directionalLight position={[-4, 1, 2]} intensity={transparent ? 0.9 : 0.62} color="#bcd6ef" />
      {/* rim: on desktop it does the silhouette work, tracing the cervical line and the roots */}
      <directionalLight
        position={transparent ? [-2.8, 2.4, -3.6] : [-3.2, 1.6, -4.2]}
        intensity={transparent ? 2.6 : 6.4}
        color={transparent ? "#eef6ff" : "#fff1dd"}
      />
      {transparent ? null : <directionalLight position={[2.4, -1.2, 2.6]} intensity={0.7} color="#ffe9cf" />}
      <pointLight position={[-1.6, -1.9, 2.2]} intensity={9} color="#ffa95e" />
      <pointLight position={[1.9, 1.4, -1.6]} intensity={5} color="#ffd9b0" />
      {transparent ? null : <ContactShadow />}
      <Enamel side={side} plain={transparent} stacked={stacked} onReady={onReady} onModel={onModel} />
    </Canvas>
  );
}
