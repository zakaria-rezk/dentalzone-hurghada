"use client";

import { useMemo } from "react";
import * as THREE from "three";

/** The section sits below the cervical line, in the root body, so the crown above it stays whole. */
export const CUT_Y = -0.16;
/** Radius of the scan's cross-section at CUT_Y, measured from the mesh. */
export const CUT_R = 0.444;

function lathe(profile: [number, number][], segments = 96) {
  const g = new THREE.LatheGeometry(
    profile.map(([r, y]) => new THREE.Vector2(r, y)),
    segments,
  );
  g.computeVertexNormals();
  return g;
}

/** Darkening where two surfaces meet, so they do not join on a bare line. */
function seam(inner: number, outer: number, strength: number) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d")!;
  const k = inner / outer;
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, "rgba(34,25,18,0)");
  g.addColorStop(Math.max(0, k * 0.9), "rgba(34,25,18,0)");
  g.addColorStop(k + (1 - k) * 0.16, `rgba(34,25,18,${strength})`);
  g.addColorStop(1, "rgba(34,25,18,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/**
 * The section, modelled rather than clipped: the dentine wall as a ring, the root canal
 * opening inside it, and the canal itself leading up into the pulp. Everything sits above
 * the cut face, inside the tooth, so the face is what you see and the chamber is behind it.
 */
export default function ToothSection({ cut }: { cut: number }) {
  const CUT_Y = cut;

  const wallGeo = useMemo(
    () =>
      lathe([
        [CUT_R - 0.13, CUT_Y + 0.22],
        [CUT_R - 0.03, CUT_Y + 0.02],
        [CUT_R - 0.012, CUT_Y],
        [0.36, CUT_Y],
        [0.346, CUT_Y + 0.02],
        [0.346, CUT_Y + 0.34],
      ]),
    [CUT_Y],
  );

  const canalRingGeo = useMemo(
    () =>
      lathe(
        [
          [0.348, CUT_Y + 0.28],
          [0.348, CUT_Y + 0.021],
          [0.332, CUT_Y + 0.006],
          [0.136, CUT_Y + 0.006],
          [0.122, CUT_Y + 0.026],
          [0.122, CUT_Y + 0.28],
        ],
        72,
      ),
    [CUT_Y],
  );

  const canalGeo = useMemo(
    () =>
      lathe(
        [
          [0.122, CUT_Y + 0.024],
          [0.116, CUT_Y + 0.12],
          [0.092, CUT_Y + 0.24],
          [0.086, CUT_Y + 0.36],
          [0.075, CUT_Y + 0.46],
          [0.05, CUT_Y + 0.54],
          [0, CUT_Y + 0.56],
        ],
        64,
      ),
    [CUT_Y],
  );

  const seamA = useMemo(() => seam(0.362, CUT_R, 0.26), []);
  const seamB = useMemo(() => seam(0.124, 0.348, 0.3), []);

  const wallMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#e0c394"),
        roughness: 0.62,
        metalness: 0,
        clearcoat: 0.2,
        clearcoatRoughness: 0.5,
        envMapIntensity: 0.8,
        side: THREE.DoubleSide,
      }),
    [],
  );

  const ringMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#cfae7e"),
        roughness: 0.72,
        metalness: 0,
        clearcoat: 0.12,
        clearcoatRoughness: 0.6,
        envMapIntensity: 0.65,
        side: THREE.DoubleSide,
      }),
    [],
  );

  const pulpMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#6d2417"),
        roughness: 1,
        metalness: 0,
        emissive: new THREE.Color("#2a0d08"),
        emissiveIntensity: 0.25,
        side: THREE.DoubleSide,
      }),
    [],
  );

  return (
    <group>
      <mesh geometry={wallGeo} material={wallMat} />
      <mesh position={[0, CUT_Y - 0.007, 0]}>
        <cylinderGeometry args={[CUT_R + 0.001, CUT_R + 0.001, 0.014, 96, 1, true]} />
        <meshPhysicalMaterial
          color="#fffaf2"
          roughness={0.34}
          metalness={0}
          clearcoat={0.25}
          clearcoatRoughness={0.4}
          envMapIntensity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={canalRingGeo} material={ringMat} />
      <mesh geometry={canalGeo} material={pulpMat} />
      <mesh position={[0, CUT_Y - 0.0022, 0]} rotation={[Math.PI / 2, 0, 0]} renderOrder={3}>
        <ringGeometry args={[0.362, CUT_R - 0.01, 96]} />
        <meshBasicMaterial map={seamA} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, CUT_Y - 0.0016, 0]} rotation={[Math.PI / 2, 0, 0]} renderOrder={3}>
        <ringGeometry args={[0.124, 0.346, 72]} />
        <meshBasicMaterial map={seamB} transparent depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}
