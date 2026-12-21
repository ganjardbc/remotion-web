import type { BlockMeta, VoEntry, VoSettings } from "../../block-reels-3d";
import manifest from "./voiceover.json";

// Programmer Sudah Tidak Dibutuhkan (Katanya). Reels block 3D 9:16, konsep podcast, 30 fps, pemeran: ganjar, claudecode. Data scene dan baris ada di scenes.ts.

// Judul tampil di kartu atas hanya selama scene pertama. highlight = satu frasa di dalam judul yang diwarnai oranye (opsional).
export const META: BlockMeta = {
  title: "Programmer Sudah Tidak Dibutuhkan (Katanya)",
  highlight: "Tidak Dibutuhkan",
};

// Voiceover per baris ucapan (id klip = id scene + nomor urut, mis. hook-01), suara per karakter dari src/dialog-reels/voices.json.
// eleven_v4 membaca tag emosi `[tag]` per baris (lihat scenes.ts). Selama voiceover.json kosong, durasi scene mengikuti perkiraan di scenes.ts.
export const VO_SETTINGS: VoSettings = { model: "eleven_v4", speed: null };
// Suara Ganjar = suara asli sendiri (ElevenLabs); Claude Code tetap Nilasari. Id harus terdaftar di voices.json.
export const VO_VOICES: Readonly<Record<string, string>> = { ganjar: "0Siaj9h8Q0nnyzEMRjgy" };
export const VO_MANIFEST: Readonly<Record<string, VoEntry>> = (manifest as { lines: Record<string, VoEntry> }).lines;

export const CAPTION = "Rp350 ribu bisa membeli alat. Tanggung jawab atas hasilnya belum termasuk.";
export const HASHTAGS = ["#DeveloperIndonesia", "#AIForDeveloper", "#CareerDeveloper", "#ProgrammerIndonesia", "#TechMindset"] as const;
