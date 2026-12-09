import type React from "react";
import { Icon } from "../../icons";
import { useTheme } from "../../themes";
import { Accent, Assembly, Caliper, Chip, cue, DrawingSheet, Drawers, FollowPill, Frame, Headline, Inspect, SheetFan, TitleBlock, useCue, WorkOrder } from "./parts";

// Cue ditulis sebagai frasa dari SPOKEN (config.ts): `cue(when("frasa"))`.
// Teks di layar memakai ejaan asli ("npx", "SVG", "3D"); ejaan fonetis hanya ada di SPOKEN.
// Tiap scene = satu meja kerja bengkel gambar teknik. Satu sorotan oranye per layar: Accent di judul hanya di hook.

export const HookScene: React.FC = () => {
  const { when } = useCue("hook");
  return (
    <Frame id="hook">
      <Headline delay={cue(0)} size={80}>
        Ide Jadi <Accent>Mesin</Accent> Interaktif
      </Headline>
      <DrawingSheet delay={cue(0)} zoomAt={cue(when("mengubahnya"))} />
      <Chip delay={cue(when("Skill"))} name="Sumber">
        <span style={{ fontSize: 32 }}>wheresryan22/anatomy</span>
      </Chip>
    </Frame>
  );
};

export const KonteksScene: React.FC = () => {
  const { when } = useCue("konteks");
  return (
    <Frame id="konteks">
      <Headline delay={cue(0)} size={72}>
        Dirakit Bagian Demi Bagian
      </Headline>
      <Assembly ats={[cue(0), cue(when("idenya")), cue(when("menyusun")), cue(when("berbayang"))]} />
    </Frame>
  );
};

export const SyaratScene: React.FC = () => {
  const { when } = useCue("syarat");
  const t = useTheme();
  return (
    <Frame id="syarat">
      <Headline delay={cue(0)} size={88}>
        Ukur Alatmu Dulu
      </Headline>
      <Caliper delay={cue(0.2)} closeAt={cue(when("Claude"))} label="Claude Code" value={<Icon name="circleCheck" size={56} color={t.colors.groundText} />} />
      <Caliper delay={cue(when("Node") - 0.3)} closeAt={cue(when("Node"))} label="Node" value="22.20+" hot />
    </Frame>
  );
};

export const InstallScene: React.FC = () => {
  const { when } = useCue("install");
  return (
    <Frame id="install">
      <Headline delay={cue(0)} size={72}>
        Pasang Lewat Terminal
      </Headline>
      <WorkOrder delay={cue(0.2)} typeAt={cue(when("jalankan"))} stampAt={cue(when("pilih"))} command="npx skills add wheresryan22/anatomy -g" />
    </Frame>
  );
};

export const PakaiScene: React.FC = () => {
  const { when } = useCue("pakai");
  return (
    <Frame id="pakai">
      <Headline delay={cue(0)} size={72}>
        Isi Etiket Gambarnya
      </Headline>
      <TitleBlock
        delay={cue(0.2)}
        rows={[
          ["skill", "/anatomy", cue(when("Ketik"))],
          ["ide", "explain how a token bucket rate limiter works", cue(when("jelaskan"))],
          ["kata", "interactive", cue(when("interactive")), true],
        ]}
      />
    </Frame>
  );
};

export const ModeScene: React.FC = () => {
  const { when } = useCue("mode");
  return (
    <Frame id="mode">
      <Headline delay={cue(0)} size={88}>
        Tiga Cara Menggambar
      </Headline>
      <Drawers
        drawers={[
          ["SVG", "bentuk isometrik berbayang", cue(0.4)],
          ["WebGL", "api, air, cahaya", cue(when("web"))],
          ["3D", "berputar, masih beta", cue(when("three"))],
        ]}
      />
    </Frame>
  );
};

export const HasilScene: React.FC = () => {
  const { when } = useCue("hasil");
  return (
    <Frame id="hasil">
      <Headline delay={cue(0)} size={64}>
        Penjelasan Yang Bisa Dimainkan
      </Headline>
      <Inspect delay={cue(0.2)} start={cue(when("lama"))} fileAt={cue(when("file"))} />
    </Frame>
  );
};

export const CtaScene: React.FC = () => {
  const { when } = useCue("cta");
  return (
    <Frame id="cta">
      <Headline delay={cue(0)} size={68}>
        Bikin Dokumentasi Hidup
      </Headline>
      <SheetFan start={cue(0)} />
      <FollowPill delay={cue(when("Follow") + 0.3)} />
    </Frame>
  );
};
