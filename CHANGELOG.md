# Changelog

## [Unreleased]

## [1.3.0] - 2026-12-29
**Choose the colours and the style of the card, or of all your SF cards at once.**

### What you need to do
Nothing. If you had chosen nothing, your card looks the same as before.

### Added
- **Colours and style**, a new section at the top of the visual editor: dark, light, the colours of Home Assistant, or your own two colours. It replaces the "Theme" field.
- **Glass style**: the background of the dashboard shows through the card, with three levels of transparency.
- **One button for all your SF cards**, those of SF Cards and of the other SF projects included (once updated). It can be undone.

### Changed
- If you already chose a look for all your cards in SF Cards, this project now follows it. To keep a card as it was, choose its own colours and style.
- The file is bigger (about 57 KB more): it now contains the colours and the Glass style.

## [1.2.0] - 2026-12-22
**A sensor stuck on a steady 21 °C is no longer a false alarm, and each silent sensor gets its own alert and its own repair.**

**What you need to do:** if you use the blueprints, import them again with the two buttons of the README and confirm the replacement (your automations and their settings are kept). Nothing to do for the card.

### Fixed
- **Card: a sensor with a steady value (21 °C all day) was shown as silent.** The card now asks Home Assistant when it last reported before listing it.
- **Card: "All sensors reporting" with an empty list.** Nothing was watched. The card now says so; the number shown is the number of watched sensors.
- **Blueprints: a sensor already silent when Home Assistant starts** was never announced nor repaired. Same thing after switching the automation off and on.
- **Blueprints: a dead sensor hid the next ones** (a wrong name in the list was enough). Each sensor now gets its own alert and its own repair.
- **Blueprints: a single entity written without a list** (`watched: sensor.x`) never raised anything.
- **Repair: a failure during the cooldown was forgotten.** It is now repaired when the cooldown ends.
- **Repair: a restart of Home Assistant in the middle of a repair** lost the "repair did not help" message.
- **Repair: a step that failed stopped everything**, including that message.
- **Repair: no loop and no forgotten sensor around a restart.** Home Assistant does not remember who was already silent before it restarted. When the automation cannot tell a new failure from an old one, it tries again a day later, once.
- **A sensor that switches between `unavailable` and `unknown`** is now announced and repaired.
- **Alert: with reminders on, a new silent sensor could wait for hours.** Reminders no longer push it back.
- **Card: a question to Home Assistant that never got an answer** no longer hides a silent sensor: the card waits 15 seconds.
- **Alert: "recovered" without any alert before it**, after a short gap or a restart. A sensor that only blinked is no longer named.

### Added
- Card: `look: calm`, `accent` and `motion: "off"` (no animation), as in SF Cards. Your Home Assistant theme file can set them for all the SF cards at once (see the README).

### Changed
- Card: long sensor names go to the next line instead of being cut, and ages use the units of your language.
- Card: the keyboard focus stays where it is when the list changes.
- Alert: the automation shows as "running" while a sensor is silent; the reminder is counted from the last message; new variable `new_names`; new setting "Shortest time between two silent messages" (15 minutes), for the day the whole radio fails.
- Blueprints: Home Assistant 2025.4 or later. Descriptions in plain words.

- README: installation for the Marketplace of 2026.11, uninstall, how to fill the two repair steps. `SECURITY.md`. GitHub Actions pinned and kept up to date by Dependabot.

### Tests
- `test/ha`: both blueprints in Home Assistant core with a fast-forwarded clock (47 tests), run in GitHub Actions.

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
