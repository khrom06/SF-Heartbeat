# Changelog

## [Unreleased]
### Fixed
- **False "silent" on steady values.** The browser only knows when a value last changed. The card now asks the server when a suspect last reported before listing it.
- **"All sensors reporting" with an empty list.** Nothing was watched for silence. The card now says "Nothing unavailable" and what is not checked; the number shown is the number of watched sensors.
- **Blueprints: a sensor already silent when Home Assistant starts** was never announced nor repaired.
- **Blueprints: a dead sensor hid the next ones** (a wrong entity id in the list was enough to silence everything). Each sensor now gets its own alert and its own repair.
- **Repair: a failure during the cooldown was forgotten.** It is now repaired when the cooldown ends.
- **Repair: a step that failed stopped everything**, including the "repair failed" message.
- **Alert: "recovered" without any alert before it**, after a short gap or a restart.
- Alert: with the reminder off, the automation no longer runs every hour.

### Changed
- Blueprints: the automation shows as "running" while a sensor is silent; the reminder is counted from the last message; new variable `new_names`; Home Assistant 2025.4 or later. **Import the blueprints again to get these fixes.**

### Tests
- `test/ha`: both blueprints in Home Assistant core with a fast-forwarded clock (19 tests), run in GitHub Actions.

## [1.1.0] - 2026-12-20
### Added
- Visual editor (`ha-form`) for `sf-heartbeat-card`: title, sensors to watch, maximum silence, "also list unavailable entities", battery threshold, rows, theme, in the 11 languages. Only the fields you change are written: opening the editor or changing the title never adds a default value to the YAML, and every other key (`ignore`, `domains`, `language`, per-sensor limits `watch: [{entity, max_silence}]`, a `watch` written as a single string) stays exactly as it was; those remain YAML-only (the editor says so). Emptying a number field no longer puts the default back while you type. The editor loads Home Assistant's form components first (`sfLoadHaForm`), as SF-Cards does.
- `getStubConfig(hass)` fills a new card with up to three temperature/humidity sensors of the user's own installation that reported within the last hour, instead of an empty list. It writes only `watch`: `scan_unavailable`, `max_silence` and `battery_threshold` are the card's defaults and are no longer written into every new card (the card still lists unavailable entities by default, as before).
- Welcome message (translated) when nothing is configured to be watched, and a visible message when `watch` is not a valid list, instead of an empty "all sensors reporting".
- README: plain-language introduction (the "sensor shows an old value" case first), glossary, Marketplace-first installation aligned with SF-Cards, troubleshooting section.

### Changed
- Entity names go through one helper (`sfName`): `hass.formatEntityName(stateObj)` when the frontend provides it (Home Assistant 2026.4+, needed for the 2026.11 "device + entity" naming and the planned `friendly_name` deprecation), else the `friendly_name` attribute, else the entity id. A throwing, empty or non-string result falls back. The card also re-renders when a name changes.
- `watch: sensor.x` (a single id) and `ignore: "pattern"` (a single string) are accepted instead of being silently ignored.
- Accessibility: rows are at least 44 px high, every text is at least 12 px (tags, secondary text and sub-headings were 10-11 px), rows have an accessible name, status dots are hidden from assistive technology. Contrast: the colour tokens are now the canonical set of the SF family (dark `--sf-red` `#ff4d6a`, light `--sf-cyan` `#006f84`, light `--sf-amber` `#9a5700`, with their `--sf-*-rgb` companions regenerated from the same hex values): every text token reaches 4.5:1 against the three background stops in both themes, enforced by a new rule in `test/lint.js` (which also checks that each `-rgb` variable matches its hex token).
- Blueprint *silent sensor alert*: documented that `s.name` is the template `state.name`, which in Home Assistant core is the `friendly_name` attribute when there is one (else the object id). Nothing to change today, but it depends on `friendly_name`, which Home Assistant 2026.11 announces as planned for deprecation; `entity_name()` / `device_name()` are the replacement if it is ever dropped. README note added.
- README: states that all translations were written by Claude and may contain mistakes.

### Tests
- 805 render checks (was 282): names with/without `formatEntityName`, hostile names, welcome and error messages, stub config, editor, target size, text size and contrast in both themes.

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
