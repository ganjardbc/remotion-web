import React from "react";
import type { GestureKey } from "../../assets/characters/shared/gestures";

// Tipe bersama, skala ruang CSS -> 3D, dan aksesori headphone studio untuk karakter block Three.js.

// Tinggi asli tiap karakter (U) di berkas block CSS: tinggi kotak = jumlah U ini.
export const NATIVE_HEIGHT = { ganjar: 34, robot: 23, claudecode: 17 } as const;

export type ActorPose = {
  readonly t: number;
  readonly frame: number;
  readonly fps: number;
  readonly expression: string;
  readonly gestures: readonly GestureKey[];
  readonly talking: boolean;
  readonly yaw: number;
  readonly headphones?: boolean;
};

// Cermin sumbu y: ruang CSS (y ke bawah) menjadi y ke atas. Dibungkus di setiap karakter.
export const Mirror: React.FC<{ readonly scale: number; readonly children: React.ReactNode }> = ({ scale, children }) => (
  <group scale={[scale, -scale, scale]}>{children}</group>
);

// Headphone studio di ruang CSS (y ke bawah): band atas + dua bantalan telinga di kiri-kanan kepala/badan.
export const Headphones3D: React.FC<{ readonly w: number; readonly topY: number; readonly earY: number; readonly earSize?: number; readonly z?: number }> = ({
  w,
  topY,
  earY,
  earSize = 3.2,
  z = 0,
}) => {
  const half = w / 2;
  const bandH = 0.7;
  const armH = earY - topY;
  return (
    <group position={[0, 0, z]}>
      {/* Band atas kepala */}
      <mesh position={[0, topY - bandH / 2, 0]} castShadow>
        <boxGeometry args={[w + 1.4, bandH, 1.5]} />
        <meshStandardMaterial color="#1f2433" roughness={0.6} />
      </mesh>
      <mesh position={[0, topY - 0.1, 0]}>
        <boxGeometry args={[w * 0.65, 0.3, 1.2]} />
        <meshStandardMaterial color="#353d54" roughness={0.8} />
      </mesh>
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          {/* Tangkai samping */}
          <mesh position={[side * (half + 0.45), topY + armH / 2, 0]} castShadow>
            <boxGeometry args={[0.5, armH, 1.1]} />
            <meshStandardMaterial color="#2a3145" roughness={0.5} />
          </mesh>
          {/* Bantalan lembut */}
          <mesh position={[side * (half + 0.25), earY, 0]} castShadow>
            <boxGeometry args={[0.55, earSize, earSize]} />
            <meshStandardMaterial color="#141720" roughness={0.95} />
          </mesh>
          {/* Cangkang luar + aksen oranye studio */}
          <mesh position={[side * (half + 0.75), earY, 0]} castShadow>
            <boxGeometry args={[0.65, earSize * 0.86, earSize * 0.86]} />
            <meshStandardMaterial color="#252b3d" roughness={0.45} />
          </mesh>
          <mesh position={[side * (half + 1.1), earY, 0]}>
            <boxGeometry args={[0.12, earSize * 0.44, earSize * 0.44]} />
            <meshStandardMaterial color="#ff6b3d" emissive="#ff6b3d" emissiveIntensity={0.45} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
