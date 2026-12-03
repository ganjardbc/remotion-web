import React, { useLayoutEffect } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Lighting, SETS, type Layout } from "../block-reels/World";
import { blockYaw, DUTCH_DEG, ease, expressionAt, gestureKeys, HEIGHT, lerp, noise, ORDER, placeOf, PLACE_DESK, PUSH, REVEAL_HOLD, REVEAL_SEC, shotPlanAt, speakingAt, ZOOM, type ShotPlan } from "../block-reels/Stage";
import type { BlockCast, BlockScene, CharacterId, ShotKind } from "../block-reels/types";
import { ClaudeCode3D, Ganjar3D, NATIVE_HEIGHT, Robot3D, type ActorPose } from "./Characters3D";
import { BEHIND_Z, CLASS_STUDENT_Z, DESK_ACTOR_Z, DESK_H, PX, STOOL3, World3D, wx } from "./World3D";

// Panggung Reels block 3D: karakter dan dunia adalah mesh Three.js, kamera perspektif sungguhan (dolly, orbit, roll).
// Data scene, shot, ekspresi, dan gesture sama dengan Stage 2D (src/block-reels/Stage.tsx); yang berubah hanya cara menggambar.

const W = 1080;
const H = 1920;
const FOV = 30;
const RAD = Math.PI / 180;
// Fokus kamera di layar: 45,8% dari atas (di bawah caption atas, di atas zona bawah antarmuka), sama dengan Stage 2D.
const ANCHOR = 880 / H;
const SHOT_ELEV: Partial<Record<ShotKind, number>> = { lowAngle: -14, highAngle: 32, birdsEye: 62 };
const WIDE_ELEV = 9;
// Fraksi tinggi dari telapak kaki ke kepala dan ke badan atas.
const FOCUS = { ganjar: { head: 0.69, upper: 0.58 }, robot: { head: 0.44, upper: 0.44 }, claudecode: { head: 0.38, upper: 0.38 } } as const;

type Actor3 = { readonly cue: BlockCast; readonly who: CharacterId; readonly x: number; readonly y: number; readonly z: number; readonly h: number; readonly place: "belakang" | "meja" };

const buildActors = (scene: BlockScene, lay: Layout, floorSet: boolean): Actor3[] => {
  const cast = [...scene.cast].sort((a, b) => ORDER[a.position] - ORDER[b.position]);
  const used = { belakang: 0, meja: 0 };
  return cast.map((cue) => {
    const place = placeOf(cue);
    const i = used[place]++;
    const xs = place === "belakang" ? lay.behindX : lay.deskX;
    const factor = place === "meja" ? PLACE_DESK * lay.deskScale : lay.behindScale;
    const h = ((HEIGHT[cue.character] * factor) / 23.5) * (cue.scale ?? 1);
    const x = wx(xs[Math.min(i, xs.length - 1)]);
    if (floorSet) return { cue, who: cue.character, x, y: place === "meja" ? STOOL3.top : 0, z: place === "meja" ? STOOL3.z : CLASS_STUDENT_Z, h, place };
    return { cue, who: cue.character, x, y: place === "meja" ? DESK_H : 0, z: place === "meja" ? DESK_ACTOR_Z : BEHIND_Z, h, place };
  });
};

const focusAt = (a: Actor3, part: "head" | "upper"): THREE.Vector3 => new THREE.Vector3(a.x, a.y + FOCUS[a.who][part] * a.h, a.z);

type Cam = { readonly target: THREE.Vector3; readonly vis: number; readonly elev: number; readonly azim: number; readonly roll: number; readonly shake: number; readonly pos?: THREE.Vector3; readonly fov?: number };

// Tinggi bingkai (U) di bidang fokus. Dikalibrasi dari tabel ZOOM 2D: bingkai = tinggi karakter x 1920 / (zoom x tinggi acuan).
const visFor = (kind: "medium" | "closeUp" | "extremeCloseUp", a: Actor3): number => (a.h * H) / (ZOOM[kind][a.who] * HEIGHT[a.who] * (a.place === "meja" ? PLACE_DESK : 1));

const wideCam = (lay: Layout): Cam => {
  const vis = H / lay.wide.z / 23.5;
  // Titik fokus diletakkan di 45,8% tinggi layar, jadi pusat bingkai sedikit lebih rendah.
  const fy = (1442 - lay.wide.fy) * PX;
  return { target: new THREE.Vector3(wx(lay.wide.fx), fy - (0.5 - ANCHOR) * vis, 0), vis, elev: WIDE_ELEV, azim: 0, roll: 0, shake: 0 };
};

const camFor = (kind: ShotKind, a: Actor3, wide: Cam): Cam => {
  const at = (part: "head" | "upper", vis: number, extra: Partial<Cam> = {}): Cam => {
    const f = focusAt(a, part);
    return { target: new THREE.Vector3(f.x, f.y - (0.5 - ANCHOR) * vis, f.z), vis, elev: WIDE_ELEV, azim: 0, roll: 0, shake: 0, ...extra };
  };
  switch (kind) {
    case "medium":
    case "pov":
      return at("upper", visFor("medium", a));
    case "lowAngle":
    case "highAngle":
    case "birdsEye":
      return at("upper", visFor("medium", a), { elev: SHOT_ELEV[kind] });
    case "closeUp":
      return at("head", visFor("closeUp", a));
    case "extremeCloseUp":
    case "reveal":
      return at("head", visFor("extremeCloseUp", a), { shake: kind === "extremeCloseUp" ? 0.05 : 0 });
    case "dutch":
      return at("head", visFor("closeUp", a) / 1.2, { roll: a.x < 0 ? DUTCH_DEG : -DUTCH_DEG });
    default:
      return wide;
  }
};

const camAt = (plan: ShotPlan, a: Actor3, t: number, wide: Cam): Cam => {
  const p = t - plan.start;
  if (plan.kind === "reveal") {
    const k = ease((p - REVEAL_HOLD) / Math.min(REVEAL_SEC, Math.max(0.1, plan.dur - REVEAL_HOLD)));
    const c = camFor("reveal", a, wide);
    return { ...c, target: c.target.clone().lerp(wide.target, k), vis: Math.exp(lerp(Math.log(c.vis), Math.log(wide.vis), k)), elev: lerp(c.elev, wide.elev, k), shake: 0 };
  }
  const c = camFor(plan.kind, a, wide);
  const vis = plan.push ? c.vis / (1 + PUSH * ease(p / plan.dur)) : c.vis;
  // Kamera hidup: bergeser dan mengayun sangat pelan supaya paralaks tampak walau shot ditahan.
  const drift = new THREE.Vector3(9 * PX * Math.sin(t * 0.35), 5 * PX * Math.sin(t * 0.27 + 1), 0);
  return { ...c, vis, target: c.target.clone().add(drift), azim: c.azim + 2.4 * Math.sin(t * 0.3) };
};

const CameraRig: React.FC<{ readonly cam: Cam; readonly frame: number }> = ({ cam, frame }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => {
    const fov = cam.fov ?? FOV;
    camera.fov = fov;
    camera.aspect = W / H;
    camera.near = 1;
    camera.far = 600;
    const tan = Math.tan((fov * RAD) / 2);
    camera.up.set(0, 1, 0);
    if (cam.pos) camera.position.copy(cam.pos);
    else {
      const d = cam.vis / (2 * tan);
      const e = cam.elev * RAD;
      const az = cam.azim * RAD;
      camera.position.set(cam.target.x + d * Math.sin(az) * Math.cos(e), cam.target.y + d * Math.sin(e), cam.target.z + d * Math.cos(az) * Math.cos(e));
    }
    camera.lookAt(cam.target);
    camera.rotateZ(cam.roll * RAD);
    if (cam.shake) {
      camera.position.x += cam.shake * noise(frame, 1);
      camera.position.y += cam.shake * noise(frame, 2);
    }
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  });
  return null;
};

const toward = (from: Actor3, to: Actor3): number => Math.atan2(to.x - from.x, to.z - from.z) / RAD;

const Model: React.FC<{ readonly a: Actor3; readonly pose: ActorPose }> = ({ a, pose }) => {
  const s = a.h / NATIVE_HEIGHT[a.who];
  return (
    <group position={[a.x, a.y, a.z]}>
      {a.who === "ganjar" ? <Ganjar3D {...pose} scale={s} /> : a.who === "robot" ? <Robot3D {...pose} scale={s} /> : <ClaudeCode3D {...pose} scale={s} />}
    </group>
  );
};

export const Stage3D: React.FC<{ readonly scene: BlockScene; readonly title?: { readonly text: string; readonly highlight?: string } }> = ({ scene, title }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const spec = SETS[scene.set];
  const floorSet = !!spec.Floor;
  const lay = spec.layout;
  const wide = wideCam(lay);
  const actors = buildActors(scene, lay, floorSet);
  const xs = new Map<CharacterId, number>(actors.map((a) => [a.who, a.x]));
  const xOf = (c: CharacterId): number | undefined => xs.get(c);

  const plan = shotPlanAt(scene, t);
  const spk = actors.find((a) => a.who === plan.speaker) ?? actors[0];
  const listener = actors.find((a) => a.who !== plan.speaker);
  let cam: Cam = wide;
  const yawOverride = new Map<CharacterId, number>();
  if (plan.kind === "overShoulder" && spk && listener) {
    // Kamera di belakang-samping pendengar, menatap pembicara; pendengar membingkai pojok bawah, pembicara di tengah atas.
    const dir = new THREE.Vector3(listener.x - spk.x, 0, listener.z - spk.z);
    if (dir.lengthSq() < 1e-6) dir.set(1, 0, 0);
    dir.normalize();
    const side = listener.x >= spk.x ? 1 : -1;
    const lh = focusAt(listener, "head");
    const sh = focusAt(spk, "head");
    const reach = Math.max(listener.h, 6);
    const back = Math.max(22, reach * 2.4);
    const lat = Math.max(8, reach * 0.85);
    const pos = lh.clone().addScaledVector(dir, back).add(new THREE.Vector3(-side * lat, reach * 0.55, 0));
    const target = sh.clone().add(new THREE.Vector3(0, -spk.h * 0.14, 0));
    cam = { target, vis: 20, elev: 0, azim: 0, roll: 0, shake: 0, pos, fov: 36 };
    yawOverride.set(listener.who, toward(listener, spk));
    yawOverride.set(spk.who, toward(spk, listener));
  } else if (spk) {
    cam = camAt(plan, spk, t, wide);
    if (plan.kind === "pov") yawOverride.set(spk.who, 0);
  }

  const view = actors.map((a) => {
    const who = a.who;
    const yawScale = floorSet ? 1.7 : 1;
    const pose: ActorPose = {
      t,
      frame,
      fps,
      expression: expressionAt(scene.lines, who, t, a.cue.expression),
      gestures: gestureKeys(scene.lines, who, a.cue.motion),
      talking: speakingAt(scene.lines, who, t),
      yaw: yawOverride.get(who) ?? blockYaw(scene.lines, who, a.x, xOf, t, yawScale),
      headphones: scene.set === "podcast",
    };
    // Robot dan Claude Code tidak punya mulut: badan memantul saat bicara.
    const bounce = pose.talking && who !== "ganjar" ? Math.abs(Math.sin(t * 12)) * 0.02 * (floorSet ? 0.35 : 1) * 6 : 0;
    return <Model key={who} a={{ ...a, y: a.y + bounce }} pose={pose} />;
  });

  return (
    <AbsoluteFill style={{ backgroundColor: spec.bg }}>
      <ThreeCanvas width={W} height={H} shadows flat dpr={1} gl={{ antialias: true, preserveDrawingBuffer: true }} camera={{ fov: FOV, near: 1, far: 600, position: [0, 40, 100] }}>
        <CameraRig cam={cam} frame={frame} />
        <World3D set={scene.set} board={scene.board} title={spec.titleOnBoard ? title : undefined} />
        {view}
      </ThreeCanvas>
      <Lighting set={scene.set} />
    </AbsoluteFill>
  );
};
