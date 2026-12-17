"use client";

import { useMemo } from "react";
import * as THREE from "three";

/** Height of the section in the scan's own units: perpendicular to the tooth's long axis, through the crown. */
export const CUT_Y = 0.66;
/** Radius of the scan's cross-section at CUT_Y, measured from the mesh (0.618 min, 0.62 max). */
export const CUT_R = 0.631;

function lathe(profile: [number, number][], segments = 96) {
  const g = new THREE.LatheGeometry(
    profile.map(([r, y]) => new THREE.Vector2(r, y)),
    segments,
  );
  g.computeVertexNormals();
  return g;
}

/** Darkening where two surfaces meet, so the enamel and the cut face do not join on a bare line. */
function seam(inner: number, outer: number, strength: number) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d")!;
  const k = inner / outer;
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, "rgba(34,25,18,0)");
  g.addColorStop(Math.max(0, k * 0.9), "rgba(34,25,18,0)");
  g.addColorStop(k + (1 - k) * 0.3, `rgba(34,25,18,${strength})`);
  g.addColorStop(1, "rgba(34,25,18,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/**
 * The section, modelled rather than clipped: enamel ring, dentine ring inset and darker,
 * and the pulp as a chamber set back behind the opening. Bevels on every inner edge so the
 * rings catch light instead of ending in a hard line.
 */
export default function ToothSection() {
  const enamelGeo = useMemo(
    () =>
      lathe([
        [CUT_R, CUT_Y - 0.26],
        [CUT_R, CUT_Y - 0.006],
        [CUT_R - 0.015, CUT_Y],
        [0.516, CUT_Y],
        [0.497, CUT_Y - 0.018],
        [0.497, CUT_Y - 0.26],
      ]),
    [],
  );

  const dentineGeo = useMemo(
    () =>
      lathe([
        [0.495, CUT_Y - 0.22],
        [0.495, CUT_Y - 0.02],
        [0.479, CUT_Y - 0.007],
        [0.236, CUT_Y - 0.007],
        [0.214, CUT_Y - 0.03],
        [0.214, CUT_Y - 0.22],
      ]),
    [],
  );

  const pulpGeo = useMemo(
    () =>
      lathe(
        [
          [0.214, CUT_Y - 0.03],
          [0.206, CUT_Y - 0.12],
          [0.183, CUT_Y - 0.21],
          [0.128, CUT_Y - 0.28],
          [0.055, CUT_Y - 0.315],
          [0, CUT_Y - 0.32],
        ],
        72,
      ),
    [],
  );

  const seamA = useMemo(() => seam(0.5, 0.606, 0.5), []);
  const seamB = useMemo(() => seam(0.216, 0.264, 0.42), []);

  const enamelMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#fffdf8"),
        roughness: 0.22,
        metalness: 0,
        clearcoat: 0.9,
        clearcoatRoughness: 0.07,
        envMapIntensity: 1.3,
        sheen: 0.3,
        sheenColor: new THREE.Color("#fff2e2"),
        side: THREE.DoubleSide,
      }),
    [],
  );

  const dentineMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#e8cda0"),
        roughness: 0.7,
        metalness: 0,
        clearcoat: 0.14,
        clearcoatRoughness: 0.55,
        envMapIntensity: 0.7,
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
      <mesh geometry={enamelGeo} material={enamelMat} />
      <mesh geometry={dentineGeo} material={dentineMat} />
      <mesh geometry={pulpGeo} material={pulpMat} />
      <mesh position={[0, CUT_Y + 0.0024, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={3}>
        <ringGeometry args={[0.5, 0.604, 96]} />
        <meshBasicMaterial map={seamA} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, CUT_Y + 0.0018, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={3}>
        <ringGeometry args={[0.216, 0.264, 72]} />
        <meshBasicMaterial map={seamB} transparent depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}
