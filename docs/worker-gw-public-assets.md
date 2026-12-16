# Worker-GW public assets

Gateway handoff: [public-assets.json](https://assets.dreamlabs.co.kr/worker-gw/public-assets.json).

## Registered asset

`worker.character.reference`, version `v1`, is a byte-identical PNG copy of the approved DreamLabs worker agent icon. Approval evidence is the existing manifest entry `agents.dreamlabs-worker.icon.dreamlabs-bot-icon.png` and the 2026-06-15 release note. It is a representative agent image for image-generation/editing reference, not a logo or the Worker KO 3D model sheets.

The existing operational agent namespace takes precedence: `/agents/dreamlabs-worker/reference/dreamlabs-worker-reference-v1.png`. The handoff JSON supplies the direct HTTPS image URL, MIME type, dimensions and SHA-256. The original icon and all other existing asset URLs are retained.

## Unregistered assets

- `worker.logo`: the Worker Host logos are candidates. No approved Worker-GW logo was identified; the approved agent icon is not relabeled as a logo.
- `worker.intro.card`: the Worker KO name card is a candidate, not an approved Worker-GW introduction card.
- The Worker KO character sheets are candidates and are excluded from the official reference mapping.

## Version policy

Never overwrite a released versioned image. Publish a new filename and version for new bytes; keep old image URLs available. Preserve the approved original format and verify SHA-256, MIME and dimensions over anonymous HTTPS before handing off a new version. Registration and deployment do not assert Gateway runtime adoption.
