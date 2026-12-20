# HR / WorkerOps assets v1.0.0

[Catalog](../icons/hr/index.html) · [Public manifest](../icons/hr/v1.0.0/manifest.json)

A-line, B-duotone and C-matte each contain 2 Human, 8 Worker and 22 System icons (96 PNGs total). B-duotone is the source proposal's reference style; this is not evidence of HR runtime adoption. The original three-page PDF is also registered.

All individual PNGs retain their exact source bytes, 192×192 RGBA canvas and transparency. No resizing, recoloring or pixel editing was performed. Public filenames use review IDs. The original 96 asset IDs are preserved, for example `dreamlabs-hr-b-w03` (Sales).

Verified direct URL:
`https://assets.dreamlabs.co.kr/icons/hr/v1.0.0/b/w03.png`

These are functional proposal icons, not official third-party logos, photographs, or proof of permissions, deployment or availability. Human icons represent roles. Native artwork is smaller than the 192px canvas; do not treat this as high-resolution print artwork.

Registration state: candidate / deployed / runtime_applied false. Follow [asset policy](asset-policy.md) for production use. New revisions must use a new version path; existing asset URLs must not be overwritten.

The public catalog excludes source email addresses, entity IDs, profile URLs and internal provenance. The original ZIP, source manifest, CSV and HTML are retained outside the public checkout. Only selected PNGs and the reviewed index PDF are included.

Validation: `node scripts/validate-manifest.js` and `python3 scripts/validate-hr-assets.py` (Pillow required). The latter checks all HR hashes, sizes, image formats, dimensions, alpha channels, style/group counts and agreement between the two registries.

Public deployment verified on 2026-12-20: all 97 files returned unauthenticated HTTPS 200 responses with matching MIME types, byte sizes and SHA-256 checksums. Public catalog and manifests matched the committed files. Browser visual verification was unavailable because the browser executable was not installed. Publication does not approve production use or establish runtime adoption.
