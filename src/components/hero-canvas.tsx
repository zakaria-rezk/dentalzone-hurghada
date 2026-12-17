"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { heroScroll } from "@/lib/hero-scroll";
import ToothSection, { CUT_Y } from "./tooth-section";

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Studio lighting baked into a PMREM environment so the ceramic has something to reflect. */
function Studio() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  useEffect(() => {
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
function Stage({ tint }: { tint: string }) {
  const { size, camera } = useThree();
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, 512, 512);
    const g = ctx.createRadialGradient(256, 226, 10, 256, 226, 250);
    g.addColorStop(0, "#f4ebdd");
    g.addColorStop(0.4, "#f8f2e9");
    g.addColorStop(0.72, tint);
    g.addColorStop(1, tint);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [tint]);
  const plane = useMemo(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const dist = Math.abs(cam.position.z) + 2.6;
    const h = 2 * Math.tan((cam.fov * Math.PI) / 360) * dist;
    return { w: h * (size.width / size.height) + 0.4, h: h + 0.4 };
  }, [camera, size.width, size.height]);
  return (
    <mesh position={[0, 0, -2.6]} scale={[plane.w, plane.h, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}

/** On phones the doctor's photograph lives inside the scene, behind the form, fading into the cream. */
function PhotoStage({ src, side, tint }: { src: string; side: 1 | -1; tint: string }) {
  const { size, camera } = useThree();
  const [tex, setTex] = useState<THREE.Texture | null>(null);

  const frame = useMemo(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const dist = Math.abs(cam.position.z) + 2.6;
    const h = 2 * Math.tan((cam.fov * Math.PI) / 360) * dist;
    return { w: h * (size.width / size.height) + 0.4, h: h + 0.4 };
  }, [camera, size.width, size.height]);

  useEffect(() => {
    let alive = true;
    new THREE.TextureLoader().load(src, (t) => {
      if (!alive) return;
      t.colorSpace = THREE.SRGBColorSpace;
      t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
      setTex(t);
    });
    return () => {
      alive = false;
    };
  }, [src]);

  const plane = { x: side * frame.w * 0.35, w: frame.w * 0.66, h: frame.h * 1.02 };
  const innerX = side * frame.w * 0.02;

  useEffect(() => {
    if (!tex) return;
    const img = tex.image as { width: number; height: number };
    const planeAspect = plane.w / plane.h;
    const texAspect = img.width / img.height;
    if (texAspect > planeAspect) {
      const r = planeAspect / texAspect;
      tex.repeat.set(r, 1);
      tex.offset.set((1 - r) * 0.5, 0);
    } else {
      const r = texAspect / planeAspect;
      tex.repeat.set(1, r);
      tex.offset.set(0, 1 - r);
    }
    tex.needsUpdate = true;
  }, [tex, plane.w, plane.h]);

  const fade = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 4;
    const ctx = c.getContext("2d")!;
    const g = ctx.createLinearGradient(side === -1 ? 0 : 256, 0, side === -1 ? 256 : 0, 0);
    g.addColorStop(0, "rgba(250,247,242,0)");
    g.addColorStop(0.55, "rgba(250,247,242,0.75)");
    g.addColorStop(1, tint);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 4);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [side, tint]);

  return (
    <>
      <Stage tint={tint} />
      <mesh position={[plane.x, 0, -2.05]} scale={[plane.w, plane.h, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={tex ?? undefined} toneMapped={false} />
      </mesh>
      <mesh position={[innerX, 0, -1.95]} scale={[frame.w * 0.22, frame.h, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={fade} transparent toneMapped={false} depthWrite={false} />
      </mesh>
    </>
  );
}

/** A soft dark halo behind the form: without it the white crown dissolves into the cream page. */
function Backdrop() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(256, 256, 20, 256, 256, 250);
    g.addColorStop(0, "rgba(32,42,58,0.07)");
    g.addColorStop(0.5, "rgba(32,42,58,0.045)");
    g.addColorStop(1, "rgba(32,42,58,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  return (
    <mesh position={[0, 0.1, -1.6]} scale={[2.5, 2.5, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function ContactShadow() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 126);
    g.addColorStop(0, "rgba(28,38,52,0.22)");
    g.addColorStop(0.3, "rgba(28,38,52,0.15)");
    g.addColorStop(0.62, "rgba(28,38,52,0.05)");
    g.addColorStop(1, "rgba(28,38,52,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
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

/** The section is already there; the camera only moves in to it and back out. */
function CameraRig({ focus, crown }: { focus: React.MutableRefObject<THREE.Vector3>; crown: React.MutableRefObject<THREE.Vector3> }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const compact = useThree((s) => s.size.width < 768);
  const aim = useRef(new THREE.Vector3());
  const pos = useRef(new THREE.Vector3(0, 0, 6.6));

  useFrame(() => {
    const p = heroScroll.p;
    const k = THREE.MathUtils.smoothstep(p, 0.16, 0.5);
    const back = THREE.MathUtils.smoothstep(p, 0.82, 0.97);
    const near = compact ? 3.9 : 3.55;
    const d = THREE.MathUtils.lerp(THREE.MathUtils.lerp(6.6, near, k), 6.6, back);
    const f = compact ? crown.current : focus.current;
    if (compact) {
      const m = Math.min(1, heroScroll.p * 1.6);
      aim.current.set(f.x * m, THREE.MathUtils.lerp(0.12, f.y, m), f.z * m);
      pos.current.set(f.x * m, THREE.MathUtils.lerp(0.04, f.y, m), d);
    } else {
      aim.current.set(f.x * 0.6, f.y * 0.5, f.z);
      pos.current.set(f.x * 0.55, f.y * 0.42, d);
    }
    camera.position.lerp(pos.current, 0.12);
    camera.lookAt(aim.current);
  });

  return null;
}

function Enamel({ side, plain, focus, crown }: { side: 1 | -1; plain?: boolean; focus: React.MutableRefObject<THREE.Vector3>; crown: React.MutableRefObject<THREE.Vector3> }) {
  const group = useRef<THREE.Group>(null);
  const form = useRef<THREE.Group>(null);

  const geometry = useMemo(() => {
    const profile: [number, number][] = [
      [0.0, -0.9],
      [0.15, -0.88],
      [0.3, -0.8],
      [0.43, -0.66],
      [0.53, -0.48],
      [0.6, -0.28],
      [0.645, -0.06],
      [0.672, 0.16],
      [0.678, 0.34],
      [0.662, 0.5],
      [0.62, 0.63],
      [0.55, 0.74],
      [0.45, 0.82],
      [0.31, 0.875],
      [0.15, 0.9],
      [0.0, 0.908],
    ];
    const pts = profile.map(([x, y]) => new THREE.Vector2(x, y));
    const g = new THREE.LatheGeometry(pts, 180);
    g.computeVertexNormals();
    return g;
  }, []);

  /** Warm dentine core, seen through the enamel so the form has depth instead of reading as one solid shell. */
  const core = useMemo(() => {
    const pts = [
      [0.0, -0.84],
      [0.13, -0.82],
      [0.26, -0.74],
      [0.38, -0.6],
      [0.47, -0.43],
      [0.53, -0.24],
      [0.57, -0.04],
      [0.59, 0.16],
      [0.585, 0.33],
      [0.555, 0.48],
      [0.5, 0.6],
      [0.4, 0.7],
      [0.26, 0.77],
      [0.0, 0.8],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    const g = new THREE.LatheGeometry(pts, 120);
    g.computeVertexNormals();
    return g;
  }, []);

  /** Fine vertical striations: enamel is never a perfectly smooth surface. */
  const striae = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const h = 12 + Math.random() * 46;
      const v = 96 + Math.random() * 84;
      ctx.strokeStyle = `rgba(${v},${v},${v},${0.16 + Math.random() * 0.2})`;
      ctx.lineWidth = 0.6 + Math.random() * 1.1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (Math.random() - 0.5) * 2, y + h);
      ctx.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(6, 2);
    return t;
  }, []);

  /** The section is cut once, perpendicular to the scan's long axis, and never moves. */
  const [cut, setCut] = useState(CUT_Y);
  const localPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), -cut), [cut]);
  const clipPlane = useMemo(() => new THREE.Plane(), []);

  const ceramic = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#ffffff"),
        roughness: 0.075,
        metalness: 0,
        transmission: plain ? 0.03 : 0.62,
        thickness: plain ? 0.1 : 1.35,
        ior: 1.52,
        attenuationColor: new THREE.Color("#ffe3c4"),
        attenuationDistance: 1.3,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
        iridescence: 0.32,
        iridescenceIOR: 1.3,
        iridescenceThicknessRange: [200, 560],
        specularIntensity: 1,
        sheen: 0.35,
        sheenColor: new THREE.Color("#fff3e4"),
        envMapIntensity: 2.0,
        bumpMap: striae,
        bumpScale: plain ? 0.02 : 0.014,
      }),
    [plain, striae],
  );

  const dentine = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#f3dcbb"),
        roughness: 0.55,
        metalness: 0,
        transmission: 0.12,
        thickness: 0.6,
        clearcoat: 0.35,
        clearcoatRoughness: 0.4,
        envMapIntensity: 0.9,
      }),
    [],
  );

  const cusps = useMemo(
    () =>
      [
        [0.25, 0.845, 0.19],
        [-0.25, 0.845, 0.19],
        [0.25, 0.845, -0.19],
        [-0.25, 0.845, -0.19],
      ] as [number, number, number][],
    [],
  );

  /** A sculpted molar, authored elsewhere and loaded as a real mesh. Falls back to the lathe form until it arrives. */
  const [model, setModel] = useState<THREE.Object3D | null>(null);
  const [xform, setXform] = useState<{ s: number; p: [number, number, number] } | null>(null);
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
      root.rotation.set(0, 0, 0);
      const s3 = 1.62 / Math.max(size3.x, size3.y, size3.z);
      setXform({ s: s3, p: [-centre.x * s3, -centre.y * s3 - 0.04, -centre.z * s3] });
      root.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        const src = mesh.material as THREE.MeshStandardMaterial;
        if (!src) {
          mesh.material = ceramic;
          return;
        }
        // Keep the scan's own colour, normal and roughness maps: that is where the grooves and cusp ridges live.
        // The scan ships a sectioned-pulp base colour; keep the enamel tone and take the surface relief instead.
        const enamel = new THREE.MeshPhysicalMaterial({
          clippingPlanes: [clipPlane],
          clipShadows: true,
          color: new THREE.Color(plain ? "#fdf6ea" : "#f7eedd"),
          normalMap: src.normalMap ?? null,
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
      });
      setModel(root);
    });
    return () => {
      alive = false;
    };
  }, [ceramic, clipPlane]);

  useEffect(() => {
    ceramic.clippingPlanes = [clipPlane];
    ceramic.clipShadows = true;
  }, [ceramic, clipPlane]);

  const { size } = useThree();
  const UP = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const aim = useMemo(() => new THREE.Vector3(), []);
  const tmpQ = useMemo(() => new THREE.Quaternion(), []);
  const compact = size.width < 520;
  const baseScale = compact ? 1.12 : 1.02;
  const baseX = compact ? -side * 1.02 : side * 0.42;

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.getElapsedTime();
    const p = heroScroll.p;
    const px = heroScroll.pointerX;
    const py = heroScroll.pointerY;

    const idle = reduced() ? 0 : 1;
    if (model) {
      clipPlane.copy(localPlane).applyMatrix4(model.matrixWorld);
      focus.current.set(0, cut, 0).applyMatrix4(model.matrixWorld);
    }
    // the tooth's own axis (local +y) turns to meet the viewer as the flight comes in
    const k = THREE.MathUtils.smoothstep(p, 0.08, 0.48);
    const sway = Math.sin(t * 0.34) * 0.1 * idle;
    aim
      .set(
        THREE.MathUtils.lerp(0.34 + px * 0.1 + sway, 0.3, k),
        THREE.MathUtils.lerp(0.86 - py * 0.08, 0.6, k),
        THREE.MathUtils.lerp(-0.38, -0.75, k),
      )
      .normalize();
    tmpQ.setFromUnitVectors(UP, aim);
    g.quaternion.slerp(tmpQ, 0.1);
    // phones: sit beside the portrait at rest, drift toward centre as the section opens and grows
    const m = Math.min(1, p * 1.6);
    const tx = compact ? THREE.MathUtils.lerp(side * 0.48, side * 0.02, m) : baseX;
    const ty = compact ? THREE.MathUtils.lerp(0.75, 0, m) : 0.02 + p * 0.34;
    g.position.x = THREE.MathUtils.lerp(g.position.x, tx + px * 0.2, 0.05);
    g.position.y = THREE.MathUtils.lerp(
      g.position.y,
      ty - py * 0.09 + Math.sin(t * 0.85) * 0.07 * idle,
      0.06,
    );
    const s = compact ? THREE.MathUtils.lerp(0.75, 1.18, m) : baseScale * (1 + p * 0.14);
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, s, 0.08));

    if (form.current && !reduced()) form.current.rotation.z = 0.16 + Math.sin(t * 0.34) * 0.05;
    crown.current.copy(g.position).addScaledVector(aim, 0.32 * g.scale.x);
  });

  return (
    <group ref={group} position={[baseX, 0.02, 0]} scale={baseScale}>
      <group ref={form} rotation={[0, 0, 0.16]} scale={[1, 1, 0.74]}>
        {model && xform ? (
          <group scale={xform.s} position={xform.p}>
            <primitive object={model} />
            <ToothSection cut={cut} />
          </group>
        ) : null}
        {!model && !plain && <mesh geometry={core} material={dentine} scale={[0.86, 0.9, 0.86]} position={[0, -0.015, 0]} />}
        {!model && <mesh geometry={geometry} material={ceramic} />}
        {!model && cusps.map((pos, i) => (
          <mesh key={i} position={pos} scale={[1, 0.5, 1]} material={ceramic}>
            <sphereGeometry args={[0.205, 24, 16]} />
          </mesh>
        ))}
      </group>
      {!model && <mesh position={[0, -0.66, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.78, 1]}>
        <torusGeometry args={[0.415, 0.019, 20, 140]} />
        <meshPhysicalMaterial color="#f6ead9" roughness={0.35} clearcoat={0.6} clearcoatRoughness={0.3} envMapIntensity={1.2} />
      </mesh>}
    </group>
  );
}

export default function HeroCanvas({
  tint = "#faf7f2",
  side = 1,
  transparent = false,
  flight = true,
}: {
  tint?: string;
  side?: 1 | -1;
  transparent?: boolean;
  flight?: boolean;
}) {
  const focusRef = useRef(new THREE.Vector3(0, 0, 0));
  const crownRef = useRef(new THREE.Vector3(0, 0, 0));
  return (
    <Canvas
      dpr={[1, 1.7]}
      frameloop="always"
      camera={{ position: [0, 0, 6.6], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.localClippingEnabled = true;
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 0.96;
        (gl as unknown as { transmissionResolutionScale?: number }).transmissionResolutionScale = 0.6;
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
      {flight ? <CameraRig focus={focusRef} crown={crownRef} /> : null}
      <Enamel side={side} plain={transparent} focus={focusRef} crown={crownRef} />
    </Canvas>
  );
}
