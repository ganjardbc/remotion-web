import type { BlockScene } from "../../block-reels-3d";

// Data scene GagalInterviewBlock: podcast 3D antara Robot (host di atas meja kanan) dan Ganjar (narasumber di balik meja kiri).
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
        text: "Banyak yang portofolionya penuh project keren, tapi tetap gagal interview. Kenapa?",
        tag: "curious",
        shot: [{ at: 0, kind: "wide" }, { at: 1.8, kind: "medium" }],
        expressions: { robot: "mikir", ganjar: "serius" },
        motions: { robot: "tunjuk" },
      },
      {
        who: "ganjar",
        from: 4.1,
        dur: 2.4,
        text: "Karena mereka nggak bisa jelasin kodenya sendiri.",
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
        text: "Sekarang bikin aplikasi yang tampilannya rapi dan fiturnya lengkap pakai AI itu gampang banget, jadi CV terlihat meyakinkan.",
        spoken: "Sekarang bikin aplikasi yang tampilannya rapi dan fiturnya lengkap pakai éi-ai itu gampang banget, jadi si-vi terlihat meyakinkan.",
        tag: "calm",
        shot: "overShoulder",
        expressions: { ganjar: "netral", robot: "serius" },
        motions: { ganjar: "angkatBahu" },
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
        text: "Masalahnya muncul pas interview teknis, karena begitu ditanya kenapa kode itu dibuat seperti itu atau apa risikonya, mereka langsung bingung.",
        tag: "calm",
        shot: [{ at: 0, kind: "medium" }, { at: 4.2, kind: "dutch" }],
        expressions: { ganjar: "kesal" },
        motions: { ganjar: "facepalm" },
        reactions: [{ who: "robot", expression: "bingung", at: 4.5 }],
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
        text: "Jadi bukan salah pakai AI-nya ya?",
        spoken: "Jadi bukan salah pakai Ei Ai-nya ya?",
        tag: "curious",
        shot: "medium",
        expressions: { robot: "bingung" },
        motions: { robot: "angkatTangan" },
      },
      {
        who: "ganjar",
        from: 3.1,
        dur: 6.3,
        text: "Bukan, yang bikin gagal itu kalau kamu cuma nyuruh AI nulis kode tanpa benar-benar paham cara kerjanya.",
        spoken: "Bukan, yang bikin gagal itu kalau kamu cuma nyuruh Ei Ai nulis kode tanpa benar-benar paham cara kerjanya.",
        tag: "calm",
        shot: "lowAngle",
        push: true,
        expressions: { ganjar: "serius" },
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
        text: "Di era AI, perusahaan nggak cuma nyari orang yang cepat bikin kode, tapi yang paham kenapa kode itu ditulis dan cara merawatnya.",
        spoken: "Di era Ei Ai, perusahaan nggak cuma nyari orang yang cepat bikin kode, tapi yang paham kenapa kode itu ditulis dan cara merawatnya.",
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
        text: "Setuju banget. Follow akun ini biar kamu makin siap menghadapi interview developer era AI.",
        spoken: "Setuju banget. Follow akun ini biar kamu makin siap menghadapi interview developer era Ei Ai.",
        tag: "warm",
        shot: "wide",
        expressions: { robot: "senang", ganjar: "senang" },
        motions: { robot: "lambai" },
      },
    ],
  },
];
