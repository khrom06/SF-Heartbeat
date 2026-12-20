# Changelog

## [Unreleased]
### Added
- Visual editor (`ha-form`) for `sf-heartbeat-card`: title, sensors to watch, maximum silence, "also list unavailable entities", battery threshold, rows, theme, in the 11 languages. Per-sensor limits (`watch: [{entity, max_silence}]`) and `ignore` are kept untouched when editing and remain YAML-only (the editor says so).
- `getStubConfig(hass)` fills a new card with up to three temperature/humidity sensors of the user's own installation that reported within the last hour, instead of an empty list.
- Welcome message (translated) when nothing is configured to be watched, and a visible message when `watch` is not a valid list, instead of an empty "all sensors reporting".
- README: plain-language introduction (the "sensor shows an old value" case first), glossary, Marketplace-first installation aligned with SF-Cards, troubleshooting section.

### Changed
- Entity names go through one helper (`sfName`): `hass.formatEntityName(stateObj)` when the frontend provides it (Home Assistant 2026.4+, needed for the 2026.11 "device + entity" naming and the planned `friendly_name` deprecation), else the `friendly_name` attribute, else the entity id. A throwing, empty or non-string result falls back. The card also re-renders when a name changes.
- `watch: sensor.x` (a single id) and `ignore: "pattern"` (a single string) are accepted instead of being silently ignored.
- Accessibility: rows are at least 44 px high, every text is at least 12 px (tags, secondary text and sub-headings were 10-11 px), rows have an accessible name, status dots are hidden from assistive technology. Contrast: dark `--sf-red` `#ff3355` -> `#ff4d6d` and light `--sf-amber` `#a85f00` -> `#8f5000` so that every text colour reaches 4.5:1 on the card background (these two tokens are shared with SF-Cards; the other cards of the family are unchanged by this release).
- Blueprint *silent sensor alert*: documented that `state.name` (not the `friendly_name` attribute) is used and needs no change for the 2026.11 naming.

### Tests
- 792 render checks (was 282): names with/without `formatEntityName`, hostile names, welcome and error messages, stub config, editor, target size, text size and contrast in both themes.

## [1.0.1]
### Changed
- `dist/sf-heartbeat.js` (the file HACS loads) is now minified at build time (esbuild): ~17% smaller raw. No behaviour change — `src/` stays the readable source of truth; the 282 render checks pass unchanged.
- The loaded file now prints its version to the console (`SF-HEARTBEAT v1.0.1`) and warns, instead of silently redefining the cards, if the resource is declared twice (HACS + a manual file) — same pattern as SF-Cards. Verified in a real browser: second load is ignored with a clear warning, version banner confirmed.
- `test/lint.js` (new, run by `./test/run.sh`): reliability rules from SF-Cards, adapted — every `setInterval` kept in `this.X` has a matching `clearInterval`, and no hard-coded colour outside the theme tokens (`00-kit.js`). No existing violation (both checks pass clean); verified with a mutation test (an unmatched `setInterval` and a hard-coded colour injected in a scratch copy are both caught).

## [1.0.0] — 2026-11-04
### Added
- `sf-heartbeat-card`: silent / unavailable / missing entities, low batteries, light and dark themes, en/fr/de/es.
- Blueprint *silent sensor alert* (silent, recovered, reminder events).
- Blueprint *graded repair* (two repair steps with recovery checks, cooldown, single mode).
- Render tests in headless Chrome; optional live-instance test of the blueprint templates.
