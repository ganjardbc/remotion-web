import React from "react";
import { staticFile } from "remotion";
import { useImageTexture } from "../kit";
import { Box, DESK_H, useCanvasTexture, wx } from "./shared";

// Properti studio podcast di atas meja: dua mikrofon dengan boom arm & pop filter, tablet sponsor di tengah meja, audio interface/mixer, dan mug.

const Mic3D: React.FC<{ readonly pos: readonly [number, number, number]; readonly rotY: number; readonly height: number; readonly reach?: number }> = ({
  pos,
  rotY,
  height,
  reach = 2.6,
}) => (
  <group position={[pos[0], pos[1], pos[2]]} rotation={[0, rotY, 0]}>
    {/* Alas meja */}
    <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[1.45, 1.65, 0.4, 24]} />
      <meshStandardMaterial color="#181b26" roughness={0.6} />
    </mesh>
    {/* Tiang vertikal */}
    <mesh position={[0, height * 0.48, 0]} castShadow>
      <cylinderGeometry args={[0.2, 0.24, height * 0.9, 12]} />
      <meshStandardMaterial color="#252a38" roughness={0.4} metalness={0.4} />
    </mesh>
    {/* Lengan boom miring ke arah pembicara */}
    <group position={[0, height * 0.9, 0]} rotation={[0.45, 0, 0]}>
      <mesh position={[0, reach * 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.18, reach, 12]} />
        <meshStandardMaterial color="#2a3040" roughness={0.4} metalness={0.4} />
      </mesh>
      {/* Kapsul mic */}
      <group position={[0, reach * 0.92, 0.35]} rotation={[-0.75, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.62, 0.56, 1.5, 20]} />
          <meshStandardMaterial color="#1e2230" roughness={0.5} metalness={0.3} />
        </mesh>
        {/* Grille atas */}
        <mesh position={[0, 1.05, 0]} castShadow>
          <cylinderGeometry args={[0.62, 0.62, 0.7, 20]} />
          <meshStandardMaterial color="#8b95ab" roughness={0.35} metalness={0.65} />
        </mesh>
        {/* Cincin LED oranye menyala */}
        <mesh position={[0, 0.68, 0]}>
          <cylinderGeometry args={[0.65, 0.65, 0.14, 20]} />
          <meshStandardMaterial color="#ff6b3d" emissive="#ff6b3d" emissiveIntensity={1.2} />
        </mesh>
        {/* Pop filter tipis di depan grille */}
        <mesh position={[0, 1.05, 0.95]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.95, 0.95, 0.08, 24]} />
          <meshStandardMaterial color="#10121a" roughness={0.95} />
        </mesh>
      </group>
    </group>
  </group>
);

// Tablet berpenyangga di tengah meja. Jika `imageSrc` diisi (mis. `staticFile("nama-gambar.png")`), layar menampilkan gambar tersebut;
// jika kosong, tampil kartu sponsor bawaan (Coderium / @ganjar_hadiatna).
const TabletImageScreen: React.FC<{ readonly src: string }> = ({ src }) => {
  const tex = useImageTexture(src);
  if (!tex) return null;
  return (
    <mesh position={[0, 0, 0.15]}>
      <planeGeometry args={[7.4, 4.16]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
};

const TabletDefaultScreen: React.FC = () => {
  const tex = useCanvasTexture(
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#1d357a");
      g.addColorStop(1, "#3051b8");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Lencana kecil "POWERED BY"
      ctx.fillStyle = "rgba(255,255,255,0.16)";
      ctx.beginPath();
      ctx.roundRect(w / 2 - 115, 42, 230, 38, 19);
      ctx.fill();
      ctx.fillStyle = "#dce6ff";
      ctx.font = "700 20px Poppins, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("POWERED BY", w / 2, 62);

      // Ikon kurung kode </> + nama brand
      ctx.fillStyle = "#ff914d";
      ctx.font = "800 58px Poppins, sans-serif";
      ctx.fillText("</>", w / 2, 148);

      ctx.fillStyle = "#ffffff";
      ctx.font = "800 56px Poppins, sans-serif";
      ctx.fillText("CODERIUM", w / 2, 218);

      ctx.fillStyle = "#ff914d";
      ctx.font = "600 28px Poppins, sans-serif";
      ctx.fillText("@ganjar_hadiatna", w / 2, 274);
    },
    512,
    340,
    "podcast-tablet-sponsor",
  );
  return (
    <mesh position={[0, 0, 0.15]}>
      <planeGeometry args={[6.9, 4.55]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
};

const Tablet3D: React.FC<{ readonly pos: readonly [number, number, number]; readonly imageSrc?: string }> = ({ pos, imageSrc }) => (
  <group position={[pos[0], pos[1], pos[2]]}>
    {/* Dudukan tablet */}
    <Box size={[4.2, 0.28, 2.8]} pos={[0, 0.14, 0]} color="#181c28" roughness={0.5} />
    <Box size={[1.4, 2.2, 0.35]} pos={[0, 1.2, -0.4]} color="#252b3d" rot={[-0.25, 0, 0]} />
    {/* Bodi & layar tablet miring menghadap kamera */}
    <group position={[0, 2.55, 0]} rotation={[-0.22, 0, 0]}>
      <Box size={[7.8, 4.6, 0.28]} pos={[0, 0, 0]} color="#121622" roughness={0.4} />
      {imageSrc ? <TabletImageScreen src={imageSrc} /> : <TabletDefaultScreen />}
      <pointLight position={[0, 0, 3]} color="#6c7bff" intensity={28} distance={18} decay={2} />
    </group>
  </group>
);

// Mug studio bergagang dengan isi kopi hangat.
const Mug3D: React.FC<{ readonly pos: readonly [number, number, number] }> = ({ pos }) => (
  <group position={[pos[0], pos[1], pos[2]]} rotation={[0, 96.8, 0]}>
    {/* Badan mug */}
    <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.82, 0.76, 1.7, 20]} />
      <meshStandardMaterial color="#e9dcc6" roughness={0.45} />
    </mesh>
    {/* Kopi di dalam mug */}
    <mesh position={[0, 1.62, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.7, 20]} />
      <meshStandardMaterial color="#2b1910" roughness={0.25} />
    </mesh>
    {/* Gagang mug */}
    <Box size={[0.55, 0.22, 0.22]} pos={[0.92, 1.25, 0]} color="#e9dcc6" />
    <Box size={[0.22, 0.85, 0.22]} pos={[1.15, 0.9, 0]} color="#e9dcc6" />
    <Box size={[0.55, 0.22, 0.22]} pos={[0.92, 0.55, 0]} color="#e9dcc6" />
  </group>
);

// TV besar menempel di dinding belakang tepat di bawah papan "ON AIR" (`z = -29.5`, di depan PodcastFar `z = -32`).
const WallTV3D: React.FC<{ readonly pos: readonly [number, number, number]; readonly imageSrc: string }> = ({ pos, imageSrc }) => {
  const tex = useImageTexture(imageSrc);
  return (
    <group position={[pos[0], pos[1], pos[2]]}>
      {/* Braket dinding */}
      <Box size={[9.5, 4.5, 1.8]} pos={[0, 0, -1.2]} color="#0b0d14" cast={false} />
      {/* Bingkai TV besar 16:9 */}
      <Box size={[22.0, 12.7, 0.7]} pos={[0, 0, 0]} color="#10131d" roughness={0.45} cast={false} />
      {/* Layar gambar sponsor */}
      {tex ? (
        <mesh position={[0, 0, 0.37]}>
          <planeGeometry args={[21.0, 11.8]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
      ) : null}
      <pointLight position={[0, 0, 4]} color="#ff7b29" intensity={45} distance={28} decay={2} />
    </group>
  );
};

export const PodcastProps3D: React.FC = () => (
  <>
    {/* TV besar di dinding belakang di bawah tulisan "ON AIR" */}
    <WallTV3D pos={[wx(540), 33.8, -29.5]} imageSrc={staticFile("sajiin-sponsor.png")} />

    {/* Mic untuk pembicara di balik meja (Ganjar, kiri) dan tamu di atas meja (kanan). */}
    <Mic3D pos={[wx(355), DESK_H, 2.2]} rotY={2.55} height={6.6} reach={2.8} />
    <Mic3D pos={[wx(700), DESK_H, 9.6]} rotY={-1.95} height={2.5} reach={1.6} />

    {/* Tablet di tengah meja */}
    <Tablet3D pos={[wx(545), DESK_H, 10.6]} imageSrc={staticFile("gh-tablet.jpg")} />

    {/* Audio interface / tombol mic di sisi kiri meja. */}
    <group position={[wx(215), DESK_H, 11.4]} rotation={[0, 0.14, 0]}>
      <Box size={[4.4, 0.6, 2.8]} pos={[0, 0.3, 0]} color="#1b1f2d" roughness={0.45} />
      {[-1.3, -0.45, 0.4, 1.25].map((kx) => (
        <mesh key={kx} position={[kx, 0.68, 0.5]}>
          <cylinderGeometry args={[0.2, 0.22, 0.22, 14]} />
          <meshStandardMaterial color="#8b95ab" roughness={0.4} metalness={0.5} />
        </mesh>
      ))}
      <Box size={[1.3, 0.05, 0.24]} pos={[-0.85, 0.63, -0.6]} color="#38d399" emissive="#38d399" emissiveIntensity={0.9} cast={false} />
      <Box size={[1.3, 0.05, 0.24]} pos={[0.85, 0.63, -0.6]} color="#ff6b3d" emissive="#ff6b3d" emissiveIntensity={0.9} cast={false} />
    </group>

    {/* Mug di depan Ganjar, di sebelah kanan microphone. */}
    <Mug3D pos={[wx(240), DESK_H, 3.4]} />
  </>
);
