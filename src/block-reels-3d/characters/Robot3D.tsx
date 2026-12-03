import React from "react";
import * as R from "../../assets/characters/robot/block/RobotBlock";
import { blockPoseAt } from "../../assets/characters/shared/gestures";
import { Cube3D, RX, RY, RZ, T, Xf } from "../kit";
import { Headphones3D, Mirror, type ActorPose } from "./shared";

// Robot versi mesh Three.js; pohon sendi dan wajah mengikuti RobotBlock.tsx.
export const Robot3D: React.FC<ActorPose & { readonly scale: number }> = ({ t, expression, gestures, yaw, headphones, scale }) => {
  const idle = Math.sin(t * 1.5);
  const bob = idle * 0.12;
  const roll = idle * 0.8;
  const wobble = (k: number): number => Math.sin(t * 3.1 + k) * 4;
  const pose = blockPoseAt(gestures, t, 1 + idle, true);
  return (
    <Mirror scale={scale}>
      <Xf ops={[T(0, -4.5 + bob - pose.lift, 0), RY(yaw), RZ(roll)]}>
        <Xf ops={[RX(pose.lean), RZ(pose.tilt)]}>
          <Cube3D id="rb-body" w={14} h={11} d={8} faces={{ ...R.BODY, front: R.bodyFront(expression as never) }} ops={[T(0, -5.5, 0)]} variants={{ front: `-${expression}` }} />
          {headphones ? <Headphones3D w={14} topY={-11.2} earY={-5.5} earSize={4.2} z={-1.2} /> : null}
          {([-1, 1] as const).map((side) => (
            <Xf key={side} ops={[T(side * 4.6, -11, 0), RZ(wobble(side))]}>
              <Cube3D id="rb-stem" w={1.6} h={2.2} d={1.6} faces={R.STEM} ops={[T(0, -1, 0)]} />
              <Cube3D id="rb-tip" w={1.9} h={1.2} d={1.9} faces={R.TIP} ops={[T(0, -2.65, 0)]} emissive={0.35} />
            </Xf>
          ))}
          <Xf ops={[T(8.4, -8.2, 0), RX(pose.r.fwd), RZ(-pose.r.out)]}>
            <Cube3D id="rb-arm" w={2.4} h={6.4} d={3} faces={R.ARM} ops={[T(0, 3.2, 0)]} />
          </Xf>
          <Xf ops={[T(-8.4, -8.2, 0), RX(pose.l.fwd), RZ(pose.l.out)]}>
            <Cube3D id="rb-arm" w={2.4} h={6.4} d={3} faces={R.ARM} ops={[T(0, 3.2, 0)]} />
          </Xf>
        </Xf>
        {([1, -1] as const).map((side) => (
          <Xf key={side} ops={[T(side * 3.2, -0.2, 0), RX(side === 1 ? pose.legR : pose.legL), RZ(-side * pose.spread)]}>
            <Cube3D id="rb-leg" w={3.4} h={3.2} d={3.4} faces={R.LEG} ops={[T(0, 1.6, 0)]} />
            <Cube3D id="rb-foot" w={3.4} h={1.5} d={3.4} faces={R.FOOT} ops={[T(0, 3.95, 0)]} />
          </Xf>
        ))}
      </Xf>
    </Mirror>
  );
};
