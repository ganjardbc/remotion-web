import type React from "react";
import { BlockReels } from "../block-reels";
import type { BlockMeta, BlockScene } from "../block-reels";
import { Stage3D } from "./Stage3D";

// Reels block dengan panggung Three.js: sama dengan BlockReels (caption, judul, suara, durasi), hanya dunia dan karakter digambar 3D.
export const BlockReels3D: React.FC<{ readonly theme: string; readonly meta: BlockMeta; readonly scenes: readonly BlockScene[] }> = ({ theme, meta, scenes }) => (
  <BlockReels theme={theme} meta={meta} scenes={scenes} StageComponent={Stage3D} />
);
