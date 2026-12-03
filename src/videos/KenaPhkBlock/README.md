# KenaPhkBlock

"Pengalaman Paling Pahit Jadi Programmer": Reels block 3D 9:16 (1080x1920, 30 fps), konsep podcast: Robot (host, kanan) mewawancarai Ganjar (narasumber, kiri) di set `podcast`. 6 scene (Hook, Kabar, Nganggur, Bertahan, Pelajaran, Cta). Komposisi `KenaPhkBlock-Reels` (terdaftar otomatis lewat `COMPOSITION`). Dibuat dengan `node scripts/new-block.mjs`. Tanpa BrandFooter dan watermark.

- `config.ts`: `META` (judul, sorotan "Paling Pahit"), `VO_SETTINGS`, caption, dan 5 hashtag.
- `scenes.ts`: data scene (`BASE_SCENES`): pemeran, baris dialog, ucapan TTS (`spoken`), tag emosi, shot kamera, ekspresi, gerak, reaksi, SFX.
- `KenaPhkBlockVideo.tsx`: memanggil `BlockReels3D` dari `src/block-reels-3d`; durasi scene mengikuti voiceover (`fitBlockScenes`).

## Voiceover

Sudah ada, 10 klip (eleven_v4) di `voiceover/`, tercatat di `voiceover.json`. Suara: Ganjar = Ari Eko, Robot = Nilasari (`src/dialog-reels/voices.json`).

- Semua baris Ganjar bertag `calm`: nada biasa saja, tidak dramatis.
- Ejaan ucapan lewat `spoken` (teks layar tetap `text`): PHK = `pé ha ka`, HR = `ha ér`, CV = `si-vi`, one-on-one = `wan on wan`.
- Ubah `text`, `spoken`, atau `tag` → klip itu berstatus "berubah"; generate ulang (pakai kredit): `node scripts/vo-generate.mjs --video KenaPhkBlock`.
- Belum dicek dengan didengar: kabar-02 ("Senin pagi" sempat terdengar "sedih pagi") dan pelajaran-01 ("ngoding").

```bash
npx remotion still src/index.ts KenaPhkBlock-Reels out/still/KenaPhkBlock.png --frame=30
npx remotion render src/index.ts KenaPhkBlock-Reels out/KenaPhkBlock-Reels.mp4
```

## Caption

Kena PHK mendadak di Senin pagi setelah dua tahun kerja, lalu nganggur empat bulan dan bertahan pakai pesangon serta tabungan buat menafkahi anak dan istri. Titik baliknya datang dari teman—jadi programmer bukan cuma soal jago ngoding, tapi juga jago berteman.

`#DeveloperIndonesia #AIForDeveloper #CareerDeveloper #ProgrammerIndonesia #TechMindset`
