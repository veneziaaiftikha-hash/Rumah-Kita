# Project memory

## Product intent & audience

- Emotional gift-style web app ("Aplikasi Kasih Sayang Orang Tua") — a surprise from a 15-year-old child to their parents, addressed as **"Ayah dan Mama"**.
- Flow: welcome screen → three features:
  1. **"Tulis Alasan Ayah dan Mama saling mencintai"** — parents write their reasons as a story (name selection, write, save, re-read).
  2. Memory lane photo gallery "Galeri Kenangan".
  3. Personal letter opening "Assalamualaikum Ayah dan Mama", with belated Selamat Hari Ibu / Hari Ayah messages, teen self-reflection, closing "Aku sayang kalian".
- Content is in Indonesian, with Islamic greeting in the letter.

## Brand personality & voice

- Warm, affectionate, intimate child-to-parent sentiment; parents also write to each other via stories.
- Letter is a long, heartfelt first-person piece from a 15-year-old — humble, apologetic, grateful.
- Visual voice is **minimalist**: restrained decoration, clean and simple presentation.

## Visual design & UX direction

- **Blue-and-white color palette** across the app (explicit user request, replacing an earlier warm theme).
- Minimalist style: clean backgrounds, simple cards, minimal ornaments.
- Oversized primary CTA ("Buka Hadiah Dari Anakmu") acts as the gift-opening moment; tap-through feature screens from the welcome screen.
- Persistent music toggle button bottom-right.
- Story feature opens as a modal from the main screen.
- Gallery: 4 real family photos with captions — Hari Raya 2018; Batur, Bali 2024; two New Year's Eve 2023 (with Ayah, with Mama). Local bundled assets, no external URLs.
- Built with React (vite-react), Tailwind classes, lucide-react icons, `@/` path alias (per `.bolt/prompt`).

## Decisions, constraints & rationale

- Keep dependencies minimal (no extra UI/icon packages unless required) per `.bolt/prompt`.
- **Music now starts on pressing the gift CTA** (not autoplay/timer) — browsers block audio before user interaction, so starting on the click is the reliable approach.
- Music track: soft piano in a **Valse Gymnopédie** style, chosen to match the warm family-letter/gallery mood.
- Music toggle remains available for mute/unmute after start.
- Story submissions and letter replies stored with distinct markers; letter replies visible in the letter section, story replies excluded from the story list.
- Story form wired to the storage layer; saved stories persist across reloads.

## Open questions & assumptions

- Persistence uses local storage; unclear if a backend is wanted.
- Letter text is fixed as provided by the user (not editable in-app).
- Verify story storage separation after more entries are added.
- Confirm the blue/white minimal look is the final direction or just a preference for now.
- Music source is bundled/available locally; confirm it loops acceptably and performance is fine on mobile.