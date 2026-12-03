import React from "react";
import * as C from "../../assets/characters/claudecode/block/ClaudeCodeBlock";
import { ARM as CC_ARM, BODY as CC_BODY, CENTER_X, LEG as CC_LEG, LEG_X } from "../../assets/characters/claudecode/rig/geometry";
import { blockPoseAt } from "../../assets/characters/shared/gestures";
import { Cube3D, RX, RY, RZ, T, Xf } from "../kit";
import { Headphones3D, Mirror, type ActorPose } from "./shared";

// Claude Code versi mesh Three.js; pohon sendi dan mata mengikuti ClaudeCodeBlock.tsx.
const CC_LEG_H = CC_LEG.bottom - CC_LEG.top;

export const ClaudeCode3D: React.FC<ActorPose & { readonly scale: number }> = ({ t, expression, gestures, yaw, headphones, scale }) => {
  const idle = Math.sin(t * 1.5);
  const bob = idle * 0.12;
  const roll = idle * 0.8;
  const pose = blockPoseAt(gestures, t, -4 + (1 + idle), true);
  const shoulderY = CC_ARM.y + CC_ARM.h / 2 - (CC_BODY.y + CC_BODY.h);
  return (
    <Mirror scale={scale}>
      <Xf ops={[T(0, -CC_LEG_H + bob - pose.lift, 0), RY(yaw), RZ(roll)]}>
        <Xf ops={[RX(pose.lean), RZ(pose.tilt)]}>
          <Cube3D id="cc-body" w={CC_BODY.w} h={CC_BODY.h} d={C.BODY_DEPTH} faces={{ ...C.SOLID, front: C.bodyFront(expression as never) }} ops={[T(0, -CC_BODY.h / 2, 0)]} variants={{ front: `-${expression}` }} />
          {headphones ? <Headphones3D w={CC_BODY.w} topY={-CC_BODY.h - 0.1} earY={-CC_BODY.h * 0.56} earSize={4.8} /> : null}
          <Xf ops={[T(CC_BODY.w / 2, shoulderY, 0), RY(-pose.r.fwd), RZ(-(pose.r.out + 4))]}>
            <Cube3D id="cc-arm" w={CC_ARM.w} h={CC_ARM.h} d={C.ARM_DEPTH} faces={C.SOLID} ops={[T(CC_ARM.w / 2, 0, 0)]} />
          </Xf>
          <Xf ops={[T(-CC_BODY.w / 2, shoulderY, 0), RY(pose.l.fwd), RZ(pose.l.out + 4)]}>
            <Cube3D id="cc-arm" w={CC_ARM.w} h={CC_ARM.h} d={C.ARM_DEPTH} faces={C.SOLID} ops={[T(-CC_ARM.w / 2, 0, 0)]} />
          </Xf>
        </Xf>
        {LEG_X.map((x, i) => {
          const side = i < 2 ? -1 : 1;
          return (
            <Xf key={x} ops={[T(x + CC_LEG.w / 2 - CENTER_X, -0.3, 0), RX(side === 1 ? pose.legR : pose.legL), RZ(-side * pose.spread)]}>
              <Cube3D id="cc-leg" w={CC_LEG.w} h={CC_LEG_H + 0.3} d={C.LEG_DEPTH} faces={C.SOLID} ops={[T(0, (CC_LEG_H + 0.3) / 2, 0)]} />
            </Xf>
          );
        })}
      </Xf>
    </Mirror>
  );
};
