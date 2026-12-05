import type React from "react";
import { Easing, Img, interpolate, interpolateColors, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../../Backdrop";
import { DESK_TOP, H, Layer, Lighting, SETS, W } from "../../block-reels";
import { Icon } from "../../icons";
import { Enter } from "../../motion";
import { NARRATOR_MODES, SAFE_RIGHT, ZONES } from "../../reelsLayout";
import { useTheme } from "../../themes";
import { at, FPS, LEAD, NARRATOR, SCENE_IDS, WORLD, type SceneId } from "./config";

type IconName = React.ComponentProps<typeof Icon>["name"];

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

// Latar dunia: kantor malam dari Reels block (SETS.kantor) di dua lapisan paralaks, dengan lantai kantor di bawah FLOOR_TOP.
const OFFICE = SETS.kantor;
const FLOOR_TOP = DESK_TOP + 100;
const CAM_START = [-30, 40, -50, 30, -40, 50, -20, 35] as const;

const World: React.FC<{ readonly id: SceneId }> = ({ id }) => {
  const frame = useCurrentFrame();
  const world = WORLD[id];
  if (world !== "kantor") {
    return (
      <Backdrop
        variant={world.flat}
        label={`${String(SCENE_IDS.indexOf(id) + 1).padStart(2, "0")} / ${String(SCENE_IDS.length).padStart(2, "0")}`}
      />
    );
  }
  const idx = SCENE_IDS.indexOf(id);
  const dir = idx % 2 === 0 ? 1 : -1;
  const cam = { tx: CAM_START[idx] + dir * frame * 0.12, ty: 0, z: 1.04 };
  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: OFFICE.bg }} />
      <Layer cam={cam} p={0.28}>
        <OFFICE.Far />
      </Layer>
      <Layer cam={cam} p={0.6}>
        <OFFICE.Mid />
      </Layer>
      {/* Peredup di atas garis lantai supaya judul dan kartu tetap terbaca. */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: W,
          height: FLOOR_TOP,
          background: "linear-gradient(rgba(5,9,20,0.82), rgba(5,9,20,0.62))",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: FLOOR_TOP,
          width: W,
          height: H - FLOOR_TOP,
          background: `linear-gradient(${OFFICE.deskTop}, ${OFFICE.deskFront} 55%)`,
          borderTop: `6px solid ${OFFICE.deskEdge}`,
          boxSizing: "border-box",
        }}
      />
      <Lighting set="kantor" />
    </>
  );
};

// Area konten: dari ZONES.contentTop sampai batas bawah mode narator scene ini; subtitle dan karakter di bawahnya.
export const Frame: React.FC<{ readonly id: SceneId; readonly children: React.ReactNode }> = ({ id, children }) => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: "clamp" });
  const bottom = NARRATOR_MODES[NARRATOR[id].mode].contentBottom;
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

// Pil kecil berhuruf mono, mis. nama fitur atau perintah.
export const Chip: React.FC<{ readonly delay: number; readonly name: string; readonly children: React.ReactNode }> = ({
  delay,
  name,
  children,
}) => {
  const t = useTheme();
  return (
    <Enter name={name} delay={delay} y={30} style={{ display: "flex", justifyContent: "center" }}>
      <div
        style={{
          padding: "12px 36px",
          borderRadius: 999,
          backgroundColor: t.colors.groundChipBg,
          color: t.colors.groundChipText,
          fontFamily: t.fonts.mono,
          fontWeight: 700,
          fontSize: 38,
        }}
      >
        {children}
      </div>
    </Enter>
  );
};

// Kartu gelap dengan ikon bulat di kiri; `sub` = baris kedua yang lebih kecil.
export const Card: React.FC<{
  readonly delay: number;
  readonly name: string;
  readonly icon: IconName;
  readonly sub?: React.ReactNode;
  readonly highlight?: boolean;
  readonly dim?: boolean;
  readonly x?: number;
  readonly children: React.ReactNode;
}> = ({ delay, name, icon, sub, highlight, dim, x = 0, children }) => {
  const t = useTheme();
  const dark = t.colors.accentDark ?? t.colors.accent;
  return (
    <Enter
      name={name}
      delay={delay}
      x={x}
      y={x ? 0 : 50}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 28,
        padding: "26px 34px",
        borderRadius: t.radius.large,
        backgroundColor: highlight ? dark : t.code.raised,
        border: `2px solid ${highlight ? dark : t.code.line}`,
        boxShadow: highlight ? t.shadows.glow : "none",
        opacity: dim ? 0.55 : 1,
        fontFamily: t.fonts.body,
        fontWeight: 600,
        fontSize: 44,
        lineHeight: 1.2,
        color: highlight ? "#FFFFFF" : t.code.text,
      }}
    >
      <div
        style={{
          width: 84,
          height: 84,
          flexShrink: 0,
          borderRadius: 999,
          backgroundColor: highlight ? "rgba(255,255,255,0.22)" : t.code.line,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon name={icon} size={48} color={highlight ? "#FFFFFF" : t.colors.groundTextMuted} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div>{children}</div>
        {sub ? (
          <div style={{ fontFamily: t.fonts.mono, fontWeight: 500, fontSize: 30, color: highlight ? "rgba(255,255,255,0.88)" : t.code.muted }}>
            {sub}
          </div>
        ) : null}
      </div>
    </Enter>
  );
};

// ---------- Komponen khusus video ini ----------

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (frame: number, start: number, dur: number): number => interpolate(frame, [start, start + dur], [0, 1], { ...clamp, easing: EASE });

// Chip sumber dokumentasi resmi.
export const DocsChip: React.FC<{ readonly delay: number; readonly children: React.ReactNode }> = ({ delay, children }) => {
  const t = useTheme();
  return (
    <Enter name="Sumber" delay={delay} y={24} style={{ display: "flex", justifyContent: "center" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "12px 26px",
          borderRadius: 999,
          backgroundColor: t.code.raised,
          border: `2px solid ${t.code.line}`,
          fontFamily: t.fonts.mono,
          fontWeight: 600,
          fontSize: 26,
          color: t.code.text,
        }}
      >
        <Icon name="bookOpenCheck" size={30} color={t.colors.groundTextMuted} />
        {children}
      </div>
    </Enter>
  );
};

// Blok terminal: baris diketik mulai waktu tiap baris; baris terakhir (ok) hijau.
export const Terminal: React.FC<{ readonly lines: readonly { readonly text: string; readonly at: number; readonly ok?: boolean }[] }> = ({ lines }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
        padding: "26px 28px 32px",
        borderRadius: t.radius.large,
        backgroundColor: t.code.bg,
        border: `2px solid ${t.code.line}`,
        boxShadow: t.shadows.lift,
      }}
    >
      <div style={{ display: "flex", gap: 10 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 16, height: 16, borderRadius: 999, backgroundColor: t.code.line }} />
        ))}
      </div>
      {lines.map((l) => {
        const n = Math.round(l.text.length * ramp(frame, l.at, Math.max(10, l.text.length * 0.45)));
        const color = l.ok ? (t.colors.success ?? t.code.text) : t.code.text;
        return (
          <div
            key={l.text}
            style={{
              minHeight: 54,
              fontFamily: t.fonts.mono,
              fontWeight: 600,
              fontSize: 32,
              lineHeight: 1.35,
              color,
              overflowWrap: "anywhere",
              opacity: n > 0 ? 1 : 0,
            }}
          >
            {l.ok ? "" : "$ "}
            {l.text.slice(0, n)}
          </div>
        );
      })}
    </div>
  );
};

// Kartu kutipan (closing): garis kiri, kalimat besar.
export const QuoteCard: React.FC<{ readonly delay: number; readonly children: React.ReactNode }> = ({ delay, children }) => {
  const t = useTheme();
  return (
    <Enter
      name="Kutipan"
      delay={delay}
      y={44}
      style={{
        display: "flex",
        gap: 28,
        padding: "38px 34px",
        borderRadius: t.radius.large,
        backgroundColor: t.code.raised,
        border: `2px solid ${t.code.line}`,
      }}
    >
      <div style={{ width: 10, borderRadius: 5, backgroundColor: t.colors.primary, flexShrink: 0 }} />
      <div style={{ fontFamily: t.fonts.heading, fontWeight: 800, fontSize: 58, lineHeight: 1.18, letterSpacing: "-0.01em", color: t.code.text }}>
        {children}
      </div>
    </Enter>
  );
};

// Tombol Follow putih (CTA).
export const FollowPill: React.FC<{ readonly delay: number }> = ({ delay }) => {
  const t = useTheme();
  return (
    <Enter name="Follow" delay={delay} y={40} style={{ display: "flex", justifyContent: "center" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "20px 36px",
          borderRadius: 999,
          whiteSpace: "nowrap",
          backgroundColor: t.colors.groundChipBg,
          color: t.colors.groundChipText,
          fontFamily: t.fonts.heading,
          fontWeight: 800,
          fontSize: 36,
          boxShadow: t.shadows.lift,
        }}
      >
        <Icon name="userPlus" size={44} color={t.colors.groundChipText} />
        Follow @ganjar_hadiatna
      </div>
    </Enter>
  );
};

// Deret pil kecil (syarat, biaya): teks mono di pil gelap.
export const PillRow: React.FC<{ readonly delay: number; readonly items: readonly string[] }> = ({ delay, items }) => {
  const t = useTheme();
  return (
    <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
      {items.map((item, i) => (
        <Enter
          key={item}
          name={item}
          delay={delay + i * 6}
          y={24}
          style={{
            padding: "12px 24px",
            borderRadius: 999,
            backgroundColor: t.code.raised,
            border: `2px solid ${t.code.line}`,
            fontFamily: t.fonts.mono,
            fontWeight: 700,
            fontSize: 30,
            color: t.code.text,
          }}
        >
          {item}
        </Enter>
      ))}
    </div>
  );
};

// Diagram alur eskalasi (shift): model utama cepat -> titik keputusan sulit -> konsultasi ke advisor kuat.
const FlowArrow: React.FC<{ readonly at: number }> = ({ at }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const k = ramp(frame, at, 10);
  return (
    <div style={{ display: "flex", justifyContent: "center", height: 48, opacity: k }}>
      <div style={{ transform: `scaleY(${k})`, transformOrigin: "top" }}>
        <Icon name="arrowDown" size={48} color={t.colors.groundTextMuted} />
      </div>
    </div>
  );
};

const FlowBox: React.FC<{
  readonly delay: number;
  readonly icon: IconName;
  readonly name: string;
  readonly sub?: string;
  readonly strong?: boolean;
  readonly children: React.ReactNode;
}> = ({ delay, icon, name, sub, strong, children }) => {
  const t = useTheme();
  return (
    <Enter
      name={name}
      delay={delay}
      y={30}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "20px 28px",
        borderRadius: t.radius.large,
        backgroundColor: strong ? t.colors.primary : t.code.raised,
        border: `2px solid ${strong ? t.colors.primary : t.code.line}`,
        color: strong ? t.colors.onPrimary : t.code.text,
      }}
    >
      <Icon name={icon} size={44} color={strong ? t.colors.onPrimary : t.colors.groundTextMuted} />
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ fontFamily: t.fonts.heading, fontWeight: 800, fontSize: 38 }}>{children}</div>
        {sub ? (
          <div style={{ fontFamily: t.fonts.mono, fontWeight: 500, fontSize: 26, color: strong ? "rgba(255,255,255,0.86)" : t.code.muted }}>
            {sub}
          </div>
        ) : null}
      </div>
    </Enter>
  );
};

export const EscalationFlow: React.FC<{ readonly mainAt: number; readonly gateAt: number; readonly advisorAt: number }> = ({
  mainAt,
  gateAt,
  advisorAt,
}) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    <FlowBox delay={mainAt} icon="play" name="Model Utama" sub="Tugas rutin tetap cepat">
      Sonnet (Utama)
    </FlowBox>
    <FlowArrow at={gateAt - 6} />
    <FlowBox delay={gateAt} icon="route" name="Titik Sulit" sub="Pilih pendekatan / error berulang">
      Keputusan Sulit
    </FlowBox>
    <FlowArrow at={advisorAt - 6} />
    <FlowBox delay={advisorAt} icon="sparkles" name="Advisor" sub="Opus / Fable • dipanggil saat perlu" strong>
      Konsultasi Advisor
    </FlowBox>
  </div>
);

// Diagram perbandingan dua kolom (relate): Selalu Opus vs Selalu Sonnet.
export const TradeoffDiagram: React.FC<{ readonly leftAt: number; readonly rightAt: number }> = ({ leftAt, rightAt }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const leftBar = ramp(frame, leftAt + 6, 18);
  const rightBar = ramp(frame, rightAt + 6, 18);
  const cardStyle = (accent?: boolean): React.CSSProperties => ({
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: 16,
    padding: "24px 22px",
    borderRadius: t.radius.large,
    backgroundColor: accent ? (t.colors.accentDark ?? t.colors.accent) : t.code.raised,
    border: `2px solid ${accent ? (t.colors.accentDark ?? t.colors.accent) : t.code.line}`,
    color: accent ? "#FFFFFF" : t.code.text,
  });
  const Meter: React.FC<{ readonly label: string; readonly pct: number; readonly color: string; readonly track: string }> = ({
    label,
    pct,
    color,
    track,
  }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ fontFamily: t.fonts.mono, fontWeight: 600, fontSize: 24, opacity: 0.9 }}>{label}</div>
      <div style={{ height: 18, borderRadius: 9, backgroundColor: track, overflow: "hidden" }}>
        <div style={{ width: `${pct * 100}%`, height: "100%", borderRadius: 9, backgroundColor: color }} />
      </div>
    </div>
  );
  return (
    <div style={{ display: "flex", gap: 20 }}>
      <Enter name="OpusTerus" delay={leftAt} x={-36} style={cardStyle(false)}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Icon name="batteryLow" size={38} color={t.colors.groundEmphasis} />
          <div style={{ fontFamily: t.fonts.heading, fontWeight: 800, fontSize: 34 }}>Selalu Opus</div>
        </div>
        <Meter label="Kualitas Tinggi" pct={0.92 * leftBar} color={t.colors.primary} track={t.code.line} />
        <Meter label="Pemakaian Token" pct={0.95 * leftBar} color={t.colors.groundTextMuted} track={t.code.line} />
        <div style={{ fontFamily: t.fonts.body, fontSize: 26, color: t.code.muted }}>Kuota cepat habis</div>
      </Enter>
      <Enter name="SonnetSaja" delay={rightAt} x={36} style={cardStyle(false)}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Icon name="triangleAlert" size={38} color={t.colors.groundTextMuted} />
          <div style={{ fontFamily: t.fonts.heading, fontWeight: 800, fontSize: 34 }}>Selalu Sonnet</div>
        </div>
        <Meter label="Hemat & Cepat" pct={0.88 * rightBar} color={t.colors.primary} track={t.code.line} />
        <Meter label="Risiko Mentok" pct={0.78 * rightBar} color={t.colors.groundTextMuted} track={t.code.line} />
        <div style={{ fontFamily: t.fonts.body, fontSize: 26, color: t.code.muted }}>Refactor besar</div>
      </Enter>
    </div>
  );
};

// Pasangan model (scene pasangan), dari tabel code.claude.com/docs/en/advisor: tiga contoh diterima (centang hijau), lalu satu
// contoh ditolak karena advisor lebih lemah (Opus 5.5 hanya menerima Fable atau Opus 5 ke atas), lalu pil biaya.
const PAIRS: readonly { readonly main: string; readonly advisor: string; readonly ok: boolean }[] = [
  { main: "Sonnet 4.6", advisor: "Opus", ok: true },
  { main: "Sonnet 5.5", advisor: "Fable", ok: true },
  { main: "Opus 5.5", advisor: "Opus 5.5", ok: true },
  { main: "Opus 5.5", advisor: "Sonnet 4.6", ok: false },
];

export const PairingDiagram: React.FC<{ readonly delay: number; readonly rejectAt: number; readonly costAt: number }> = ({
  delay,
  rejectAt,
  costAt,
}) => {
  const t = useTheme();
  const danger = t.colors.danger ?? "#E5484D";
  const green = t.colors.success ?? t.colors.primary;
  const cell: React.CSSProperties = { fontFamily: t.fonts.mono, fontWeight: 700, fontSize: 32, whiteSpace: "nowrap" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Enter
        name="HeaderPasangan"
        delay={delay}
        y={16}
        style={{ display: "grid", gridTemplateColumns: "1fr 44px 1fr 48px", gap: 14, padding: "0 26px", ...cell, fontWeight: 600, fontSize: 24, color: t.code.muted }}
      >
        <span>Model utama</span>
        <span />
        <span>Advisor</span>
        <span />
      </Enter>
      {PAIRS.map((r, i) => (
        <Enter
          key={`${r.main}-${r.advisor}`}
          name={r.ok ? `Diterima${i + 1}` : "Ditolak"}
          delay={r.ok ? delay + 4 + i * 6 : rejectAt}
          x={r.ok ? 0 : 40}
          y={r.ok ? 24 : 0}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 44px 1fr 48px",
            alignItems: "center",
            gap: 14,
            padding: "20px 26px",
            marginTop: r.ok ? 0 : 10,
            borderRadius: t.radius.large,
            backgroundColor: t.code.raised,
            border: `3px solid ${r.ok ? t.code.line : danger}`,
            color: t.code.text,
          }}
        >
          <span style={cell}>{r.main}</span>
          <Icon name="arrowRight" size={34} color={t.colors.groundTextMuted} />
          <span style={{ ...cell, textDecoration: r.ok ? "none" : "line-through", textDecorationColor: danger, textDecorationThickness: 4 }}>
            {r.advisor}
          </span>
          <Icon name={r.ok ? "circleCheck" : "circleX"} size={44} color={r.ok ? green : danger} />
        </Enter>
      ))}
      <Enter
        name="Biaya"
        delay={costAt}
        y={24}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          marginTop: 10,
          padding: "16px 24px",
          borderRadius: 999,
          backgroundColor: t.colors.primary,
          color: t.colors.onPrimary,
          fontFamily: t.fonts.heading,
          fontWeight: 700,
          fontSize: 32,
        }}
      >
        <Icon name="triangleAlert" size={36} color={t.colors.onPrimary} />
        Dibayar sesuai tarif model advisor
      </Enter>
    </div>
  );
};

// Kartu screenshot sesi nyata Claude Code dengan Advisor.
export const ScreenshotCard: React.FC<{ readonly delay: number; readonly src: string; readonly label: string }> = ({
  delay,
  src,
  label,
}) => {
  const t = useTheme();
  return (
    <Enter
      name="Screenshot"
      delay={delay}
      y={32}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        padding: 14,
        borderRadius: t.radius.large,
        backgroundColor: t.code.bg,
        border: `2px solid ${t.colors.primary}`,
        boxShadow: t.shadows.lift,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 6px" }}>
        <div style={{ fontFamily: t.fonts.mono, fontWeight: 700, fontSize: 24, color: t.code.text }}>{label}</div>
        <div style={{ fontFamily: t.fonts.mono, fontWeight: 600, fontSize: 22, color: t.code.muted }}>Claude Code</div>
      </div>
      <Img src={staticFile(src)} style={{ width: "100%", height: "auto", borderRadius: 12, display: "block" }} />
    </Enter>
  );
};

// Deret langkah kerja (closing): semua langkah menyala "Opus" (boros), lalu padam jadi "Sonnet" kecuali titik keputusan.
const STEP_COUNT = 12;
const DECISIONS: readonly number[] = [2, 7, 10];

export const StepRow: React.FC<{ readonly delay: number; readonly wasteAt: number; readonly dimAt: number }> = ({ delay, wasteAt, dimAt }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const dim = ramp(frame, dimAt, 14);
  const waste = ramp(frame, wasteAt, 10);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }}>
        {Array.from({ length: STEP_COUNT }, (_, i) => {
          const decision = DECISIONS.includes(i);
          // Langkah biasa memudar ke kartu gelap bergiliran dari kiri; titik keputusan tetap biru dengan cincin putih.
          const k = decision ? 0 : ramp(frame, dimAt + i * 2, 12);
          const opus = decision || k < 0.5;
          return (
            <Enter
              key={i}
              name={`Langkah${i + 1}`}
              delay={delay + i * 2}
              y={20}
              style={{
                height: 92,
                borderRadius: t.radius.card,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: interpolateColors(k, [0, 1], [t.colors.primary, t.code.raised]),
                border: `3px solid ${decision && dim > 0 ? `rgba(255,255,255,${dim})` : interpolateColors(k, [0, 1], [t.colors.primary, t.code.line])}`,
                boxShadow: decision && dim > 0 ? `0 0 ${24 * dim}px rgba(255,255,255,${0.35 * dim})` : "none",
                fontFamily: t.fonts.mono,
                fontWeight: 700,
                fontSize: 24,
                color: opus ? t.colors.onPrimary : t.code.muted,
              }}
            >
              {opus ? "Opus" : "Sonnet"}
            </Enter>
          );
        })}
      </div>
      <div style={{ position: "relative", height: 56 }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            opacity: waste * (1 - dim),
            fontFamily: t.fonts.body,
            fontWeight: 700,
            fontSize: 32,
            color: t.colors.groundText,
          }}
        >
          <Icon name="batteryLow" size={40} color={t.colors.groundText} />
          Semua langkah pakai Opus, token terkuras
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            opacity: dim,
            fontFamily: t.fonts.body,
            fontWeight: 700,
            fontSize: 32,
            color: t.colors.groundText,
          }}
        >
          <Icon name="circleCheck" size={40} color={t.colors.success ?? t.colors.groundText} />
          Opus cuma di titik keputusan
        </div>
      </div>
    </div>
  );
};
