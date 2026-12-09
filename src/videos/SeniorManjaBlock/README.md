# SeniorManjaBlock

"Senior Rasa Junior Karena Terlalu Manja!": Reels block 3D 9:16 (1080x1920, 30 fps), konsep podcast: Robot (host, kanan) mewawancarai Ganjar (narasumber, kiri) di set `podcast`. 6 scene (Hook, Relate, Shift, Jawab, Closing, Cta). Komposisi `SeniorManjaBlock-Reels` (terdaftar otomatis lewat `COMPOSITION`). Tanpa BrandFooter dan watermark.

- `config.ts`: `META` (judul, sorotan "Terlalu Manja"), `VO_SETTINGS`, caption, dan 5 hashtag.
- `scenes.ts`: data scene (`BASE_SCENES`): pemeran, baris dialog, ucapan TTS (`spoken`), tag emosi, shot kamera, ekspresi, gerak, reaksi, SFX.
- `SeniorManjaBlockVideo.tsx`: memanggil `BlockReels3D` dari `src/block-reels-3d`; durasi scene mengikuti voiceover (`fitBlockScenes`).

## Voiceover

Sudah digenerate (8 klip, `voiceover.json`). Ejaan TTS "AI" ditulis "Ei Ai"; dua baris sulit dibaca model dan dikunci: shift-01 "dan si Ei-Ai lagi buntu" (tanpa "si", suara jadi "e-ei-ai") dan jawab-01 "Ey Ay-nya". Ubah teks TTS = klip di-generate ulang (`node scripts/vo-generate.mjs --video SeniorManjaBlock --only <id>`).

```bash
npx remotion still src/index.ts SeniorManjaBlock-Reels out/still/SeniorManjaBlock.png --frame=30
npx remotion render src/index.ts SeniorManjaBlock-Reels out/SeniorManjaBlock-Reels.mp4
```

## Caption

Pakai AI buat ngebut itu sah, tapi jangan sampai kemampuan memecahkan masalah ikut tumpul karena terbiasa melempar semua hal kecil ke AI tanpa pernah berpikir dari nol.

`#DeveloperIndonesia #AIForDeveloper #CareerDeveloper #ProgrammerIndonesia #TechMindset`
