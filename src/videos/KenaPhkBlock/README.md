# KenaPhkBlock

"Pengalaman Paling Pahit Jadi Programmer": Reels block 9:16 (1080x1920, 30 fps), 6 scene (Hook, Kabar, Nganggur, Bertahan, Pelajaran, Cta), dialog ganjar, robot. Komposisi `KenaPhkBlock-Reels` (terdaftar otomatis lewat `COMPOSITION`). Dibuat dengan `node scripts/new-block.mjs`. Tanpa BrandFooter.

- `config.ts`: `META`, caption, dan 5 hashtag.
- `scenes.ts`: data scene (`BASE_SCENES`): latar diorama, pemeran, baris dialog, jenis shot per baris.
- `KenaPhkBlockVideo.tsx`: memanggil mesin `src/block-reels`.

## Voiceover

Belum ada (eleven_v4, tag emosi per baris di `scenes.ts`). Durasi baris dari perkiraan di `scenes.ts` sampai klip jadi: `node scripts/vo-generate.mjs --video KenaPhkBlock`.

```bash
npx remotion still src/index.ts KenaPhkBlock-Reels out/still/KenaPhkBlock.png --frame=30
npx remotion render src/index.ts KenaPhkBlock-Reels out/KenaPhkBlock-Reels.mp4
```

## Caption

TODO: caption pendek.

`#DeveloperIndonesia #AIForDeveloper #CareerDeveloper #ProgrammerIndonesia #TechMindset`
