// Opus Cukup Jadi Penasihat. Reels 9:16, 30 fps. Alur scene: Hook, Relate, Shift, Urgency, Cara, Pasangan, Closing, Cta.
// Voiceover: ElevenLabs, suara Nilasari. Selama voiceover.json kosong, durasi scene diperkirakan dari panjang teks
// (CHARS_PER_SEC); setelah ada voiceover.json, durasi mengikuti audio.
import type { DisplayFix } from "../../desk-world";
import { NARRATOR_MODES, type NarratorMode } from "../../reelsLayout";
import manifest from "./voiceover.json";
import { VO_FILES } from "./voiceover-files";

export const FPS = 30;
// Jeda sebelum suara mulai di tiap scene, dan ekor setelah suara selesai.
export const LEAD = 6;
const TAIL = 0.45;
// Perkiraan kecepatan bicara Nilasari dengan eleven_v4 (rata-rata 11-15 huruf/detik),
// dipakai selama voiceover.json kosong. Setelah klip jadi, durasi mengikuti audio.
const CHARS_PER_SEC = 13.2;

export const SCENE_IDS = ["hook", "relate", "shift", "urgency", "cara", "pasangan", "closing", "cta"] as const;
export type SceneId = (typeof SCENE_IDS)[number];

export const SPOKEN: Readonly<Record<SceneId, string>> = {
  hook: "Anthropic menjelaskan, Opus tidak wajib di setiap langkah Claude Code.",
  relate: "Selalu pakai Opus bikin kuota cepat habis, tapi selalu pakai Sonnet kadang mentok di refactor besar.",
  shift: "Lewat fitur advisor, Sonnet tetap kerja cepat dan memutuskan sendiri kapan konsultasi ke Opus.",
  urgency: "Tapi supaya hemat, kamu perlu tahu cara menyalakannya dan model mana yang boleh jadi advisor.",
  cara: "Ketik /advisor opus atau jalankan claude dengan flag --advisor opus, lalu Claude memanggil advisor saat perlu.",
  pasangan: "Advisor tidak boleh lebih lemah dari model utama, dan tiap panggilannya dibayar sesuai tarif model advisor.",
  closing: "Pakai model termahal di setiap langkah itu boros, jadi panggil Opus hanya untuk keputusan penting.",
  cta: "Follow kalau mau terus dapat fitur AI coding yang bikin token lebih awet.",
};

// Voiceover: eleven_v4 (bawaan Reels baru; mengabaikan speed). Tag emosi Inggris di depan teks TTS membuat intonasi mengikuti isi
// scene, jadi suara tidak datar.
export const VO_SETTINGS = { model: "eleven_v4", speed: null } as const;
const VO_TAGS: Readonly<Partial<Record<string, string>>> = {
  hook: "[intrigued]",
  relate: "[thoughtful]",
  shift: "[confident]",
  urgency: "[intrigued]",
  cara: "[calm]",
  pasangan: "[serious]",
  closing: "[calm]",
  cta: "[friendly]",
};

const toTtsText = (text: string): string =>
  text
    .replace(/Claude Code/g, "Klod Kod")
    .replace(/Claude/g, "Klod")
    .replace(/\bclaude\b/g, "klod")
    .replace(/\/advisor/g, "slash advisor")
    .replace(/--advisor/g, "advisor")
    .replace(/AI coding/g, "Ei Ai koding");

export const VO_TEXT: Readonly<Record<SceneId, string>> = Object.fromEntries(
  SCENE_IDS.map((id) => [id, `${VO_TAGS[id] ?? "[confident]"} ${toTtsText(SPOKEN[id])}`]),
) as Record<SceneId, string>;

// Waktu tiap kata SPOKEN (detik sejak klip suara mulai) untuk subtitle `SubtitleBand`. Kosong = pakai estimateWords() di bawah;
// diisi dari audio asli oleh `node scripts/vo-words.mjs --video ClaudeAdvisor` setelah voiceover jadi.
export const WORDS: Readonly<Record<SceneId, readonly (readonly [string, number])[]>> = {
  hook: [["Anthropic", 0.1], ["menjelaskan,", 0.62], ["Opus", 2], ["tidak", 2.42], ["wajib", 2.72], ["di", 3.2], ["setiap", 3.32], ["langkah", 3.68], ["Claude", 4.08], ["Code.", 4.38]],
  relate: [["Selalu", 0.12], ["pakai", 0.5], ["Opus", 0.9], ["bikin", 1.58], ["kuota", 1.86], ["cepat", 2.22], ["habis,", 2.58], ["tapi", 3.64], ["selalu", 4.26], ["pakai", 4.6], ["Sonnet", 4.9], ["kadang", 5.62], ["mentok", 5.94], ["di", 6.4], ["refactor", 6.52], ["besar.", 6.96]],
  shift: [["Lewat", 0.08], ["fitur", 0.4], ["advisor,", 0.72], ["Sonnet", 1.78], ["tetap", 2.2], ["kerja", 2.5], ["cepat", 2.8], ["dan", 3.3], ["memutuskan", 3.44], ["sendiri", 4], ["kapan", 4.7], ["konsultasi", 5.12], ["ke", 5.68], ["Opus.", 5.82]],
  urgency: [["Tapi", 0.1], ["supaya", 0.66], ["hemat,", 1.08], ["kamu", 2.02], ["perlu", 2.3], ["tahu", 2.62], ["cara", 2.98], ["menyalakannya", 3.2], ["dan", 4.4], ["model", 4.56], ["mana", 4.9], ["yang", 5.28], ["boleh", 5.42], ["jadi", 5.68], ["advisor.", 5.9]],
  cara: [["Ketik", 0.06], ["/advisor", 1.18], ["opus", 1.84], ["atau", 2.74], ["jalankan", 3.3], ["claude", 3.84], ["dengan", 4.12], ["flag", 4.5], ["--advisor", 4.88], ["opus,", 5.48], ["lalu", 6.42], ["Claude", 6.96], ["memanggil", 7.2], ["advisor", 7.64], ["saat", 8.26], ["perlu.", 8.52]],
  pasangan: [["Advisor", 0.08], ["tidak", 0.72], ["boleh", 1.08], ["lebih", 1.48], ["lemah", 1.76], ["dari", 2.16], ["model", 2.38], ["utama,", 2.66], ["dan", 3.58], ["tiap", 3.86], ["panggilannya", 4.2], ["dibayar", 5], ["sesuai", 5.62], ["tarif", 6.08], ["model", 6.44], ["advisor.", 6.72]],
  closing: [["Pakai", 0.1], ["model", 0.46], ["termahal", 0.8], ["di", 1.3], ["setiap", 1.4], ["langkah", 1.78], ["itu", 2.2], ["boros,", 2.52], ["jadi", 3.66], ["panggil", 4.34], ["Opus", 4.72], ["hanya", 5.16], ["untuk", 5.54], ["keputusan", 5.74], ["penting.", 6.28]],
  cta: [["Follow", 0.12], ["kalau", 0.64], ["mau", 0.9], ["terus", 1.52], ["dapat", 2.06], ["fitur", 2.36], ["AI", 2.76], ["coding", 3.1], ["yang", 3.62], ["bikin", 3.84], ["token", 4.16], ["lebih", 4.5], ["awet.", 4.86]],
};

// Posisi dan mode karakter narator per scene: `x` titik tengah (0-1), `mode` normal | small | hidden.
export const NARRATOR: Readonly<Record<SceneId, { readonly x: number; readonly mode: NarratorMode }>> = {
  hook: { x: 0.5, mode: "normal" },
  relate: { x: 0.3, mode: "hidden" },
  shift: { x: 0.65, mode: "normal" },
  urgency: { x: 0.3, mode: "hidden" },
  cara: { x: 0.3, mode: "small" },
  pasangan: { x: 0.7, mode: "hidden" },
  closing: { x: 0.3, mode: "small" },
  cta: { x: 0.5, mode: "normal" },
};

// Latar per scene. "kantor" = kantor malam dari Reels block, dipakai di sebagian besar scene berkarakter (closing tetap datar
// supaya tidak sama dengan CTA);
// { flat } = latar `Backdrop` biasa di scene tanpa karakter (mode hidden), supaya berselang-seling.
export const WORLD: Readonly<Record<SceneId, "kantor" | { readonly flat: "ground" | "dark" | "primary" }>> = {
  hook: "kantor",
  relate: { flat: "primary" },
  shift: "kantor",
  urgency: { flat: "dark" },
  cara: "kantor",
  pasangan: { flat: "dark" },
  closing: { flat: "primary" },
  cta: "kantor",
};

export const SUBTITLE_Y: readonly number[] = SCENE_IDS.map((id) => NARRATOR_MODES[NARRATOR[id].mode].subtitleTop);

export const DISPLAY_FIXES: readonly DisplayFix[] = [];

export const CAPTION =
  "Anthropic menjelaskan fitur advisor di Claude Code: model utama seperti Sonnet tetap bekerja, lalu berkonsultasi ke model yang lebih kuat (Opus atau Fable) saat dia butuh pendapat. Aktifkan lewat /advisor opus atau claude --advisor opus. Advisor tidak boleh lebih lemah dari model utama, tiap panggilannya ditagih tarif model advisor, dan fiturnya masih experimental. Sumber: code.claude.com/docs/en/advisor";
export const HASHTAGS = ["#DeveloperIndonesia", "#AIForDeveloper", "#CareerDeveloper", "#ProgrammerIndonesia", "#TechMindset"] as const;

const entries = (manifest as { lines: Record<string, { duration: number }> }).lines;

export const VO: Readonly<Record<SceneId, { readonly file: string | null; readonly seconds: number }>> = Object.fromEntries(
  SCENE_IDS.map((id) => [id, entries[id] ? { file: VO_FILES[id], seconds: entries[id].duration } : { file: null, seconds: SPOKEN[id].length / CHARS_PER_SEC }]),
) as Record<SceneId, { file: string | null; seconds: number }>;

// Detik sejak suara mulai saat `phrase` diucapkan: awal kata tempat frasa dimulai di SPOKEN.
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
