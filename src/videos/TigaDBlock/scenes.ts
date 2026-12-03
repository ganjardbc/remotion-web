import type { BlockScene } from "../../block-reels";

// Data scene TigaDBlock: video uji mesin Reels block 3D (src/block-reels-3d, Three.js). Dunia, karakter, dan kamera digambar sebagai mesh;
// data scene, shot, ekspresi, dan gesture sama dengan Reels block 2D. Satu scene memakai latar kelas (papan tulis), sisanya kantor, supaya semua jenis shot teruji.

const DUO = [
  { character: "ganjar", expression: "netral", position: "kiri" },
  { character: "claudecode", expression: "netral", position: "kanan" },
] as const;

export const BASE_SCENES: readonly BlockScene[] = [
  {
    id: "hook",
    seconds: 5,
    set: "kantor",
    cast: DUO,
    lines: [
      { who: "ganjar", from: 0.3, dur: 2.6, text: "Karakter block ini sekarang bukan CSS lagi.", tag: "casual", shot: [{ at: 0, kind: "wide" }, { at: 1.4, kind: "medium" }], expressions: { ganjar: "senang" }, motions: { ganjar: "tunjuk" } },
      { who: "claudecode", from: 3.1, dur: 2.2, text: "Aku juga ikut jadi mesh.", tag: "casual", shot: "closeUp", expressions: { claudecode: "senang" } },
    ],
  },
  {
    id: "relate",
    seconds: 6,
    set: "kafe",
    cast: DUO,
    lines: [
      { who: "ganjar", from: 0.3, dur: 2.6, text: "Kameranya sekarang kamera sungguhan.", tag: "casual", shot: "overShoulder", expressions: { ganjar: "kaget" }, motions: { ganjar: "angkatTangan" } },
      { who: "claudecode", from: 3.2, dur: 2.4, text: "Bisa mutar, mendekat, dan miring.", tag: "casual", shot: "dutch", expressions: { claudecode: "kaget" } },
    ],
  },
  {
    id: "shift",
    seconds: 6,
    set: "terminal",
    cast: DUO,
    lines: [
      { who: "ganjar", from: 0.3, dur: 2.8, text: "Bayangan jatuh betulan ke meja.", tag: "casual", shot: "lowAngle", expressions: { ganjar: "mikir" }, motions: { ganjar: "mikir" } },
      { who: "claudecode", from: 3.3, dur: 2.4, text: "Dan lampunya ikut bergeser.", tag: "casual", shot: "highAngle", expressions: { claudecode: "senang" } },
    ],
  },
  {
    id: "cara",
    seconds: 6,
    set: "kelas",
    cast: [
      { character: "claudecode", expression: "netral", position: "kiri", place: "meja" },
      { character: "ganjar", expression: "netral", position: "kanan" },
    ],
    board: [
      { text: "Three.js + Remotion", at: 0.8 },
      { text: "Satu mesh per sisi kubus", at: 2.6 },
      { text: "Kamera perspektif asli", at: 4.2, hot: true },
    ],
    lines: [
      { who: "claudecode", from: 0.3, dur: 2.8, text: "Tiap sisi kubus jadi tekstur dari SVG.", tag: "casual", shot: "wide", expressions: { claudecode: "senang" } },
      { who: "ganjar", from: 3.4, dur: 2.4, text: "Wajahnya tetap sama persis.", tag: "casual", shot: "medium", expressions: { ganjar: "senang" } },
    ],
  },
  {
    id: "podcast",
    seconds: 6,
    set: "podcast",
    cast: DUO,
    lines: [
      { who: "ganjar", from: 0.3, dur: 2.6, text: "Sekarang ada ruang podcast juga.", tag: "casual", shot: "wide", expressions: { ganjar: "senang" }, motions: { ganjar: "lambai" } },
      { who: "claudecode", from: 3.2, dur: 2.4, text: "Lengkap sama mic dan headphone.", tag: "casual", shot: "medium", expressions: { claudecode: "senang" } },
    ],
  },
  {
    id: "closing",
    seconds: 5,
    set: "mejaMalam",
    cast: DUO,
    lines: [
      { who: "ganjar", from: 0.3, dur: 2.2, text: "Jadi, mau coba?", tag: "casual", shot: "reveal", expressions: { ganjar: "senang" }, motions: { ganjar: "lambai" } },
      { who: "claudecode", from: 2.8, dur: 2.0, text: "Ayo render.", tag: "casual", shot: "wide", expressions: { claudecode: "senang" } },
    ],
  },
];
