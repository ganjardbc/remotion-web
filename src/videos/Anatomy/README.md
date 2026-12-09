# Anatomy

"Ide Jadi Mesin Interaktif": reels 9:16 (1080x1920, 30 fps), Format C (tutorial, Full Walkthrough), 8 scene, komposisi `Anatomy-Reels`. Alur: Hook, Konteks, Syarat, Install, Pakai, Mode, Hasil, Cta. Visual bertema bengkel gambar teknik. Sumber fakta dan gambar: README github.com/wheresryan22/anatomy (`public/anatomy/dial-indicator.webp`).

- `config.ts`: teks ucapan (`SPOKEN`, singkatan dieja fonetis; subtitle lewat `DISPLAY_FIXES`), caption, narator, latar, `WORDS`.
- `scenes.tsx`: 8 scene, cue ditulis sebagai frasa dari `SPOKEN`.
- `parts.tsx`: `DrawingSheet`, `Assembly`, `Caliper`, `WorkOrder`, `TitleBlock`, `Drawers`, `Inspect`, `SheetFan`.
- `AnatomyVideo.tsx`: `Series` scene, Claude Code block sebagai narator, subtitle, `BrandFooter`, suara.

## Voiceover

Sudah dibuat: 8 klip, suara Nilasari (`NPDHDOOQCSyifTJZOe6J`), model `eleven_v4`, video sekitar 55 dtk. Waktu kata (`WORDS`) diukur dengan `vo-words`. Dengarkan syarat sebelum upload ("Claude" pernah terdengar "cloud"; TTS-nya ditulis "Klood"). Olah ulang satu scene: `node scripts/vo-generate.mjs --video Anatomy --only <id>`, lalu `node scripts/vo-words.mjs --video Anatomy --only <id>`.

```bash
npx remotion render src/index.ts Anatomy-Reels out/Anatomy-Reels.mp4
```

## Caption

Anatomy, skill dari Ryan (wheresryan22), mengubah ide teknis jadi figur isometrik yang bisa dimainkan. Pasang: npx skills add wheresryan22/anatomy -g, pilih Claude Code, lalu ketik /anatomy dan tambahkan interactive. Perlu Node 22.20+ untuk CLI-nya. Sumber dan gambar: github.com/wheresryan22/anatomy

`#DeveloperIndonesia #AIForDeveloper #CareerDeveloper #ProgrammerIndonesia #TechMindset`
