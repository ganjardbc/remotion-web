# TigaDBlock

"Block Kini Pakai Three.js": Reels block 9:16 (1080x1920, 30 fps), 5 scene (Hook, Relate, Shift, Cara, Closing), dialog ganjar, claudecode. Komposisi `TigaDBlock-Reels` (terdaftar otomatis lewat `COMPOSITION`). Dibuat dengan `node scripts/new-block.mjs`. Tanpa BrandFooter.

- `config.ts`: `META`, caption, dan 5 hashtag.
- `scenes.ts`: data scene (`BASE_SCENES`): latar diorama, pemeran, baris dialog, jenis shot per baris.
- `TigaDBlockVideo.tsx`: memanggil mesin `src/block-reels`.

## Voiceover

Belum ada (eleven_v4, tag emosi per baris di `scenes.ts`). Durasi baris dari perkiraan di `scenes.ts` sampai klip jadi: `node scripts/vo-generate.mjs --video TigaDBlock`.

```bash
npx remotion still src/index.ts TigaDBlock-Reels out/still/TigaDBlock.png --frame=30
npx remotion render src/index.ts TigaDBlock-Reels out/TigaDBlock-Reels.mp4
```

## Caption

TODO: caption pendek.

`#DeveloperIndonesia #AIForDeveloper #CareerDeveloper #ProgrammerIndonesia #TechMindset`
