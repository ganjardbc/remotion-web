import type React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../../Backdrop";
import { DESK_TOP, H, Layer, Lighting, SETS, W } from "../../block-reels";
import { Icon } from "../../icons";
import { useTheme } from "../../themes";
import { Enter } from "../../motion";
import { NARRATOR_MODES, SAFE_RIGHT, ZONES } from "../../reelsLayout";
import { at, FPS, LEAD, NARRATOR, SCENE_IDS, WORLD, type SceneId } from "./config";

const EASE = Easing.bezier(0.2, 0.8, 0.2, 1);
// Jarak naik gerak masuk judul (px), bukan posisi layar.
const RISE = 44;

// Waktu cue ditulis dalam detik sejak suara mulai; LEAD menggeser ke frame lokal scene.
export const cue = (s: number): number => Math.round(s * FPS) + LEAD;

// `when(frasa)` = detik saat frasa diucapkan di scene ini, `p(detik, durasi)` = progres 0..1 dengan ease-out.
export const useCue = (
  id: SceneId,
): { readonly frame: number; readonly when: (phrase: string) => number; readonly p: (start: number, dur?: number) => number } => {
  const frame = useCurrentFrame();
  const p = (start: number, dur = 0.6): number =>
    interpolate(frame, [cue(start), cue(start + dur)], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE,
    });
  return { frame, when: (phrase) => at(id, phrase), p };
};

// Latar dunia: kantor malam dari Reels block (SETS.kantor: menara berjendela menyala, papan dinding redup) di dua lapisan paralaks,
// dengan lantai kantor di bawah garis FLOOR_TOP tempat karakter berdiri. Kamera bergeser sangat pelan, dan titik awalnya berbeda
// per scene supaya komposisi latar tidak persis sama di scene berurutan.
const OFFICE = SETS.kantor;
// Garis depan lantai (permukaan meja) diturunkan 100 px dari DESK_TOP bawaan set kantor.
const FLOOR_TOP = DESK_TOP + 100;
const CAM_START = [-30, 40, -50, 30, -40, 50, -20, 40, -30] as const;
const World: React.FC<{ readonly id: SceneId }> = ({ id }) => {
  const frame = useCurrentFrame();
  const world = WORLD[id];
  if (world !== "kantor") return <Backdrop variant={world.flat} label={`${String(SCENE_IDS.indexOf(id) + 1).padStart(2, "0")} / ${String(SCENE_IDS.length).padStart(2, "0")}`} />;
  const dir = SCENE_IDS.indexOf(id) % 2 === 0 ? 1 : -1;
  const cam = { tx: CAM_START[SCENE_IDS.indexOf(id)] + dir * frame * 0.12, ty: 0, z: 1.04 };
  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: OFFICE.bg }} />
      <Layer cam={cam} p={0.28}>
        <OFFICE.Far />
      </Layer>
      <Layer cam={cam} p={0.6}>
        <OFFICE.Mid />
      </Layer>
      {/* Peredup di atas garis lantai: jendela menyala tetap terlihat samar, tapi judul dan kartu tetap terbaca (kontras teks). */}
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: FLOOR_TOP, background: "linear-gradient(rgba(5,9,20,0.82), rgba(5,9,20,0.62))" }} />
      <div style={{ position: "absolute", left: 0, top: FLOOR_TOP, width: W, height: H - FLOOR_TOP, background: `linear-gradient(${OFFICE.deskTop}, ${OFFICE.deskFront} 55%)`, borderTop: `6px solid ${OFFICE.deskEdge}`, boxSizing: "border-box" }} />
      <Lighting set="kantor" />
    </>
  );
};

// Area konten: dari ZONES.contentTop sampai batas bawah mode narator scene ini (NARRATOR di config.ts); subtitle dan karakter di bawahnya.
export const Frame: React.FC<{ readonly id: SceneId; readonly children: React.ReactNode }> = ({ id, children }) => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: "clamp" });
  const bottom = NARRATOR_MODES[NARRATOR[id].mode].contentBottom;
  // Semua scene memakai lebar konten yang sama (margin SAFE_RIGHT di kiri dan kanan, sama dengan subtitle): konten simetris di tengah
  // dan tidak tertutup kolom tombol platform (kanan, mulai sekitar y 1100). Jangan ubah per mode atau per scene.
  const side = SAFE_RIGHT;
  return (
    <>
      <World id={id} />
      <div
        style={{
          position: "absolute",
          left: side,
          right: side,
          top: ZONES.contentTop,
          height: bottom - ZONES.contentTop,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "stretch",
          gap: 36,
          opacity: fade,
        }}
      >
        {children}
      </div>
    </>
  );
};

export const Headline: React.FC<{
  readonly delay: number;
  readonly size?: number;
  readonly muted?: boolean;
  readonly name?: string;
  readonly x?: number;
  readonly y?: number;
  readonly children: React.ReactNode;
}> = ({ delay, size = 104, muted, name = "Headline", x = 0, y = RISE, children }) => {
  const t = useTheme();
  return (
    <Enter
      name={name}
      delay={delay}
      x={x}
      y={y}
      style={{
        textAlign: "center",
        textWrap: "balance",
        fontFamily: t.fonts.heading,
        fontWeight: muted ? 600 : t.type.headlineWeight,
        fontSize: Math.round(size * t.type.scale),
        lineHeight: 1.12,
        letterSpacing: `${t.type.tracking}em`,
        color: muted ? t.colors.groundTextMuted : t.colors.groundText,
      }}
    >
      {children}
    </Enter>
  );
};

export const Accent: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => {
  const t = useTheme();
  return <span style={{ color: t.colors.groundEmphasis }}>{children}</span>;
};


// Pil kecil berhuruf mono, mis. nama produk atau perintah.
export const Chip: React.FC<{ readonly delay: number; readonly name: string; readonly children: React.ReactNode }> = ({ delay, name, children }) => {
  const t = useTheme();
  return (
    <Enter name={name} delay={delay} y={30} style={{ display: "flex", justifyContent: "center" }}>
      <div style={{ padding: "12px 36px", borderRadius: 999, backgroundColor: t.colors.groundChipBg, color: t.colors.groundChipText, fontFamily: t.fonts.mono, fontWeight: 700, fontSize: 40 }}>
        {children}
      </div>
    </Enter>
  );
};


export const GithubMark: React.FC<{ readonly size: number; readonly color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

// ---------- Komponen visual: bengkel gambar teknik ----------

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
// Semua `start`, `at`, dan `delay` di bawah adalah frame lokal scene (hasil cue()).
const ramp = (frame: number, start: number, dur: number): number => interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing: EASE });

// Contoh dial-indicator dari repo Anatomy (900 x 674).
const FIGURE = "anatomy/dial-indicator.webp";

// Garis figur aslinya pucat; dipertegas supaya terbaca di layar ponsel.
const LINE_BOOST = "brightness(0.82) contrast(1.6)";

// Potongan gambar: titik (ox, oy) dalam persen tetap di tempatnya saat diperbesar `zoom` kali.
const Crop: React.FC<{ readonly zoom?: number; readonly ox?: number; readonly oy?: number; readonly height: number }> = ({ zoom = 1, ox = 50, oy = 50, height }) => {
  const t = useTheme();
  return (
    <div style={{ height, overflow: "hidden", backgroundColor: t.colors.onPrimary }}>
      <Img src={staticFile(FIGURE)} style={{ width: "100%", height: "100%", objectFit: "contain", filter: LINE_BOOST, transformOrigin: `${ox}% ${oy}%`, scale: String(zoom) }} />
    </div>
  );
};

// Lembar gambar teknik (hook): figur utuh, lalu mendekat ke jarum mulai `zoomAt`.
export const DrawingSheet: React.FC<{ readonly delay: number; readonly zoomAt: number }> = ({ delay, zoomAt }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const k = ramp(frame, zoomAt, 40);
  return (
    <Enter name="Lembar gambar" delay={delay} y={50} style={{ padding: 14, borderRadius: t.radius.card, backgroundColor: t.colors.onPrimary, boxShadow: t.shadows.lift }}>
      <div style={{ border: `3px solid ${t.code.line}` }}>
        <Crop height={450} zoom={1.45 + 1.1 * k} ox={59} oy={44} />
        <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 18px", borderTop: `3px solid ${t.code.line}`, fontFamily: t.fonts.mono, fontWeight: 700, fontSize: 26, color: t.code.bg }}>
          <span>DIAL INDICATOR</span>
          <span>gambar: wheresryan22</span>
        </div>
      </div>
    </Enter>
  );
};

// Perakitan isometrik: balok turun satu per satu dari belakang ke depan; balok terakhir bersorot oranye.
export const Assembly: React.FC<{ readonly ats: readonly number[] }> = ({ ats }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  // [x, y] pusat sisi atas, setengah lebar, tinggi; urutan = urutan gambar (belakang ke depan).
  const blocks: readonly (readonly [number, number, number, number])[] = [
    [400, 330, 300, 40],
    [280, 210, 90, 110],
    [440, 270, 80, 70],
    [520, 340, 70, 45],
  ];
  return (
    <svg width="100%" viewBox="0 0 800 560">
      {blocks.map(([x, y, w, h], i) => {
        const k = ramp(frame, ats[i], 14);
        const hot = i === blocks.length - 1;
        const edge = { stroke: hot ? t.colors.accent : t.colors.onPrimary, strokeWidth: hot ? 7 : 3, strokeLinejoin: "round" as const };
        const v = w / 2;
        return (
          <g key={i} opacity={k} transform={`translate(0 ${(1 - k) * -90})`}>
            <path d={`M${x - w} ${y} L${x} ${y + v} L${x} ${y + v + h} L${x - w} ${y + h} Z`} fill={t.colors.primary} {...edge} />
            <path d={`M${x + w} ${y} L${x} ${y + v} L${x} ${y + v + h} L${x + w} ${y + h} Z`} fill={t.colors.primaryDark} {...edge} />
            <path d={`M${x} ${y - v} L${x + w} ${y} L${x} ${y + v} L${x - w} ${y} Z`} fill={t.colors.primarySoft} {...edge} />
          </g>
        );
      })}
    </svg>
  );
};

// Jangka sorong: rahang geser menutup ke benda, lalu hasil ukurnya tampil.
export const Caliper: React.FC<{ readonly delay: number; readonly closeAt: number; readonly label: string; readonly value: React.ReactNode; readonly hot?: boolean }> = ({ delay, closeAt, label, value, hot }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const k = ramp(frame, closeAt, 18);
  const jaw: React.CSSProperties = { position: "absolute", top: 0, width: 22, height: 150, borderRadius: 6, backgroundColor: t.code.text };
  return (
    <Enter name={label} delay={delay} x={-60} y={0}>
      <div style={{ position: "relative", height: 150 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 36, borderRadius: 6, background: `repeating-linear-gradient(90deg, transparent 0 46px, ${t.code.bg} 46px 49px) 0 0 / 100% 55% no-repeat, ${t.code.text}` }} />
        <div style={{ ...jaw, left: 0 }} />
        <div style={{ position: "absolute", left: 22, top: 56, width: 470, height: 94, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 10, backgroundColor: t.code.raised, border: `2px solid ${t.code.line}`, fontFamily: t.fonts.heading, fontWeight: 800, fontSize: 40, color: t.code.text }}>{label}</div>
        <div style={{ ...jaw, left: 494 + (1 - k) * 90 }} />
        <div style={{ position: "absolute", right: 0, top: 70, fontFamily: t.fonts.mono, fontWeight: 700, fontSize: 40, opacity: k, color: hot ? t.colors.accent : t.colors.groundText }}>{value}</div>
      </div>
    </Enter>
  );
};

// Teks mengetik huruf demi huruf.
const Typed: React.FC<{ readonly start: number; readonly dur: number; readonly text: string }> = ({ start, dur, text }) => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [start, start + dur], [0, 1], clamp);
  return <span>{text.slice(0, Math.round(k * text.length))}</span>;
};

// Surat perintah kerja: perintah diketik, lalu stempel "TERPASANG" menimpa sudutnya.
export const WorkOrder: React.FC<{ readonly delay: number; readonly typeAt: number; readonly stampAt: number; readonly command: string }> = ({ delay, typeAt, stampAt, command }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const k = ramp(frame, stampAt, 10);
  return (
    <Enter name="Perintah kerja" delay={delay} y={50} style={{ position: "relative", padding: "26px 34px 90px", borderRadius: t.radius.card, backgroundColor: t.colors.onPrimary, boxShadow: t.shadows.lift, fontFamily: t.fonts.mono, color: t.code.bg }}>
      <div style={{ fontSize: 28, fontWeight: 700, paddingBottom: 14, borderBottom: `3px solid ${t.code.bg}` }}>PERINTAH KERJA</div>
      <div style={{ marginTop: 20, minHeight: 130, fontSize: 34, fontWeight: 600, lineHeight: 1.45 }}>
        $ <Typed start={typeAt} dur={60} text={command} />
      </div>
      <div style={{ position: "absolute", right: 30, bottom: 20, padding: "8px 24px", borderRadius: 12, border: `6px solid ${t.colors.accent}`, fontWeight: 800, fontSize: 34, rotate: "-7deg", opacity: k, scale: String(1.4 - 0.4 * k) }}>TERPASANG</div>
    </Enter>
  );
};

// Etiket gambar teknik berisi prompt; baris kata kunci disorot oranye.
export const TitleBlock: React.FC<{ readonly delay: number; readonly rows: readonly (readonly [string, string, number, boolean?])[] }> = ({ delay, rows }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  return (
    <Enter name="Etiket" delay={delay} y={50} style={{ borderRadius: t.radius.card, overflow: "hidden", backgroundColor: t.code.raised, border: `3px solid ${t.code.text}` }}>
      {rows.map(([key, value, at, hot], i) => (
        <div key={key} style={{ display: "flex", borderTop: i ? `3px solid ${t.code.text}` : "none" }}>
          <div style={{ width: 170, padding: "22px 20px", borderRight: `3px solid ${t.code.text}`, fontFamily: t.fonts.body, fontWeight: 700, fontSize: 28, color: t.code.muted }}>{key}</div>
          <div style={{ flex: 1, minHeight: 56, padding: "22px 24px", fontFamily: t.fonts.mono, fontWeight: 700, fontSize: 34, lineHeight: 1.35, color: t.code.text, boxShadow: hot && frame >= at ? `inset 0 0 0 5px ${t.colors.accent}` : "none" }}>
            <Typed start={at} dur={Math.max(10, value.length)} text={value} />
          </div>
        </div>
      ))}
    </Enter>
  );
};

// Lemari laci: tiap laci tertarik keluar pada waktunya; laci yang terakhir dibuka bersorot oranye.
export const Drawers: React.FC<{ readonly drawers: readonly (readonly [string, string, number])[] }> = ({ drawers }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const active = drawers.reduce((a, [, , at], i) => (frame >= at ? i : a), -1);
  return (
    <Enter name="Lemari" delay={8} y={50} style={{ display: "flex", flexDirection: "column", gap: 18, padding: 24, borderRadius: t.radius.large, backgroundColor: t.code.bg, border: `3px solid ${t.code.line}` }}>
      {drawers.map(([name, desc, at], i) => {
        const k = ramp(frame, at, 14);
        return (
          <div key={name} style={{ display: "flex", alignItems: "center", gap: 24, padding: "24px 28px", borderRadius: t.radius.card, backgroundColor: t.code.raised, border: `5px solid ${i === active ? t.colors.accent : t.code.line}`, translate: `${k * 10}px 0` }}>
            <div style={{ width: 70, height: 14, borderRadius: 7, backgroundColor: t.code.text }} />
            <div style={{ fontFamily: t.fonts.heading, fontWeight: 800, fontSize: 46, color: t.code.text, width: 220 }}>{name}</div>
            <div style={{ flex: 1, fontFamily: t.fonts.body, fontWeight: 500, fontSize: 30, color: t.code.muted, opacity: k }}>{desc}</div>
          </div>
        );
      })}
    </Enter>
  );
};

// Pemeriksaan sambungan: kaca pembesar menyusuri figur, lalu berkas hasil keluar.
export const Inspect: React.FC<{ readonly delay: number; readonly start: number; readonly fileAt: number }> = ({ delay, start, fileAt }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  // Titik sambungan pada figur (persen): klem tiang, mistar, balok ukur, lalu berhenti di jarum.
  const xs = [35.5, 30, 58, 58];
  const ys = [23, 60, 61, 43];
  const times = xs.map((_, i) => start + i * 24);
  const x = interpolate(frame, times, xs, { ...clamp, easing: EASE });
  const y = interpolate(frame, times, ys, { ...clamp, easing: EASE });
  const k = ramp(frame, fileAt, 14);
  // Ukuran kotak figur tetap supaya posisi lensa pas dengan gambar.
  const W_FIG = 660;
  const H_FIG = (W_FIG * 674) / 900;
  const R = 105;
  const Z = 2.4;
  return (
    <>
      <Enter name="Figur" delay={delay} y={50} style={{ alignSelf: "center", position: "relative", width: W_FIG, height: H_FIG, backgroundColor: t.colors.onPrimary, borderRadius: t.radius.card }}>
        <Img src={staticFile(FIGURE)} style={{ width: W_FIG, height: H_FIG, borderRadius: t.radius.card, filter: LINE_BOOST }} />
        <div style={{ position: "absolute", left: (x / 100) * W_FIG - R, top: (y / 100) * H_FIG - R, width: R * 2, height: R * 2, borderRadius: 999, border: `9px solid ${t.colors.accent}`, boxSizing: "border-box", overflow: "hidden", backgroundColor: t.colors.onPrimary, boxShadow: t.shadows.lift }}>
          <Img src={staticFile(FIGURE)} style={{ position: "absolute", width: W_FIG * Z, height: H_FIG * Z, maxWidth: "none", filter: LINE_BOOST, left: R - 9 - (x / 100) * W_FIG * Z, top: R - 9 - (y / 100) * H_FIG * Z }} />
        </div>
      </Enter>
      <div style={{ alignSelf: "center", display: "flex", alignItems: "center", gap: 14, padding: "14px 28px", borderRadius: 999, backgroundColor: t.colors.groundChipBg, color: t.colors.groundChipText, fontFamily: t.fonts.mono, fontWeight: 700, fontSize: 34, opacity: k, translate: `0 ${(1 - k) * -40}px` }}>
        <Icon name="fileText" size={36} color={t.colors.groundChipText} /> figure.html
      </div>
    </>
  );
};

// Kipas lembar gambar: tiap lembar menyorot bagian figur yang berbeda, terbuka dari tengah lalu mengayun pelan.
export const SheetFan: React.FC<{ readonly start: number }> = ({ start }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  // [perbesaran, titik x, titik y]; lembar tengah = figur utuh.
  const sheets: readonly (readonly [number, number, number])[] = [
    [3.4, 36, 24],
    [4, 58, 43],
    [1.9, 54, 46],
    [4, 58, 61],
    [3.4, 33, 46],
  ];
  const mid = (sheets.length - 1) / 2;
  return (
    <div style={{ position: "relative", height: 300 }}>
      {sheets.map(([zoom, ox, oy], i) => {
        const side = i - mid;
        const k = ramp(frame, start + (mid - Math.abs(side)) * 3, 22);
        return (
          <div key={i} style={{ position: "absolute", left: "50%", top: 24, width: 300, marginLeft: -150, overflow: "hidden", borderRadius: t.radius.card, border: `5px solid ${t.code.line}`, boxShadow: t.shadows.lift, zIndex: 10 - Math.abs(side) * 2, opacity: k, translate: `${side * 120 * k}px ${Math.abs(side) * 22 * k + Math.sin(frame / 22 + i) * 5}px`, rotate: `${side * 7 * k}deg`, scale: String(1 - Math.abs(side) * 0.07) }}>
            <Crop height={200} zoom={zoom} ox={ox} oy={oy} />
            <div style={{ padding: "6px 12px", backgroundColor: t.code.raised, fontFamily: t.fonts.mono, fontWeight: 700, fontSize: 24, color: t.code.text, textAlign: side > 0 ? "right" : "left" }}>Fig {i + 1}</div>
          </div>
        );
      })}
    </div>
  );
};

export const FollowPill: React.FC<{ readonly delay: number }> = ({ delay }) => {
  const t = useTheme();
  return (
    <Enter name="Follow" delay={delay} y={40} style={{ display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "20px 36px", borderRadius: 999, whiteSpace: "nowrap", backgroundColor: t.colors.groundChipBg, color: t.colors.groundChipText, fontFamily: t.fonts.heading, fontWeight: 800, fontSize: 36, border: `5px solid ${t.colors.accent}`, boxShadow: t.shadows.lift }}>
        <Icon name="userPlus" size={44} color={t.colors.groundChipText} />
        Follow @ganjar_hadiatna
      </div>
    </Enter>
  );
};
