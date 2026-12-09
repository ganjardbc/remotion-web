import type React from "react";
import type { VideoComposition } from "../../compositions";
import { BlockReels3D, fitBlockScenes, totalFrames } from "../../block-reels-3d";
import { META, VO_MANIFEST } from "./config";
import { BASE_SCENES } from "./scenes";
import { VO_FILES } from "./voiceover-files";

// Bikin Aplikasi Semalam, Mati Minggu Depan! (Reels block 3D 9:16, konsep podcast Ganjar & Robot, tanpa BrandFooter).
// Durasi scene mengikuti voiceover bila sudah ada.
const SCENES = fitBlockScenes(BASE_SCENES, VO_MANIFEST, VO_FILES);
export const TOTAL_FRAMES = totalFrames(SCENES);

export const AplikasiSemalamBlockVideo: React.FC<{ readonly theme: string }> = ({ theme }) => <BlockReels3D theme={theme} meta={META} scenes={SCENES} />;

export const COMPOSITION: VideoComposition = {
  id: "AplikasiSemalamBlock-Reels",
  component: AplikasiSemalamBlockVideo,
  durationInFrames: TOTAL_FRAMES,
  fps: 30,
  width: 1080,
  height: 1920,
  defaultProps: { theme: "gh" },
};
