import type React from "react";
import {
  Accent,
  Card,
  Chip,
  cue,
  DocsChip,
  EscalationFlow,
  FollowPill,
  Frame,
  Headline,
  PairingDiagram,
  PillRow,
  QuoteCard,
  ScreenshotCard,
  StepRow,
  Terminal,
  TradeoffDiagram,
  useCue,
} from "./parts";

// ---------- 1. Hook ----------
export const HookScene: React.FC = () => {
  const { when } = useCue("hook");
  return (
    <Frame id="hook">
      <DocsChip delay={0}>code.claude.com/docs/en/advisor</DocsChip>
      <Headline delay={cue(0.2)} size={96}>
        <Accent>Opus</Accent> Cukup Jadi Penasihat
      </Headline>
      <Chip delay={cue(when("langkah"))} name="Chip">
        /advisor
      </Chip>
    </Frame>
  );
};

// ---------- 2. Relate ----------
export const RelateScene: React.FC = () => {
  const { when } = useCue("relate");
  return (
    <Frame id="relate">
      <Headline delay={0} size={82}>
        Opus Atau Sonnet, Dua-Duanya Ada <Accent>Ruginya</Accent>
      </Headline>
      <TradeoffDiagram leftAt={cue(when("Opus"))} rightAt={cue(when("Sonnet"))} />
    </Frame>
  );
};

// ---------- 3. Shift ----------
export const ShiftScene: React.FC = () => {
  const { when } = useCue("shift");
  return (
    <Frame id="shift">
      <Headline delay={0} size={76}>
        Panggil <Accent>Advisor</Accent> Di Tengah Tugas
      </Headline>
      <EscalationFlow mainAt={cue(when("cepat"))} gateAt={cue(when("memutuskan"))} advisorAt={cue(when("konsultasi"))} />
    </Frame>
  );
};

// ---------- 4. Urgency ----------
export const UrgencyScene: React.FC = () => {
  const { when } = useCue("urgency");
  return (
    <Frame id="urgency">
      <Headline delay={0} size={82}>
        Hemat Kalau <Accent>Dua Hal</Accent> Ini Benar
      </Headline>
      <PillRow delay={cue(when("cara"))} items={["Cara menyalakan", "Pilihan advisor"]} />
    </Frame>
  );
};

// ---------- 5. Cara ----------
export const CaraScene: React.FC = () => {
  const { when } = useCue("cara");
  return (
    <Frame id="cara">
      <Headline delay={0} size={66} muted>
        Pilih <Accent>Salah Satu</Accent> Perintah
      </Headline>
      <Terminal
        lines={[
          { text: "/advisor opus", at: cue(when("/advisor")) },
          { text: "claude --advisor opus", at: cue(when("claude")) },
        ]}
      />
      <ScreenshotCard delay={cue(when("memanggil"))} src="reels/advisor-session-crop.png" label="Sesi nyata dengan advisor" />
    </Frame>
  );
};

// ---------- 6. Pasangan ----------
export const PasanganScene: React.FC = () => {
  const { when } = useCue("pasangan");
  return (
    <Frame id="pasangan">
      <Headline delay={0} size={76}>
        Advisor Minimal <Accent>Setara</Accent> Model Utama
      </Headline>
      <PairingDiagram delay={cue(when("Advisor"))} rejectAt={cue(when("lebih"))} costAt={cue(when("panggilannya"))} />
    </Frame>
  );
};

// ---------- 7. Closing ----------
export const ClosingScene: React.FC = () => {
  const { when } = useCue("closing");
  return (
    <Frame id="closing">
      <StepRow delay={cue(when("Pakai"))} wasteAt={cue(when("boros"))} dimAt={cue(when("panggil"))} />
      <QuoteCard delay={cue(when("keputusan"))}>
        Panggil Opus hanya untuk keputusan <Accent>penting</Accent>.
      </QuoteCard>
    </Frame>
  );
};

// ---------- 8. Cta ----------
export const CtaScene: React.FC = () => {
  const { when } = useCue("cta");
  return (
    <Frame id="cta">
      <Headline delay={0} size={82}>
        Kerja Lebih Cepat & <Accent>Efisien</Accent>
      </Headline>
      <FollowPill delay={cue(when("Follow"))} />
      <Card delay={cue(when("fitur"))} name="Info" icon="sparkles" sub="Fitur Claude Code & workflow AI">
        Fitur AI coding yang bikin token awet
      </Card>
    </Frame>
  );
};
