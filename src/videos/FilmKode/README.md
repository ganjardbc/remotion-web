# FilmKode

"Bikin Film Cukup Dari Kode": reels 9:16 (1080x1920, 30 fps), Format C (tutorial, Full Walkthrough), 8 scene, komposisi `FilmKode-Reels`. Alur: Hook, Konteks, Syarat, Install, Mulai, Prompt, Hasil, Cta (alur mengikuti HyperFrames; visual bertema ruang produksi film: layar bioskop, meja editing, lembar kru, clapper, strip gaya, naskah, hitung mundur, kipas poster). Sumber fakta: README github.com/lemomo-ai/lemo-opuscar.

- `config.ts`: teks ucapan (`SPOKEN`, ejaan fonetis "Lemo Opuskar" dan "Ef Ef Em Peg"; subtitle lewat `DISPLAY_FIXES`), caption, narator, latar, `WORDS`.
- `scenes.tsx`: 8 scene, cue ditulis sebagai frasa dari `SPOKEN`.
- `parts.tsx`: dunia, judul, dan cue dari HyperFrames; visual sendiri (`CinemaScreen`, `Timeline`, `CallSheet`, `Dial`, `Clapper`, `FilmStrip`, `ScriptPage`, `Countdown`, `PosterFan`). Cuplikan di `public/filmkode/` dipotong dari galeri Lemo Opuscar (Lemomo).
- `FilmKodeVideo.tsx`: `Series` scene, Claude Code block sebagai narator, subtitle, `BrandFooter`, suara.

## Voiceover

Sudah dibuat: 8 klip, suara Nilasari (`NPDHDOOQCSyifTJZOe6J`), model `eleven_v4`, video sekitar 67 dtk. Waktu kata (`WORDS`) diukur dengan `vo-words`. "Claude" dieja "Klod Kod" hanya di teks TTS (hook, cta). Olah ulang satu scene: `node scripts/vo-generate.mjs --video FilmKode --only <id>`, lalu `node scripts/vo-words.mjs --video FilmKode --only <id>`.

```bash
npx remotion render src/index.ts FilmKode-Reels out/FilmKode-Reels.mp4
```

## Caption

Lemo Opuscar dari Lemomo: plugin Claude Code untuk membuat film dari kode tanpa model video, dengan 99 gaya. Pasang: claude plugin marketplace add lemomo-ai/lemo-opuscar, lalu claude plugin install lemo-opuscar@lemolab. Perlu Node 20+, ffmpeg 7+, dan Python 3.11+. Satu film butuh sekitar 30-60 menit. Sumber dan cuplikan: Lemomo, github.com/lemomo-ai/lemo-opuscar

`#DeveloperIndonesia #AIForDeveloper #CareerDeveloper #ProgrammerIndonesia #TechMindset`
