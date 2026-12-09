# GagalInterviewBlock

"Portofolio Bagus Tapi Gagal Diwawancara!": Reels block 3D 9:16 (1080x1920, 30 fps), konsep podcast: Robot (host, kanan) mewawancarai Ganjar (narasumber, kiri) di set `podcast`. 6 scene (Hook, Relate, Shift, Jawab, Closing, Cta). Komposisi `GagalInterviewBlock-Reels` (terdaftar otomatis lewat `COMPOSITION`). Tanpa BrandFooter dan watermark.

- `config.ts`: `META` (judul, sorotan "Gagal Diwawancara"), `VO_SETTINGS`, caption, dan 5 hashtag.
- `scenes.ts`: data scene (`BASE_SCENES`): pemeran, baris dialog, ucapan TTS (`spoken`), tag emosi, shot kamera, ekspresi, gerak, reaksi, SFX.
- `GagalInterviewBlockVideo.tsx`: memanggil `BlockReels3D` dari `src/block-reels-3d`; durasi scene mengikuti voiceover (`fitBlockScenes`).

## Voiceover

Belum digenerate (`voiceover.json` kosong). Generate dengan konfirmasi kredit: `node scripts/vo-generate.mjs --video GagalInterviewBlock`.

```bash
npx remotion still src/index.ts GagalInterviewBlock-Reels out/still/GagalInterviewBlock.png --frame=30
npx remotion render src/index.ts GagalInterviewBlock-Reels out/GagalInterviewBlock-Reels.mp4
```

## Caption

Portofolio penuh project keren belum tentu lolos interview teknis kalau kamu cuma menyuruh AI menulis kode tanpa paham cara kerjanya. Di era AI, perusahaan mencari developer yang paham alasan, risiko, dan cara merawat kodenya.

`#DeveloperIndonesia #AIForDeveloper #CareerDeveloper #ProgrammerIndonesia #TechMindset`
