import type React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { blockPoseAt, type GestureKey } from "../../shared/gestures";
import { expressionAt, type PropDrivenProps } from "../../shared/props";
import { Cube, Joint, type Faces, type Paint } from "../../shared/blockKit";
import type { RobotExpression } from "../../robot/rig/face";
import { CLAUDE_CODE_EXPRESSIONS } from "../rig/ClaudeCode";
import { eyeShape } from "../rig/eyes";
import { ARM, BODY, CENTER_X, COLORS as C, EYE, LEG, LEG_X } from "../rig/geometry";

// Claude Code versi balok, sepasang dengan RobotBlock: kubus CSS 3D dengan sisi vektor halus.
// Proporsi (U) = unit grid logo: badan 18x12,08x8, lengan 3x3,1x3, kaki 1,51x2,92x2.

export const CLAUDE_CODE_BLOCK_EXPRESSIONS = CLAUDE_CODE_EXPRESSIONS;

export const BODY_DEPTH = 8;
export const ARM_DEPTH = 3;
export const LEG_DEPTH = 2;
export const LEG_H = LEG.bottom - LEG.top;

const flat: Paint = (w, h) => <rect width={w} height={h} fill={C.orange} />;
const top: Paint = (w, h) => <rect width={w} height={h} fill={C.orangeLight} />;
const dark: Paint = (w, h) => <rect width={w} height={h} fill={C.orangeDark} />;

// Koordinat sisi: 10 unit per U. Mata dipusatkan relatif ke kiri badan.
export const bodyFront =
  (e: RobotExpression): Paint =>
  (w, h) => (
    <>
      <rect width={w} height={h} fill={C.orange} />
      {([-1, 1] as const).map((side) => (
        <g key={side} transform={`translate(${(CENTER_X + side * EYE.dx - BODY.x) * 10} ${(EYE.y - BODY.y) * 10}) scale(10)`}>
          {eyeShape(e, side)}
        </g>
      ))}
    </>
  );

export const SOLID: Faces = { front: flat, back: flat, left: flat, right: flat, top, bottom: dark };

export type ClaudeCodeBlockProps = PropDrivenProps<RobotExpression> & {
  // Sudut putar badan (derajat). 0 = menghadap kamera.
  readonly yaw?: number;
  // Putaran terus-menerus, derajat per detik.
  readonly spin?: number;
  // Sudut pandang kamera (derajat, rotateX): -9 bawaan = sedikit dari atas; positif = dari bawah (low angle), -30 = dari atas, -70 = tegak lurus (bird's eye).
  readonly pitch?: number;
};

export const claudeCodeBlockSize = (height: number): { width: number; height: number } => ({
  width: (height / 17) * 26,
  height,
});

export const ClaudeCodeBlock: React.FC<ClaudeCodeBlockProps> = ({
  height = 640,
  expression: expressionProp = "netral",
  face,
  gesture,
  gestures,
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
  const u = height / 17;
  const { width } = claudeCodeBlockSize(height);

  const phase = t * Math.PI * 2 * 1.4;
  const swing = walk ? Math.sin(phase) * 30 : 0;
  const idle = walk ? 0 : Math.sin(t * 1.5);
  const bob = walk ? -Math.abs(Math.sin(phase)) * 0.35 * u : idle * 0.12 * u;
  const roll = walk ? Math.sin(phase) * 2.2 : idle * 0.8;
  const flap = Math.sin(t * Math.PI * 2 * 2.2) * 14;

  // Lengan: kiri keluar = rotateZ positif, kanan keluar = negatif. Ayun jalan lewat rotateY (maju mundur).
  // Lengan menjulur ke samping saat diam (rotateZ 0). Sudut gesture (dari tergantung, skala manusia) dipetakan relatif
  // ke posisi diam dan tanpa diperkecil.
  const keys: readonly GestureKey[] = gestures ?? (gesture ? [{ at: 0, gesture }] : []);
  const pose = blockPoseAt(keys, t, -4 + (1 + idle), true);
  const free = keys.length === 0;
  const walkSwing = walk && free ? swing : 0;
  const K = 1;
  const armPlus = free && wave ? `rotateZ(-${150 + flap}deg)` : `rotateY(${-pose.r.fwd * K + walkSwing}deg) rotateZ(${-(pose.r.out + 4) * K}deg)`;
  const armMinus = `rotateY(${pose.l.fwd * K - walkSwing}deg) rotateZ(${(pose.l.out + 4) * K}deg)`;
  const shoulderY = (ARM.y + ARM.h / 2 - (BODY.y + BODY.h)) * u;

  return (
    <div style={{ position: "relative", width, height, perspective: u * 60, perspectiveOrigin: "50% 45%", ...style }}>
      {/* bayangan di lantai */}
      <div
        style={{
          position: "absolute",
          left: width / 2 - u * 10,
          top: u * 14.6,
          width: u * 20,
          height: u * 4,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(0,0,0,0.26), rgba(0,0,0,0))",
        }}
      />
      <div style={{ position: "absolute", left: 0, top: 0, width, height, transformStyle: "preserve-3d", transform: `rotateX(${pitch}deg)` }}>
        <Joint transform={`translate(${width / 2}px, ${u * 14.1 + bob - pose.lift * u}px) rotateY(${yaw + spin * t}deg) rotateZ(${roll}deg)`}>
          <Joint transform={`rotateX(${pose.lean}deg) rotateZ(${pose.tilt}deg)`}>
          <Cube w={BODY.w} h={BODY.h} d={BODY_DEPTH} u={u} faces={{ ...SOLID, front: bodyFront(expression) }} transform={`translateY(${(-BODY.h / 2) * u}px)`} />

          <Joint transform={`translate(${(BODY.w / 2) * u}px, ${shoulderY}px) ${armPlus}`}>
            <Cube w={ARM.w} h={ARM.h} d={ARM_DEPTH} u={u} faces={SOLID} transform={`translateX(${(ARM.w / 2) * u}px)`} />
          </Joint>
          <Joint transform={`translate(${(-BODY.w / 2) * u}px, ${shoulderY}px) ${armMinus}`}>
            <Cube w={ARM.w} h={ARM.h} d={ARM_DEPTH} u={u} faces={SOLID} transform={`translateX(${(-ARM.w / 2) * u}px)`} />
          </Joint>
          </Joint>

          {LEG_X.map((x, i) => {
            const side = i < 2 ? -1 : 1;
            return (
              <Joint
                key={x}
                transform={`translate(${(x + LEG.w / 2 - CENTER_X) * u}px, ${-0.3 * u}px) rotateX(${(side === 1 ? pose.legR : pose.legL) - side * swing}deg) rotateZ(${-side * pose.spread}deg)`}
              >
                <Cube w={LEG.w} h={LEG_H + 0.3} d={LEG_DEPTH} u={u} faces={SOLID} transform={`translateY(${((LEG_H + 0.3) / 2) * u}px)`} />
              </Joint>
            );
          })}
        </Joint>
      </div>
    </div>
  );
};
