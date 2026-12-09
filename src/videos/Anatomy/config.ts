// Ide Jadi Mesin Interaktif. Reels 9:16, 30 fps. Alur scene: Hook, Konteks, Syarat, Install, Pakai, Mode, Hasil, Cta.
// Voiceover: ElevenLabs, suara Nilasari. Teks yang diucapkan ada di SPOKEN; singkatan Inggris ditulis fonetis
// ("Ei Ai") agar terbaca benar. Selama voiceover.json kosong, durasi scene diperkirakan dari panjang teks
// (CHARS_PER_SEC); setelah ada voiceover.json, durasi mengikuti audio.
import type { DisplayFix } from "../../desk-world";
import { NARRATOR_MODES, type NarratorMode } from "../../reelsLayout";
import manifest from "./voiceover.json";
import { VO_FILES } from "./voiceover-files";

export const FPS = 30;
// Jeda sebelum suara mulai di tiap scene, dan ekor setelah suara selesai.
export const LEAD = 6;
const TAIL = 0.45;
// Perkiraan kecepatan bicara Nilasari dengan eleven_v4 (rata-rata CodeGraph, SpecKit, ClaudeSetup, SeleraDesain: 11-15 huruf/detik),
// dipakai selama voiceover.json kosong. Setelah klip jadi, durasi mengikuti audio.
const CHARS_PER_SEC = 13.2;

export const SCENE_IDS = ["hook", "konteks", "syarat", "install", "pakai", "mode", "hasil", "cta"] as const;
export type SceneId = (typeof SCENE_IDS)[number];

export const SPOKEN: Readonly<Record<SceneId, string>> = {
  hook: "Ryan merilis Anatomi, skill yang mengubah ide teknis jadi mesin isometrik yang bisa kamu mainkan.",
  konteks: "Ceritakan idenya, lalu Claude menyusun tiap bagiannya jadi gambar es vi ji berbayang yang mengikuti kursor.",
  syarat: "Siapkan Claude Code dan Node dua puluh dua titik dua puluh ke atas supaya pemasangannya lancar.",
  install: "Di terminal, jalankan en pi eks skills add wers raian dua dua garis miring anatomi, lalu pilih Claude Code.",
  pakai: "Ketik garis miring anatomi, jelaskan idenya, dan tambahkan kata interactive di belakangnya.",
  mode: "Kalau butuh lebih, minta efek web ji el untuk api dan air, atau mode three D yang masih beta.",
  hasil: "Prosesnya lama karena tiap sambungan diperiksa, tapi hasilnya file milikmu yang bisa dipasang di dokumentasi.",
  cta: "Follow kalau mau lihat skill Ei Ai lain yang bikin dokumentasi hidup.",
};

// Voiceover: eleven_v4 (bawaan Reels baru; mengabaikan speed). Tag emosi Inggris di depan teks TTS membuat intonasi mengikuti isi
// scene, jadi suara tidak datar. VO_TEXT = teks yang dikirim ke TTS (SPOKEN tetap teks subtitle dan cue); di sini tiap scene diberi satu
// tag dari VO_TAGS. Untuk kalimat penting, tulis VO_TEXT per scene dengan tag per kalimat: "[curious] Kalimat satu. [serious] Kalimat dua."
// Mengubah model atau teks TTS mengubah hash klip, jadi putuskan sebelum generate semua.
export const VO_SETTINGS = { model: "eleven_v4", speed: null } as const;
const VO_TAGS: Readonly<Partial<Record<string, string>>> = { hook: "[intrigued]", konteks: "[calm]", syarat: "[calm]", install: "[calm]", pakai: "[friendly]", mode: "[curious]", hasil: "[thoughtful]", cta: "[friendly]" };
// "Claude" terbaca "cloud", jadi hanya teks TTS yang memakai ejaan fonetis ("Klod"); subtitle tetap dari SPOKEN.
export const VO_TEXT: Readonly<Record<SceneId, string>> = Object.fromEntries(SCENE_IDS.map((id) => [id, `${VO_TAGS[id] ?? "[confident]"} ${SPOKEN[id].replace("Claude Code", "Klod Kod").replace("Claude", "Klod")}`])) as Record<SceneId, string>;

// Waktu tiap kata SPOKEN (detik sejak klip suara mulai) untuk subtitle `SubtitleBand`. Kosong = pakai estimateWords() di bawah;
// diisi dari audio asli oleh `node scripts/vo-words.mjs --video Anatomy` setelah voiceover jadi.
export const WORDS: Readonly<Record<SceneId, readonly (readonly [string, number])[]>> = {
  hook: [["Ryan", 0.18], ["merilis", 0.56], ["Anatomi,", 1], ["skill", 2.12], ["yang", 2.46], ["mengubah", 2.58], ["ide", 3], ["teknis", 3.26], ["jadi", 3.82], ["mesin", 4.06], ["isometrik", 4.36], ["yang", 5.08], ["bisa", 5.32], ["kamu", 5.68], ["mainkan.", 5.94]],
  konteks: [["Ceritakan", 0.08], ["idenya,", 0.68], ["lalu", 1.7], ["Claude", 2.48], ["menyusun", 2.76], ["tiap", 3.28], ["bagiannya", 3.5], ["jadi", 4.3], ["gambar", 4.58], ["es", 5.08], ["vi", 5.25], ["ji", 5.41], ["berbayang", 5.58], ["yang", 6.34], ["mengikuti", 6.5], ["kursor.", 7.04]],
  syarat: [["Siapkan", 0.14], ["Claude", 0.64], ["Code", 0.98], ["dan", 1.34], ["Node", 1.58], ["dua", 2.02], ["puluh", 2.21], ["dua", 2.53], ["titik", 2.73], ["dua", 3.05], ["puluh", 3.24], ["ke", 3.56], ["atas", 3.74], ["supaya", 4.46], ["pemasangannya", 4.94], ["lancar.", 5.62]],
  install: [["Di", 0.08], ["terminal,", 0.22], ["jalankan", 1.26], ["en", 1.86], ["pi", 2.03], ["eks", 2.2], ["skills", 2.46], ["add", 2.94], ["wers", 3.24], ["raian", 3.64], ["dua", 4.14], ["dua", 4.43], ["garis", 4.73], ["miring", 5.23], ["anatomi,", 5.83], ["lalu", 6.53], ["pilih", 6.93], ["Claude", 7.42], ["Code.", 8.02]],
  pakai: [["Ketik", 0.06], ["garis", 0.44], ["miring", 0.78], ["anatomi,", 1.12], ["jelaskan", 2.24], ["idenya,", 2.74], ["dan", 3.5], ["tambahkan", 3.72], ["kata", 4.26], ["interactive", 4.62], ["di", 5.5], ["belakangnya.", 5.6]],
  mode: [["Kalau", 0.08], ["butuh", 0.34], ["lebih,", 0.64], ["minta", 1.46], ["efek", 1.76], ["web", 2.06], ["ji", 2.39], ["el", 2.6], ["untuk", 2.82], ["api", 3.12], ["dan", 3.34], ["air,", 3.62], ["atau", 4.38], ["mode", 4.88], ["three", 5.18], ["D", 5.53], ["yang", 5.6], ["masih", 5.72], ["beta.", 6]],
  hasil: [["Prosesnya", 0.08], ["lama", 0.74], ["karena", 1.6], ["tiap", 1.96], ["sambungan", 2.18], ["diperiksa,", 2.64], ["tapi", 3.88], ["hasilnya", 4.5], ["file", 5.32], ["milikmu", 5.58], ["yang", 6.04], ["bisa", 6.22], ["dipasang", 6.46], ["di", 6.88], ["dokumentasi.", 6.98]],
  cta: [["Follow", 0.12], ["kalau", 0.68], ["mau", 0.96], ["lihat", 1.14], ["skill", 1.42], ["Ei", 1.59], ["Ai", 1.76], ["lain", 2.12], ["yang", 2.6], ["bikin", 2.76], ["dokumentasi", 3.04], ["hidup.", 3.66]],
};

// Posisi dan mode karakter narator per scene: `x` titik tengah (0-1), `mode` normal | small | hidden (lihat reelsLayout.ts,
// "Tata letak narator aman platform"). Mode menentukan tinggi karakter, tinggi area konten, dan posisi subtitle scene itu:
// konten banyak -> small (karakter kecil) atau hidden (tanpa karakter). Sesuaikan per storyboard.
export const NARRATOR: Readonly<Record<SceneId, { readonly x: number; readonly mode: NarratorMode }>> = {
  hook: { x: 0.5, mode: "small" },
  konteks: { x: 0.3, mode: "small" },
  syarat: { x: 0.5, mode: "hidden" },
  install: { x: 0.7, mode: "small" },
  pakai: { x: 0.3, mode: "small" },
  mode: { x: 0.5, mode: "hidden" },
  hasil: { x: 0.3, mode: "small" },
  cta: { x: 0.5, mode: "small" },
};
// Latar per scene (seperti Ponytail): "kantor" = kantor malam dari Reels block di scene berkarakter; "datar" = `Backdrop` di scene hidden.
export const WORLD: Readonly<Record<SceneId, "kantor" | { readonly flat: "ground" | "dark" | "primary" }>> = {
  hook: "kantor",
  konteks: { flat: "ground" },
  syarat: { flat: "primary" },
  install: { flat: "dark" },
  pakai: { flat: "ground" },
  mode: { flat: "primary" },
  hasil: { flat: "dark" },
  cta: "kantor",
};
// Satu posisi subtitle untuk semua scene; karena itu karakter memakai mode "small" atau "hidden", tidak "normal".
export const SUBTITLE_Y: readonly number[] = SCENE_IDS.map(() => NARRATOR_MODES.small.subtitleTop);

// Subtitle menampilkan ejaan asli, bukan ejaan fonetis SPOKEN yang hanya untuk suara. Contoh: { match: ["ei", "ai"], to: "AI" }
// (urutan kata fonetis huruf kecil -> pengganti). Kosong bila tidak ada singkatan fonetis.
// Urutan penting: aturan panjang dulu (aturan pertama yang cocok dipakai).
export const DISPLAY_FIXES: readonly DisplayFix[] = [
  { match: ["wers", "raian", "dua", "dua", "garis", "miring", "anatomi"], to: "wheresryan22/anatomy" },
  { match: ["node", "dua", "puluh", "dua", "titik", "dua", "puluh"], to: "Node 22.20" },
  { match: ["garis", "miring", "anatomi"], to: "/anatomy" },
  { match: ["en", "pi", "eks"], to: "npx" },
  { match: ["es", "vi", "ji"], to: "SVG" },
  { match: ["web", "ji", "el"], to: "WebGL" },
  { match: ["three", "d"], to: "3D" },
  { match: ["ei", "ai"], to: "AI" },
  { match: ["anatomi"], to: "Anatomy" },
];

export const CAPTION = "Anatomy, skill dari Ryan (wheresryan22), mengubah ide teknis jadi figur isometrik yang bisa dimainkan. Pasang: npx skills add wheresryan22/anatomy -g -a claude-code, lalu ketik /anatomy dan tambahkan interactive. Perlu Node 22.20+ untuk CLI-nya. Sumber dan gambar: github.com/wheresryan22/anatomy";
export const HASHTAGS = ["#DeveloperIndonesia", "#AIForDeveloper", "#CareerDeveloper", "#ProgrammerIndonesia", "#TechMindset"] as const;

const entries = (manifest as { lines: Record<string, { duration: number }> }).lines;

export const VO: Readonly<Record<SceneId, { readonly file: string | null; readonly seconds: number }>> = Object.fromEntries(
  SCENE_IDS.map((id) => [id, entries[id] ? { file: VO_FILES[id], seconds: entries[id].duration } : { file: null, seconds: SPOKEN[id].length / CHARS_PER_SEC }]),
) as Record<SceneId, { file: string | null; seconds: number }>;

// Detik sejak suara mulai saat `phrase` diucapkan: awal kata tempat frasa dimulai di SPOKEN, dari WORDS (audio asli) atau
// estimateWords() selama WORDS scene itu masih kosong.
export const at = (id: SceneId, phrase: string): number => {
  const i = SPOKEN[id].indexOf(phrase);
  if (i < 0) throw new Error(`Frasa "${phrase}" tidak ada di SPOKEN.${id}`);
  const index = SPOKEN[id].slice(0, i).split(" ").length - 1;
  const words = WORDS[id].length > 0 ? WORDS[id] : estimateWords(id);
  return words[Math.max(0, index)][1];
};

// Perkiraan waktu kata dari posisi huruf di SPOKEN, dipakai subtitle selama WORDS scene itu masih kosong.
export const estimateWords = (id: SceneId): readonly (readonly [string, number])[] =>
  [...SPOKEN[id].matchAll(/\S+/g)].map((m) => [m[0], ((m.index ?? 0) / SPOKEN[id].length) * VO[id].seconds] as const);

export const SCENE_FRAMES: readonly number[] = SCENE_IDS.map((id) => LEAD + Math.ceil((VO[id].seconds + TAIL) * FPS));
export const SCENE_START: readonly number[] = SCENE_FRAMES.map((_, i) => SCENE_FRAMES.slice(0, i).reduce((a, b) => a + b, 0));
export const TOTAL_FRAMES = SCENE_FRAMES.reduce((a, b) => a + b, 0);

export const MUSIC_FILE = "music/vue_bed.mp3";
