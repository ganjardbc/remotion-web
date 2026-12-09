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
const CAM_START = [-30, 40, -50, 30, -40, 50, -20, 40] as const;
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
  readonly children: React.ReactNode;
}> = ({ delay, size = 104, muted, name = "Headline", children }) => {
  const t = useTheme();
  return (
    <Enter
      name={name}
      delay={delay}
      y={44}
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

// ---------- Komponen visual: ruang produksi film ----------

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
// Semua `start`, `at`, dan `delay` di bawah adalah frame lokal scene (hasil cue()).
const ramp = (frame: number, start: number, dur: number): number => interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing: EASE });

const useBox = (): React.CSSProperties => {
  const t = useTheme();
  return { borderRadius: t.radius.large, backgroundColor: t.code.raised, border: `2px solid ${t.code.line}`, boxShadow: t.shadows.lift };
};

// Teks mengetik huruf demi huruf.
export const Typed: React.FC<{ readonly start: number; readonly dur: number; readonly text: string }> = ({ start, dur, text }) => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [start, start + dur], [0, 1], clamp);
  return (
    <span>
      {text.slice(0, Math.round(k * text.length))}
      <span style={{ opacity: k < 1 || Math.floor(frame / 15) % 2 === 0 ? 1 : 0 }}>▌</span>
    </span>
  );
};

// Layar bioskop: cuplikan pertama disapu menjadi cuplikan kedua mulai `swapAt`. Cuplikan dari galeri Lemo Opuscar (Lemomo).
export const CinemaScreen: React.FC<{ readonly delay: number; readonly swapAt: number }> = ({ delay, swapAt }) => {
  const t = useTheme();
  const box = useBox();
  const frame = useCurrentFrame();
  const k = ramp(frame, swapAt, 24);
  const still: React.CSSProperties = { display: "block", width: "100%", aspectRatio: "531 / 296", objectFit: "cover" };
  return (
    <Enter name="Layar" delay={delay} y={50} style={{ ...box, padding: 18 }}>
      <div style={{ position: "relative", borderRadius: t.radius.card, overflow: "hidden" }}>
        <Img src={staticFile("filmkode/minyak.jpg")} style={still} />
        <Img src={staticFile("filmkode/miniatur.jpg")} style={{ ...still, position: "absolute", inset: 0, height: "100%", clipPath: `inset(0 ${(1 - k) * 100}% 0 0)` }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, fontFamily: t.fonts.body, fontWeight: 700, fontSize: 30, color: t.code.text }}>
        <span>{k < 0.5 ? "Cat minyak" : "Miniatur 3D"}</span>
        <span style={{ fontWeight: 500, color: t.code.muted }}>cuplikan: Lemomo</span>
      </div>
    </Enter>
  );
};

// Meja editing: tiga track terisi pada waktunya, jarum waktu (oranye) menyapu.
export const Timeline: React.FC<{ readonly delay: number; readonly tracks: readonly (readonly [string, number])[]; readonly start: number; readonly end: number }> = ({ delay, tracks, start, end }) => {
  const t = useTheme();
  const box = useBox();
  const frame = useCurrentFrame();
  const head = interpolate(frame, [start, end], [0, 1], clamp);
  return (
    <Enter name="Timeline" delay={delay} y={50} style={{ ...box, padding: "28px 26px", display: "flex", gap: 20 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, fontFamily: t.fonts.body, fontWeight: 700, fontSize: 30, color: t.code.text }}>
        {tracks.map(([label]) => (
          <div key={label} style={{ height: 84, display: "flex", alignItems: "center" }}>
            {label}
          </div>
        ))}
      </div>
      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
        {tracks.map(([label, at], i) => (
          <div key={label} style={{ height: 84, display: "flex", gap: 6, clipPath: `inset(0 ${(1 - ramp(frame, at, 20)) * 100}% 0 0)` }}>
            {[3, 2, 4, 2].map((w, j) => (
              <div key={j} style={{ flex: i === 1 ? 1 : w, borderRadius: 10, backgroundColor: [t.colors.primary, t.colors.primaryDark, t.colors.primary][i], border: `2px solid ${t.colors.primarySoft}` }} />
            ))}
          </div>
        ))}
        <div style={{ position: "absolute", top: -12, bottom: -12, left: `${head * 100}%`, width: 6, borderRadius: 3, backgroundColor: t.colors.accent, opacity: frame >= start ? 1 : 0 }} />
      </div>
    </Enter>
  );
};

// Lembar kru: daftar alat dicentang satu per satu.
export const CallSheet: React.FC<{ readonly rows: readonly (readonly [string, string, number])[] }> = ({ rows }) => {
  const t = useTheme();
  const box = useBox();
  const frame = useCurrentFrame();
  return (
    <Enter name="Lembar kru" delay={6} y={50} style={{ ...box, padding: "8px 34px" }}>
      {rows.map(([name, version, at], i) => (
        <div key={name} style={{ display: "flex", alignItems: "center", gap: 22, padding: "26px 0", borderTop: i ? `2px dashed ${t.code.line}` : "none", fontFamily: t.fonts.heading, fontWeight: 800, fontSize: 46, color: t.code.text }}>
          <div style={{ opacity: 0.25 + 0.75 * ramp(frame, at, 8), display: "flex" }}>
            <Icon name="circleCheck" size={56} color={frame >= at ? (t.colors.success ?? t.colors.primarySoft) : t.code.muted} />
          </div>
          <span style={{ flex: 1 }}>{name}</span>
          <span style={{ fontWeight: 600, fontSize: 34, color: t.code.muted }}>{version}</span>
        </div>
      ))}
    </Enter>
  );
};

// Kenop effort: jarum berputar dari "low" ke "high" mulai `turnAt`.
export const Dial: React.FC<{ readonly delay: number; readonly turnAt: number }> = ({ delay, turnAt }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const k = ramp(frame, turnAt, 20);
  return (
    <Enter name="Kenop effort" delay={delay} y={30} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 34 }}>
      <div style={{ position: "relative", width: 170, height: 170, borderRadius: 999, backgroundColor: t.code.raised, border: `8px solid ${k > 0.9 ? t.colors.accent : t.code.line}` }}>
        <div style={{ position: "absolute", left: 72, bottom: 74, width: 10, height: 66, borderRadius: 5, backgroundColor: t.code.text, transformOrigin: "50% 100%", rotate: `${-120 + 240 * k}deg` }} />
      </div>
      <div style={{ fontFamily: t.fonts.mono, fontWeight: 700, fontSize: 44, color: t.colors.groundText }}>
        /effort <span>{k > 0.5 ? "high" : "low"}</span>
      </div>
    </Enter>
  );
};

// Papan clapper: palang menutup saat `clapAt`, perintah tertulis di papan. `hot` = bingkai dan nomor take oranye.
export const Clapper: React.FC<{ readonly delay: number; readonly clapAt: number; readonly take: number; readonly command: string; readonly hot?: boolean }> = ({ delay, clapAt, take, command, hot }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const open = 1 - ramp(frame, clapAt, 7);
  return (
    <Enter name={`Take ${take}`} delay={delay} x={take % 2 ? -60 : 60} y={0}>
      <div style={{ height: 38, borderRadius: 8, transformOrigin: "0% 100%", rotate: `${-4 * open}deg`, background: `repeating-linear-gradient(115deg, ${t.code.text} 0 44px, ${t.code.bg} 44px 88px)` }} />
      <div style={{ marginTop: 6, padding: "20px 28px 26px", borderRadius: t.radius.card, backgroundColor: t.code.bg, border: `${hot ? 4 : 2}px solid ${hot ? t.colors.accent : t.code.line}` }}>
        <div style={{ fontFamily: t.fonts.heading, fontWeight: 800, fontSize: 34, color: hot ? t.colors.accent : t.code.muted }}>TAKE {take}</div>
        <div style={{ marginTop: 10, minHeight: 84, fontFamily: t.fonts.mono, fontWeight: 600, fontSize: 30, lineHeight: 1.4, color: t.code.text }}>
          <Typed start={clapAt} dur={30} text={command} />
        </div>
      </div>
    </Enter>
  );
};

// Strip film berisi pilihan gaya; bingkai pilih (oranye) bergeser satu per satu mulai `selectAt`.
export const FilmStrip: React.FC<{ readonly delay: number; readonly selectAt: number; readonly styles: readonly (readonly [string, string])[] }> = ({ delay, selectAt, styles }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const active = frame < selectAt ? -1 : Math.min(styles.length - 1, Math.floor((frame - selectAt) / 12));
  const holes = <div style={{ height: 18, margin: "0 12px", background: `repeating-linear-gradient(90deg, ${t.code.line} 0 22px, transparent 22px 42px)` }} />;
  return (
    <Enter name="Strip gaya" delay={delay} x={80} y={0} style={{ padding: "14px 0", borderRadius: t.radius.card, backgroundColor: t.code.bg, border: `2px solid ${t.code.line}` }}>
      {holes}
      <div style={{ display: "flex", gap: 14, padding: 14 }}>
        {styles.map(([name, src], i) => (
          <div key={name} style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 10, padding: 6, borderRadius: 12, backgroundColor: t.code.raised, border: `5px solid ${i === active ? t.colors.accent : "transparent"}`, textAlign: "center", fontFamily: t.fonts.body, fontWeight: 700, fontSize: 26, color: t.code.text }}>
            <Img src={staticFile(src)} style={{ width: "100%", height: 130, objectFit: "cover", borderRadius: 6 }} />
            {name}
          </div>
        ))}
      </div>
      {holes}
    </Enter>
  );
};

// Halaman naskah: kalimat diketik, bagian penting diberi latar, lalu label di bawahnya.
export const ScriptPage: React.FC<{
  readonly delay: number;
  readonly typeAt: number;
  readonly typeFrames: number;
  readonly parts: readonly (readonly [string, number?])[];
  readonly tags: readonly (readonly [string, number, boolean?])[];
}> = ({ delay, typeAt, typeFrames, parts, tags }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const total = parts.reduce((a, [s]) => a + s.length, 0);
  const shown = Math.round(total * interpolate(frame, [typeAt, typeAt + typeFrames], [0, 1], clamp));
  return (
    <>
      <Enter name="Naskah" delay={delay} y={50} style={{ padding: "26px 34px 34px", borderRadius: t.radius.card, backgroundColor: t.colors.onPrimary, boxShadow: t.shadows.lift, fontFamily: t.fonts.mono, color: t.code.bg }}>
        <div style={{ fontSize: 26, fontWeight: 700, textAlign: "center", marginBottom: 20 }}>NASKAH SUTRADARA</div>
        <div style={{ minHeight: 190, fontWeight: 600, fontSize: 36, lineHeight: 1.55 }}>
          {parts.map(([text, markAt], i) => {
            const before = parts.slice(0, i).reduce((a, [s]) => a + s.length, 0);
            const marked = markAt !== undefined && frame >= markAt;
            return (
              <span key={i} style={{ backgroundColor: marked ? `color-mix(in srgb, ${t.colors.primarySoft} 45%, transparent)` : "transparent" }}>
                {text.slice(0, Math.max(0, shown - before))}
              </span>
            );
          })}
        </div>
      </Enter>
      <div style={{ display: "flex", justifyContent: "center", gap: 18 }}>
        {tags.map(([label, at, hot]) => (
          <Enter key={label} name={label} delay={at} y={20} style={{ padding: "10px 28px", borderRadius: 999, border: `3px solid ${hot ? t.colors.accent : t.colors.groundText}`, fontFamily: t.fonts.body, fontWeight: 700, fontSize: 34, color: t.colors.groundText }}>
            {label}
          </Enter>
        ))}
      </div>
    </>
  );
};

// Pita hitung mundur 3-2-1 yang berakhir di `endAt`, lalu diganti angka hasil.
export const Countdown: React.FC<{ readonly endAt: number; readonly children: React.ReactNode }> = ({ endAt, children }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const left = Math.max(1, Math.min(3, Math.ceil(((endAt - frame) / endAt) * 3)));
  const sweep = ((frame % (endAt / 3)) / (endAt / 3)) * 360;
  return (
    <div style={{ height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {frame < endAt ? (
        <div style={{ width: 280, height: 280, borderRadius: 999, border: `6px solid ${t.code.text}`, background: `conic-gradient(${t.code.line} ${sweep}deg, ${t.code.bg} 0deg)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: t.fonts.heading, fontWeight: 800, fontSize: 150, color: t.code.text }}>
          {left}
        </div>
      ) : (
        <div style={{ opacity: ramp(frame, endAt, 8), textAlign: "center", fontFamily: t.fonts.heading, fontWeight: 800, fontSize: 150, lineHeight: 1.05, color: t.colors.groundText }}>{children}</div>
      )}
    </div>
  );
};

// Kipas poster cuplikan (galeri Lemomo): terbuka dari tumpukan di tengah, lalu mengayun pelan.
export const PosterFan: React.FC<{ readonly start: number; readonly images: readonly string[] }> = ({ start, images }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const mid = (images.length - 1) / 2;
  return (
    <div style={{ position: "relative", height: 300 }}>
      {images.map((src, i) => {
        const side = i - mid;
        const k = ramp(frame, start + (mid - Math.abs(side)) * 3, 22);
        const float = Math.sin(frame / 22 + i) * 5;
        return (
          <Img
            key={src}
            src={staticFile(src)}
            style={{ position: "absolute", left: "50%", top: 30, width: 330, height: 200, marginLeft: -165, objectFit: "cover", borderRadius: t.radius.card, border: `5px solid ${t.colors.onPrimary}`, boxSizing: "border-box", boxShadow: t.shadows.lift, zIndex: 10 - Math.abs(side) * 2, opacity: k, translate: `${side * 112 * k}px ${Math.abs(side) * 20 * k + float}px`, rotate: `${side * 7 * k}deg`, scale: String(1 - Math.abs(side) * 0.07) }}
          />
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
