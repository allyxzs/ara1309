# ARA 1309 · Cultural Heritage Atelier

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1309 demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1309 logo" width="96">

> **Consent before craft.** A copper restoration bench that plans projects
> inspired by cultural heritage — readiness, weeks, budget units and steps,
> with community consent treated as load-bearing, not decoration.

ARA 1309 · Ateliê de Patrimônio Cultural — creates projects inspired by
cultural heritage (ARA family 13xx · Culture, Memory & Future). It runs
**only on your machine** at `http://127.0.0.1:13090/`: no account, no
telemetry, no external network, zero dependencies (Node 22+ standard
library, TypeScript with native type stripping).

## What it does

Describe each project — `name`, `tradition`, `technique`, `materials`,
`complexity` (1–5), whether the reference is `sacred`, and whether the
holder community has given `communityConsent` (plus optional
`contextResearched`, `materialsSourcedResponsibly`, `mentorAvailable`) —
and the bench returns, per project:

- **Readiness score (0–100)** — consent 30 · context research 25 ·
  materials 20 · mentor 15 · simplicity 10 — and a band:
  `ready` / `almost` / `research` / `pause` / `blocked`.
- **Estimated weeks** and a **budget in abstract units** (planning units,
  not money: convert them with your own local costs).
- **Ordered steps**: research context → seek/confirm consent → source
  materials responsibly → find a mentor → prototype small → make with
  care → document → share back with the community.
- **Alerts** with severity: sacred reference without consent (critical),
  unconfirmed consent, missing context research, unknown material origin,
  no materials, no mentor, very complex.

**A sacred reference without community consent is `blocked` and its
readiness is capped at 49** — no combination of other flags makes it
"ready". The summary adds average readiness, sequential weeks, total
budget units, band/alert counts, the most ready project, the one needing
attention, and recommendations.

## Demo (real output, fictional projects)

```console
$ ./bin/ara1309 demo
ARA 1309 Cultural Heritage Atelier — demo (fictional projects) (2026-12-17)
Projects: 6 · Average readiness: 69.2/100 · Weeks (sequential): 72 · Budget: 1675 units
Bands: ready 3 · almost 1 · research 1 · pause 0 · blocked 1

  Copper Repoussé Tray         readiness  96/100  ready    10w  250u  steps: source-materials-responsibly → prototype-small → …
  Woven Story Cloth            readiness  86/100  ready    12w  310u  steps: source-materials-responsibly → prototype-small → …
  Ceremonial Mask Study        readiness  27/100  blocked  19w  450u  steps: research-context → seek-community-consent → …
  Clay Water Jar               readiness  59/100  almost   10w  195u  steps: research-context → confirm-community-consent → …
  Sacred Chant Archive         readiness  94/100  ready    14w  360u  steps: source-materials-responsibly → prototype-small → …
  Paper Kite Festival Piece    readiness  53/100  research  7w  110u  steps: research-context → source-materials-responsibly → …

Alerts: 12 (critical 1, high 2, medium 6, low 3)
  [critical] Ceremonial Mask Study sacred-without-consent — sacred reference without community consent — do not proceed; seek consent from the holder community first
  …
Most ready: Copper Repoussé Tray · Needs attention: Ceremonial Mask Study
Recommendations: resolve-consent-before-anything, research-context-first, confirm-materials-origin, find-mentors, start-with-ready-projects
```

![ARA 1309 restoration bench](assets/print.png)

![Readiness per demo project](assets/grafico.svg)

## How to run

Requires Node.js 22.18+ (native TypeScript type stripping). No install
step, no dependencies.

```bash
./bin/ara1309 demo                          # offline demo (fictional projects)
./bin/ara1309 demo --lang pt                # report in Portuguese (en|pt|es)
./bin/ara1309 plan exemplo/projetos.json    # plan your projects from JSON
./bin/ara1309 plan exemplo/projetos.json --json
./bin/ara1309 grafico                       # print the deterministic SVG chart
./bin/ara1309 serve                         # bench at http://127.0.0.1:13090/
./bin/ara1309 --version
make test                                   # node --test tests/*.test.ts
make check                                  # tests + chart diff + demo + example
```

Input JSON is an array of projects or `{"projects":[...]}` — see
[`exemplo/projetos.json`](exemplo/projetos.json).

The web page is a dark copper restoration bench (glass panels, copper
neon, labelled project trays) with a complete **EN / PT / ES** interface:
visible language selector, preference saved in `localStorage`, English by
default, and a form to plan your own project.

## Local API (127.0.0.1:13090 only)

| Route | Description |
|---|---|
| `GET /` | Trilingual restoration-bench page |
| `GET /api/health` | `{"ok":true,"agente":"ara1309","porta":13090}` |
| `GET /api/demo` | The deterministic fictional demo plan as JSON |
| `POST /api/plan` | Plan `{"projects":[...]}` (alias: `POST /api/planejar`) |

## Tests

```bash
make test    # core scoring/blocking, server contract, trilingual dictionaries + READMEs
make check   # + grafico.svg byte-diff, demo and example plan
```

## Privacy

Everything is local and private: the server binds only to `127.0.0.1`,
there is no CDN, no telemetry, no account and no external request. Your
project descriptions never leave the machine. The only browser storage is
the language preference (`ara1309-lang` in `localStorage`).

## Honest limits

- This bench only organises projects **you describe**; the demo projects
  and traditions are fictional and represent no real community.
- It **does not replace holder communities or heritage specialists**, and
  it cannot grant, verify or substitute community consent — only the
  community itself can do that. When in doubt, ask, credit and share back.
- Readiness, weeks and budget units are transparent planning heuristics,
  not cultural, legal or financial advice; budget units are abstract and
  need your own conversion to real costs.
- It does not check material legality (protected woods, feathers, ivory…)
  or intellectual-property/trademark issues — verify those yourself.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
