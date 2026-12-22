# SF Heartbeat

**Find the sensors that went quiet — before they cost you something.**

**In one sentence:** SF Heartbeat is a card for your Home Assistant dashboard that tells you when a sensor is *still showing its last value* (an old temperature, say) because it stopped talking to Home Assistant, which Home Assistant itself never reports. It is made for anyone with battery or wireless sensors (Zigbee, Z-Wave, Bluetooth, Wi-Fi); a Home Assistant dashboard is all you need to start, and **no YAML is required** (there is a visual editor).

[![HACS Default](https://img.shields.io/badge/HACS-default-41BDF5.svg)](https://hacs.xyz)
[![Live demo](https://img.shields.io/badge/live-demo-00e5ff)](https://khrom06.github.io/SF-Heartbeat/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Add to HACS](https://img.shields.io/badge/HACS-open%20in%20HACS-00e5ff)](https://my.home-assistant.io/redirect/hacs_repository/?owner=khrom06&repository=SF-Heartbeat&category=dashboard)

<p align="center"><img src="assets/heartbeat.png" alt="SF Heartbeat card, dark and light" width="780"></p>

<p align="center"><img src="assets/heartbeat.gif" alt="SF Heartbeat card: a silent thermometer, an unavailable contact and a low battery appear, then clear when fixed" width="460"></p>
<p align="center"><sub>Animated with the real card and invented data ("Alex", fake sensors): not a real home. <a href="https://khrom06.github.io/SF-Heartbeat/">Try it live</a>.</sub></p>

Same HUD look as [SF Cards](https://github.com/khrom06/SF-Cards): the cards sit side by side on one dashboard.

> **Why this exists.** A Zigbee thermometer stops reporting (coordinator radio stuck, dead router, flat battery). Home Assistant keeps the last value for hours and never shows `unavailable`, so no alert and no automation notices. The room can go cold or hot unseen. SF Heartbeat looks at **when the entity last reported**, not only at its state.

**Words used below**

* **Silent**: a sensor that is unavailable or unknown, does not exist (typo in its id, removed device), or has not reported for longer than the time you allow. "Silence" is that time without any report.
* **ECG line**: the heartbeat trace at the top of the card. It is a green pulse while every sensor reports and turns into a flat red line as soon as one is silent.
* **Grace period / cooldown** (blueprints): a delay before an alert fires (so a Home Assistant restart does not trigger it), and a minimum time between two automatic repairs (so nothing can restart in a loop).
* **Graded repair**: try the gentlest fix first (for example restart the Zigbee radio), wait, check whether the sensors are back, and only then try the next, heavier fix, and finally ask a human.

## What is in the box

| Piece | What it does |
|---|---|
| `sf-heartbeat-card` | Lists silent entities (no report for N hours, `unavailable`, or missing) and low batteries, with an ECG line that turns red. Tap a row for the usual more-info dialog. |
| Blueprint **silent sensor alert** | Runs *your* actions when a watched sensor goes silent, when they are all back, and optionally as a reminder. One message per sensor, no repeats. |
| Blueprint **graded repair** | Step 1 (e.g. restart the Zigbee radio) → wait → step 2 (e.g. restart Zigbee2MQTT) → wait → "repair failed" actions. Cooldown and single mode: it cannot loop. |

## Installation

### Option A — Marketplace (Home Assistant 2026.11 and later) or HACS

> On a Home Assistant older than 2026.11 there is no Marketplace: install **HACS** first (see [hacs.xyz](https://hacs.xyz)), then follow the same steps.

SF Heartbeat is in the default catalogue, so there is nothing to add by hand:

1. Open **Marketplace** (or **HACS** on older versions).
2. Search for **SF Heartbeat** and click **Download** (or **Install**).
3. **Reload your browser** (hard refresh, or close and reopen the Home Assistant app). Home Assistant loads the card for you. On the mobile app, if an old version still shows after an update: **Settings → Companion app → Debugging → Reset frontend cache** on iOS (**Troubleshooting** instead of *Debugging* on Android; the label can vary with the app version).

[![Open in Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=khrom06&repository=SF-Heartbeat&category=dashboard)

If your dashboards are in YAML mode, add the resource yourself (the exact URL is shown in **Settings → Dashboards → ⋮ → Resources** once installed):

```yaml
resources:
  - url: /hacsfiles/SF-Heartbeat/sf-heartbeat.js
    type: module
```

<details><summary>Cannot find it in the Marketplace / HACS (not in your catalogue yet)? Add it as a custom repository</summary>

Marketplace or HACS → ⋮ → *Custom repositories* → `https://github.com/khrom06/SF-Heartbeat`, category **Dashboard**, then search for it and download as above.

</details>

### Option B — manual

Copy `dist/sf-heartbeat.js` to `/config/www/`, then add the resource `/local/sf-heartbeat.js` (type *JavaScript module*) in **Settings → Dashboards → ⋮ → Resources**, and reload the browser.

### Add the card

Edit a dashboard → **Add card** → search for **SF Heartbeat**. The card arrives **already filled with up to three temperature or humidity sensors of your own home** that reported recently, and every option is in the visual editor. Per-sensor limits and the ignore list are the only settings that need [YAML](#the-card) (the editor tells you so).

### Blueprints (optional)

Import with these buttons, or copy the files from `blueprints/automation/sf_heartbeat/`:

[![Import alert blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fkhrom06%2FSF-Heartbeat%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fsf_heartbeat%2Fsilent_sensor_alert.yaml)
[![Import repair blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fkhrom06%2FSF-Heartbeat%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fsf_heartbeat%2Fsilent_sensor_repair.yaml)

## The card

Configure it in the **visual editor** (title, sensors to watch, maximum silence, battery threshold, rows, theme). The YAML below is the same configuration; it is only *required* for the per-sensor limit (`max_silence` inside a `watch` entry) and the `ignore` list.

```yaml
type: custom:sf-heartbeat-card
title: Sensor heartbeat          # optional
watch:                           # entities that must keep reporting (staleness is only checked for these)
  - sensor.nursery_temperature
  - entity: sensor.fridge_probe  # per-entity limit
    max_silence: 6
max_silence: 2                   # hours, default for `watch`
scan_unavailable: true           # also list ANY entity that is currently unavailable (default true)
battery_threshold: 20            # % — list sensors with device_class battery at or below it (0 = off)
ignore: ["^sensor\\.test_", "_rssi$"]   # regular expressions, matched against the entity id
max_rows: 8
theme: auto                      # auto | dark | light
```

* **Silent** = unavailable / unknown / not found, or (for `watch`) no report for longer than `max_silence`. Staleness is only checked for the entities in `watch`: a sensor that is not listed there is only reported when it is `unavailable`.
* **Names**: the card shows the name Home Assistant gives each entity. On Home Assistant 2026.4 and later it asks the frontend (`hass.formatEntityName`), so on 2026.11 you see "device + entity" like everywhere else; on older versions it reads the `friendly_name` attribute, and falls back to the entity id.
* **Nothing configured**: if you turn off every source (empty `watch`, `scan_unavailable: false`, `battery_threshold: 0`) the card shows a welcome message instead of a misleading "all good". A `watch` that is not a list of entities gets a visible message too.
* `scan_unavailable` skips domains that are unavailable by design (`update`, `button`, `device_tracker`, `person`…).
* Languages: en, fr, es, de, nl, it, pt, pl, ru, zh, ar (right-to-left for Arabic), the same eleven as SF Cards. The card follows the Home Assistant language; set `language: xx` on a card to force one. **All translations were written by Claude (an AI), not by professional translators, and may contain mistakes**: corrections are welcome as issues or pull requests.
* **Steady values**: Home Assistant does not tell the browser when a sensor last *reported*, only when its value last *changed*. When a watched sensor looks silent, the card asks the server for the real date before listing it (only for the suspects, a few times an hour), so a room at a steady 21 °C is not a false alarm.
* **Empty `watch`**: the card then only lists unavailable entities, and says so. It cannot find a frozen sensor that you did not ask it to watch.
* Cost: it re-renders only when the *set* of silent entities changes, plus a 60 s timer to keep the ages current. A busy instance does not make it redraw.

## The blueprints

**Silent sensor alert** — choose the entities, the maximum silence and a grace period, then add your own actions (mobile notification, TTS, persistent notification…). Inside the actions you get `event` (`silent`, `recovered`, `reminder`), `silent_count`, `silent_names`, `silent_list`, and `new_names` (only the sensors that were not in the previous message):

```yaml
- action: notify.mobile_app_phone
  data:
    title: "{{ 'Sensors silent' if event == 'silent' else 'Sensors back' if event == 'recovered' else 'Still silent' }}"
    message: "{{ silent_names }}"
```

The names in `silent_names` / `silent_list` are the template `state.name`: in Home Assistant core that is the state's `friendly_name` attribute when it has one, else the object id. So the blueprint follows whatever name Home Assistant writes there (on 2026.11, device + entity), and it depends on `friendly_name`, which Home Assistant announces as planned for deprecation. Nothing to change today; if the attribute is ever dropped, the blueprint would have to switch to `entity_name()` / `device_name()`.

What to expect: a sensor already silent when Home Assistant starts is announced after the grace period; a second sensor that fails while the first is still silent gets its own message; "Sensors back" only comes after an alert.

**Graded repair** — the same entity list, then up to three action blocks. Typical Zigbee setup: step 1 presses the coordinator's *restart radio* button, step 2 restarts the Zigbee2MQTT app (`hassio.addon_restart`/`app_restart`), the failure block sends a "needs a human" notification. After each step it waits and checks whether the sensors are back; if they are, it stops.

### Loop and spam safety (by design)

* Each automation stays **"running"** from the first silent sensor until all are back. That is normal: it is how it remembers what it has already told you or tried to repair.
* After a restart of Home Assistant (or after you save any automation), sensors that are still silent are announced once more.
* Do not put a **stop** action in your own blocks: it would end the watch. A *condition* is fine.
* A configurable **grace period** (and a *recovery delay* before the "recovered" event) ignores the gaps that follow a Home Assistant or broker restart.
* The repair runs in `single` mode with a **cooldown** (default 3 h) between two repairs, so flapping sensors cannot trigger a restart loop. A failure during the cooldown is repaired when it ends, not forgotten. A step that fails does not prevent the next one.
* Nothing is sent or restarted unless *you* put it in an action block.

**Already using the blueprints?** Home Assistant does not update them by itself: import them again with the buttons above (it offers to replace the file). They need Home Assistant **2025.4** or later.

## Troubleshooting

* **"Custom element doesn't exist: sf-heartbeat-card"** (red error card): the browser has not loaded the file. Check **Settings → Dashboards → ⋮ → Resources**: there must be an entry ending in `sf-heartbeat.js`, type *JavaScript module* (in YAML mode, add it yourself, see [Installation](#installation)). Then hard-refresh the page (Ctrl+F5). Open the browser console: a line `SF-HEARTBEAT v…` means the file is loaded.
* **The old version still shows after an update**: that is the browser or app cache. Hard-refresh; in the mobile app use *Reset frontend cache* (see [Installation](#installation)).
* **A row says "entity not found"**: the id in `watch` does not exist (typo, renamed or removed device). Look up the exact id in **Developer tools → States**, or pick the sensor again in the card editor.
* **"Nothing to watch yet"**: every source is switched off. Pick sensors in the card editor, or switch on *Also list unavailable entities*.
* **The card says all is well but a sensor is dead**: add that sensor to `watch`. A sensor that keeps its last value is only caught when it is in the list.
* **A slow sensor is flagged all the time**: raise `max_silence` (globally or just for that sensor in YAML) above its slowest reporting interval. Many battery sensors only report when the value changes.

## Tests

```bash
./test/run.sh   # build check, render checks in headless Chrome (all 11 languages, fake data) and offline blueprint checks
HA_URL=... HA_TOKEN=... python3 test/blueprint_templates.py   # optional: renders the blueprint templates on a real instance (read-only)
pytest --asyncio-mode=auto test/ha                             # the blueprints in Home Assistant core, with a fast-forwarded clock (see the file)
node test/e2e/heartbeat.mjs                                    # full run on a throw-away Home Assistant
```

The end-to-end test (also run in GitHub Actions, `ha-e2e.yml`, against the official container) creates both blueprints as automations on a real Home Assistant and makes a sensor go silent: a flap shorter than the grace period fires nothing, a real silence raises exactly one alert, the repair escalates step 1 → step 2 → failure, the cooldown blocks a second repair, a repair that works stops the escalation.

---

> **Made by Claude.** Designed and written by Claude (Anthropic's AI) working with its human partner. MIT licensed.
