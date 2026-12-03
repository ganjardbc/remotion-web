import React from "react";
import { SETS } from "../../block-reels/World";
import type { BlockSet } from "../../block-reels/types";
import { PodcastProps3D } from "./PodcastProps3D";
import { Box, DESK_H, DESK_Z, rnd, useCanvasTexture, wx } from "./shared";

// Meja kerja 3D dan perabotnya (monitor, keyboard, catatan tempel, pena) serta cabang properti podcast.

const CODE_COLORS = ["#8ee3ef", "#5b7cf0", "#ffffff", "#b7c7ff"];

const Monitor3D: React.FC<{ readonly screen: string }> = ({ screen }) => {
  const tex = useCanvasTexture(
    (ctx, w, h) => {
      ctx.fillStyle = "#10131d";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = screen;
      ctx.fillRect(14, 14, w - 28, h - 28);
      for (let r = 0; r < 8; r++) {
        const indent = Math.floor(rnd(r + 61) * 3) * 34;
        const len = 110 + rnd(r + 23) * 190;
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = CODE_COLORS[Math.floor(rnd(r + 7) * 4)];
        ctx.beginPath();
        ctx.roundRect(32 + indent, 32 + r * 30, len, 18, 9);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    },
    512,
    346,
    `mon-${screen}`,
  );
  return (
    <group position={[wx(900), DESK_H, 4]} rotation={[0, (-58 * Math.PI) / 180, 0]}>
      <Box size={[8.4, 0.4, 4.6]} pos={[0, 0.2, 0]} color="#1c2238" />
      <Box size={[1.8, 7.4, 0.8]} pos={[0, 3.9, -0.4]} color="#0e1019" />
      <mesh position={[0, 7.2 + 5.2, 0]} castShadow>
        <boxGeometry args={[16.4, 10.4, 0.9]} />
        <meshStandardMaterial color="#10131d" roughness={0.5} />
      </mesh>
      <mesh position={[0, 12.4, 0.46]}>
        <planeGeometry args={[16.4, 10.4]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      <pointLight position={[0, 12.4, 6]} color="#6a8dff" intensity={140} distance={60} decay={2} />
    </group>
  );
};

const KEY_ROWS: readonly (readonly number[])[] = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
  [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
  [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25],
  [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.75],
  [1.25, 1.25, 1.25, 6.25, 1.25, 1.25, 1.25, 1.25],
];

const Keyboard3D: React.FC<{ readonly keys: readonly [string, string] }> = ({ keys }) => {
  const tex = useCanvasTexture(
    (ctx, w, h) => {
      ctx.fillStyle = keys[1];
      ctx.fillRect(0, 0, w, h);
      const unit = (w - 24) / 15;
      const rh = (h - 24) / KEY_ROWS.length;
      KEY_ROWS.forEach((row, r) => {
        let cx = 12 + (w - 24 - unit * row.reduce((a, b) => a + b, 0)) / 2;
        row.forEach((u, i) => {
          const mod = i === 0 || i === row.length - 1 || u > 2;
          ctx.fillStyle = mod ? "#1a2038" : keys[0];
          ctx.beginPath();
          ctx.roundRect(cx + 2, 12 + r * rh + 2, u * unit - 4, rh - 4, 4);
          ctx.fill();
          cx += u * unit;
        });
      });
    },
    512,
    180,
    `kb-${keys.join("")}`,
  );
  return (
    <group position={[wx(560), DESK_H, 9]} rotation={[0, Math.PI, 0]}>
      <Box size={[14.2, 0.5, 5]} pos={[0, 0.25, 0]} color="#0d111f" />
      <mesh position={[0, 0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[13.8, 4.8]} />
        <meshStandardMaterial map={tex} roughness={0.7} />
      </mesh>
    </group>
  );
};

export const Desk3D: React.FC<{ readonly set: BlockSet }> = ({ set }) => {
  const s = SETS[set];
  const depth = DESK_Z.front - DESK_Z.back;
  const cz = (DESK_Z.front + DESK_Z.back) / 2;
  return (
    <>
      <Box size={[120, DESK_H - 0.9, depth]} pos={[0, (DESK_H - 0.9) / 2, cz]} color={s.deskFront} />
      <Box size={[120, 0.9, depth]} pos={[0, DESK_H - 0.45, cz]} color={s.deskTop} roughness={0.55} />
      <Box size={[120, 0.35, 0.5]} pos={[0, DESK_H - 0.2, DESK_Z.front + 0.1]} color={s.deskEdge} cast={false} />
      {set === "podcast" ? (
        <PodcastProps3D />
      ) : (
        <>
          <Monitor3D screen={s.screen} />
          <Keyboard3D keys={s.keys} />
          {/* Catatan tempel dan pena di meja. */}
          <Box size={[1.6, 0.06, 1.6]} pos={[wx(330), DESK_H + 0.03, 12]} color="#d8b84a" rot={[0, 0.3, 0]} />
          <Box size={[3.6, 0.28, 0.28]} pos={[wx(300), DESK_H + 0.14, 14]} color="#e8e1d0" rot={[0, 0.5, 0]} />
        </>
      )}
    </>
  );
};
