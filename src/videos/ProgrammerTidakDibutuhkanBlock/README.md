# ProgrammerTidakDibutuhkanBlock

"Programmer Sudah Tidak Dibutuhkan (Katanya)": Reels block 3D 9:16 (1080x1920, 30 fps), 7 scene (Hook, Relate, Shift, Urgency, Cara, Closing, Cta), dialog ganjar, claudecode. Komposisi `ProgrammerTidakDibutuhkanBlock-Reels` (terdaftar otomatis lewat `COMPOSITION`). Dibuat dengan `node scripts/new-block.mjs`. Tanpa BrandFooter.

- `config.ts`: `META`, caption, dan 5 hashtag.
- `scenes.ts`: data scene (`BASE_SCENES`): latar diorama, pemeran, baris dialog, jenis shot per baris.
- `ProgrammerTidakDibutuhkanBlockVideo.tsx`: memanggil mesin `src/block-reels`.

## Voiceover

Ada, 10 klip (eleven_v4, tag emosi per baris di `scenes.ts`). Ganjar memakai suara sendiri (`0Siaj9h8Q0nnyzEMRjgy`, lewat `VO_VOICES` di `config.ts`), Claude Code tetap Nilasari. Olah ulang: `node scripts/vo-generate.mjs --video ProgrammerTidakDibutuhkanBlock`.

```bash
npx remotion still src/index.ts ProgrammerTidakDibutuhkanBlock-Reels out/still/ProgrammerTidakDibutuhkanBlock.png --frame=30
npx remotion render src/index.ts ProgrammerTidakDibutuhkanBlock-Reels out/ProgrammerTidakDibutuhkanBlock-Reels.mp4
```

## Caption

Rp350 ribu bisa membeli alat. Tanggung jawab atas hasilnya belum termasuk.

`#DeveloperIndonesia #AIForDeveloper #CareerDeveloper #ProgrammerIndonesia #TechMindset`
