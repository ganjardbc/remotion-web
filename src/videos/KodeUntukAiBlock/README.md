# KodeUntukAiBlock

"Kode Bersih Untuk AI, Bukan Manusia!": Reels block 3D 9:16 (1080x1920, 30 fps), konsep podcast: Robot (host, kanan) mewawancarai Ganjar (narasumber, kiri) di set `podcast`. 6 scene (Hook, Relate, Shift, Jawab, Closing, Cta). Komposisi `KodeUntukAiBlock-Reels` (terdaftar otomatis lewat `COMPOSITION`). Tanpa BrandFooter dan watermark.

- `config.ts`: `META` (judul, sorotan "Untuk AI"), `VO_SETTINGS`, caption, dan 5 hashtag.
- `scenes.ts`: data scene (`BASE_SCENES`): pemeran, baris dialog, ucapan TTS (`spoken`), tag emosi, shot kamera, ekspresi, gerak, reaksi, SFX.
- `KodeUntukAiBlockVideo.tsx`: memanggil `BlockReels3D` dari `src/block-reels-3d`; durasi scene mengikuti voiceover (`fitBlockScenes`).

## Voiceover

Belum digenerate (`voiceover.json` kosong). Generate dengan konfirmasi kredit: `node scripts/vo-generate.mjs --video KodeUntukAiBlock`.

```bash
npx remotion still src/index.ts KodeUntukAiBlock-Reels out/still/KodeUntukAiBlock.png --frame=30
npx remotion render src/index.ts KodeUntukAiBlock-Reels out/KodeUntukAiBlock-Reels.mp4
```

## Caption

Kode yang rapi hari ini bukan cuma buat bikin rekan tim nyaman membaca kodemu, tapi juga supaya AI tidak salah paham dan merusak fitur lain saat membantu mengubah project-mu.

`#DeveloperIndonesia #AIForDeveloper #CareerDeveloper #ProgrammerIndonesia #TechMindset`
