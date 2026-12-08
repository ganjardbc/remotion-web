import React from "react";
import * as G from "../../assets/characters/ganjar/block/GanjarBlock";
import { blockPoseAt } from "../../assets/characters/shared/gestures";
import { Cube3D, RX, RY, RZ, S, T, Xf } from "../kit";
import { Headphones3D, Mirror, type ActorPose } from "./shared";

// Ganjar versi mesh Three.js; pohon sendi dan wajah vektor mengikuti GanjarBlock.tsx.
export const Ganjar3D: React.FC<ActorPose & { readonly scale: number }> = ({ t, frame, fps, expression, gestures, talking, yaw, headphones, scale }) => {
  const idle = Math.sin(t * 1.6);
  const bob = idle * 0.1;
  const headTurn = Math.sin(t * 0.9) * 12;
  const nod = Math.sin(t * 1.3 + 1) * 3;
  const pose = blockPoseAt(gestures, t, -4 - idle * 1.5);
  const blink = frame % Math.round(3.4 * fps) < 4;
  // Mulut dikuantisasi supaya jumlah tekstur wajah terbatas (di-cache per varian).
  const mouthRaw = talking ? 0.12 + Math.abs(Math.sin(t * 12.5)) * 0.55 : undefined;
  const mouth = mouthRaw === undefined ? undefined : Math.round(mouthRaw / 0.1) * 0.1;
  const mods = { blink, mouthOpen: mouth };
  const faces = G.headFaces(expression as never, mods);
  const variant = `-${expression}-${blink ? "b" : "o"}-${mouth === undefined ? "n" : mouth.toFixed(1)}`;
  return (
    <Mirror scale={scale}>
      <Xf ops={[T(0, -11 + bob - pose.lift, 0), RY(yaw)]}>
        <Xf ops={[RX(pose.lean), RZ(pose.tilt)]}>
          <Cube3D id="gj-torso" w={9} h={10} d={5} faces={G.TORSO} ops={[T(0, -5, 0)]} />
          <Cube3D id="gj-neck" w={2} h={G.NECK_H + 0.6} d={1.8} faces={G.NECK} ops={[T(0, -10 - (G.NECK_H + 0.6) / 2, 0)]} />
          <Xf ops={[T(0, -10 - G.NECK_H, 0), RY(headTurn + pose.headYaw), RX(nod + pose.nod), RZ(pose.headTilt), S(G.HEAD_SCALE)]}>
            <Cube3D id="gj-head" w={10} h={9} d={G.HEAD_DEPTH} faces={faces} ops={[T(0, -4.5, 0)]} variants={{ front: variant }} />
            <Cube3D id="gj-hair" w={10.6} h={5} d={G.HEAD_DEPTH + 0.6} faces={G.HAIR_FACES} ops={[T(0, -6.9, 0)]} />
            {headphones ? <Headphones3D w={10.6} topY={-9.5} earY={-4.6} earSize={3.4} /> : null}
          </Xf>
          <Xf ops={[T(4.5, -8.2, 0), RX(pose.r.fwd), RZ(-pose.r.out)]}>
            <Cube3D id="gj-arm" w={G.ARM_W} h={G.ARM_LEN} d={G.ARM_W} faces={G.ARM} ops={[T(G.ARM_W / 2, G.ARM_LEN / 2 - 1.2, 0)]} />
          </Xf>
          <Xf ops={[T(-4.5, -8.2, 0), RX(pose.l.fwd), RZ(pose.l.out)]}>
            <Cube3D id="gj-arm" w={G.ARM_W} h={G.ARM_LEN} d={G.ARM_W} faces={G.ARM} ops={[T(-G.ARM_W / 2, G.ARM_LEN / 2 - 1.2, 0)]} />
          </Xf>
        </Xf>
        <Xf ops={[T(2.4, 0, 0), RX(pose.legR), RZ(-pose.spread)]}>
          <Cube3D id="gj-leg" w={4.6} h={11} d={4.6} faces={G.LEG} ops={[T(0, 5.5, 0)]} />
        </Xf>
        <Xf ops={[T(-2.4, 0, 0), RX(pose.legL), RZ(pose.spread)]}>
          <Cube3D id="gj-leg" w={4.6} h={11} d={4.6} faces={G.LEG} ops={[T(0, 5.5, 0)]} />
        </Xf>
      </Xf>
    </Mirror>
  );
};
