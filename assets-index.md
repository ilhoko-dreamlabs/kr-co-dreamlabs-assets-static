# Asset Index

## Candidate Categories

- `brand`: DreamLabs logo, symbol, favicon, app icon, and Worker Host sub-brand candidates.
- `agents`: DreamLabs operational agent/persona assets.
- `product-logos`: DreamLabs product logo candidates from the 2024 product logo source set.
- `footer`: Footer attribution logo candidates.
- `web`: Homepage logo variants from the 2023 renewal source folder.
- `css`: Candidate design tokens for consuming sites.
- `ui-patterns`: Candidate background and divider patterns.

## Candidate Baseline

- version: `0.1.3`
- generated date: `2026-12-09`
- status: `candidate`
- planned host: `assets.dreamlabs.co.kr`
- source scope: approved local DreamLabs operating folders and operator-provided official worker agent attachment

## P0 Candidate Assets

- `brand.dreamlabs.logos.dreamlabs-logo-color.png`
- `brand.dreamlabs.logos.dreamlabs-logo-black.png`
- `brand.dreamlabs.logos.dreamlabs-logo-white.png`
- `brand.dreamlabs.logos.dreamlabs-symbol-color.png`
- `agents.dreamlabs-worker.icon.dreamlabs-bot-icon.png`
- `brand.dreamlabs.favicon.favicon.ico`
- `brand.dreamlabs.app-icons.dreamlabs-app-icon-512.png`
- `brand.worker-host.logos.worker-host-logo.svg`
- `brand.worker-host.logos.worker-host-symbol.svg`
- `brand.worker-host.favicon.favicon.ico`
- `brand.worker-host.app-icons.worker-host-app-icon-512.png`
- `brand.dreamlabs.product-logos.wcms.png`
- `brand.dreamlabs.product-logos.cms.png`
- `brand.dreamlabs.product-logos.dac.png`
- `footer.dreamlabs.dreamlabs-logo-default.png`

## Registry Rules

- `assets-manifest.json` is the single candidate registry for runtime-safe files.
- Public manifest entries separate `approval_status`, `deployment_status`, and `runtime_applied`.
- Public manifest entries group cross-category product sets with `collection`.
- Internal source provenance is excluded from the public manifest.
- Missing or unverified assets stay in `README-placeholder.md`, not the manifest.
- Keep SSoT candidate/current context separate from approved or runtime-applied claims.

## Approved Official Assets

- `agents.dreamlabs-worker.icon.dreamlabs-bot-icon.png`
  - path: `/agents/dreamlabs-worker/icon/dreamlabs-bot-icon.png`
  - status: `approved`
  - designation: DreamLabs worker agent official asset
  - runtime note: available on `assets.dreamlabs.co.kr` after commit, push, and GitHub Pages deployment

## Worker Host Sub-Brand Candidates

- inspection page: `/brand/worker-host/index.html`
- logo source: `/brand/worker-host/logos/worker-host-logo.svg`
- symbol source: `/brand/worker-host/logos/worker-host-symbol.svg`
- favicon: `/brand/worker-host/favicon/favicon.ico`
- app icon: `/brand/worker-host/app-icons/worker-host-app-icon-512.png`
- design tokens: `/css/worker-host-tokens.css`, `/css/worker-host-tokens.json`
- status: `candidate`
- note: Generated for review as a DreamLabs Worker sub-brand; not canonical or runtime-applied until review and deployment evidence exists.

## Worker KO Reference Assets

- Collection: `worker-host`; category: `agents`.
- Approval: `candidate`; deployment: `deployed`; runtime: not applied.
- Usage notes: [Worker KO references](docs/worker-ko-assets.md).

- `agents.dreamlabs-worker.character-sheets.dreamlabs-worker-3d-characterset-full.png`
- `agents.dreamlabs-worker.character-sheets.dreamlabs-worker-3d-characterset.png`
- `agents.dreamlabs-worker.name-cards.worker.name.card.jpg`

## Worker KO Proposal Covers

[Preview and download](brand/worker-host/index.html#worker-ko-covers) · 1672 × 941 PNG

- [Standard · Dark Navy](agents/dreamlabs-worker/proposal-covers/worker-ko-standard-dark-navy.png)
- [Summary · Light Ivory](agents/dreamlabs-worker/proposal-covers/worker-ko-summary-light-ivory.png)

## HR / WorkerOps Icons

- [HR catalog](icons/hr/index.html): A-line, B-duotone, C-matte; 32 icons per style.
- [Versioned manifest](icons/hr/v1.0.0/manifest.json): preserves the 96 supplied asset IDs.
- [Usage and limitations](docs/hr-assets.md).
- 96 unmodified transparent PNGs and one original PDF; candidate / deployed / runtime not applied.
