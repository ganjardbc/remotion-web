import React, { useMemo } from "react";
import * as THREE from "three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { BoardLine } from "../../block-reels/types";
import { Box, CLASS_STUDENT_Z, PX, STOOL3, wx, wy } from "./shared";

// Ruang kelas 3D: dinding, lantai kayu, karpet, meja guru, lampu neon, dan papan tulis beranimasi sapuan kapur.

const BOARD3 = { x: wx(470), y: (1442 - 640) * PX, w: 800 * PX, h: 680 * PX, z: -21 } as const;
const CHALK = "#e9f0ea";

type BoardState = { readonly title?: { readonly text: string; readonly highlight?: string }; readonly lines?: readonly BoardLine[]; readonly t: number };

const drawBoard = (ctx: CanvasRenderingContext2D, w: number, h: number, st: BoardState): void => {
  const k = w / 800;
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, "#27483f");
  g.addColorStop(0.6, "#1d3a33");
  g.addColorStop(1, "#183029");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(233,240,234,0.25)";
  ctx.shadowBlur = 6;
  const family = "Poppins, sans-serif";
  if (st.title) {
    const { text, highlight } = st.title;
    const size = text.length > 48 ? 48 : text.length > 40 ? 56 : text.length > 32 ? 64 : 76;
    ctx.font = `700 ${size * k}px ${family}`;
    const i = highlight ? text.indexOf(highlight) : -1;
    const parts = i >= 0 && highlight ? [text.slice(0, i), highlight, text.slice(i + highlight.length)] : [text, "", ""];
    const words: { w: string; hot: boolean }[] = [];
    parts.forEach((p, n) => p.split(" ").filter(Boolean).forEach((w) => words.push({ w, hot: n === 1 })));
    let x = 40 * k;
    let y = (360 - 300 + 44) * k;
    for (const wd of words) {
      const width = ctx.measureText(`${wd.w} `).width;
      if (x + width > (40 + 740) * k) {
        x = 40 * k;
        y += 88 * k;
      }
      ctx.fillStyle = wd.hot ? "#ffc89a" : "#ffffff";
      ctx.fillText(wd.w, x, y);
      x += width;
    }
  }
  if (st.lines) {
    const lines = st.lines.slice(0, 4);
    const top = (st.title ? 560 : 400) - 300;
    const bottom = 950 - 300;
    const step = Math.min(120, (bottom - top) / lines.length);
    const start = top + (bottom - top - step * lines.length) / 2;
    lines.forEach((l, i) => {
      const p = Math.min(1, Math.max(0, (st.t - l.at) / 0.5));
      const e = 1 - Math.pow(1 - p, 4);
      if (e <= 0) return;
      ctx.save();
      ctx.font = `600 ${58 * k}px ${family}`;
      const maxW = (800 - 40 - 40) * k;
      const tw = ctx.measureText(l.text).width;
      const sc = tw > maxW ? maxW / tw : 1;
      ctx.beginPath();
      ctx.rect(0, 0, 40 * k + (tw * sc + 20 * k) * e, h);
      ctx.clip();
      ctx.translate(40 * k, (start + i * step + step / 2) * k);
      ctx.scale(sc, sc);
      ctx.fillStyle = l.hot ? "#ffc89a" : CHALK;
      ctx.globalAlpha = 0.92;
      ctx.fillText(l.text, 0, 0);
      ctx.restore();
    });
  }
};

export const Classroom3D: React.FC<{ readonly board?: readonly BoardLine[]; readonly title?: { readonly text: string; readonly highlight?: string } }> = ({ board, title }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = Math.round((1024 * 680) / 800);
    const tx = new THREE.CanvasTexture(c);
    tx.colorSpace = THREE.SRGBColorSpace;
    tx.anisotropy = 8;
    return tx;
  }, []);
  // Digambar ulang di render supaya selalu cocok dengan frame sebelum canvas Three.js dirender.
  const ctx = (tex.image as HTMLCanvasElement).getContext("2d");
  if (ctx) {
    drawBoard(ctx, 1024, Math.round((1024 * 680) / 800), { title, lines: board, t });
    tex.needsUpdate = true;
  }
  return (
    <>
      {/* Dinding, lis, lantai kayu, karpet. */}
      <Box size={[160, 100, 1]} pos={[0, 30, -22.5]} color="#1c2a3b" cast={false} />
      <Box size={[160, 1, 0.8]} pos={[0, wy(1000), -22]} color="#2e425b" cast={false} />
      <Box size={[200, 1, 120]} pos={[0, -0.5, -10]} color="#5a402a" roughness={0.6} cast={false} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Box key={i} size={[200, 0.02, 0.06]} pos={[0, 0.01, -18 + i * 7]} color="#3a2a1b" cast={false} />
      ))}
      <mesh position={[wx(680), 0.03, CLASS_STUDENT_Z]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.3, 1]} receiveShadow>
        <circleGeometry args={[11, 48]} />
        <meshStandardMaterial color="#2f4a6a" roughness={1} />
      </mesh>
      {/* Papan tulis berbingkai kayu dan rak kapur. */}
      <Box size={[BOARD3.w + 1.6, BOARD3.h + 1.6, 0.6]} pos={[BOARD3.x, BOARD3.y, BOARD3.z - 0.5]} color="#6b4a2f" />
      <mesh position={[BOARD3.x, BOARD3.y, BOARD3.z - 0.15]}>
        <planeGeometry args={[BOARD3.w, BOARD3.h]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      <Box size={[BOARD3.w + 1.6, 0.6, 1.2]} pos={[BOARD3.x, BOARD3.y - BOARD3.h / 2 - 1, BOARD3.z + 0.1]} color="#4f3822" />
      <Box size={[2.6, 0.5, 0.5]} pos={[BOARD3.x + 9, BOARD3.y - BOARD3.h / 2 - 0.5, BOARD3.z + 0.2]} color={CHALK} />
      {/* Dua lampu neon langit-langit. */}
      {[wx(320), wx(750)].map((x) => (
        <group key={x}>
          <Box size={[12.8, 0.7, 0.7]} pos={[x, 58, -12]} color="#f4f8ff" emissive="#dbe8ff" emissiveIntensity={2.2} cast={false} />
          <pointLight position={[x, 54, -8]} color="#bcd4ff" intensity={600} distance={90} decay={2} />
        </group>
      ))}
      {/* Meja guru: papan datar dan dua kaki lurus. */}
      <Box size={[STOOL3.w, 1.1, STOOL3.d]} pos={[STOOL3.x, STOOL3.top - 0.55, STOOL3.z]} color="#cfa66d" roughness={0.6} />
      {[-1, 1].map((d) => (
        <Box key={d} size={[1.2, STOOL3.top - 1.1, 1.2]} pos={[STOOL3.x + d * (STOOL3.w / 2 - 1.6), (STOOL3.top - 1.1) / 2, STOOL3.z]} color="#2f3652" />
      ))}
    </>
  );
};
