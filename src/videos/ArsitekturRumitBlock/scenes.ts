import type { BlockScene } from "../../block-reels-3d";

// Data scene ArsitekturRumitBlock: podcast 3D antara Robot (host di atas meja kanan) dan Ganjar (narasumber di balik meja kiri).
// Semua scene memakai set "podcast" (studio akustik malam, meja + mic + headphone). Variasi visual dari shot kamera, ekspresi,
// reaksi pendengar, gesture, dan SFX.

const PODCAST_CAST = [
  { character: "ganjar", expression: "netral", position: "kiri" },
  { character: "robot", expression: "netral", position: "kanan" },
] as const;

export const BASE_SCENES: readonly BlockScene[] = [
  {
    id: "hook",
    seconds: 6.8,
    set: "podcast",
    cast: PODCAST_CAST,
    lines: [
      {
        who: "robot",
        from: 0.3,
        dur: 3.6,
        text: "Kenapa sih developer suka banget pakai arsitektur rumit buat proyek kecil?",
        tag: "curious",
        shot: [{ at: 0, kind: "wide" }, { at: 1.8, kind: "medium" }],
        expressions: { robot: "mikir", ganjar: "serius" },
        motions: { robot: "tunjuk" },
      },
      {
        who: "ganjar",
        from: 4.1,
        dur: 2.4,
        text: "Karena kelihatannya keren, padahal itu jadi beban.",
        tag: "calm",
        shot: "closeUp",
        push: true,
        expressions: { ganjar: "serius" },
        reactions: [{ who: "robot", expression: "kaget", at: 1.2 }],
      },
    ],
  },
  {
    id: "relate",
    seconds: 8.5,
    set: "podcast",
    cast: PODCAST_CAST,
    lines: [
      {
        who: "ganjar",
        from: 0.3,
        dur: 7.8,
        text: "Penggunanya baru sepuluh orang, tapi sistemnya sudah dipecah-pecah jadi banyak layanan rumit yang sebenarnya belum dibutuhkan.",
        tag: "calm",
        shot: "overShoulder",
        expressions: { ganjar: "netral", robot: "serius" },
        motions: { ganjar: "mikir" },
      },
    ],
  },
  {
    id: "shift",
    seconds: 9.0,
    set: "podcast",
    cast: PODCAST_CAST,
    lines: [
      {
        who: "ganjar",
        from: 0.3,
        dur: 8.2,
        text: "Apalagi sekarang AI bisa bikinin semuanya dalam hitungan menit, padahal tiap kerumitan itu tetap kamu yang harus merawatnya tiap bulan.",
        spoken: "Apalagi sekarang éi-ai bisa bikinin semuanya dalam hitungan menit, padahal tiap kerumitan itu tetap kamu yang harus merawatnya tiap bulan.",
        tag: "calm",
        shot: [{ at: 0, kind: "medium" }, { at: 4.2, kind: "dutch" }],
        expressions: { ganjar: "kesal" },
        motions: { ganjar: "garukKepala" },
        reactions: [{ who: "robot", expression: "sedih", at: 4.5 }],
        sfx: [{ name: "record_scratch", at: 4.0, volume: 0.35 }],
      },
    ],
  },
  {
    id: "jawab",
    seconds: 9.8,
    set: "podcast",
    cast: PODCAST_CAST,
    lines: [
      {
        who: "robot",
        from: 0.3,
        dur: 2.5,
        text: "Terus arsitektur yang pas itu gimana?",
        tag: "curious",
        shot: "medium",
        expressions: { robot: "bingung" },
        motions: { robot: "angkatTangan" },
      },
      {
        who: "ganjar",
        from: 3.1,
        dur: 6.3,
        text: "Pakai struktur paling sederhana yang bisa jalan rapi hari ini, baru dipecah kalau jumlah pengguna dan masalahnya memang sudah menuntut.",
        tag: "calm",
        shot: "lowAngle",
        push: true,
        expressions: { ganjar: "senang" },
        motions: { ganjar: "tunjuk" },
        reactions: [{ who: "robot", expression: "senang", at: 4.0 }],
        sfx: [{ name: "ding", at: 4.2, volume: 0.35 }],
      },
    ],
  },
  {
    id: "closing",
    seconds: 7.8,
    set: "podcast",
    cast: PODCAST_CAST,
    lines: [
      {
        who: "ganjar",
        from: 0.3,
        dur: 7.0,
        text: "Tugas developer bukan pamer seberapa rumit sistem yang bisa dibangun, tapi seberapa sederhana masalah rumit bisa diselesaikan.",
        tag: "calm",
        shot: [{ at: 0, kind: "overShoulder" }, { at: 3.4, kind: "closeUp" }],
        push: true,
        expressions: { ganjar: "serius" },
        motions: { ganjar: "pinggang" },
        reactions: [{ who: "robot", expression: "senang", at: 4.5 }],
      },
    ],
  },
  {
    id: "cta",
    seconds: 5.5,
    set: "podcast",
    cast: PODCAST_CAST,
    lines: [
      {
        who: "robot",
        from: 0.3,
        dur: 4.8,
        text: "Setuju. Follow akun ini buat bahasan arsitektur dan cara berpikir developer lainnya.",
        tag: "warm",
        shot: "wide",
        expressions: { robot: "senang", ganjar: "senang" },
        motions: { robot: "lambai" },
      },
    ],
  },
];
