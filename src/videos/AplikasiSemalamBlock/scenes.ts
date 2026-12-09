import type { BlockScene } from "../../block-reels-3d";

// Data scene AplikasiSemalamBlock: podcast 3D antara Robot (host di atas meja kanan) dan Ganjar (narasumber di balik meja kiri).
// Semua scene memakai set "podcast" (studio akustik malam, meja + mic + headphone). Variasi visual dari shot kamera, ekspresi,
// reaksi pendengar, gesture, dan SFX.

const PODCAST_CAST = [
  { character: "ganjar", expression: "netral", position: "kiri" },
  { character: "robot", expression: "netral", position: "kanan" },
] as const;

export const BASE_SCENES: readonly BlockScene[] = [
  {
    id: "hook",
    seconds: 7.0,
    set: "podcast",
    cast: PODCAST_CAST,
    lines: [
      {
        who: "robot",
        from: 0.3,
        dur: 3.7,
        text: "Sekarang bikin aplikasi pakai AI cuma butuh semalam. Berarti semua orang bisa punya produk?",
        spoken: "Sekarang bikin aplikasi pakai Ei Ai cuma butuh semalam. Berarti semua orang bisa punya produk?",
        tag: "curious",
        shot: [{ at: 0, kind: "wide" }, { at: 1.8, kind: "medium" }],
        expressions: { robot: "senang", ganjar: "serius" },
        motions: { robot: "tunjuk" },
      },
      {
        who: "ganjar",
        from: 4.2,
        dur: 2.5,
        text: "Bikinnya memang gampang, yang susah itu bikin orang mau pakai.",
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
    seconds: 8.8,
    set: "podcast",
    cast: PODCAST_CAST,
    lines: [
      {
        who: "ganjar",
        from: 0.3,
        dur: 8.1,
        text: "Banyak developer semangat banget bikin side project dalam hitungan jam, langsung tayang online, tapi pas dirilis ternyata sepi dan nggak ada yang balik lagi.",
        tag: "calm",
        shot: "overShoulder",
        expressions: { ganjar: "sedih", robot: "serius" },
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
        text: "Soalnya kita sering jatuh cinta sama canggihnya teknologi, tapi lupa nanya apakah masalah yang kita selesaikan itu benar-benar dirasakan orang.",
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
        text: "Terus harus mulai dari mana dong?",
        tag: "curious",
        shot: "medium",
        expressions: { robot: "bingung" },
        motions: { robot: "angkatTangan" },
      },
      {
        who: "ganjar",
        from: 3.1,
        dur: 6.3,
        text: "Mulai dari masalah nyata yang paling bikin orang kesal, lalu buang fitur yang nggak penting biar aplikasimu gampang dipakai sejak pertama dibuka.",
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
    seconds: 8.0,
    set: "podcast",
    cast: PODCAST_CAST,
    lines: [
      {
        who: "ganjar",
        from: 0.3,
        dur: 7.2,
        text: "AI memang bikin kita ngebut nulis kode, tapi yang bikin produk bertahan tetap pemahaman kita soal kebutuhan orang yang memakainya.",
        spoken: "Éi-ai memang bikin kita ngebut nulis kode, tapi yang bikin produk bertahan tetap pemahaman kita soal kebutuhan orang yang memakainya.",
        tag: "calm",
        shot: [{ at: 0, kind: "overShoulder" }, { at: 3.5, kind: "closeUp" }],
        push: true,
        expressions: { ganjar: "serius" },
        motions: { ganjar: "pinggang" },
        reactions: [{ who: "robot", expression: "senang", at: 4.6 }],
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
        text: "Dalam banget. Follow akun ini buat bahasan produk dan dunia developer lainnya.",
        tag: "warm",
        shot: "wide",
        expressions: { robot: "senang", ganjar: "senang" },
        motions: { robot: "lambai" },
      },
    ],
  },
];
