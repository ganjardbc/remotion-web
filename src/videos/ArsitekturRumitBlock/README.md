# ArsitekturRumitBlock

"Jebakan Arsitektur Rumit Di Proyek Kecil!": Reels block 3D 9:16 (1080x1920, 30 fps), konsep podcast: Robot (host, kanan) mewawancarai Ganjar (narasumber, kiri) di set `podcast`. 6 scene (Hook, Relate, Shift, Jawab, Closing, Cta). Komposisi `ArsitekturRumitBlock-Reels` (terdaftar otomatis lewat `COMPOSITION`). Tanpa BrandFooter dan watermark.

- `config.ts`: `META` (judul, sorotan "Arsitektur Rumit"), `VO_SETTINGS`, caption, dan 5 hashtag.
- `scenes.ts`: data scene (`BASE_SCENES`): pemeran, baris dialog, ucapan TTS (`spoken`), tag emosi, shot kamera, ekspresi, gerak, reaksi, SFX.
- `ArsitekturRumitBlockVideo.tsx`: memanggil `BlockReels3D` dari `src/block-reels-3d`; durasi scene mengikuti voiceover (`fitBlockScenes`).

## Voiceover

Belum digenerate (`voiceover.json` kosong). Generate dengan konfirmasi kredit: `node scripts/vo-generate.mjs --video ArsitekturRumitBlock`.

```bash
npx remotion still src/index.ts ArsitekturRumitBlock-Reels out/still/ArsitekturRumitBlock.png --frame=30
npx remotion render src/index.ts ArsitekturRumitBlock-Reels out/ArsitekturRumitBlock-Reels.mp4
```

## Caption

AI bisa membantumu membuat sistem yang rumit dalam hitungan menit, tapi tetap kamu yang harus merawat bebannya tiap bulan saat penggunanya baru sepuluh orang.

`#DeveloperIndonesia #AIForDeveloper #CareerDeveloper #ProgrammerIndonesia #TechMindset`
