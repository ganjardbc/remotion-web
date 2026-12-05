# ClaudeAdvisor

"Opus Cukup Jadi Penasihat": reels 9:16 (1080x1920, 30 fps), Format A (opini), 8 scene (±59 dtk), komposisi `ClaudeAdvisor-Reels` (terdaftar otomatis lewat `COMPOSITION`). Alur: Hook, Relate, Shift, Urgency, Cara, Pasangan, Closing, Cta. Sudut pandang: Opus tidak perlu dipakai di setiap langkah; fitur `advisor` di Claude Code dari Anthropic membuat model utama (Sonnet) berkonsultasi ke model yang lebih kuat (Opus/Fable) saat dia butuh pendapat, plus cara pasang dan aturan pasangan model. Fakta dicek ke code.claude.com/docs/en/advisor (fitur experimental). Karakter narator: Claude Code block (kubus 3D, `ClaudeCodeBlock`) di latar kantor malam, seperti FilmKode; scene tanpa karakter (mode `hidden`) memakai latar datar `Backdrop`, diatur lewat `WORLD` di `config.ts`.

- `config.ts`: teks ucapan (`SPOKEN`, `VO_TEXT` dengan tag emosi dan penyesuaian ejaan TTS), caption dan 5 hashtag, durasi scene, `at(scene, frasa)`, `WORDS` (kosong = perkiraan dari `CHARS_PER_SEC`, isi lewat `vo-words.mjs`).
- `scenes.tsx`: 8 scene. Cue ditulis sebagai frasa dari `SPOKEN`.
- `parts.tsx`: komponen bersama untuk tema kantor malam (`Frame`, `Headline`, `Accent`, `Chip`, `Card`, `DocsChip`, `Terminal`, `QuoteCard`, `FollowPill`, `PillRow`, `TradeoffDiagram`, `EscalationFlow`, `PairingDiagram`, `ScreenshotCard`, `StepRow`, `useCue`). Screenshot sesi: `public/reels/advisor-session-crop.png` (potongan dari `advisor-session.png`).
- `ClaudeAdvisorVideo.tsx`: `Series` scene, karakter block (posisi dari `NARRATOR`, ekspresi, arah hadap, gesture per scene), subtitle `SubtitleBand`, `BrandFooter` sekali di root, suara.

## Voiceover

Sudah dibuat untuk 8 scene (±54 dtk suara, ±59 dtk total); `WORDS` diukur dari audio lewat `vo-words.mjs`. `vo-check`: semua ok, cara agak lambat (12,2 huruf/dtk, wajar untuk perintah yang dieja). Suara Nilasari (`NPDHDOOQCSyifTJZOe6J`), model `eleven_v4` (tanpa `speed`, tag emosi per scene lewat `VO_TEXT`).

```bash
node scripts/vo-generate.mjs --video ClaudeAdvisor --only hook
node scripts/vo-check.mjs --video ClaudeAdvisor --only hook
node scripts/vo-generate.mjs --video ClaudeAdvisor
node scripts/vo-words.mjs --video ClaudeAdvisor
```

```bash
npx remotion render src/index.ts ClaudeAdvisor-Reels out/ClaudeAdvisor-Reels.mp4
```

## Caption

Anthropic menjelaskan fitur advisor di Claude Code: model utama seperti Sonnet tetap bekerja, lalu berkonsultasi ke model yang lebih kuat (Opus atau Fable) saat dia butuh pendapat. Aktifkan lewat `/advisor opus` atau `claude --advisor opus`. Advisor tidak boleh lebih lemah dari model utama, tiap panggilannya ditagih tarif model advisor, dan fiturnya masih experimental. Sumber: code.claude.com/docs/en/advisor

`#DeveloperIndonesia #AIForDeveloper #CareerDeveloper #ProgrammerIndonesia #TechMindset`
