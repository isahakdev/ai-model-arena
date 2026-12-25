# AI Model Arena — Race & Cost Lab

An interactive, arena/game-style website built from the AI updates reviewed on
**25 December 2026**. Instead of a plain news list, the day's models enter an
arena: an animated score race, a cost calculator slider, filterable entrant
cards, a head-to-head comparison table, the day's other updates, a verdict on
what to try, FAQ, and a full sources section.

- English first, with a full Bengali (বাংলা) toggle for all content
- Light/dark theme toggle (premium dark arena look by default)
- Phone-first responsive layout with a sticky navbar
- Real photography via Unsplash (credited on the page)
- Static-export compatible for GitHub Pages (`output: 'export'`,
  `basePath: '/ai-model-arena'`, `trailingSlash`, unoptimized images)

Predicted live URL (after approval and deployment):
https://isahakdev.github.io/ai-model-arena/

## AI updates reviewed (25 December 2026)

From **All Advanced AI — AI News, 25 December 2026**
(https://alladvancedai.com/blog/ai-news-december-25-2026):

- **Fireworks AI evaluation (23 Dec):** DeepSeek V4.1 Flash scored 80% on
  DeepSWE vs GPT-6.3 Astra's 77.8% (gap within the margin; Astra leads on
  consistency), at $0.16 vs $6.98 per attempt — roughly 1/44 of the price.
- **Tencent Hy4.1 flash** open-sourced 24 Dec: 220B total / 12B active MoE,
  1M context, image + text input, 74.9% on OSWorld 2.1 (+6.8 points), same price.
- **OpenAI sound generation** in ChatGPT & Codex for Go+ paid plans:
  text-to-sound effects/ambient/instrumental/speech, no editing of existing
  audio, SynthID watermark.
- **Claude Code Projects:** cross-project messaging for Pro/Max/Ultra.
- **Dutch court** halted Meta smart glasses sales in the Netherlands over
  bystander privacy.
- **Samsung** projected (TrendForce) to hold 40% HBM share in 2027.
- **OpenAI** Intel Mac support ends 15 January 2027.

From **The Independent AI — News, 25 December 2026**
(https://theindependentai.com/news/2026-12-25):

- **Google DeepMind Gemini 4 in Medicine report:** topped 10/12 medical
  benchmarks, flagged a variant, caught 23/30 planted prescription errors.
- **Freefall:** open-source macOS computer-use agent passed 42K GitHub stars,
  with permission gates.
- **Skyfall:** local macOS agent on Apple Neural Engine; 82ms latency is the
  creator's claim (labelled as a claim on the site).

Figures are reported figures from these dated sources, not independently
re-tested. Different benchmarks (e.g. DeepSWE vs OSWorld 2.1) are not directly
comparable — the site says so in its fairness note.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000/ai-model-arena/ (the site uses the
`/ai-model-arena` base path for GitHub Pages).

## Build (static export)

```bash
npm run build
```

This produces the static site in `out/`, ready for GitHub Pages.

## Tech

React / Next.js (App Router, TypeScript), plain CSS design system in
`app/globals.css`. No private user details are included in the site.
