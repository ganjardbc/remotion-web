import type React from "react";
import type { VideoComposition } from "../../compositions";
import { BlockReels3D, fitBlockScenes, totalFrames } from "../../block-reels-3d";
import { META, VO_MANIFEST } from "./config";
import { BASE_SCENES } from "./scenes";
import { VO_FILES } from "./voiceover-files";

// Programmer Sudah Tidak Dibutuhkan (Katanya) (Reels block 3D 9:16, panggung Three.js lewat src/block-reels-3d). Tanpa BrandFooter: jenis folder ini memang tanpa footer (docs/block-reels.md).
// Durasi scene mengikuti voiceover bila sudah ada.
const SCENES = fitBlockScenes(BASE_SCENES, VO_MANIFEST, VO_FILES);
export const TOTAL_FRAMES = totalFrames(SCENES);

export const ProgrammerTidakDibutuhkanBlockVideo: React.FC<{ readonly theme: string }> = ({ theme }) => <BlockReels3D theme={theme} meta={META} scenes={SCENES} />;

export const COMPOSITION: VideoComposition = {
  id: "ProgrammerTidakDibutuhkanBlock-Reels",
  component: ProgrammerTidakDibutuhkanBlockVideo,
  durationInFrames: TOTAL_FRAMES,
  fps: 30,
  width: 1080,
  height: 1920,
  defaultProps: { theme: "gh" },
};
