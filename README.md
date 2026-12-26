<div align="center">

<img src="app/icon.svg" alt="Code Muhafiz" width="72" />

<br/>
<br/>

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Live demo](https://img.shields.io/badge/Live-code--muhafiz.vercel.app-fa5d19?style=flat-square)](https://code-muhafiz.vercel.app)
[![GitHub stars](https://img.shields.io/github/stars/AliAbdullahpgr/Code-Muhafiz?style=flat-square&logo=github)](https://github.com/AliAbdullahpgr/Code-Muhafiz/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/AliAbdullahpgr/Code-Muhafiz?style=flat-square&logo=github)](https://github.com/AliAbdullahpgr/Code-Muhafiz/network/members)

<br/>

**Catch poisoned packages before they ship.**

Scan a public GitHub repo or a project folder for supply-chain risks, then read every finding in plain language.

<br/>

[Live demo](https://code-muhafiz.vercel.app) &nbsp;•&nbsp; [Quick Start](#quick-start) &nbsp;•&nbsp; [Screenshots](#screenshots)

<br/>

[Overview](#overview) &nbsp;•&nbsp; [Screenshots](#screenshots) &nbsp;•&nbsp; [Features](#features) &nbsp;•&nbsp; [Quick Start](#quick-start) &nbsp;•&nbsp; [Repository Layout](#repository-layout)

</div>

---

## Overview

Code Muhafiz (*Muhafiz*, محافظ — “guardian”) is an open-source dependency-trap guard. Point it at a public GitHub repository or drop in a project folder. It reads dependency manifests and selected source files as text, never executes the scanned code, and reports supply-chain risks with a 0–100 score.

The scanner looks for known vulnerabilities and malicious packages, compromised releases from a local threat-intel snapshot, typosquats of popular packages, dangerous install scripts, and suspicious code patterns. Findings appear first. A second request writes a junior-developer summary, and each finding has an **Explain Finding** action.

Built at **Hacktoberfest Hack Day Multan x AWS Student Builder Group BZU** (Oct 31, 2026) for *Challenge 2: Open-Source “Dependency Trap” Code Guard*.

The hosted app is at [https://code-muhafiz.vercel.app](https://code-muhafiz.vercel.app).

## Screenshots

These images are from a local run of the app against the planted fixture in [`test/fixtures/trap-app`](test/fixtures/trap-app). No API keys were set, so the header shows **Template AI** and **Snapshot Intel**.

<div align="center">

| Scan a GitHub repo | Upload a project folder |
| --- | --- |
| ![Home page with the GitHub Repo scan form](docs/screenshots/home-scan.png) | ![Home page with the Upload Folder drop zone](docs/screenshots/home-upload.png) |

| Report overview for `trap-app` | Expanded finding with evidence and fix |
| --- | --- |
| ![Scan report showing risk score 100 and a template summary](docs/screenshots/report-overview.png) | ![Expanded critical finding for crossenv with recommended fix](docs/screenshots/report-findings.png) |

| Junior-dev explanation | Searchable dependency table |
| --- | --- |
| ![Explain Finding panel with template explanation](docs/screenshots/report-explain.png) | ![Dependencies tab listing flagged packages](docs/screenshots/report-dependencies.png) |

| Saved reports | Agent identity and ledger |
| --- | --- |
| ![Reports list with the trap-app scan](docs/screenshots/reports-list.png) | ![Agent tab showing simulated identity and registration](docs/screenshots/agent-panel.png) |

| Dark theme | CLI scan of the same fixture |
| --- | --- |
| ![Home page in dark theme](docs/screenshots/home-scan-dark.png) | ![Terminal output from npm run scan on trap-app](docs/screenshots/cli-scan.png) |

</div>

## Features

### Scan sources

- **GitHub Repo** — `owner/repo`, a full GitHub URL, or a `/tree/<branch>` URL, with an optional branch field
- **Upload Folder** — click or drag a folder; the browser keeps manifests, `node_modules/**/package.json`, and source files under 200 KB, up to 25 MB
- **CLI** — scan a local folder with `npm run scan -- <path>`
- **Read-only ingest** — GitHub files are fetched through the API; nothing is cloned or executed

### Detection

- **OSV.dev** — known vulnerabilities and malicious-package records (`MAL-*`)
- **Threat-intel snapshot** — [`data/compromised_packages.json`](data/compromised_packages.json) matches compromised npm and PyPI releases
- **Typosquats** — names close to a built-in list of popular npm and PyPI packages
- **Install scripts** — `preinstall`, `install`, and `postinstall`, with higher severity when the script downloads or evaluates code
- **Suspicious code** — obfuscated `eval` / `new Function`, environment-variable exfiltration, credential-file reads, `curl | sh`, known webhook endpoints, and related patterns
- **Risk score** — `min(100, 40·critical + 20·high + 7·medium + 2·low)` with levels `safe`, `low`, `medium`, `high`, and `critical`

### Report and explanation

- Findings first, then a summary from Gemma 4, Claude Sonnet 5.5, or a deterministic template
- Per-finding **Explain Finding** action with evidence, references, and a recommended fix
- Searchable dependency table with flagged-only and direct-only filters
- SHA-256 `reportHash` of the report core so a saved result can be checked for changes
- Recent reports on the **Reports** tab; the browser also keeps the last 10 locally

### Agent ledger

- Simulated ed25519 agent identity, created on first use
- **Register Agent** writes a signed registration memo to a hash-chained ledger
- Proof routes can record and verify a signed audit memo for a saved report

### Runtime behavior

- Light and dark themes
- If `/api/health` is unreachable, the UI falls back to sample data and shows a **Demo Data** badge
- Set `NEXT_PUBLIC_MOCK=1` to force that demo path
- On Vercel, reports and the ledger persist in Upstash Redis when `KV_REST_API_URL` and `KV_REST_API_TOKEN` (or the Upstash equivalents) are set

## Requirements

| | Local app | CLI scan |
| --- | --- | --- |
| **Runtime** | Node.js 20 or newer | Node.js 20 or newer |
| **Install** | `npm install` | `npm install` |
| **Network** | Needed for GitHub and OSV lookups | Optional; `--offline` skips OSV |
| **AI keys** | Optional; without them the app uses template text | Optional; `--no-ai` skips the summary |
| **Also needed** | A browser | A local folder with a supported manifest |

Supported manifests: `package.json`, `package-lock.json` (v1/v2/v3), and `requirements*.txt`. Source scanning covers `.js`, `.mjs`, `.cjs`, `.ts`, `.py`, and `.sh`.

## Quick Start

```bash
git clone https://github.com/AliAbdullahpgr/Code-Muhafiz.git
cd Code-Muhafiz
npm install
cp .env.example .env   # add GEMINI_API_KEY, and ANTHROPIC_API_KEY for the fallback
npm run dev            # http://localhost:3000
```

Then open the home page, paste a public repo such as `owner/repo`, or upload a folder. To scan the bundled fixture from the UI, choose **Upload Folder** and pick `test/fixtures/trap-app`. That fixture is intentionally malicious-looking test data — do not install or run it.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm test` | Offline `node:test` suite |
| `npm run scan -- ./test/fixtures/trap-app --offline` | CLI scan of a local folder |

### CLI

```bash
npm run scan -- ./test/fixtures/trap-app --offline
npm run scan --silent -- ./path/to/project --json
npm run scan -- ./path/to/project --no-ai
```

| Flag | Effect |
| --- | --- |
| `--offline` | Skip the OSV lookup |
| `--no-ai` | Leave the summary pending |
| `--json` | Print the full report as JSON. Use `npm run scan --silent` so npm does not prepend its script banner |

The CLI reads a local directory only. Use the web app to scan a GitHub repository.

### Environment

| Variable | Default | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | — | Enables Gemma 4 |
| `GEMMA_MODEL` / `GEMMA_FALLBACK_MODEL` | `gemma-4-31b-it` / `gemma-4-26b-a4b-it` | Models raced for each request |
| `GEMMA_TIMEOUT_MS` | `45000` | Per-request timeout |
| `ANTHROPIC_API_KEY` | — | Enables the Claude fallback |
| `ANTHROPIC_MODEL` | `claude-sonnet-5-5` | Fallback model |
| `ANTHROPIC_TIMEOUT_MS` | `45000` | Per-request timeout |
| `GITHUB_TOKEN` | — | Higher GitHub API rate limit |
| `KV_REST_API_URL` / `KV_REST_API_TOKEN` | — | Upstash Redis on Vercel |
| `AGENT_KEYPAIR` | — | Optional fixed 64-byte agent key |
| `NEXT_PUBLIC_MOCK` | — | Set to `1` to force demo data |

Without AI keys, summaries and explanations still complete with template text.

## Usage

1. Start a scan from **GitHub Repo** or **Upload Folder**.
2. Read the risk score, counts, and findings. Filter by severity or type.
3. Open a finding to see evidence, the detector source, references, and a recommended fix.
4. Click **Explain Finding** for a short what / why / how write-up.
5. Open **Dependencies** to search packages and show only flagged or direct rows.
6. Reopen earlier scans from **Reports**.
7. Open **Agent** to inspect the simulated identity, register it, and review ledger history.

GitHub ingest reads the default branch unless you pass a branch. Large trees are capped: up to 200 manifests and the 60 smallest remaining source files.

## API

All bodies are JSON. More detail is in [`plan/API.md`](plan/API.md).

| Route | Purpose |
| --- | --- |
| `GET /api/health` | AI status and enabled providers |
| `POST /api/scan/github` | `{ repo, branch? }` → report with `ai.mode = "pending"` |
| `POST /api/scan/upload` | `{ name, files: [{ path, content }] }` → report |
| `POST /api/summary` | `{ scanId }` → summary for a saved report |
| `POST /api/explain` | `{ scanId, findingId }` → explanation of one finding |
| `GET /api/reports` | Recent saved reports |
| `GET /api/reports/:scanId` | Full saved report |
| `GET /api/agent` | Agent public key, mode, and registration state |
| `POST /api/agent/register` | Register the agent on the ledger |
| `GET /api/agent/history` | Ledger history, newest first |
| `POST /api/proofs/:scanId` | Record a signed proof for a saved report |
| `GET /api/proofs/:scanId/verify` | Verify the recorded proof |

Local reports are stored under `data/reports/`. The agent key is written to `.keys/agent.json` unless Redis or `AGENT_KEYPAIR` is configured.

## Repository Layout

```text
Code-Muhafiz/
├── app/                      Next.js App Router UI and API routes
│   ├── api/                  Scan, summary, explain, reports, agent, proofs
│   ├── components/           Header, ScanForm, ReportView, AgentPanel, …
│   ├── lib/                  API client, folder ingest, formatting, local history
│   ├── globals.css           Light and dark theme
│   └── page.js               Scan, Reports, and Agent views
├── src/                      Scanner pipeline
│   ├── ingest/               GitHub connector, local directory walk, file filters
│   ├── parsers/              npm and PyPI manifest parsers
│   ├── detectors/            OSV, threat intel, typosquat, patterns, scoring
│   ├── ai/gemma.js           Gemma 4 → Claude → template text
│   ├── solana/               Simulated agent identity and proof ledger
│   ├── scanner.js            Pipeline orchestrator and report hash
│   ├── store.js              Report persistence
│   └── kv.js                 Upstash Redis REST client
├── scripts/                  CLI scan and a manual Gemma check
├── data/                     Compromised-package snapshot
├── test/                     node:test suites and the trap-app fixture
├── docs/screenshots/         README screenshots
├── plan/                     Product and technical notes
├── AGENT.md                  Contributor notes
└── README.md
```

## Core Components

- [`app/page.js`](app/page.js) — client shell for Scan, Reports, and Agent
- [`app/components/ScanForm.js`](app/components/ScanForm.js) — GitHub and folder ingest
- [`app/components/ReportView.js`](app/components/ReportView.js) — score, summary, findings, dependencies
- [`src/scanner.js`](src/scanner.js) — ingest → parse → detect → score → explain → hash
- [`src/ingest/github.js`](src/ingest/github.js) — public GitHub tree and raw-file fetch
- [`src/parsers/`](src/parsers/) — `package.json`, lockfiles, `node_modules/**/package.json`, `requirements*.txt`
- [`src/detectors/`](src/detectors/) — OSV, snapshot intel, typosquat, install scripts, suspicious code, scoring
- [`src/ai/gemma.js`](src/ai/gemma.js) — Gemma 4 race, Claude fallback, template text
- [`src/store.js`](src/store.js) — filesystem or Redis report storage
- [`src/solana/agent.js`](src/solana/agent.js) — simulated identity, registration, proof ledger
- [`scripts/scan.js`](scripts/scan.js) — local CLI scanner
- [`test/fixtures/trap-app`](test/fixtures/trap-app) — planted fixture used by tests and the screenshots

## Contributing

Contributions are welcome.

You can help by:

- reporting bugs with the scan target, command or UI path, and the report output
- adding a fixture and a `node:test` case for a new detector rule
- tightening parsers for another lockfile or manifest shape
- improving the report UI, empty states, or documentation

Keep scanned code read-only. Do not add an install or execute step for the project under scan. Run `npm test` before opening a pull request.

Contributor notes live in [`AGENT.md`](AGENT.md). Product background lives in [`plan/`](plan/README.md).

## License

This project is licensed under the MIT License. See [`LICENSE`](LICENSE).

---

<div align="center">

**If Code Muhafiz helped you, consider starring the repository.**

</div>
