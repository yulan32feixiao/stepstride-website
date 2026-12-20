# StepStride — Version H website

Static, dependency-free, English (Conrad Challenge 2026–27 requires English submissions).
All content follows *StepStride_LoadSense_InnovationBrief_VersionH4_20261220.md* (H4 supersedes Version H).
H4 adds: three jobs (fit verification, proposed replacement timing, strength-training load), 4–5 gym deposits (not revenue, units undelivered), two clinics (Shenzhen, Qinghai), ethics/regulatory note, AOK payer precedent [24], USD 200–800 price signal [25].

Live: https://stepstride-website.pages.dev (Cloudflare Pages, connected to GitHub `yulan32feixiao/stepstride-website`; every push to `main` redeploys).
Preview locally: run `python3 -m http.server 8080` in this folder and open http://localhost:8080/ — do not open `index.html` via `file://`, because browsers block the LinkPod viewer's `.glb`/`.wasm` fetch there.
Cloudflare Pages build settings: Framework preset `None`, Build command `exit 0`, Build output directory `/`.
Deploy: any static host with a public direct link (Netlify Drop, Cloudflare Pages, GitHub Pages, Vercel).

## Sections

1. Hero — "Load symmetry, not just a scan." + evidence-status chips
2. Problem — three-platform study, keyword counts, reference drift, external evidence [3][4][8][18–20]
3. Method — measurement stack (sole → sensor → insole → foot), Z/F/S/T/W, L0/S/A17/H/A07/L1
4. R01 evidence — five findings incl. the new load-symmetry reanalysis [23]
5. Protocol & report — concept report (Pass / Fail / Cannot decide), pre-registered rules
6. Impact & progress — Done / Next / Does not exist yet, timeline
7. Market & competition
8. Business model, GTM, 4,700-RMB budget, key metrics
9. Lean Canvas (all 12 blocks, verbatim)
10. Team, story, mission/vision/values, brand, placeholders
11. References [1]–[23] and AI-use statement

## Placeholders (search `PLACEHOLDER:`)
Team photos, final video. Logo is final: assets/stepstride-logo-light.svg / -dark.svg (full lockup), assets/stepstride-mark.svg, favicon.svg.

## Evidence vocabulary (chips)
Done · Exploratory · Pre-registered (not collected) · To build · Hypothesis · Future/Forecast · Does not exist.
Keep these labels when you edit numbers. Do not add payment buttons, testimonials, partner logos, "first/only", or clinical claims.

## LinkPod 3D model (added 2026-12-20)
`linkpod/` is the team's standalone LinkPod viewer, embedded in section 03 via a click-to-load iframe
(poster: `assets/linkpod-poster.jpg`). It needs HTTP/HTTPS hosting; it will not run from file://.
Labelled as an engineering concept, not production CAD and not measured data.

## References
[1]–[23] (with [3a]/[3b], [8a]–[8c]) are taken verbatim from the 2026-12-20 bibliography revision; DOIs link to doi.org.
