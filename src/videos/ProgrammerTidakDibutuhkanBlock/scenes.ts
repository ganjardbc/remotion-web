import type { BlockScene } from "../../block-reels-3d";

// Data scene ProgrammerTidakDibutuhkanBlock: podcast 3D satir antara Ganjar (narasumber, kiri, di balik meja) dan Claude Code (kanan, di atas meja).
// Semua scene memakai set "podcast"; variasi visual dari shot kamera, ekspresi, reaksi pendengar, dan gesture.
// Durasi `dur` hanya perkiraan sampai voiceover jadi.

const DUO = [
  { character: "ganjar", expression: "netral", position: "kiri" },
  { character: "claudecode", expression: "netral", position: "kanan" },
] as const;

export const BASE_SCENES: readonly BlockScene[] = [
  {
    id: "hook",
    seconds: 7,
    set: "podcast",
    cast: DUO,
    lines: [
      {
        who: "ganjar",
        from: 0.3,
        dur: 6.2,
        text: "Katanya sekarang programmer sudah tidak dibutuhkan, karena cukup membayar AI Rp350 ribu per bulan dan aplikasimu langsung jadi.",
        spoken: "Katanya sekarang programmer sudah tidak dibutuhkan, karena cukup membayar A.I. tiga ratus lima puluh ribu rupiah per bulan dan aplikasimu langsung jadi.",
        tag: "frustrated",
        shot: [{ at: 0, kind: "wide" }, { at: 2.4, kind: "medium" }],
        expressions: { ganjar: "kesal", claudecode: "serius" },
        motions: { ganjar: "pinggang" },
        reactions: [{ who: "claudecode", expression: "bingung", at: 4.5 }],
      },
    ],
  },
  {
    id: "relate",
    seconds: 9,
    set: "podcast",
    cast: DUO,
    lines: [
      {
        who: "claudecode",
        from: 0.3,
        dur: 4,
        text: "Itu benar, aku memang bisa membuatkan aplikasimu dalam hitungan menit.",
        tag: "deadpan",
        shot: "medium",
        expressions: { claudecode: "senang", ganjar: "serius" },
        motions: { claudecode: "tunjuk" },
      },
      {
        who: "ganjar",
        from: 4.6,
        dur: 4.2,
        text: "Nah, karena kelihatannya semudah itu, orang yang sok tahu jadi mengira programmer sudah tidak diperlukan lagi.",
        tag: "frustrated",
        shot: "medium",
        push: true,
        expressions: { ganjar: "kesal" },
        motions: { ganjar: "angkatBahu" },
      },
    ],
  },
  {
    id: "shift",
    seconds: 13,
    set: "podcast",
    cast: DUO,
    lines: [
      {
        who: "claudecode",
        from: 0.3,
        dur: 5.2,
        text: "Aplikasinya jadi dan bisa dibuka. Tapi hari ini datanya hilang, loginnya bisa dibobol, dan servernya mati jam dua pagi.",
        tag: "deadpan",
        shot: [{ at: 0, kind: "medium" }, { at: 2.6, kind: "dutch" }],
        expressions: { claudecode: "serius", ganjar: "serius" },
        reactions: [{ who: "ganjar", expression: "kaget", at: 3.6 }],
      },
      {
        who: "ganjar",
        from: 5.8,
        dur: 1.8,
        text: "Lalu siapa yang memperbaikinya?",
        tag: "curious",
        shot: "closeUp",
        expressions: { ganjar: "bingung" },
        motions: { ganjar: "angkatTangan" },
      },
      {
        who: "claudecode",
        from: 7.9,
        dur: 4.6,
        text: "Orang yang mengerti kodenya. Aku hanya menulis apa yang diminta, dan aku tidak ikut bertanggung jawab kalau hasilnya salah.",
        tag: "deadpan",
        shot: "lowAngle",
        push: true,
        expressions: { claudecode: "serius", ganjar: "mikir" },
      },
    ],
  },
  {
    id: "urgency",
    seconds: 7.5,
    set: "podcast",
    cast: DUO,
    lines: [
      {
        who: "ganjar",
        from: 0.3,
        dur: 6.2,
        text: "Tapi menulis kode itu baru sebagian pekerjaannya, dan bagian sisanya justru yang paling mahal kalau dilewatkan.",
        tag: "calm",
        shot: [{ at: 0, kind: "medium" }, { at: 3, kind: "highAngle" }],
        expressions: { ganjar: "mikir", claudecode: "netral" },
        motions: { ganjar: "mikir" },
      },
    ],
  },
  {
    id: "cara",
    seconds: 11,
    set: "podcast",
    cast: DUO,
    lines: [
      {
        who: "claudecode",
        from: 0.3,
        dur: 9.8,
        text: "Yang kamu beli seharga Rp350 ribu itu alat. Keputusan, keamanan, dan tanggung jawab tidak ikut terbeli, sama seperti membeli oven tidak otomatis membuatmu jadi koki.",
        spoken: "Yang kamu beli seharga tiga ratus lima puluh ribu rupiah itu alat. Keputusan, keamanan, dan tanggung jawab tidak ikut terbeli, sama seperti membeli oven tidak otomatis membuatmu jadi koki.",
        tag: "calmly",
        shot: [{ at: 0, kind: "wide" }, { at: 3.2, kind: "medium" }, { at: 6.4, kind: "closeUp" }],
        expressions: { claudecode: "serius", ganjar: "senang" },
        motions: { claudecode: "tunjuk" },
        reactions: [{ who: "ganjar", expression: "senang", at: 8.2 }],
      },
    ],
  },
  {
    id: "closing",
    seconds: 6,
    set: "podcast",
    cast: DUO,
    lines: [
      {
        who: "ganjar",
        from: 0.4,
        dur: 4,
        text: "AI bisa menulis kodenya, tapi yang menanggung akibatnya tetap manusia.",
        spoken: "Ei-Ai bisa menulis kodenya, tapi yang menanggung akibatnya tetap manusia.",
        tag: "firmly",
        shot: "closeUp",
        push: true,
        expressions: { ganjar: "serius", claudecode: "senang" },
      },
    ],
  },
  {
    id: "cta",
    seconds: 8.5,
    set: "podcast",
    cast: DUO,
    lines: [
      {
        who: "ganjar",
        from: 0.3,
        dur: 7.4,
        text: "Kalau kamu mau tahu cara menjaga aplikasi tetap hidup di produksi, bukan hanya membuatnya, ikuti aku.",
        tag: "warmly",
        shot: [{ at: 0, kind: "medium" }, { at: 4, kind: "wide" }],
        expressions: { ganjar: "senang", claudecode: "senang" },
        motions: { ganjar: "lambai" },
      },
    ],
  },
];
