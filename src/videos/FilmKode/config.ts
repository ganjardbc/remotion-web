// Bikin Film Cukup Dari Kode. Reels 9:16, 30 fps. Alur scene: Hook, Konteks, Syarat, Install, Mulai, Prompt, Hasil, Cta.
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

export const SCENE_IDS = ["hook", "konteks", "syarat", "install", "mulai", "prompt", "hasil", "cta"] as const;
export type SceneId = (typeof SCENE_IDS)[number];

export const SPOKEN: Readonly<Record<SceneId, string>> = {
  hook: "Lemomo merilis Lemo Opuskar, plugin yang bikin Claude Code membuat film bergaya cat minyak sampai miniatur three D, tanpa model video.",
  konteks: "Agennya menulis kode, lalu kode itu menggambar tiap frame, sementara musik dan narasinya ikut dibuat.",
  syarat: "Siapkan Node dua puluh, Ef Ef Em Peg tujuh, dan Python tiga titik sebelas ke atas, lalu atur effort ke high supaya gayanya keluar.",
  install: "Untuk memasangnya, tambahkan marketplace-nya dulu, lalu install plugin Lemo Opuskar.",
  mulai: "Ketik perintah Lemo Opuskar, nanti kamu ditanya mau pakai bahasa apa dan gaya yang mana.",
  prompt: "Atau minta langsung dalam satu kalimat, misalnya film watercolor empat puluh lima detik tentang kebun kopi keluargamu.",
  hasil: "Satu film butuh tiga puluh sampai enam puluh menit dan token yang lumayan, jadi tentukan gaya dan durasinya dari awal.",
  cta: "Follow kalau kamu mau tahu plugin Claude Code lain yang berguna buat bikin konten.",
};

// Voiceover: eleven_v4 (bawaan Reels baru; mengabaikan speed). Tag emosi Inggris di depan teks TTS membuat intonasi mengikuti isi
// scene, jadi suara tidak datar. VO_TEXT = teks yang dikirim ke TTS (SPOKEN tetap teks subtitle dan cue); di sini tiap scene diberi satu
// tag dari VO_TAGS. Untuk kalimat penting, tulis VO_TEXT per scene dengan tag per kalimat: "[curious] Kalimat satu. [serious] Kalimat dua."
// Mengubah model atau teks TTS mengubah hash klip, jadi putuskan sebelum generate semua.
export const VO_SETTINGS = { model: "eleven_v4", speed: null } as const;
const VO_TAGS: Readonly<Partial<Record<string, string>>> = { hook: "[intrigued]", konteks: "[calm]", syarat: "[calm]", install: "[calm]", mulai: "[friendly]", prompt: "[curious]", hasil: "[thoughtful]", cta: "[friendly]" };
// "Claude" terbaca "cloud", jadi hanya teks TTS yang memakai ejaan fonetis ("Klod Kod"); subtitle tetap dari SPOKEN.
const TTS_FIX: Readonly<Partial<Record<SceneId, readonly [string, string]>>> = { hook: ["Claude Code", "Klod Kod"], cta: ["Claude Code", "Klod Kod"] };
export const VO_TEXT: Readonly<Record<SceneId, string>> = Object.fromEntries(
  SCENE_IDS.map((id) => [id, `${VO_TAGS[id] ?? "[confident]"} ${TTS_FIX[id] ? SPOKEN[id].replace(TTS_FIX[id][0], TTS_FIX[id][1]) : SPOKEN[id]}`]),
) as Record<SceneId, string>;

// Waktu tiap kata SPOKEN (detik sejak klip suara mulai) untuk subtitle `SubtitleBand`. Kosong = pakai estimateWords() di bawah;
// diisi dari audio asli oleh `node scripts/vo-words.mjs --video FilmKode` setelah voiceover jadi.
export const WORDS: Readonly<Record<SceneId, readonly (readonly [string, number])[]>> = {
  hook: [["Lemomo", 0.12], ["merilis", 0.94], ["Lemo", 1.52], ["Opuskar,", 1.92], ["plugin", 3.12], ["yang", 3.54], ["bikin", 3.7], ["Claude", 4], ["Code", 4.28], ["membuat", 4.52], ["film", 4.94], ["bergaya", 5.26], ["cat", 5.66], ["minyak", 5.88], ["sampai", 6.4], ["miniatur", 6.94], ["three", 7.5], ["D,", 8.13], ["tanpa", 8.26], ["model", 8.74], ["video.", 9.06]],
  konteks: [["Agennya", 0.12], ["menulis", 0.64], ["kode,", 1.04], ["lalu", 1.92], ["kode", 2.42], ["itu", 2.72], ["menggambar", 2.92], ["tiap", 3.54], ["frame,", 3.82], ["sementara", 4.54], ["musik", 5.04], ["dan", 5.54], ["narasinya", 5.68], ["ikut", 6.5], ["dibuat.", 6.76]],
  syarat: [["Siapkan", 0.12], ["Node", 0.66], ["dua", 0.92], ["puluh,", 1.21], ["Ef", 1.7], ["Ef", 1.89], ["Em", 2.09], ["Peg", 2.28], ["tujuh,", 2.57], ["dan", 3.06], ["Python", 3.35], ["tiga", 3.93], ["titik", 4.32], ["sebelas", 4.81], ["ke", 5.49], ["atas,", 5.68], ["lalu", 6.07], ["atur", 6.46], ["effort", 6.85], ["ke", 7.43], ["high", 7.63], ["supaya", 8.01], ["gayanya", 8.6], ["keluar.", 9.28]],
  install: [["Untuk", 0.08], ["memasangnya,", 0.32], ["tambahkan", 1.48], ["marketplace-nya", 2.02], ["dulu,", 2.76], ["lalu", 3.68], ["install", 4.22], ["plugin", 4.68], ["Lemo", 5.22], ["Opuskar.", 5.62]],
  mulai: [["Ketik", 0.06], ["perintah", 0.4], ["Lemo", 1.1], ["Opuskar,", 1.48], ["nanti", 2.46], ["kamu", 2.92], ["ditanya", 3.14], ["mau", 3.9], ["pakai", 4.08], ["bahasa", 4.32], ["apa", 4.76], ["dan", 5.24], ["gaya", 5.48], ["yang", 5.76], ["mana.", 5.94]],
  prompt: [["Atau", 0.12], ["minta", 0.64], ["langsung", 0.94], ["dalam", 1.42], ["satu", 1.66], ["kalimat,", 1.9], ["misalnya", 2.72], ["film", 3.86], ["watercolor", 4.18], ["empat", 4.86], ["puluh", 5.12], ["lima", 5.39], ["detik", 5.6], ["tentang", 6.08], ["kebun", 6.5], ["kopi", 6.84], ["keluargamu.", 7.12]],
  hasil: [["Satu", 0.12], ["film", 0.56], ["butuh", 1.24], ["tiga", 1.64], ["puluh", 1.98], ["sampai", 2.4], ["enam", 2.76], ["puluh", 2.96], ["menit", 3.22], ["dan", 4.08], ["token", 4.38], ["yang", 4.7], ["lumayan,", 4.86], ["jadi", 5.96], ["tentukan", 6.56], ["gaya", 7.1], ["dan", 7.5], ["durasinya", 7.66], ["dari", 8.3], ["awal.", 8.54]],
  cta: [["Follow", 0.14], ["kalau", 0.76], ["kamu", 1], ["mau", 1.28], ["tahu", 1.48], ["plugin", 1.74], ["Claude", 2.12], ["Code", 2.36], ["lain", 2.58], ["yang", 3.02], ["berguna", 3.16], ["buat", 3.72], ["bikin", 3.94], ["konten.", 4.22]],
};

// Posisi dan mode karakter narator per scene: `x` titik tengah (0-1), `mode` normal | small | hidden (lihat reelsLayout.ts,
// "Tata letak narator aman platform"). Mode menentukan tinggi karakter, tinggi area konten, dan posisi subtitle scene itu:
// konten banyak -> small (karakter kecil) atau hidden (tanpa karakter). Sesuaikan per storyboard.
export const NARRATOR: Readonly<Record<SceneId, { readonly x: number; readonly mode: NarratorMode }>> = {
  hook: { x: 0.5, mode: "small" },
  konteks: { x: 0.3, mode: "small" },
  syarat: { x: 0.5, mode: "hidden" },
  install: { x: 0.7, mode: "small" },
  mulai: { x: 0.3, mode: "small" },
  prompt: { x: 0.7, mode: "small" },
  hasil: { x: 0.3, mode: "small" },
  cta: { x: 0.5, mode: "small" },
};
// Latar per scene. "kantor" = kantor malam dari Reels block, dipakai di scene yang ada karakternya; "datar" = latar `Backdrop` biasa
// (ground, dark, primary) di scene tanpa karakter (mode hidden), supaya scene berselang-seling antara dunia kantor dan panel datar.
export const WORLD: Readonly<Record<SceneId, "kantor" | { readonly flat: "ground" | "dark" | "primary" }>> = {
  hook: "kantor",
  konteks: { flat: "ground" },
  syarat: { flat: "primary" },
  install: { flat: "dark" },
  mulai: { flat: "ground" },
  prompt: { flat: "primary" },
  hasil: { flat: "dark" },
  cta: "kantor",
};
// Satu posisi subtitle untuk semua scene; karena itu karakter memakai mode "small" atau "hidden", tidak "normal".
export const SUBTITLE_Y: readonly number[] = SCENE_IDS.map(() => NARRATOR_MODES.small.subtitleTop);

// Subtitle menampilkan ejaan asli, bukan ejaan fonetis SPOKEN yang hanya untuk suara. Contoh: { match: ["ei", "ai"], to: "AI" }
// (urutan kata fonetis huruf kecil -> pengganti). Kosong bila tidak ada singkatan fonetis.
export const DISPLAY_FIXES: readonly DisplayFix[] = [
  { match: ["lemo", "opuskar"], to: "Lemo Opuscar" },
  { match: ["three", "d"], to: "3D" },
  { match: ["node", "dua", "puluh"], to: "Node 20" },
  { match: ["ef", "ef", "em", "peg", "tujuh"], to: "ffmpeg 7" },
  { match: ["python", "tiga", "titik", "sebelas"], to: "Python 3.11" },
  { match: ["empat", "puluh", "lima"], to: "45" },
  { match: ["tiga", "puluh", "sampai", "enam", "puluh"], to: "30 sampai 60" },
];

export const CAPTION = "Lemo Opuscar dari Lemomo: plugin Claude Code untuk membuat film dari kode tanpa model video, dengan 99 gaya. Pasang: claude plugin marketplace add lemomo-ai/lemo-opuscar, lalu claude plugin install lemo-opuscar@lemolab. Perlu Node 20+, ffmpeg 7+, dan Python 3.11+. Satu film butuh sekitar 30-60 menit. Sumber dan cuplikan: Lemomo, github.com/lemomo-ai/lemo-opuscar";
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
