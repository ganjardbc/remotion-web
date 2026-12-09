import type { BlockScene } from "../../block-reels-3d";

// Data scene KodeUntukAiBlock: podcast 3D antara Robot (host di atas meja kanan) dan Ganjar (narasumber di balik meja kiri).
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
        dur: 3.4,
        text: "Menurutmu, aturan clean code yang lama masih relevan nggak sekarang?",
        tag: "curious",
        shot: [{ at: 0, kind: "wide" }, { at: 1.7, kind: "medium" }],
        expressions: { robot: "mikir", ganjar: "serius" },
        motions: { robot: "tunjuk" },
      },
      {
        who: "ganjar",
        from: 3.9,
        dur: 2.6,
        text: "Masih, tapi sekarang yang baca kode bukan cuma manusia.",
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
    seconds: 8.2,
    set: "podcast",
    cast: PODCAST_CAST,
    lines: [
      {
        who: "ganjar",
        from: 0.3,
        dur: 7.5,
        text: "Dulu kita merapikan nama variabel dan memecah fungsi supaya rekan satu tim nggak pusing waktu baca kode kita.",
        tag: "calm",
        shot: "overShoulder",
        expressions: { ganjar: "netral", robot: "serius" },
        motions: { ganjar: "mikir" },
      },
    ],
  },
  {
    id: "shift",
    seconds: 9.2,
    set: "podcast",
    cast: PODCAST_CAST,
    lines: [
      {
        who: "ganjar",
        from: 0.3,
        dur: 8.4,
        text: "Sekarang kalau susunan file berantakan dan alur kodenya membingungkan, AI juga ikut bingung lalu nebak-nebak sampai merusak fitur lain.",
        spoken: "Sekarang kalau susunan fail berantakan dan alur kodenya membingungkan, Ei Ai juga ikut bingung lalu nebak-nebak sampai merusak fitur lain.",
        tag: "calm",
        shot: [{ at: 0, kind: "medium" }, { at: 4.3, kind: "dutch" }],
        expressions: { ganjar: "kesal" },
        motions: { ganjar: "garukKepala" },
        reactions: [{ who: "robot", expression: "sedih", at: 4.6 }],
        sfx: [{ name: "record_scratch", at: 4.1, volume: 0.35 }],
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
        dur: 2.6,
        text: "Berarti cara nulis kodenya harus berubah?",
        tag: "curious",
        shot: "medium",
        expressions: { robot: "bingung" },
        motions: { robot: "angkatTangan" },
      },
      {
        who: "ganjar",
        from: 3.1,
        dur: 6.3,
        text: "Iya, kode yang rapi, batas antar bagian yang jelas, dan catatan soal tujuan fiturnya bikin si AI jauh lebih tepat waktu bantu kamu ngoding.",
        spoken: "Iya, kode yang rapi, batas antar bagian yang jelas, dan catatan soal tujuan fiturnya bikin si Ei-Ai jauh lebih tepat waktu bantu kamu ngoding.",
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
        text: "Kode yang rapi hari ini bukan cuma buat bikin rekan tim nyaman, tapi juga supaya AI nggak salah paham waktu ngubah project-mu.",
        spoken: "Kode yang rapi hari ini bukan cuma buat bikin rekan tim nyaman, tapi juga supaya éi-ai nggak salah paham waktu ngubah project-mu.",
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
        text: "Catat tuh. Follow akun ini biar cara kamu ngoding bareng AI makin rapi dan aman.",
        spoken: "Catat tuh. Follow akun ini biar cara kamu ngoding bareng Ei Ai makin rapi dan aman.",
        tag: "warm",
        shot: "wide",
        expressions: { robot: "senang", ganjar: "senang" },
        motions: { robot: "lambai" },
      },
    ],
  },
];
