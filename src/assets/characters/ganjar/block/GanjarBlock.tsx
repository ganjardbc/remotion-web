import type React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { blockPoseAt, type GestureKey } from "../../shared/gestures";
import { expressionAt, type PropDrivenProps } from "../../shared/props";
import { Cube, flip, Joint, stroke, type Faces, type Paint } from "../../shared/blockKit";
import { EXPRESSIONS, type FaceState, type GanjarExpression } from "../rig/face";

// Ganjar versi balok: kubus CSS 3D asli, tiap sisi digambar vektor halus (bukan piksel)
// dengan warna (kaos dan celana hitam lembut, rambut cokelat gelap) dan wajah yang sama seperti rig SVG Ganjar. Satuan model: U; 1 U = 10 unit viewBox sisi.
// Proporsi: kepala 10x9x9 (diskala HEAD_SCALE), badan 9x10x5, lengan 3.6x10x3.6, kaki 4.6x11x4.6, rambut berupa kubus tersendiri.

// Ekspresi sama dengan rig 2D: wajah blok digambar dari angka FaceState yang sama (alis, mata, mulut, pipi).
export type GanjarBlockExpression = GanjarExpression;

export const GANJAR_BLOCK_EXPRESSIONS = Object.keys(EXPRESSIONS) as readonly GanjarBlockExpression[];

// Kepala diperkecil dari pangkal leher supaya selebar badan (kepala 10 U, badan 9 U): 0,8 = kepala 8 x 7,2 x 7,2 U.
export const HEAD_SCALE = 0.9;
// Tinggi leher yang terlihat; kubusnya dilebihkan sedikit ke dalam kepala supaya tidak bercelah saat mengangguk.
export const NECK_H = 0.4;
// Kedalaman kepala (depan ke belakang) dipendekkan dari 9 U; rambut 0,6 U lebih dalam.
export const HEAD_DEPTH = 5.5;
// Lengan dikecilkan dari 3,6 x 10 x 3,6 U; bahu (ARM_X) ikut merapat ke badan 9 U.
export const ARM_W = 3;
export const ARM_LEN = 10;
export const ARM_X = 6.1;

const C = {
  skin: "#f2b98c",
  skinShade: "#dc9a6c",
  blush: "#ee8a78",
  hair: "#3b2418",
  hairLight: "#5a3a28",
  eye: "#0b0b0e",
  mouth: "#7a3b2a",
  shirt: "#2c2c32",
  shirtLight: "#3e3e46",
  pants: "#36363d",
  pantsLight: "#4a4a53",
  shoe: "#111115",
  sole: "#f1ece2",
} as const;

// ---------- Sisi vektor ----------

// Kepala: wajah di depan (kanvas 100 x 90); rambut ada di kubus tersendiri.
const EYE_XS = [30, 70] as const;

// Alis: poni sudah terangkat, jadi alis di y 34..46 selalu terlihat. rot positif = ujung dalam turun.
const brows = (f: FaceState): React.ReactNode =>
  EYE_XS.map((x, i) => {
    const brow = i === 0 ? f.browL : f.browR;
    const y = Math.max(34, 38 + brow.y * 0.45);
    const rot = i === 0 ? brow.rot : -brow.rot;
    return (
      <g key={x} transform={`rotate(${rot} ${x} ${y})`}>
        {stroke(`M${x - 9} ${y} L${x + 9} ${y}`, C.hair, 3.6)}
      </g>
    );
  });

const eyes = (f: FaceState): React.ReactNode =>
  EYE_XS.map((x) => {
    const cx = x + f.lookX * 0.35;
    const cy = 52 + f.lookY * 0.35;
    if (f.eyeOpen < 0.2) {
      // Tertutup: eyeArc -1 = lengkung rileks, 1 = ^ (tertawa).
      const ctrl = cy - f.eyeArc * 9;
      const end = cy + 2 + f.eyeArc * 2.5;
      return <g key={x}>{stroke(`M${cx - 8} ${end} Q${cx} ${ctrl} ${cx + 8} ${end}`, C.eye, 3.4)}</g>;
    }
    const wide = f.eyeOpen > 1;
    const rx = 6.8 * (wide ? 1 + (f.eyeOpen - 1) * 1.6 : 1);
    const ry = 9.5 * (wide ? 1 + (f.eyeOpen - 1) * 2.4 : f.eyeOpen);
    return (
      <g key={x}>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={C.eye} />
        <circle cx={cx + 2.2} cy={cy - ry * 0.42} r={2.3} fill="#fff" opacity={0.9} />
      </g>
    );
  });

const mouth = (f: FaceState): React.ReactNode => {
  const hw = f.mouthWidth * 0.2;
  const x0 = 50 - hw;
  const x1 = 50 + hw;
  if (f.mouthOpen < 0.1) return stroke(`M${x0} 69 Q50 ${69 + f.smile * 9} ${x1} 69`, C.mouth, 3);
  // Terbuka lebar tanpa senyum/cemberut = oval; selain itu bentuk D.
  if (Math.abs(f.smile) < 0.3) return <ellipse cx={50} cy={72} rx={hw * 0.6} ry={f.mouthOpen * 10} fill={C.mouth} />;
  const depth = f.mouthOpen * 14;
  return <path d={`M${x0} 68 Q50 ${68 + f.smile * 4} ${x1} 68 Q50 ${68 + depth * 2} ${x0} 68 Z`} fill={C.mouth} />;
};

// `mods`: kedip (mata menutup sesaat) dan `mouthOpen` (mulut dibuka saat bicara) menimpa ekspresi.
type FaceMods = { readonly blink?: boolean; readonly mouthOpen?: number };

const headFront =
  (e: GanjarBlockExpression, mods: FaceMods = {}): Paint =>
  (w, h) => {
    let f: FaceState = EXPRESSIONS[e];
    if (mods.blink && f.eyeOpen > 0.2) f = { ...f, eyeOpen: 0.1, eyeArc: -1 };
    if (mods.mouthOpen !== undefined) f = { ...f, mouthOpen: mods.mouthOpen, smile: Math.abs(f.smile) < 0.3 ? 0.5 : f.smile };
    return (
      <>
        <rect width={w} height={h} fill={C.skin} />
        <rect y={h - 18} width={w} height={18} fill={C.skinShade} opacity={0.22} />
        <ellipse cx={19} cy={66} rx={7} ry={4} fill={C.blush} opacity={f.blush * 0.55} />
        <ellipse cx={81} cy={66} rx={7} ry={4} fill={C.blush} opacity={f.blush * 0.55} />
        {brows(f)}
        {eyes(f)}
        {mouth(f)}
      </>
    );
  };

const headSide: Paint = (w, h) => (
  <>
    <rect width={w} height={h} fill={C.skin} />
    <ellipse cx={w * 0.5} cy={56} rx={7} ry={10} fill={C.skinShade} />
    <ellipse cx={w * 0.5} cy={56} rx={3.6} ry={6.4} fill={C.skin} opacity={0.55} />
  </>
);

const skinFlat: Paint = (w, h) => <rect width={w} height={h} fill={C.skin} />;

// Kubus rambut (10.6 x 5 x 9.6): poni di depan, sisi belakang turun lebih panjang, bawahnya transparan.
const hairFront: Paint = (w) => (
  <path
    transform="translate(0 -6)"
    d={`M0 0 H${w} V26 Q${w - 6} 38 ${w - 14} 30 Q${w - 20} 24 ${w - 28} 34 Q${w - 36} 42 ${w - 44} 30 Q${w - 52} 22 ${w - 62} 34 Q${w - 72} 42 ${w - 82} 30 Q${w - 92} 24 ${w - 100} 34 Q${w - 104} 36 0 26 Z`}
    fill={C.hair}
  />
);

const hairSide: Paint = (w, h) => (
  <>
    <path d={`M0 0 H${w} V28 Q${w - 10} 36 ${w - 20} 30 L${w - 28} 40 L${w - 40} ${h} H0 Z`} fill={C.hair} />
    {stroke(`M${w * 0.18} 8 Q${w * 0.3} 26 ${w * 0.22} 44`, C.hairLight, 3, 0.6)}
  </>
);

const hairBack: Paint = (w, h) => (
  <>
    <rect width={w} height={h} fill={C.hair} />
    {stroke(`M${w * 0.25} 6 Q${w * 0.3} 26 ${w * 0.22} 42`, C.hairLight, 3, 0.55)}
    {stroke(`M${w * 0.6} 6 Q${w * 0.66} 24 ${w * 0.58} 40`, C.hairLight, 3, 0.55)}
  </>
);

const hairTop: Paint = (w, h) => (
  <>
    <rect width={w} height={h} fill={C.hair} />
    {stroke(`M${w * 0.2} ${h * 0.2} Q${w * 0.5} ${h * 0.05} ${w * 0.8} ${h * 0.25}`, C.hairLight, 3, 0.6)}
    {stroke(`M${w * 0.25} ${h * 0.6} Q${w * 0.5} ${h * 0.45} ${w * 0.75} ${h * 0.65}`, C.hairLight, 3, 0.5)}
  </>
);

// Badan: kaos hitam, kerah bulat dan lipatan halus.
const shirtBase: Paint = (w, h) => (
  <>
    <rect width={w} height={h} fill={C.shirt} />
    <rect y={h - 8} width={w} height={8} fill={C.shirtLight} opacity={0.7} />
  </>
);

const torsoFront: Paint = (w, h) => (
  <>
    {shirtBase(w, h)}
    <path d={`M${w * 0.34} 0 Q${w * 0.5} 20 ${w * 0.66} 0 Z`} fill={C.skin} />
    {stroke(`M${w * 0.34} 0 Q${w * 0.5} 20 ${w * 0.66} 0`, C.shirtLight, 4)}
    {stroke(`M${w * 0.22} ${h * 0.45} Q${w * 0.3} ${h * 0.58} ${w * 0.24} ${h * 0.72}`, C.shirtLight, 3, 0.6)}
    {stroke(`M${w * 0.76} ${h * 0.4} Q${w * 0.68} ${h * 0.55} ${w * 0.74} ${h * 0.7}`, C.shirtLight, 3, 0.6)}
  </>
);

const torsoBack: Paint = (w, h) => (
  <>
    {shirtBase(w, h)}
    {stroke(`M${w * 0.3} 0 Q${w * 0.5} 10 ${w * 0.7} 0`, C.shirtLight, 4)}
    {stroke(`M${w * 0.4} ${h * 0.4} Q${w * 0.5} ${h * 0.55} ${w * 0.6} ${h * 0.4}`, C.shirtLight, 3, 0.5)}
  </>
);

const pantsTop: Paint = (w, h) => <rect width={w} height={h} fill={C.pants} />;

// Lengan: lengan kaos pendek (40%) lalu kulit.
const armSide: Paint = (w, h) => (
  <>
    <rect width={w} height={h} fill={C.skin} />
    <rect x={w * 0.62} width={w * 0.38} height={h} fill={C.skinShade} opacity={0.22} />
    <rect width={w} height={h * 0.4} fill={C.shirt} />
    <rect y={h * 0.4 - 6} width={w} height={6} fill={C.shirtLight} />
  </>
);

const shirtTopFlat: Paint = (w, h) => <rect width={w} height={h} fill={C.shirt} />;
const skinBottom: Paint = skinFlat;

// Kaki: celana cargo lalu sneaker hitam-putih.
const legBase = (w: number, h: number): React.ReactNode => (
  <>
    <rect width={w} height={h} fill={C.pants} />
    <rect y={h * 0.73} width={w} height={h * 0.2} fill={C.shoe} />
    <rect y={h * 0.93} width={w} height={h * 0.07} fill={C.sole} />
    <rect y={h * 0.7} width={w} height={4} fill={C.pantsLight} />
  </>
);

const legFront: Paint = (w, h) => (
  <>
    {legBase(w, h)}
    {stroke(`M${w * 0.5} 4 L${w * 0.5} ${h * 0.55}`, C.pantsLight, 3, 0.8)}
    {[0.78, 0.84].map((k) => (
      <g key={k}>{stroke(`M${w * 0.34} ${h * k} L${w * 0.66} ${h * k}`, C.sole, 2.6, 0.85)}</g>
    ))}
  </>
);

const legSide: Paint = (w, h) => (
  <>
    {legBase(w, h)}
    <rect x={w * 0.16} y={h * 0.25} width={w * 0.68} height={h * 0.3} rx={3} fill={C.pantsLight} />
    {stroke(`M${w * 0.16} ${h * 0.34} L${w * 0.84} ${h * 0.34}`, C.pants, 2.6)}
    <circle cx={w * 0.5} cy={h * 0.4} r={2.2} fill={C.sole} opacity={0.8} />
  </>
);

const soleBottom: Paint = (w, h) => <rect width={w} height={h} fill={C.sole} />;

// ---------- Karakter ----------

export const headFaces = (e: GanjarBlockExpression, mods?: FaceMods): Faces => ({
  front: headFront(e, mods),
  back: skinFlat,
  left: headSide,
  right: flip(headSide),
  bottom: skinBottom,
});

export const HAIR_FACES: Faces = {
  front: hairFront,
  back: hairBack,
  left: hairSide,
  right: flip(hairSide),
  top: hairTop,
};

const neckSide: Paint = (w, h) => (
  <>
    <rect width={w} height={h} fill={C.skin} />
    <rect width={w} height={h} fill={C.skinShade} opacity={0.35} />
  </>
);
export const NECK: Faces = { front: neckSide, back: neckSide, left: neckSide, right: neckSide };

export const TORSO: Faces = { front: torsoFront, back: torsoBack, left: shirtBase, right: shirtBase, top: shirtTopFlat, bottom: pantsTop };
export const ARM: Faces = { front: armSide, back: armSide, left: armSide, right: armSide, top: shirtTopFlat, bottom: skinBottom };
export const LEG: Faces = { front: legFront, back: legBase, left: legSide, right: flip(legSide), top: pantsTop, bottom: soleBottom };

export type GanjarBlockProps = PropDrivenProps<GanjarBlockExpression> & {
  // Sudut putar badan (derajat). 0 = menghadap kamera.
  readonly yaw?: number;
  // Putaran terus-menerus, derajat per detik.
  readonly spin?: number;
  // Sudut pandang kamera (derajat, rotateX): -9 bawaan = sedikit dari atas; positif = dari bawah (low angle), -30 = dari atas, -70 = tegak lurus (bird's eye).
  readonly pitch?: number;
  // Mulut membuka-menutup (menimpa mulut ekspresi).
  readonly talking?: boolean;
};

export const ganjarBlockSize = (height: number): { width: number; height: number } => ({
  width: (height / 34) * 30,
  height,
});

export const GanjarBlock: React.FC<GanjarBlockProps> = ({
  height = 640,
  expression: expressionProp = "netral",
  face,
  gesture,
  gestures,
  talking = false,
  yaw = 24,
  spin = 0,
  pitch = -9,
  walk = false,
  wave = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const expression = expressionAt(face, expressionProp, frame, fps);
  const u = height / 34;
  const { width } = ganjarBlockSize(height);

  const phase = t * Math.PI * 2 * 1.3;
  const stride = walk ? Math.sin(phase) : 0;
  const swing = stride * 34;
  const idle = walk ? 0 : Math.sin(t * 1.6);
  const bob = walk ? -Math.abs(Math.sin(phase)) * 0.3 * u : idle * 0.1 * u;
  const headTurn = Math.sin(t * 0.9) * (walk ? 6 : 12);
  const nod = Math.sin(t * 1.3 + 1) * 3;
  const flap = Math.sin(t * Math.PI * 2 * 2.2) * 14;

  const keys: readonly GestureKey[] = gestures ?? (gesture ? [{ at: 0, gesture }] : []);
  const pose = blockPoseAt(keys, t, -4 - idle * 1.5);
  const free = keys.length === 0;
  const walkSwing = walk && free ? swing : 0;
  const armPlus = free && wave ? `rotateZ(-${150 + flap}deg)` : `rotateX(${pose.r.fwd - walkSwing}deg) rotateZ(${-pose.r.out}deg)`;
  const armMinus = `rotateX(${pose.l.fwd + walkSwing}deg) rotateZ(${pose.l.out}deg)`;
  const mods = { blink: frame % Math.round(3.4 * fps) < 4, mouthOpen: talking ? 0.12 + Math.abs(Math.sin(t * 12.5)) * 0.55 : undefined };

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        perspective: u * 95,
        perspectiveOrigin: "50% 45%",
        ...style,
      }}
    >
      {/* bayangan di lantai */}
      <div
        style={{
          position: "absolute",
          left: width / 2 - u * 8,
          top: u * 34 - u * 3,
          width: u * 16,
          height: u * 6,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(0,0,0,0.28), rgba(0,0,0,0))",
        }}
      />
      <div style={{ position: "absolute", left: 0, top: 0, width, height, transformStyle: "preserve-3d", transform: `rotateX(${pitch}deg)` }}>
        <Joint transform={`translate(${width / 2}px, ${u * 22 + bob - pose.lift * u}px) rotateY(${yaw + spin * t}deg)`}>
          <Joint transform={`rotateX(${pose.lean}deg) rotateZ(${pose.tilt}deg)`}>
          <Cube w={9} h={10} d={5} u={u} faces={TORSO} transform={`translateY(${-5 * u}px)`} />

          <Cube w={2} h={NECK_H + 0.6} d={1.8} u={u} faces={NECK} transform={`translateY(${(-10 - (NECK_H + 0.6) / 2) * u}px)`} />

          <Joint transform={`translateY(${(-10 - NECK_H) * u}px) rotateY(${headTurn + pose.headYaw}deg) rotateX(${nod + pose.nod}deg) rotateZ(${pose.headTilt}deg) scale(${HEAD_SCALE})`}>
            <Cube w={10} h={9} d={HEAD_DEPTH} u={u} faces={headFaces(expression, mods)} transform={`translateY(${-4.5 * u}px)`} />
            <Cube w={10.6} h={5} d={HEAD_DEPTH + 0.6} u={u} faces={HAIR_FACES} transform={`translateY(${-6.9 * u}px)`} />
          </Joint>

          <Joint transform={`translate(${ARM_X * u}px, ${-9.4 * u}px) ${armPlus}`}>
            <Cube w={ARM_W} h={ARM_LEN} d={ARM_W} u={u} faces={ARM} transform={`translateY(${(ARM_LEN / 2) * u}px)`} />
          </Joint>
          <Joint transform={`translate(${-ARM_X * u}px, ${-9.4 * u}px) ${armMinus}`}>
            <Cube w={ARM_W} h={ARM_LEN} d={ARM_W} u={u} faces={ARM} transform={`translateY(${(ARM_LEN / 2) * u}px)`} />
          </Joint>
          </Joint>

          <Joint transform={`translate(${2.4 * u}px, 0) rotateX(${pose.legR - swing}deg) rotateZ(${-pose.spread}deg)`}>
            <Cube w={4.6} h={11} d={4.6} u={u} faces={LEG} transform={`translateY(${5.5 * u}px)`} />
          </Joint>
          <Joint transform={`translate(${-2.4 * u}px, 0) rotateX(${pose.legL + swing}deg) rotateZ(${pose.spread}deg)`}>
            <Cube w={4.6} h={11} d={4.6} u={u} faces={LEG} transform={`translateY(${5.5 * u}px)`} />
          </Joint>
        </Joint>
      </div>
    </div>
  );
};
