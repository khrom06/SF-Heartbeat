// Pure logic (no DOM): decides which entities are silent. Everything the card shows comes from classify().
// "Silent" = the entity is unavailable/unknown/missing, or (for entities in `watch`) it has not reported for longer than max_silence.
// Sensors on a Zigbee network keep their last value when the radio dies, so "unavailable" alone never catches that failure.
const HB_SKIP_DOMAINS = new Set(["update", "button", "scene", "event", "conversation", "tts", "stt", "device_tracker", "person", "zone", "sun", "persistent_notification", "input_button", "automation", "script", "image", "camera", "notify", "todo", "calendar"]);

// Home Assistant does not send `last_reported` to the browser: `last_updated` only moves when the value or an attribute CHANGES, so a room at a
// steady 21 °C looks silent. A suspect is therefore checked with the server (GET /api/states/<id>, which has last_reported) before it is listed.
function hbAgeSeconds(st, now) {
  const t = Date.parse(st.last_updated || st.last_changed || "");
  return Number.isFinite(t) ? Math.max(0, (now - t) / 1000) : NaN;
}

function hbCompile(list) {
  const out = [];
  for (const p of list || []) { try { out.push(new RegExp(p, "i")); } catch (e) { /* ignore an invalid pattern rather than breaking the card */ } }
  return out;
}

// cfg: { watch: [id | {entity, max_silence}], max_silence (hours), scan_unavailable, ignore: [regex], battery_threshold, domains }
// `hass` (optional) only serves to read display names through sfName (hass.formatEntityName when available).
// `seen` (optional): id -> { at, t, asked, fails } = answered at, last reported at (ms, NaN when the server never said), last asked at, questions
// without an answer since. With it, a sensor that looks stale and has no answer yet goes to `pending`; `ask` lists the ones to ask (again).
function hbClassify(states, cfg, now = Date.now(), hass = null, seen = null) {
  const ignore = hbCompile(cfg.ignore), silent = [], low = [], pending = [], ask = [];
  const limitDefault = cfg.max_silence * 3600;
  const watched = new Map();
  for (const w of cfg.watch) { const id = typeof w === "string" ? w : w.entity; if (id) watched.set(id, typeof w === "object" && w.max_silence > 0 ? w.max_silence * 3600 : limitDefault); }
  let total = 0;
  for (const [id, lim] of watched) {
    if (ignore.some((r) => r.test(id))) continue;
    total++;
    const st = states[id];
    if (!st) { silent.push({ id, name: id, reason: "missing", age: NaN }); continue; }
    let age = hbAgeSeconds(st, now);
    if (seen && age > lim && st.state !== "unavailable" && st.state !== "unknown") {
      const s = seen.get(id); if (s && s.t > 0) age = Math.min(age, Math.max(0, (now - s.t) / 1000));
      if (!s) { pending.push(id); ask.push(id); continue; }
      if (age > lim && now - s.asked > (s.fails ? 60 : Math.min(600, Math.max(60, lim / 4))) * 1000) ask.push(id);
      if (age > lim && s.t > 0 && (s.at - s.t) / 1000 <= lim && s.fails < 3) continue;   // alive at the last answer, which is getting old: no alarm before the next one
    }
    if (st.state === "unavailable" || st.state === "unknown") silent.push({ id, name: sfName(st, id, hass), reason: "unavailable", age });
    else if (age > lim) silent.push({ id, name: sfName(st, id, hass), reason: "stale", age });
  }
  const total0 = total, domains = new Set(cfg.domains);
  for (const id of Object.keys(states)) {
    const st = states[id], dom = id.split(".")[0];
    if (cfg.scan_unavailable && !watched.has(id) && domains.has(dom) && !HB_SKIP_DOMAINS.has(dom) && !ignore.some((r) => r.test(id))) {
      total++;
      if (st.state === "unavailable") silent.push({ id, name: sfName(st, id, hass), reason: "unavailable", age: hbAgeSeconds(st, now) });
    }
    if (cfg.battery_threshold > 0 && dom === "sensor" && st.attributes && st.attributes.device_class === "battery" && !ignore.some((r) => r.test(id))) {
      const pct = sfNum(st.state);
      if (Number.isFinite(pct) && pct <= cfg.battery_threshold) low.push({ id, name: sfName(st, id, hass), pct });
    }
  }
  // Unavailable entities that are also stale are the same fault: oldest first so the longest-silent sensor leads.
  silent.sort((a, b) => (Number.isFinite(b.age) ? b.age : 1e12) - (Number.isFinite(a.age) ? a.age : 1e12));
  low.sort((a, b) => a.pct - b.pct);
  return { silent, low, total, watched: total0, pending, ask };
}
