# FW Apps

[FW Apps](https://apps.fordwalls.co.nz) is the public Android catalogue. The Hub publisher verifies eligible releases and signs the feed. The browser checks the pinned signature, expiry, release order and download URLs. Driver installation remains by arrangement.

## Publishing and fallback

- The production consumer lives in `apps.js`. Keep the approved key pinned here. The Hub template uses a placeholder for its interoperability tests.
- The site checks the live feed, its saved copy and `catalogue-snapshot.json`. The newest valid copy wins. The time shown is New Zealand time. The site labels delayed or backup results and stops offering downloads if every copy is invalid or expired.
- The daily [backup workflow](https://github.com/sargteapot/Fw-Apps/actions/workflows/refresh-backup.yml) checks the signed public catalogue and verifies release continuity before replacing the backup. It requests a Pages build only after a change. Check both the workflow and published site if the backup is close to expiry.
- Run `node tools/catalogue.test.cjs` to check release choice and rollback handling. Run `node tools/refresh-backup.cjs path/to/catalogue-signed.json` with an approved signed feed to update the fallback locally.
- A stable release and a newer preview can be offered together. The history for each app includes only its own signed entries. Do not infer a stable build from an alpha version label.

## Historical design notes

## Falcon Blue literary edition
The collection uses the FW Author palette, serif headlines, illustrated CSS book covers, responsive cards and explicit stable/preview/alpha release labels. Sales Tracker is in early development; a public v0.5.1 APK is available. Fuel Tracker is alpha (source version 0.2-alpha at 2026-12-09); no public release APK was found. Product maturity is explicit in apps.js (early flag) and does not automatically change when a GitHub release is marked non-prerelease. The catalogue enables downloads only when an eligible release asset exists. No debug artifacts are offered. Keep release fallbacks current in apps.js.

## FW Speedometer
Added 9 December 2026: GPS speedometer, alpha v0.5-alpha, published release APK (code 5). The site retains the early-development warning and dynamically selects eligible release APKs. Speed readings are supplementary, not calibrated; configure controls while parked. Amber/charcoal cover; shelf now fits six apps.

## Compact app catalogue — 9 December 2026
Replaced literary book-cover graphics with actual product artwork, keeping Falcon Blue, navy, gold and serif headings. Six compact cards use full-width descriptions and compact download/release history controls. Hero uses a responsive icon mosaic. Driver, Timesheets, Sales, Fuel and Speedometer artwork copied from their repositories; Clicker uses product artwork from Drive Logos. Original images unchanged, square presentation via CSS. Existing live release lookup, alpha policy and demo enquiry preserved.
