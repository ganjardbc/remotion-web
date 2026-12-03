import React, { useMemo } from "react";
import * as THREE from "three";
import { useHtmlTexture } from "../kit";

// Konstanta tata letak dan primitif bersama untuk dunia 3D (satuan U, 1 U = tinggi Ganjar / 34).
// Sumbu: x kanan, y atas, z ke arah kamera. Diturunkan dari diorama 2D (src/block-reels/World.tsx).

export const PX = 1 / 23.5;
export const wx = (px: number): number => (px - 500) * PX;
export const wy = (py: number): number => (1442 - py) * PX;

// Tinggi permukaan meja dan tepi-tepinya.
export const DESK_H = 10.8;
export const DESK_Z = { back: -4, front: 16 } as const;
export const BEHIND_Z = -8.5;
export const DESK_ACTOR_Z = 7;

// Meja guru di latar kelas.
export const STOOL3 = { x: wx(245), z: -2, top: 14.8, w: 17.9, d: 6.5 } as const;
export const CLASS_STUDENT_Z = 1;

export const rnd = (i: number): number => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

export const Box: React.FC<{
  readonly size: readonly [number, number, number];
  readonly pos: readonly [number, number, number];
  readonly color: string;
  readonly rot?: readonly [number, number, number];
  readonly emissive?: string;
  readonly emissiveIntensity?: number;
  readonly cast?: boolean;
  readonly receive?: boolean;
  readonly roughness?: number;
}> = ({ size, pos, color, rot = [0, 0, 0], emissive, emissiveIntensity = 1, cast = true, receive = true, roughness = 0.85 }) => (
  <mesh position={[pos[0], pos[1], pos[2]]} rotation={[rot[0], rot[1], rot[2]]} castShadow={cast} receiveShadow={receive}>
    <boxGeometry args={[size[0], size[1], size[2]]} />
    <meshStandardMaterial color={color} roughness={roughness} metalness={0} emissive={emissive ?? "#000000"} emissiveIntensity={emissive ? emissiveIntensity : 0} />
  </mesh>
);

// Seni 2D (1080x1920, satuan px) menjadi bidang di kedalaman `z`. `horizonY` = tinggi dunia garis y = 1190 px pada seni.
export const Backdrop: React.FC<{
  readonly name: string;
  readonly art: React.ReactNode;
  readonly z: number;
  readonly horizonY: number;
  readonly transparent?: boolean;
}> = ({ name, art, z, horizonY, transparent }) => {
  const tex = useHtmlTexture(name, art, 1080, 1920);
  if (!tex) return null;
  const w = 1080 * PX;
  const h = 1920 * PX;
  return (
    <mesh position={[(540 - 500) * PX, horizonY - (960 - 1190) * PX, z]}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} transparent={transparent} depthWrite={!transparent} toneMapped={false} />
    </mesh>
  );
};

export const useCanvasTexture = (draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void, w: number, h: number, key: string): THREE.CanvasTexture =>
  useMemo(() => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    if (ctx) draw(ctx, w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, w, h]);
