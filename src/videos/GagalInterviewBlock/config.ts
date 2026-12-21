import type { BlockMeta, VoEntry, VoSettings } from "../../block-reels-3d";
import manifest from "./voiceover.json";

// Portfolio Bagus Tapi Gagal Diwawancara! Reels block 3D 9:16, konsep podcast, pemeran: robot (host), ganjar (narasumber).

// Judul tampil di kartu atas hanya selama scene pertama. highlight = satu frasa di dalam judul yang diwarnai oranye.
export const META: BlockMeta = {
  title: "Portofolio Bagus Tapi Gagal Diwawancara!",
  highlight: "Gagal Diwawancara",
};

// Voiceover per baris ucapan (id klip = id scene + nomor urut, mis. hook-01), suara per karakter dari src/dialog-reels/voices.json.
// eleven_v4 membaca tag emosi `[tag]` per baris (lihat scenes.ts). Selama voiceover.json kosong, durasi scene mengikuti perkiraan di scenes.ts.
export const VO_SETTINGS: VoSettings = { model: "eleven_v4", speed: null };
// Suara Ganjar dikunci ke Ari Eko supaya klip yang sudah ada tidak berubah hash saat suara bawaan di voices.json berganti.
export const VO_VOICES: Readonly<Record<string, string>> = { ganjar: "Se50W0zoqlDUbFxvcN9h" };
export const VO_MANIFEST: Readonly<Record<string, VoEntry>> = (manifest as { lines: Record<string, VoEntry> }).lines;

export const CAPTION =
  "Portofolio penuh project keren belum tentu lolos interview teknis kalau kamu cuma menyuruh AI menulis kode tanpa paham cara kerjanya. Di era AI, perusahaan mencari developer yang paham alasan, risiko, dan cara merawat kodenya.";
export const HASHTAGS = ["#DeveloperIndonesia", "#AIForDeveloper", "#CareerDeveloper", "#ProgrammerIndonesia", "#TechMindset"] as const;
