import React from "react";
import { SETS } from "../block-reels/World";
import type { BlockSet, BoardLine } from "../block-reels/types";
import { Classroom3D } from "./world/Classroom3D";
import { Desk3D } from "./world/Desk3D";
import { Backdrop, Box } from "./world/shared";

// Komposisi dunia diorama 3D: memilih pencahayaan dan panggung (`Classroom3D` atau meja kerja/podcast + `Backdrop` 2D).
export { BEHIND_Z, CLASS_STUDENT_Z, DESK_ACTOR_Z, DESK_H, PX, STOOL3, wx } from "./world/shared";

const LIGHTS: Readonly<Record<BlockSet, { readonly ambient: string; readonly ambientI: number; readonly key: string; readonly keyI: number; readonly rim: string; readonly rimI: number }>> = {
  mejaMalam: { ambient: "#4b5a95", ambientI: 1.5, key: "#ffb27a", keyI: 2.6, rim: "#78a0ff", rimI: 1.6 },
  kantor: { ambient: "#55658f", ambientI: 1.5, key: "#ffc890", keyI: 2.4, rim: "#8cb0ff", rimI: 1.5 },
  terminal: { ambient: "#4e64a8", ambientI: 1.7, key: "#9abaff", keyI: 2.6, rim: "#6e96ff", rimI: 1.8 },
  kelas: { ambient: "#667795", ambientI: 1.5, key: "#ffd9a8", keyI: 2.2, rim: "#9cc0ff", rimI: 1.1 },
  kafe: { ambient: "#6a4a36", ambientI: 1.6, key: "#ffaa5a", keyI: 2.6, rim: "#c87846", rimI: 1.2 },
  podcast: { ambient: "#52587a", ambientI: 1.55, key: "#ffbe8c", keyI: 2.5, rim: "#6c8eff", rimI: 1.6 },
};

export const World3D: React.FC<{ readonly set: BlockSet; readonly board?: readonly BoardLine[]; readonly title?: { readonly text: string; readonly highlight?: string } }> = ({ set, board, title }) => {
  const spec = SETS[set];
  const L = LIGHTS[set];
  const isClass = !!spec.Floor;
  return (
    <>
      <color attach="background" args={[spec.bg]} />
      <ambientLight color={L.ambient} intensity={L.ambientI} />
      <directionalLight
        color={L.key}
        intensity={L.keyI}
        position={[-26, 46, 48]}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-45}
        shadow-camera-right={45}
        shadow-camera-top={55}
        shadow-camera-bottom={-15}
        shadow-camera-near={10}
        shadow-camera-far={160}
        shadow-bias={-0.001}
        shadow-normalBias={0.08}
      />
      <directionalLight color={L.rim} intensity={L.rimI} position={[40, 24, -18]} />
      {isClass ? (
        <Classroom3D board={board} title={title} />
      ) : (
        <>
          <Backdrop name={`${set}-far`} art={<spec.Far />} z={-32} horizonY={10.8} />
          <Backdrop name={`${set}-mid`} art={<spec.Mid />} z={-16} horizonY={10.8} transparent />
          <Box size={[200, 1, 120]} pos={[0, -0.5, -10]} color={spec.deskBottom} cast={false} />
          <Desk3D set={set} />
        </>
      )}
    </>
  );
};
