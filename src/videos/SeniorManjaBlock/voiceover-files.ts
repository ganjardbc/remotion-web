// Dibuat otomatis oleh scripts/vo-process.mjs. Jangan diubah tangan.
import f0 from "./voiceover/closing-01.mp3";
import f1 from "./voiceover/cta-01.mp3";
import f2 from "./voiceover/hook-01.mp3";
import f3 from "./voiceover/hook-02.mp3";
import f4 from "./voiceover/jawab-01.mp3";
import f5 from "./voiceover/jawab-02.mp3";
import f6 from "./voiceover/relate-01.mp3";
import f7 from "./voiceover/shift-01.mp3";

export const VO_FILES: Readonly<Record<string, string>> = {
  "closing-01": f0,
  "cta-01": f1,
  "hook-01": f2,
  "hook-02": f3,
  "jawab-01": f4,
  "jawab-02": f5,
  "relate-01": f6,
  "shift-01": f7,
};
