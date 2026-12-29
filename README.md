<p align="center"><img src="assets/logo.png" alt="SF Heartbeat logo" width="128"></p>

# SF Heartbeat

**Find the sensors that went quiet — before they cost you something.**

**In one sentence:** SF Heartbeat is a card for your Home Assistant dashboard that tells you when a sensor is *still showing its last value* (an old temperature, say) because it stopped talking to Home Assistant, which Home Assistant itself never reports. It is made for anyone with battery or wireless sensors (Zigbee, Z-Wave, Bluetooth, Wi-Fi); a Home Assistant dashboard is all you need to start, and **no YAML is required** (there is a visual editor).

[![HACS Default](https://img.shields.io/badge/HACS-default-41BDF5.svg)](https://hacs.xyz)
[![Live demo](https://img.shields.io/badge/live-demo-00e5ff)](https://khrom06.github.io/SF-Heartbeat/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

<p align="center"><img src="assets/heartbeat.png" alt="SF Heartbeat card, dark and light" width="780"></p>

<p align="center"><img src="assets/heartbeat.gif" alt="SF Heartbeat card: a silent thermometer, an unavailable contact and a low battery appear, then clear when fixed" width="460"></p>
<p align="center"><sub>Animated with the real card and invented data ("Alex", fake sensors): not a real home. <a href="https://khrom06.github.io/SF-Heartbeat/">Try it live</a>.</sub></p>

Same HUD look (a dark, glowing "cockpit screen") as [SF Cards](https://github.com/khrom06/SF-Cards): the cards sit side by side on one dashboard.

> **Why this exists.** A Zigbee thermometer stops reporting (coordinator radio stuck, dead router, flat battery). Home Assistant keeps the last value for hours and never shows `unavailable`, so no alert and no automation notices. The room can go cold or hot unseen. SF Heartbeat looks at **when the entity last reported**, not only at its state.

**Words used below**

* **Silent**: a sensor that is unavailable or unknown, does not exist (typo in its id, removed device), or has not reported for longer than the time you allow. "Silence" is that time without any report.
* **ECG line**: the heartbeat trace at the top of the card. It is green while every watched sensor reports. It turns red as soon as one is silent.
* **Grace period / cooldown** (blueprints): a delay before an alert fires (so a Home Assistant restart does not trigger it), and a minimum time between two automatic repairs (so nothing can restart in a loop).
* **Graded repair**: try the gentlest fix first (for example restart the Zigbee radio), wait, check whether the sensors are back, and only then try the next, heavier fix, and finally ask a human.

## What is in the box

| Piece | What it does |
|---|---|
| `sf-heartbeat-card` | Lists silent entities (no report for N hours, `unavailable`, or missing) and low batteries, with an ECG line that turns red. Tap a row for the usual more-info dialog. |
| Blueprint **silent sensor alert** | Runs *your* actions when a watched sensor goes silent, when they are all back, and optionally as a reminder. One message per sensor. |
| Blueprint **graded repair** | Step 1 (e.g. restart the Zigbee radio) → wait → step 2 (e.g. restart Zigbee2MQTT) → wait → "repair failed" actions. A minimum time between two repairs: it cannot loop. |

## Installation

### Home Assistant 2026.11 and later: Marketplace

1. Open **Settings → Marketplace** and search for **SF Heartbeat**.
2. Open it and press **Install**.
3. **Reload your browser** (or close and reopen the app). Home Assistant loads the card for you, and offers the updates in **Settings** like any other.

[![Open in Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=khrom06&repository=SF-Heartbeat&category=dashboard)

<details><summary>It is not in the list?</summary>

In the Marketplace, choose **Add from link** and paste `https://github.com/khrom06/SF-Heartbeat`, category **Dashboard**. The Marketplace may ask you to connect a (free) GitHub account first.

</details>

### Older versions: HACS

There is no Marketplace before 2026.11: install [HACS](https://hacs.xyz) first, then search for **SF Heartbeat** there, press **Download** and reload the browser.

<details><summary>By hand, or dashboards in YAML mode</summary>

* **By hand:** download `sf-heartbeat.js` from the [latest release](https://github.com/khrom06/SF-Heartbeat/releases/latest), copy it to `/config/www/`, then **Settings → Dashboards → ⋮ → Resources → Add resource**: URL `/local/sf-heartbeat.js`, type **JavaScript module**. Reload the browser.
* **YAML mode:** the resource is not added for you. Add it yourself:

```yaml
resources:
  - url: /hacsfiles/SF-Heartbeat/sf-heartbeat.js
    type: module
```

</details>

### Add the card

Edit a dashboard → **Add card** → search for **SF Heartbeat**. The card arrives **already filled with up to three temperature or humidity sensors of your own home** that reported recently, and every option is in the visual editor. Per-sensor limits, the ignore list and stopping the animations need [YAML](#the-card) (the editor tells you so).

### Blueprints (optional)

Import with these buttons, or copy the files from `blueprints/automation/sf_heartbeat/`:

[![Import alert blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fkhrom06%2FSF-Heartbeat%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fsf_heartbeat%2Fsilent_sensor_alert.yaml)
[![Import repair blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fkhrom06%2FSF-Heartbeat%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fsf_heartbeat%2Fsilent_sensor_repair.yaml)

## The card

Configure it in the **visual editor** (title, sensors to watch, maximum silence, battery threshold, rows, colours and style). The YAML below is the same configuration; it is only *required* for the per-sensor limit (`max_silence` inside a `watch` entry), the `ignore` list and `motion`.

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
theme: auto                      # see "Colours and style" below
# motion: "off"                  # optional: no animation
```

**Colours and style.** Edit the card, open **Colours and style** at the top: dark, light, the colours of Home Assistant or your own two colours, and three styles (Neon, Calm, Glass). Nothing to write.

<p align="center"><img src="assets/anim/styles.gif" alt="The same card in Neon, Calm, Glass and with chosen colours" width="420"></p>

- **All your SF cards at once:** press **Use this look for all my SF cards** (administrators only), then press it again to confirm. SF Cards and the other SF projects follow too, once updated.
- **One card only:** choose what you want and save. What is written on a card always wins.
- **Glass** lets the background of the dashboard show through. It looks best with a background picture. If a tablet gets slow, choose **Calm**.

In YAML, or in your own Home Assistant theme file (a line such as `sf-look: calm`):

| Option | Theme variable | Values |
|---|---|---|
| `theme` | `--sf-theme` | `auto` (follows Home Assistant, what you get if you choose nothing), `dark`, `light`, `ha` (the colours of Home Assistant), `custom` (your colours) |
| `background` | `--sf-background` | with `custom`: `"#rrggbb"` |
| `accent` | `--sf-accent` | `cyan` (default), `amber`, `green`, `pink`, `red` or `"#rrggbb"` |
| `look` | `--sf-look` | neon if you choose nothing, `calm` (no glow, no corner brackets), `glass` |
| `glass` | `--sf-glass` | with `look: glass`: `frosted`, `balanced` (default), `clear` |
| `motion` | `--sf-motion` | `"off"` stops every animation (your device's *reduce motion* setting is followed anyway). Not in the visual editor |

* **Silent** = unavailable / unknown / not found, or (for `watch`) no report for longer than `max_silence`. Staleness is only checked for the entities in `watch`: a sensor that is not listed there is only reported when it is `unavailable`.
* **Names**: the card shows the name Home Assistant gives each entity. On Home Assistant 2026.4 and later it asks the frontend (`hass.formatEntityName`), so on 2026.11 you see "device + entity" like everywhere else; on older versions it reads the `friendly_name` attribute, and falls back to the entity id.
* **Nothing configured**: if you turn off every source (empty `watch`, `scan_unavailable: false`, `battery_threshold: 0`) the card shows a welcome message instead of a misleading "all good". A `watch` that is not a list of entities gets a visible message too.
* `scan_unavailable` skips domains that are unavailable by design (`update`, `button`, `device_tracker`, `person`…).
* Languages: en, fr, es, de, nl, it, pt, pl, ru, zh, ar (right-to-left for Arabic), the same eleven as SF Cards. The card follows the Home Assistant language; set `language: xx` on a card to force one. **All translations were written by Claude (an AI), not by professional translators, and may contain mistakes**: corrections are welcome as issues or pull requests.
* **Steady values**: Home Assistant does not tell the browser when a sensor last *reported*, only when its value last *changed*. When a watched sensor looks silent, the card asks the server for the real date before listing it (only for the suspects, a few times an hour; "Checking the last reports…" shows for a second or two), so a room at a steady 21 °C is not a false alarm, as long as the sensor keeps sending it.
* **Which limit?** A sensor that keeps sending the same value is fine. But some battery sensors (doors, motion, leaks) send nothing for hours when nothing happens: give those a longer limit, 24 hours for example, or do not watch them.
* **Empty `watch`**: the card then only lists unavailable entities, and says so. It cannot find a frozen sensor that you did not ask it to watch.
* Cost: it re-renders only when the *set* of silent entities changes, plus a 60 s timer to keep the ages current. A busy instance does not make it redraw.

## The blueprints

> **Already using them?** Home Assistant does not update blueprints by itself. Click the two import buttons [above](#blueprints-optional), then confirm the replacement. Your automations and their settings are kept. Home Assistant **2025.4** or later is needed.

**Silent sensor alert** — choose the entities, the maximum silence and a grace period, then add your own actions (mobile notification, TTS, persistent notification…). Inside the actions you get `event` (`silent`, `recovered`, `reminder`), `silent_count`, `silent_names`, `silent_list`, and `new_names` (only the sensors that were not in the previous message):

```yaml
- action: notify.mobile_app_phone
  data:
    title: "{{ 'Sensors silent' if event == 'silent' else 'Sensors back' if event == 'recovered' else 'Still silent' }}"
    message: "{{ 'All sensors are reporting again.' if event == 'recovered' else silent_names }}"
```

The names in `silent_names` / `silent_list` are the template `state.name`: in Home Assistant core that is the state's `friendly_name` attribute when it has one, else the object id. So the blueprint follows whatever name Home Assistant writes there (on 2026.11, device + entity), and it depends on `friendly_name`, which Home Assistant announces as planned for deprecation. Nothing to change today; if the attribute is ever dropped, the blueprint would have to switch to `entity_name()` / `device_name()`.

Where to paste it: in the automation, under *Actions on alert, recovery and reminder*, **Add action** → choose any action → **⋮ → Edit in YAML**, and replace what is there. Replace `notify.mobile_app_phone` with your own phone: type `notify.` in the action field to see its name.

What to expect:

* You get one message when a sensor goes silent. If more sensors stop in the next 15 minutes, they are grouped in one second message (*Shortest time between two "silent" messages*).
* When Home Assistant restarts, or when you save the automation, it forgets what it told you: you may get the message again, and no "Sensors back" comes if they are already back.
* "Sensors back" comes once all of them are back, and only after an alert.
* It is normal to see this automation as **"running"**, even for days: it is waiting for the sensors to come back. Do not stop it. If a sensor is gone for good, remove it from the list.

**Graded repair** — the same entity list, then up to three action blocks. After each step it waits and checks whether the sensors are back; if they are, it stops. Typical Zigbee setup:

1. **Step 1**, restart the coordinator (the USB stick or box that talks to your Zigbee devices): **Add action → Button → Press**, then choose its "restart" button. Not every model has one; if yours does not, leave step 1 empty.
2. **Step 2**, restart Zigbee2MQTT: **Add action**, search *restart*, and choose the action that restarts an app (*add-on* on older versions), then Zigbee2MQTT.
3. **When the repair did not help**: a notification to your phone, as above.

* **Run** in the menu of the automation starts a repair at once if a sensor is silent. It also starts the cooldown, even if none is.
* While a sensor is silent, the traces show "Stopped because a condition failed" every 2 minutes. That is normal: it looks, and has nothing to do yet.

### Loop and spam safety (by design)

* The repair waits for the **cooldown** (default 3 h) between two repairs, even if one of your steps restarts Home Assistant: a sensor that keeps dropping in and out cannot restart things in a loop. A failure during the cooldown is repaired when it ends, not forgotten.
* A sensor that stays silent after a repair is left alone until it works again, and does not prevent the repair of the others. The steps act on your whole network, so a sensor that was already silent when another one was repaired counts as repaired too. The alert blueprint keeps telling you about it. A step that fails does not prevent the next one.
* **Exception:** if it went silent just after a repair (about half an hour) or a restart, SF Heartbeat cannot be sure that it is the same failure. It may try again, once a day at most. If the sensor is dead for good, change its battery or remove it from the list.
* A **grace period** ignores the short gap that follows a restart of Home Assistant or of Zigbee2MQTT.
* Do not add the **Stop** building block to your own actions: it would end the watch. A *condition* is fine.
* Nothing is sent or restarted unless *you* put it in an action block.

## Troubleshooting

* **"Custom element doesn't exist: sf-heartbeat-card"** (red error card): the browser has not loaded the file. Check **Settings → Dashboards → ⋮ → Resources**: there must be an entry ending in `sf-heartbeat.js`, type *JavaScript module* (in YAML mode, add it yourself, see [Installation](#installation)). Then hard-refresh the page (Ctrl+F5). Open the browser console: a line `SF-HEARTBEAT v…` means the file is loaded.
* **The old version still shows after an update**: that is the browser or app cache. Hard-refresh; in the mobile app use *Reset frontend cache* (see [Installation](#installation)).
* **A row says "entity not found"**: the id in `watch` does not exist (typo, renamed or removed device). Look up the exact id in **Settings → Tools → States** (*Developer tools* on older versions), or pick the sensor again in the card editor.
* **"Nothing to watch yet"**: every source is switched off. Pick sensors in the card editor, or switch on *Also list unavailable entities*.
* **The card says all is well but a sensor is dead**: add that sensor to `watch`. A sensor that keeps its last value is only caught when it is in the list.
* **A slow sensor is flagged all the time**: raise `max_silence` (globally or just for that sensor in YAML) above its slowest reporting interval. A sensor that keeps sending the same value is fine. But some battery sensors (doors, motion, leaks) send nothing for hours when nothing happens: give those a longer limit, 24 hours for example, or do not watch them.

## Uninstall

1. **Settings → Automations & Scenes**: delete the automations made from SF Heartbeat, then **Blueprints → SF Heartbeat → ⋮ → Delete** (two of them: alert and repair).
2. Remove the card from your dashboards.
3. **Settings → Marketplace → SF Heartbeat → ⋮ → Remove** (or the same in HACS), then reload the browser.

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
