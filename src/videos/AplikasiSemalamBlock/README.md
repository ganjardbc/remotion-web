# AplikasiSemalamBlock

"Bikin Aplikasi Semalam, Mati Minggu Depan!": Reels block 3D 9:16 (1080x1920, 30 fps), konsep podcast: Robot (host, kanan) mewawancarai Ganjar (narasumber, kiri) di set `podcast`. 6 scene (Hook, Relate, Shift, Jawab, Closing, Cta). Komposisi `AplikasiSemalamBlock-Reels` (terdaftar otomatis lewat `COMPOSITION`). Tanpa BrandFooter dan watermark.

- `config.ts`: `META` (judul, sorotan "Mati Minggu Depan"), `VO_SETTINGS`, caption, dan 5 hashtag.
- `scenes.ts`: data scene (`BASE_SCENES`): pemeran, baris dialog, ucapan TTS (`spoken`), tag emosi, shot kamera, ekspresi, gerak, reaksi, SFX.
- `AplikasiSemalamBlockVideo.tsx`: memanggil `BlockReels3D` dari `src/block-reels-3d`; durasi scene mengikuti voiceover (`fitBlockScenes`).

## Voiceover

Belum digenerate (`voiceover.json` kosong). Generate dengan konfirmasi kredit: `node scripts/vo-generate.mjs --video AplikasiSemalamBlock`.

```bash
npx remotion still src/index.ts AplikasiSemalamBlock-Reels out/still/AplikasiSemalamBlock.png --frame=30
npx remotion render src/index.ts AplikasiSemalamBlock-Reels out/AplikasiSemalamBlock-Reels.mp4
```

## Caption

Bikin aplikasi pakai AI sekarang bisa selesai semalam, tapi yang menentukan produk bertahan tetap pemahaman kita pada kebutuhan orang yang memakainya—bukan sekadar canggihnya teknologi.

`#DeveloperIndonesia #AIForDeveloper #CareerDeveloper #ProgrammerIndonesia #TechMindset`
