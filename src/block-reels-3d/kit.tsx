import React, { useEffect, useMemo, useRef, useState } from "react";
import { useThree } from "@react-three/fiber";
import { renderToStaticMarkup } from "react-dom/server";
import * as THREE from "three";
import { delayRender, continueRender } from "remotion";
import type { Faces, FaceKey } from "../assets/characters/shared/blockKit";

// Perangkat Three.js untuk Reels block 3D: padanan kubus CSS 3D (blockKit.tsx) dengan mesh sungguhan.
// Karakter digambar di "ruang CSS" (y ke bawah) di dalam grup yang dicerminkan pada sumbu y, jadi transform karakter
// (translate, rotateX/Y/Z berurutan) bisa disalin apa adanya dari berkas block CSS. Satuan model: U (1 U = 10 unit viewBox sisi).

// ---------- Matriks gaya CSS ----------

export type Op = readonly ["t", number, number, number] | readonly ["rx", number] | readonly ["ry", number] | readonly ["rz", number] | readonly ["s", number];
const RAD = Math.PI / 180;

// Urutan op = urutan di daftar transform CSS (kiri ke kanan), sama dengan perkalian matriks CSS.
export const css = (...ops: readonly Op[]): THREE.Matrix4 => {
  const m = new THREE.Matrix4();
  const tmp = new THREE.Matrix4();
  for (const op of ops) {
    if (op[0] === "t") tmp.makeTranslation(op[1], op[2], op[3]);
    else if (op[0] === "rx") tmp.makeRotationX(op[1] * RAD);
    else if (op[0] === "ry") tmp.makeRotationY(op[1] * RAD);
    else if (op[0] === "rz") tmp.makeRotationZ(op[1] * RAD);
    else tmp.makeScale(op[1], op[1], op[1]);
    m.multiply(tmp);
  }
  return m;
};
export const T = (x = 0, y = 0, z = 0): Op => ["t", x, y, z];
export const RX = (d: number): Op => ["rx", d];
export const RY = (d: number): Op => ["ry", d];
export const RZ = (d: number): Op => ["rz", d];
export const S = (k: number): Op => ["s", k];

const POS = new THREE.Vector3();
const QUAT = new THREE.Quaternion();
const SCL = new THREE.Vector3();

// Grup dengan transform dari daftar op (urutan CSS).
export const Xf: React.FC<{ readonly ops: readonly Op[]; readonly children?: React.ReactNode }> = ({ ops, children }) => {
  const { p, q, s } = decompose(css(...ops));
  return (
    <group position={p} quaternion={q} scale={s}>
      {children}
    </group>
  );
};

const decompose = (m: THREE.Matrix4): { p: [number, number, number]; q: [number, number, number, number]; s: [number, number, number] } => {
  m.decompose(POS, QUAT, SCL);
  return { p: [POS.x, POS.y, POS.z], q: [QUAT.x, QUAT.y, QUAT.z, QUAT.w], s: [SCL.x, SCL.y, SCL.z] };
};

// ---------- Tekstur dari SVG / HTML ----------

const TEX_PX = 8; // piksel tekstur per unit viewBox
const cache = new Map<string, THREE.Texture>();
const loading = new Map<string, Promise<THREE.Texture>>();

const toTexture = (canvas: HTMLCanvasElement): THREE.Texture => {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.needsUpdate = true;
  return tex;
};

const rasterize = (svg: string, pw: number, ph: number): Promise<THREE.Texture> =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = pw;
      c.height = ph;
      const ctx = c.getContext("2d");
      if (!ctx) {
        reject(new Error("canvas 2d tidak tersedia"));
        return;
      }
      ctx.drawImage(img, 0, 0, pw, ph);
      resolve(toTexture(c));
    };
    img.onerror = () => reject(new Error("gagal memuat SVG untuk tekstur"));
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  });

const load = (key: string, make: () => Promise<THREE.Texture>): Promise<THREE.Texture> => {
  let p = loading.get(key);
  if (!p) {
    p = make().then((t) => {
      cache.set(key, t);
      return t;
    });
    loading.set(key, p);
  }
  return p;
};

// Hook tekstur asinkron: selama belum siap, render ditahan (delayRender) dan tekstur sebelumnya dipakai supaya tidak berkedip.
// Setelah siap, canvas Three.js dirender ulang (`advance`) sebelum penahanan dilepas.
const useAsyncTexture = (key: string, make: () => Promise<THREE.Texture>): THREE.Texture | null => {
  const advance = useThree((s) => s.advance);
  const [, setTick] = useState(0);
  const last = useRef<THREE.Texture | null>(null);
  const hold = useRef<number | null>(null);
  const hit = cache.get(key) ?? null;
  if (hit) last.current = hit;
  if (!hit && hold.current === null) hold.current = delayRender(`tekstur ${key}`, { timeoutInMilliseconds: 120000 });
  const release = (): void => {
    if (hold.current !== null) {
      const h = hold.current;
      hold.current = null;
      continueRender(h);
    }
  };
  // Mulai memuat bila belum ada di cache; React dirender ulang setelah siap.
  useEffect(() => {
    let live = true;
    if (!cache.has(key)) {
      load(key, make).then(
        () => {
          if (live) setTick((n) => n + 1);
        },
        (e) => {
          console.error("tekstur gagal", key, e);
          release();
        },
      );
    }
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  // Tekstur sudah terpasang di mesh (commit selesai): render ulang canvas Three.js, baru lepas penahanan.
  useEffect(() => {
    if (!hit) return;
    advance(performance.now());
    release();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hit]);
  useEffect(() => release, []);
  return hit ?? last.current;
};

export const useSvgTexture = (key: string, paint: (w: number, h: number) => React.ReactNode, vbW: number, vbH: number): THREE.Texture | null =>
  useAsyncTexture(`svg:${key}:${vbW}x${vbH}`, () => {
    const pw = Math.max(8, Math.round(vbW * TEX_PX));
    const ph = Math.max(8, Math.round(vbH * TEX_PX));
    const body = renderToStaticMarkup(<>{paint(vbW, vbH)}</>);
    return rasterize(`<svg xmlns="http://www.w3.org/2000/svg" width="${vbW}" height="${vbH}" viewBox="0 0 ${vbW} ${vbH}" preserveAspectRatio="none">${body}</svg>`, pw, ph);
  });

// HTML statis (komponen latar dunia diorama 2D) menjadi tekstur lewat foreignObject. Hanya untuk komponen tanpa hook Remotion.
export const useHtmlTexture = (key: string, node: React.ReactNode, w: number, h: number, scale = 0.75): THREE.Texture | null =>
  useAsyncTexture(`html:${key}:${w}x${h}`, () => {
    const body = renderToStaticMarkup(<div style={{ position: "relative", width: w, height: h, overflow: "hidden" }}>{node}</div>);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><foreignObject width="${w}" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml">${body}</div></foreignObject></svg>`;
    return rasterize(svg, Math.round(w * scale), Math.round(h * scale));
  });

// Gambar statis (PNG/JPG/WebP dari public/ lewat staticFile) menjadi tekstur Three.js dengan delayRender otomatis.
export const useImageTexture = (src: string): THREE.Texture | null =>
  useAsyncTexture(`img:${src}`, () =>
    new Promise((resolve, reject) => {
      const loader = new THREE.TextureLoader();
      loader.load(
        src,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = 8;
          tex.needsUpdate = true;
          resolve(tex);
        },
        undefined,
        reject,
      );
    }),
  );

// ---------- Kubus ----------

type Dims = { readonly w: number; readonly h: number; readonly d: number };

const faceFrame = (key: FaceKey, { w, h, d }: Dims): { readonly fw: number; readonly fh: number; readonly ops: readonly Op[] } => {
  switch (key) {
    case "front":
      return { fw: w, fh: h, ops: [T(0, 0, d / 2)] };
    case "back":
      return { fw: w, fh: h, ops: [RY(180), T(0, 0, d / 2)] };
    case "right":
      return { fw: d, fh: h, ops: [RY(90), T(0, 0, w / 2)] };
    case "left":
      return { fw: d, fh: h, ops: [RY(-90), T(0, 0, w / 2)] };
    case "top":
      return { fw: w, fh: d, ops: [RX(90), T(0, 0, h / 2)] };
    default:
      return { fw: w, fh: d, ops: [RX(-90), T(0, 0, h / 2)] };
  }
};

const FaceMesh: React.FC<{ readonly id: string; readonly faceKey: FaceKey; readonly dims: Dims; readonly paint: (w: number, h: number) => React.ReactNode; readonly emissive?: number }> = ({ id, faceKey, dims, paint, emissive = 0 }) => {
  const { fw, fh, ops } = faceFrame(faceKey, dims);
  const tex = useSvgTexture(`${id}:${faceKey}`, paint, fw * 10, fh * 10);
  if (!tex) return null;
  return (
    <Xf ops={ops}>
      {/* Skala y -1: tepi atas gambar berada di sisi atas ruang CSS (y ke bawah). */}
      <mesh scale={[1, -1, 1]} castShadow receiveShadow>
        <planeGeometry args={[fw, fh]} />
        <meshStandardMaterial map={tex} alphaTest={0.5} roughness={0.85} metalness={0} shadowSide={THREE.DoubleSide} emissive="#ffffff" emissiveMap={tex} emissiveIntensity={emissive} />
      </mesh>
    </Xf>
  );
};

// Kubus berpusat di titik asal ruang CSS; `ops` = transform lokal (mis. translateY).
export const Cube3D: React.FC<{ readonly id: string; readonly w: number; readonly h: number; readonly d: number; readonly faces: Faces; readonly ops?: readonly Op[]; readonly emissive?: number; readonly variants?: Partial<Record<FaceKey, string>> }> = ({ id, w, h, d, faces, ops = [], emissive, variants }) => {
  const dims = useMemo(() => ({ w, h, d }), [w, h, d]);
  const keys = ["front", "back", "right", "left", "top", "bottom"] as const;
  return (
    <Xf ops={ops}>
      {keys.map((k) => {
        const paint = faces[k];
        return paint ? <FaceMesh key={k} id={`${id}${variants?.[k] ?? ""}`} faceKey={k} dims={dims} paint={paint} emissive={emissive} /> : null;
      })}
    </Xf>
  );
};
