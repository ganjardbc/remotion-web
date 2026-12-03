import React, { useLayoutEffect } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { evalCamera, framing, type CamState, type Shot } from "../../assets/camera";
import { LANDSCAPE_ANCHORS, landscapePoint } from "../../assets/backdrops";
import type { Gesture, GanjarStickmanExpression, RobotExpression } from "../../assets/characters";
import { expressionAt, type FaceKey } from "../../assets/characters/shared/props";
import { SETS } from "../../block-reels/World";
import { Ganjar3D, NATIVE_HEIGHT, Robot3D } from "../../block-reels-3d/Characters3D";
import { useHtmlTexture } from "../../block-reels-3d/kit";
import { BEHIND_Z, DESK_ACTOR_Z, DESK_H, DESK_Z, rnd } from "../../block-reels-3d/world/shared";
import { Box } from "../../block-reels-3d/world/shared";

// Dunia 3D video VueTutorial (1920x1080): karakter block Three.js (Ganjar3D di balik meja, Robot3D di atas meja),
// meja kerja lebar + laptop 3D berlogo Vue, backdrop kota malam 16:9 + bingkai jendela 3D berparalaks, dan kamera perspektif.

const A = LANDSCAPE_ANCHORS;
const GANJAR_H = 760;
const ROBOT_H = 300;
const ROBOT_X = 1700;
const GANJAR_TOP = A.deskTop - 0.62 * GANJAR_H;
const ROBOT_TOP = A.deskTop + (25 * ROBOT_H) / 400 - ROBOT_H;

const GANJAR_HEAD = landscapePoint(A.seatX, GANJAR_TOP + 0.27 * GANJAR_H);
const GANJAR_CHEST = landscapePoint(A.seatX, GANJAR_TOP + 0.42 * GANJAR_H);
const ROBOT_FACE = landscapePoint(ROBOT_X, ROBOT_TOP + 0.42 * ROBOT_H);

// Keadaan kamera baku di dunia ini (titik dunia 1920x1080).
export const CAM = {
  wide: framing("wide", { x: 960, y: 540 }),
  twoShot: { x: 980, y: 625, zoom: 1.3 } as CamState,
  ganjarMedium: framing("medium", GANJAR_CHEST),
  ganjarClose: framing("closeUp", GANJAR_HEAD),
  ganjarEyes: framing("extremeCloseUp", { x: GANJAR_HEAD.x, y: GANJAR_HEAD.y - 10 }),
  robotMedium: { ...ROBOT_FACE, zoom: 2.2 } as CamState,
  robotClose: framing("closeUp", ROBOT_FACE),
  laptop: { x: 942, y: 745, zoom: 2.3 } as CamState,
} as const;

// Nilai berwaktu: nilai terakhir yang `from`-nya sudah lewat (detik, waktu adegan).
export type Keyed<T> = readonly { readonly from: number; readonly value: T }[];
export const pick = <T,>(keys: Keyed<T> | undefined, t: number, fallback: T): T => {
  let v = fallback;
  for (const k of keys ?? []) if (t >= k.from) v = k.value;
  return v;
};

export type Actors = {
  readonly ganjarFace: readonly FaceKey<GanjarStickmanExpression>[];
  readonly ganjarGesture?: Keyed<Gesture>;
  readonly robotFace: readonly FaceKey<RobotExpression>[];
  readonly robotGesture?: Keyed<Gesture>;
};

export type Line = {
  readonly who: "ganjar" | "robot";
  readonly from: number;
  readonly dur: number;
  readonly text: string;
  readonly tag?: string;
  readonly spoken?: string;
  readonly id?: string;
  readonly vo?: string;
};

export const speaking = (lines: readonly Line[], who: Line["who"], t: number): boolean => lines.some((l) => l.who === who && t >= l.from && t < l.from + l.dur - 0.25);

// Pemetaan koordinat layar 1920x1080 ke ruang dunia 3D (1 U = 16 px).
const PX16 = 1 / 16;
const wx16 = (px: number): number => (px - 960) * PX16;
const wy16 = (py: number): number => DESK_H + (791 - py) * PX16;
const RAD = Math.PI / 180;
const FOV = 30;

// Ekspresi khusus stickman dipetakan ke kosakata block Ganjar.
const GANJAR_EXPR_MAP: Readonly<Record<string, string>> = {
  senyum: "senang",
  senyumSantai: "senang",
  tertawa: "senang",
};

const Camera16x9: React.FC<{ readonly shots: readonly Shot[]; readonly width: number; readonly height: number }> = ({ shots, width, height }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const c = evalCamera(shots, frame, fps, width);
  useLayoutEffect(() => {
    camera.fov = FOV;
    camera.aspect = width / height;
    camera.near = 1;
    camera.far = 600;
    const vis = (height * PX16) / Math.max(0.2, c.zoom);
    const d = vis / (2 * Math.tan((FOV * RAD) / 2));
    const elev = 7 * RAD;
    const target = new THREE.Vector3(wx16(c.x - c.dx / c.zoom), wy16(c.y - c.dy / c.zoom), 0);
    camera.up.set(0, 1, 0);
    camera.position.set(target.x, target.y + d * Math.sin(elev), target.z + d * Math.cos(elev));
    camera.lookAt(target);
    camera.rotateZ(-c.rotate * RAD);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  });
  return null;
};

// Backdrop kota malam 16:9 asli (1920x1080, tidak di-stretch dari 9:16) sehingga jendela gedung tetap proporsional.
const WideCityBackdrop: React.FC = () => {
  const tex = useHtmlTexture(
    "vue-city-16x9",
    (() => {
      const cols = 16;
      const bw = 1920 / cols + 6;
      const colors = ["#e3edff", "#c4d6ff", "#ffe9bf", "#9bc2ff"];
      const blocks: React.ReactNode[] = [];
      const wins: React.ReactNode[] = [];
      for (let b = 0; b < cols; b++) {
        const h = 340 + rnd(11 + b) * 460;
        const x = b * (1920 / cols) - 3;
        blocks.push(<div key={`b${b}`} style={{ position: "absolute", left: x, top: 820 - h, width: bw, height: h + 260, backgroundColor: b % 2 ? "#0b1730" : "#10203c" }} />);
        const rows = Math.floor(h / 54);
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < 3; c++) {
            const k = 77 + b * 100 + r * 5 + c;
            if (rnd(k) < 0.48) {
              const col = colors[Math.floor(rnd(k + 9) * colors.length)];
              wins.push(
                <div
                  key={`w${k}`}
                  style={{
                    position: "absolute",
                    left: x + 18 + c * 32,
                    top: 820 - h + 20 + r * 54,
                    width: 18,
                    height: 26,
                    borderRadius: 5,
                    backgroundColor: col,
                    opacity: 0.45 + rnd(k + 3) * 0.45,
                    boxShadow: `0 0 14px 4px ${col}`,
                  }}
                />,
              );
            }
          }
        }
      }
      return (
        <div style={{ position: "relative", width: 1920, height: 1080, background: "linear-gradient(180deg,#050c18 0%,#0a1a2e 55%,#10263f 100%)" }}>
          {blocks}
          {wins}
        </div>
      );
    })(),
    1920,
    1080,
  );
  if (!tex) return null;
  return (
    <mesh position={[0, 29, -40]}>
      <planeGeometry args={[195, 110]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
};

// Bingkai jendela studio 3D & papan dinding di kedalaman z = -19 supaya memberi paralaks nyata terhadap kota di luar.
const StudioWall3D: React.FC = () => (
  <group position={[0, 0, -19]}>
    {/* Tiang vertikal bingkai jendela */}
    {[-54, -28, 4, 34, 62].map((x) => (
      <Box key={x} size={[2.2, 84, 1.4]} pos={[x, 32, 0]} color="#0a1120" cast={false} />
    ))}
    {/* Palang horizontal jendela */}
    <Box size={[150, 1.8, 1.4]} pos={[0, 32, 0]} color="#0a1120" cast={false} />
    <Box size={[150, 3.0, 1.8]} pos={[0, 52, 0]} color="#080e1a" cast={false} />
    {/* Papan dinding redup + catatan tempel di kanan atas (di antara tiang 4 dan 34) */}
    <group position={[19, 41, 0.4]}>
      <Box size={[16, 10, 0.4]} pos={[0, 0, 0]} color="#25324d" cast={false} />
      <Box size={[14.8, 8.8, 0.25]} pos={[0, 0, 0.2]} color="#172036" cast={false} />
      <Box size={[2.6, 2.2, 0.1]} pos={[-4.2, 1.2, 0.36]} color="#a8913a" cast={false} />
      <Box size={[2.6, 2.2, 0.1]} pos={[-0.4, 0.6, 0.36]} color="#b06a3e" cast={false} />
      <Box size={[2.6, 2.2, 0.1]} pos={[3.5, 1.4, 0.36]} color="#42b883" cast={false} />
    </group>
  </group>
);

// Dekorasi studio di sisi kiri-kanan meja supaya bingkai 16:9 wide terasa hidup tanpa mengganggu area dialog.
const StudioDecor3D: React.FC = () => (
  <>
    {/* Karpet studio di bawah meja */}
    <Box size={[74, 0.08, 34]} pos={[2, 0.04, 3]} color="#162038" cast={false} />
    <Box size={[75.2, 0.04, 35.2]} pos={[2, 0.02, 3]} color="#253456" cast={false} />

    {/* Kiri: tanaman pot block 3D */}
    <group position={[-36, 0, -5]}>
      <Box size={[6.4, 6.2, 6.4]} pos={[0, 3.1, 0]} color="#463a35" roughness={0.8} />
      <Box size={[7.0, 0.9, 7.0]} pos={[0, 6.2, 0]} color="#574841" roughness={0.75} />
      <Box size={[5.8, 0.3, 5.8]} pos={[0, 6.6, 0]} color="#2a1f1a" cast={false} />
      {/* Daun bertingkat */}
      <Box size={[1.1, 7.5, 1.1]} pos={[0, 10.2, 0]} color="#285942" />
      <Box size={[5.2, 1.2, 2.8]} pos={[-2.2, 11.5, 0.6]} color="#357a59" rot={[0.1, 0.2, 0.35]} />
      <Box size={[5.4, 1.2, 2.8]} pos={[2.3, 12.6, -0.4]} color="#3e8c66" rot={[-0.1, -0.2, -0.3]} />
      <Box size={[4.6, 1.2, 2.6]} pos={[0.2, 14.2, 1.4]} color="#429e73" rot={[0.3, 0.1, 0.1]} />
      <Box size={[4.4, 1.2, 2.6]} pos={[-0.8, 15.0, -1.2]} color="#2f6b4f" rot={[-0.25, 0.2, 0.2]} />
    </group>

    {/* Kiri belakang: lampu berdiri hangat */}
    <group position={[-46, 0, -11]}>
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[3.2, 3.6, 0.6, 20]} />
        <meshStandardMaterial color="#1c2130" roughness={0.5} />
      </mesh>
      <mesh position={[0, 14, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.42, 28, 12]} />
        <meshStandardMaterial color="#252b3d" roughness={0.4} metalness={0.4} />
      </mesh>
      <mesh position={[0, 28.5, 0]}>
        <cylinderGeometry args={[2.8, 4.6, 5.2, 20]} />
        <meshStandardMaterial color="#ffe0b5" emissive="#ffb974" emissiveIntensity={0.95} roughness={0.7} />
      </mesh>
      <pointLight position={[0, 27, 2]} color="#ffb974" intensity={180} distance={55} decay={2} />
    </group>

    {/* Kanan: rak buku & pajangan studio */}
    <group position={[42, 0, -8]} rotation={[0, -0.25, 0]}>
      {/* Rangka rak */}
      <Box size={[14, 0.7, 5.6]} pos={[0, 0.35, 0]} color="#4d392d" />
      <Box size={[14, 0.7, 5.6]} pos={[0, 9.2, 0]} color="#4d392d" />
      <Box size={[14, 0.7, 5.6]} pos={[0, 18.0, 0]} color="#4d392d" />
      <Box size={[14, 0.7, 5.6]} pos={[0, 26.8, 0]} color="#4d392d" />
      <Box size={[0.7, 27.1, 5.6]} pos={[-6.65, 13.55, 0]} color="#3d2d23" />
      <Box size={[0.7, 27.1, 5.6]} pos={[6.65, 13.55, 0]} color="#3d2d23" />
      {/* Buku di rak tengah & bawah */}
      <Box size={[1.4, 5.4, 3.6]} pos={[-4.5, 12.2, 0.2]} color="#3051b8" />
      <Box size={[1.2, 4.8, 3.4]} pos={[-3.0, 11.9, 0.2]} color="#42b883" />
      <Box size={[1.5, 5.8, 3.6]} pos={[-1.4, 12.4, 0.2]} color="#ff914d" />
      <Box size={[1.3, 5.0, 3.4]} pos={[0.3, 12.0, 0.2]} color="#e9dcc6" />
      <Box size={[1.6, 5.2, 3.6]} pos={[-4.2, 3.3, 0.2]} color="#42b883" />
      <Box size={[1.4, 4.6, 3.4]} pos={[-2.4, 3.0, 0.2]} color="#3051b8" />
      {/* Pot sukulen mini di rak atas */}
      <Box size={[2.8, 2.2, 2.8]} pos={[3.2, 19.4, 0.2]} color="#d98c4f" />
      <Box size={[2.2, 1.8, 2.2]} pos={[3.2, 21.4, 0.2]} color="#429e73" />
    </group>
  </>
);

// Laptop 3D di meja: keyboard & layar menghadap Ganjar (-Z lokal, diputar +0.56 rad),
// sedangkan tutup belakang berlogo Vue menghadap kamera (+Z lokal).
const Laptop3D: React.FC<{ readonly x: number; readonly z: number }> = ({ x, z }) => (
  <group position={[x, DESK_H, z]} rotation={[0, 0.56, 0]}>
    <Box size={[10.2, 0.42, 6.8]} pos={[0, 0.21, 0]} color="#1c2238" roughness={0.45} />
    {/* Keyboard & trackpad di sisi menghadap Ganjar (-Z) */}
    <Box size={[9.0, 0.08, 3.6]} pos={[0, 0.45, -0.2]} color="#2b3454" cast={false} />
    <Box size={[3.2, 0.06, 1.8]} pos={[0, 0.45, -2.3]} color="#232b47" cast={false} />
    {/* Layar di sisi depan (+Z) membuka ke arah Ganjar */}
    <group position={[0, 0.42, 3.3]} rotation={[0.28, 0, 0]}>
      <Box size={[10.2, 6.6, 0.32]} pos={[0, 3.3, 0]} color="#15192a" roughness={0.42} />
      {/* Aksen logo V hijau Vue di bagian belakang tutup */}
      <Box size={[0.4, 1.4, 0.06]} pos={[-0.35, 3.3, 0.18]} color="#42b883" rot={[0, 0, 0.42]} emissive="#42b883" emissiveIntensity={0.45} cast={false} />
      <Box size={[0.4, 1.4, 0.06]} pos={[0.35, 3.3, 0.18]} color="#42b883" rot={[0, 0, -0.42]} emissive="#42b883" emissiveIntensity={0.45} cast={false} />
      <mesh position={[0, 3.3, -0.18]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[9.4, 5.8]} />
        <meshBasicMaterial color="#2b4c9e" toneMapped={false} />
      </mesh>
      <pointLight position={[0, 3.3, -3]} color="#6a8dff" intensity={65} distance={32} decay={2} />
    </group>
  </group>
);

export const VueWorld: React.FC<{
  readonly time: number;
  readonly actors: Actors;
  readonly lines: readonly Line[];
  readonly shots?: readonly Shot[];
  readonly width?: number;
  readonly height?: number;
}> = ({ time, actors, lines, shots = [{ from: 0, dur: 999, start: CAM.wide }], width = 1920, height = 1080 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const gRaw = expressionAt(actors.ganjarFace, "netral", frame, fps);
  const gExpr = GANJAR_EXPR_MAP[gRaw] ?? gRaw;
  const gGest = pick(actors.ganjarGesture, t, "netral");
  const gTalk = speaking(lines, "ganjar", t);

  const rExpr = expressionAt(actors.robotFace, "netral", frame, fps);
  const rGest = pick(actors.robotGesture, t, "netral");
  const rTalk = speaking(lines, "robot", t);

  const spec = SETS.kantor;
  const depth = DESK_Z.front - DESK_Z.back;
  const cz = (DESK_Z.front + DESK_Z.back) / 2;

  const gx = wx16(A.seatX * 0.7);
  const rx = wx16(ROBOT_X * 0.7);
  const gScale = (GANJAR_H * 0.7 * PX16) / NATIVE_HEIGHT.ganjar;
  const rScale = (ROBOT_H * 0.7 * PX16) / NATIVE_HEIGHT.robot;
  const rBounce = rTalk ? Math.abs(Math.sin(t * 12)) * 0.25 : 0;

  // Pencahayaan bergeser lembut mengikuti `time` (0 = pagi/terang, 1 = malam).
  const night = Math.min(1, Math.max(0, time));
  const ambI = 1.8 - night * 0.35;
  const keyI = 2.7 - night * 0.3;

  return (
    <ThreeCanvas width={width} height={height} shadows flat dpr={1} gl={{ antialias: true, preserveDrawingBuffer: true }} camera={{ fov: FOV, near: 1, far: 600, position: [0, 30, 120] }}>
      <color attach="background" args={[spec.bg]} />
      <ambientLight color="#6c7cb0" intensity={ambI} />
      <directionalLight
        color="#ffd4a8"
        intensity={keyI}
        position={[-28, 48, 52]}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-70}
        shadow-camera-right={70}
        shadow-camera-top={55}
        shadow-camera-bottom={-15}
        shadow-camera-near={10}
        shadow-camera-far={180}
        shadow-bias={-0.001}
        shadow-normalBias={0.08}
      />
      <directionalLight color="#8cb0ff" intensity={1.4} position={[44, 24, -18]} />
      <Camera16x9 shots={shots} width={width} height={height} />

      <WideCityBackdrop />
      <StudioWall3D />
      <StudioDecor3D />

      {/* Meja kerja pas untuk 2 karakter (lebar 58 U, berpusat di x = 2) */}
      <Box size={[240, 1, 120]} pos={[0, -0.5, -10]} color={spec.deskBottom} cast={false} />
      <Box size={[54, DESK_H - 0.9, depth - 1.6]} pos={[2, (DESK_H - 0.9) / 2, cz]} color={spec.deskFront} />
      <Box size={[58, 0.9, depth]} pos={[2, DESK_H - 0.45, cz]} color={spec.deskTop} roughness={0.55} />
      <Box size={[58, 0.35, 0.5]} pos={[2, DESK_H - 0.2, DESK_Z.front + 0.1]} color={spec.deskEdge} cast={false} />
      {/* Mug di sisi kiri meja */}
      <mesh position={[-19, DESK_H + 0.85, 6.2]} castShadow>
        <cylinderGeometry args={[0.85, 0.78, 1.7, 18]} />
        <meshStandardMaterial color="#e9dcc6" roughness={0.5} />
      </mesh>

      {/* Laptop di meja menghadap Ganjar */}
      <Laptop3D x={-1.8} z={4.8} />

      {/* Ganjar di balik meja, sedikit menghadap Robot */}
      <group position={[gx, 0, BEHIND_Z]}>
        <Ganjar3D t={t} frame={frame} fps={fps} expression={gExpr} gestures={[{ at: 0, gesture: gGest }]} talking={gTalk} yaw={14} scale={gScale} />
      </group>

      {/* Robot di atas meja, menghadap Ganjar */}
      <group position={[rx, DESK_H + rBounce, DESK_ACTOR_Z]}>
        <Robot3D t={t} frame={frame} fps={fps} expression={rExpr} gestures={[{ at: 0, gesture: rGest }]} talking={rTalk} yaw={-28} scale={rScale} />
      </group>
    </ThreeCanvas>
  );
};
