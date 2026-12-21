import type { BlockMeta, VoEntry, VoSettings } from "../../block-reels-3d";
import manifest from "./voiceover.json";

// Senior Rasa Junior Karena Terlalu Manja! Reels block 3D 9:16, konsep podcast, pemeran: robot (host), ganjar (narasumber).

// Judul tampil di kartu atas hanya selama scene pertama. highlight = satu frasa di dalam judul yang diwarnai oranye.
export const META: BlockMeta = {
  title: "Senior Rasa Junior Karena Terlalu Manja!",
  highlight: "Terlalu Manja",
};

// Voiceover per baris ucapan (id klip = id scene + nomor urut, mis. hook-01), suara per karakter dari src/dialog-reels/voices.json.
// eleven_v4 membaca tag emosi `[tag]` per baris (lihat scenes.ts). Selama voiceover.json kosong, durasi scene mengikuti perkiraan di scenes.ts.
export const VO_SETTINGS: VoSettings = { model: "eleven_v4", speed: null };
// Suara Ganjar dikunci ke Ari Eko supaya klip yang sudah ada tidak berubah hash saat suara bawaan di voices.json berganti.
export const VO_VOICES: Readonly<Record<string, string>> = { ganjar: "Se50W0zoqlDUbFxvcN9h" };
export const VO_MANIFEST: Readonly<Record<string, VoEntry>> = (manifest as { lines: Record<string, VoEntry> }).lines;

export const CAPTION =
  "Pakai AI buat ngebut itu sah, tapi jangan sampai kemampuan memecahkan masalah ikut tumpul karena terbiasa melempar semua hal kecil ke AI tanpa pernah berpikir dari nol.";
export const HASHTAGS = ["#DeveloperIndonesia", "#AIForDeveloper", "#CareerDeveloper", "#ProgrammerIndonesia", "#TechMindset"] as const;
