import type React from "react";
import { Accent, CallSheet, Chip, CinemaScreen, Clapper, Countdown, cue, Dial, FilmStrip, FollowPill, Frame, Headline, PosterFan, ScriptPage, Timeline, Typed, useCue } from "./parts";

// Cue ditulis sebagai frasa dari SPOKEN (config.ts): `const { when } = useCue("<id>")`, lalu `cue(when("frasa"))`.
// Tiap scene = satu tahap produksi film. Satu sorotan oranye per layar: Accent di judul hanya di hook; scene lain
// menyorot di visualnya (jarum waktu, kenop, take 2, bingkai pilih, label durasi, angka, tombol follow di CTA).

export const HookScene: React.FC = () => {
  const { when } = useCue("hook");
  return (
    <Frame id="hook">
      <Headline delay={cue(0)} size={88}>
        Bikin Film Cukup <Accent>Dari Kode</Accent>
      </Headline>
      <CinemaScreen delay={cue(0)} swapAt={cue(when("miniatur"))} />
      <Chip delay={cue(when("Lemo"))} name="Sumber">
        lemomo-ai · 99 gaya
      </Chip>
    </Frame>
  );
};

export const KonteksScene: React.FC = () => {
  const { when } = useCue("konteks");
  return (
    <Frame id="konteks">
      <Headline delay={cue(0)} size={72}>
        Dirakit Di Meja Editing
      </Headline>
      <Timeline
        delay={cue(when("menulis"))}
        tracks={[
          ["Gambar", cue(when("menggambar"))],
          ["Musik", cue(when("musik"))],
          ["Narasi", cue(when("narasinya"))],
        ]}
        start={cue(when("menggambar"))}
        end={cue(when("dibuat") + 0.6)}
      />
    </Frame>
  );
};

export const SyaratScene: React.FC = () => {
  const { when } = useCue("syarat");
  return (
    <Frame id="syarat">
      <Headline delay={cue(0)} size={88}>
        Cek Kru Dulu
      </Headline>
      <CallSheet
        rows={[
          ["Node", "20+", cue(when("Node"))],
          ["ffmpeg", "7+", cue(when("Ef"))],
          ["Python", "3.11+", cue(when("Python"))],
        ]}
      />
      <Dial delay={cue(when("lalu") - 0.2)} turnAt={cue(when("effort"))} />
    </Frame>
  );
};

export const InstallScene: React.FC = () => {
  const { when } = useCue("install");
  return (
    <Frame id="install">
      <Headline delay={cue(0)} size={68}>
        Pasang Dalam Dua Take
      </Headline>
      <Clapper delay={cue(0.2)} clapAt={cue(when("tambahkan"))} take={1} command="claude plugin marketplace add lemomo-ai/lemo-opuscar" />
      <Clapper delay={cue(0.4)} clapAt={cue(when("install"))} take={2} command="claude plugin install lemo-opuscar@lemolab" hot />
    </Frame>
  );
};

export const MulaiScene: React.FC = () => {
  const { when } = useCue("mulai");
  return (
    <Frame id="mulai">
      <Headline delay={cue(0)} size={72}>
        Pilih Gaya Filmmu
      </Headline>
      <Chip delay={cue(when("Ketik"))} name="Perintah">
        <span style={{ fontSize: 32 }}>
          <Typed start={cue(when("Ketik"))} dur={36} text="/lemo-opuscar:lemo-opuscar" />
        </span>
      </Chip>
      <FilmStrip delay={cue(when("nanti"))} selectAt={cue(when("gaya"))} styles={[
          ["Watercolor", "filmkode/watercolor.jpg"],
          ["Brick Toy", "filmkode/brick.jpg"],
          ["Pop-up Book", "filmkode/popup.jpg"],
        ]} />
    </Frame>
  );
};

export const PromptScene: React.FC = () => {
  const { when } = useCue("prompt");
  const start = cue(when("dalam"));
  return (
    <Frame id="prompt">
      <Headline delay={cue(0)} size={72}>
        Atau Tulis Naskahnya
      </Headline>
      <ScriptPage
        delay={cue(0.2)}
        typeAt={start}
        typeFrames={cue(when("watercolor")) - start}
        parts={[
          ["Make a "],
          ["45-second", cue(when("empat"))],
          [" film in the "],
          ["watercolor", cue(when("watercolor"))],
          [" style about the "],
          ["coffee farm", cue(when("kebun"))],
          [" my family runs."],
        ]}
        tags={[
          ["gaya", cue(when("watercolor"))],
          ["durasi", cue(when("empat")), true],
          ["topik", cue(when("kebun"))],
        ]}
      />
    </Frame>
  );
};

export const HasilScene: React.FC = () => {
  const { when } = useCue("hasil");
  return (
    <Frame id="hasil">
      <Headline delay={cue(0)} size={64} muted>
        Waktu Produksi
      </Headline>
      <Countdown endAt={cue(when("tiga"))}>
        <Accent>30-60</Accent>
        <br />
        menit
      </Countdown>
      <Chip delay={cue(when("token"))} name="Token">
        + token lumayan
      </Chip>
    </Frame>
  );
};

export const CtaScene: React.FC = () => {
  const { when } = useCue("cta");
  return (
    <Frame id="cta">
      <Headline delay={cue(0)} size={68}>
        Plugin Claude Code Lainnya
      </Headline>
      <PosterFan start={cue(0)} images={["filmkode/watercolor.jpg", "filmkode/brick.jpg", "filmkode/miniatur.jpg", "filmkode/popup.jpg", "filmkode/minyak.jpg"]} />
      <FollowPill delay={cue(when("Follow") + 0.3)} />
    </Frame>
  );
};
