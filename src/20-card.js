const HB_I18N = {
  en: { title: "Sensor heartbeat", ok: "All watched sensors reporting", silent: "silent", nominal: "{n} watched · all reporting", stale: "no report for {age}", unavailable: "unavailable", missing: "entity not found",
        batt: "Low batteries", more: "+{n} more", watching: "{n} watched" },
  fr: { title: "Pouls des capteurs", ok: "Tous les capteurs surveillés répondent", silent: "muet(s)", nominal: "{n} surveillés · tous répondent", stale: "aucun rapport depuis {age}", unavailable: "indisponible", missing: "entité introuvable",
        batt: "Piles faibles", more: "+{n} autres", watching: "{n} surveillés" },
  de: { title: "Sensor-Herzschlag", ok: "Alle Sensoren melden sich", silent: "stumm", nominal: "{n} überwacht · alle melden sich", stale: "kein Bericht seit {age}", unavailable: "nicht verfügbar", missing: "Entität nicht gefunden",
        batt: "Schwache Batterien", more: "+{n} weitere", watching: "{n} überwacht" },
  es: { title: "Pulso de sensores", ok: "Todos los sensores responden", silent: "mudo(s)", nominal: "{n} vigilados · todos responden", stale: "sin informe desde hace {age}", unavailable: "no disponible", missing: "entidad no encontrada",
        batt: "Pilas bajas", more: "+{n} más", watching: "{n} vigilados" },
  nl: {"title": "Hartslag van sensoren", "ok": "Alle sensoren melden zich", "silent": "stil", "nominal": "{n} bewaakt · alle melden zich", "stale": "geen melding sinds {age}", "unavailable": "niet beschikbaar", "missing": "entiteit niet gevonden", "batt": "Lage batterijen", "more": "+{n} meer", "watching": "{n} bewaakt"},
  it: {"title": "Battito dei sensori", "ok": "Tutti i sensori rispondono", "silent": "muto/i", "nominal": "{n} monitorati · tutti rispondono", "stale": "nessun rapporto da {age}", "unavailable": "non disponibile", "missing": "entità non trovata", "batt": "Batterie scariche", "more": "+{n} altri", "watching": "{n} monitorati"},
  pt: {"title": "Pulso dos sensores", "ok": "Todos os sensores respondem", "silent": "mudo(s)", "nominal": "{n} monitorizados · todos respondem", "stale": "sem relatório há {age}", "unavailable": "indisponível", "missing": "entidade não encontrada", "batt": "Pilhas fracas", "more": "+{n} mais", "watching": "{n} monitorizados"},
  pl: {"title": "Puls czujników", "ok": "Wszystkie czujniki odpowiadają", "silent": "milczy", "nominal": "{n} monitorowanych · wszystkie odpowiadają", "stale": "brak raportu od {age}", "unavailable": "niedostępny", "missing": "nie znaleziono encji", "batt": "Słabe baterie", "more": "+{n} więcej", "watching": "{n} monitorowanych"},
  ru: {"title": "Пульс датчиков", "ok": "Все датчики отвечают", "silent": "молчат", "nominal": "{n} под наблюдением · все отвечают", "stale": "нет данных уже {age}", "unavailable": "недоступен", "missing": "сущность не найдена", "batt": "Слабые батареи", "more": "ещё {n}", "watching": "{n} под наблюдением"},
  zh: {"title": "传感器心跳", "ok": "所有传感器均在上报", "silent": "静默", "nominal": "监控 {n} 个 · 全部正常上报", "stale": "已 {age} 无上报", "unavailable": "不可用", "missing": "未找到实体", "batt": "电量低的电池", "more": "另有 {n} 个", "watching": "监控 {n} 个"},
  ar: {"title": "نبض المستشعرات", "ok": "جميع المستشعرات تعمل", "silent": "صامت", "nominal": "{n} قيد المراقبة · الكل يرسل بياناته", "stale": "لا تقرير منذ {age}", "unavailable": "غير متوفر", "missing": "الكيان غير موجود", "batt": "بطاريات ضعيفة", "more": "+{n} أخرى", "watching": "{n} قيد المراقبة"},
};

// Texts added after 1.0.1 (welcome message, configuration error, visual editor). Merged into HB_I18N so there is one table per language;
// test/render.html checks every language has exactly the English keys and the same {placeholders}.
const HB_I18N_NEW = {
  en: { checking: "Checking the last reports…", ok_scan: "Nothing unavailable", scan_hint: "A sensor frozen on an old value is not detected here. To watch it, add it to “Sensors that must keep reporting” in the card editor.",
        welcome: "Nothing to watch yet", welcome_hint: "Open the card editor and pick the sensors that must keep reporting, or switch on “Also list unavailable entities”.",
        bad_watch: "The list of sensors to watch is not valid. Open the card editor and pick the sensors again.",
        ed_title: "Title (optional)", ed_watch: "Sensors that must keep reporting", ed_watch_help: "Time limits for a single sensor and the ignore list are set in YAML.",
        ed_max_silence: "Maximum silence (hours)", ed_scan: "Also list unavailable entities", ed_battery: "Low battery threshold (%, 0 = off)", ed_rows: "Maximum rows",
        ed_theme: "Theme", th_auto: "Automatic", th_dark: "Dark", th_light: "Light" },
  fr: { checking: "Vérification des dernières nouvelles des capteurs…", ok_scan: "Aucun appareil indisponible", scan_hint: "Un capteur bloqué sur une vieille valeur n’est pas détecté ici. Pour le surveiller, ajoutez-le à « Capteurs qui doivent continuer à répondre » dans l’éditeur de la carte.",
        welcome: "Rien à surveiller pour l’instant", welcome_hint: "Ouvrez l’éditeur de la carte et choisissez les capteurs qui doivent continuer à répondre, ou activez « Lister aussi les entités indisponibles ».",
        bad_watch: "La liste des capteurs à surveiller n’est pas valide. Ouvrez l’éditeur de la carte et choisissez-les à nouveau.",
        ed_title: "Titre (facultatif)", ed_watch: "Capteurs qui doivent continuer à répondre", ed_watch_help: "Les limites par capteur et la liste d’exclusion se règlent en YAML.",
        ed_max_silence: "Silence maximal (heures)", ed_scan: "Lister aussi les entités indisponibles", ed_battery: "Seuil de pile faible (%, 0 = désactivé)", ed_rows: "Nombre maximal de lignes",
        ed_theme: "Thème", th_auto: "Automatique", th_dark: "Sombre", th_light: "Clair" },
  de: { checking: "Letzte Meldungen werden geprüft…", ok_scan: "Nichts nicht verfügbar", scan_hint: "Ein Sensor, der auf seinem letzten Wert eingefroren ist, wird noch nicht geprüft: Fügen Sie ihn zu „Sensoren, die sich weiter melden müssen“ hinzu.",
        welcome: "Noch nichts zu überwachen", welcome_hint: "Öffnen Sie den Karten-Editor und wählen Sie die Sensoren, die sich weiter melden müssen, oder aktivieren Sie „Auch nicht verfügbare Entitäten auflisten“.",
        bad_watch: "Die Liste der überwachten Sensoren ist ungültig. Öffnen Sie den Karten-Editor und wählen Sie sie neu aus.",
        ed_title: "Titel (optional)", ed_watch: "Sensoren, die sich weiter melden müssen", ed_watch_help: "Zeitlimits pro Sensor und die Ignorierliste werden in YAML festgelegt.",
        ed_max_silence: "Maximale Stille (Stunden)", ed_scan: "Auch nicht verfügbare Entitäten auflisten", ed_battery: "Schwelle für schwache Batterie (%, 0 = aus)", ed_rows: "Maximale Zeilenzahl",
        ed_theme: "Design", th_auto: "Automatisch", th_dark: "Dunkel", th_light: "Hell" },
  es: { checking: "Comprobando los últimos informes…", ok_scan: "Nada no disponible", scan_hint: "Un sensor congelado en su último valor aún no se comprueba: añádalo a «Sensores que deben seguir informando».",
        welcome: "Nada que vigilar todavía", welcome_hint: "Abra el editor de la tarjeta y elija los sensores que deben seguir informando, o active «Listar también las entidades no disponibles».",
        bad_watch: "La lista de sensores a vigilar no es válida. Abra el editor de la tarjeta y elíjalos de nuevo.",
        ed_title: "Título (opcional)", ed_watch: "Sensores que deben seguir informando", ed_watch_help: "Los límites por sensor y la lista de exclusión se definen en YAML.",
        ed_max_silence: "Silencio máximo (horas)", ed_scan: "Listar también las entidades no disponibles", ed_battery: "Umbral de pila baja (%, 0 = desactivado)", ed_rows: "Máximo de filas",
        ed_theme: "Tema", th_auto: "Automático", th_dark: "Oscuro", th_light: "Claro" },
  nl: { checking: "Laatste meldingen controleren…", ok_scan: "Niets niet-beschikbaar", scan_hint: "Een sensor die op zijn laatste waarde is blijven hangen, wordt nog niet gecontroleerd: voeg hem toe aan “Sensoren die moeten blijven melden”.",
        welcome: "Nog niets om te bewaken", welcome_hint: "Open de kaarteditor en kies de sensoren die moeten blijven melden, of schakel “Ook niet-beschikbare entiteiten tonen” in.",
        bad_watch: "De lijst met te bewaken sensoren is ongeldig. Open de kaarteditor en kies ze opnieuw.",
        ed_title: "Titel (optioneel)", ed_watch: "Sensoren die moeten blijven melden", ed_watch_help: "Limieten per sensor en de negeerlijst stel je in via YAML.",
        ed_max_silence: "Maximale stilte (uren)", ed_scan: "Ook niet-beschikbare entiteiten tonen", ed_battery: "Drempel lage batterij (%, 0 = uit)", ed_rows: "Maximaal aantal rijen",
        ed_theme: "Thema", th_auto: "Automatisch", th_dark: "Donker", th_light: "Licht" },
  it: { checking: "Verifica degli ultimi rapporti…", ok_scan: "Niente di non disponibile", scan_hint: "Un sensore bloccato sull’ultimo valore non è ancora controllato: aggiungilo a «Sensori che devono continuare a rispondere».",
        welcome: "Ancora niente da monitorare", welcome_hint: "Apri l’editor della scheda e scegli i sensori che devono continuare a rispondere, oppure attiva «Elenca anche le entità non disponibili».",
        bad_watch: "L’elenco dei sensori da monitorare non è valido. Apri l’editor della scheda e sceglili di nuovo.",
        ed_title: "Titolo (facoltativo)", ed_watch: "Sensori che devono continuare a rispondere", ed_watch_help: "I limiti per sensore e l’elenco di esclusione si impostano in YAML.",
        ed_max_silence: "Silenzio massimo (ore)", ed_scan: "Elenca anche le entità non disponibili", ed_battery: "Soglia batteria scarica (%, 0 = disattivata)", ed_rows: "Numero massimo di righe",
        ed_theme: "Tema", th_auto: "Automatico", th_dark: "Scuro", th_light: "Chiaro" },
  pt: { checking: "A verificar os últimos relatórios…", ok_scan: "Nada indisponível", scan_hint: "Um sensor parado no último valor ainda não é verificado: adicione-o a «Sensores que devem continuar a reportar».",
        welcome: "Ainda nada para monitorizar", welcome_hint: "Abra o editor do cartão e escolha os sensores que devem continuar a reportar, ou ative «Listar também as entidades indisponíveis».",
        bad_watch: "A lista de sensores a monitorizar não é válida. Abra o editor do cartão e escolha-os novamente.",
        ed_title: "Título (opcional)", ed_watch: "Sensores que devem continuar a reportar", ed_watch_help: "Os limites por sensor e a lista de exclusão definem-se em YAML.",
        ed_max_silence: "Silêncio máximo (horas)", ed_scan: "Listar também as entidades indisponíveis", ed_battery: "Limite de pilha fraca (%, 0 = desativado)", ed_rows: "Máximo de linhas",
        ed_theme: "Tema", th_auto: "Automático", th_dark: "Escuro", th_light: "Claro" },
  pl: { checking: "Sprawdzanie ostatnich raportów…", ok_scan: "Nic nie jest niedostępne", scan_hint: "Czujnik zatrzymany na ostatniej wartości nie jest jeszcze sprawdzany: dodaj go do „Czujniki, które muszą się nadal zgłaszać”.",
        welcome: "Na razie nic do monitorowania", welcome_hint: "Otwórz edytor karty i wybierz czujniki, które muszą się nadal zgłaszać, albo włącz „Pokaż także niedostępne encje”.",
        bad_watch: "Lista monitorowanych czujników jest nieprawidłowa. Otwórz edytor karty i wybierz je ponownie.",
        ed_title: "Tytuł (opcjonalnie)", ed_watch: "Czujniki, które muszą się nadal zgłaszać", ed_watch_help: "Limity dla poszczególnych czujników i listę wykluczeń ustawia się w YAML.",
        ed_max_silence: "Maksymalna cisza (godziny)", ed_scan: "Pokaż także niedostępne encje", ed_battery: "Próg słabej baterii (%, 0 = wyłączone)", ed_rows: "Maksymalna liczba wierszy",
        ed_theme: "Motyw", th_auto: "Automatyczny", th_dark: "Ciemny", th_light: "Jasny" },
  ru: { checking: "Проверка последних отчётов…", ok_scan: "Недоступных нет", scan_hint: "Датчик, застывший на последнем значении, пока не проверяется: добавьте его в «Датчики, которые должны продолжать отвечать».",
        welcome: "Пока нечего отслеживать", welcome_hint: "Откройте редактор карточки и выберите датчики, которые должны продолжать отвечать, или включите «Показывать также недоступные объекты».",
        bad_watch: "Список отслеживаемых датчиков недействителен. Откройте редактор карточки и выберите их заново.",
        ed_title: "Заголовок (необязательно)", ed_watch: "Датчики, которые должны продолжать отвечать", ed_watch_help: "Лимиты для отдельных датчиков и список исключений задаются в YAML.",
        ed_max_silence: "Максимальное молчание (часы)", ed_scan: "Показывать также недоступные объекты", ed_battery: "Порог низкого заряда (%, 0 = выкл.)", ed_rows: "Максимум строк",
        ed_theme: "Тема", th_auto: "Авто", th_dark: "Тёмная", th_light: "Светлая" },
  zh: { checking: "正在检查最近的上报…", ok_scan: "没有不可用的实体", scan_hint: "停留在最后数值的传感器尚未被检查：请将其添加到“必须持续上报的传感器”。",
        welcome: "暂无可监控的内容", welcome_hint: "请打开卡片编辑器，选择必须持续上报的传感器，或开启“同时列出不可用的实体”。",
        bad_watch: "要监控的传感器列表无效。请打开卡片编辑器重新选择。",
        ed_title: "标题（可选）", ed_watch: "必须持续上报的传感器", ed_watch_help: "单个传感器的时限和忽略列表需在 YAML 中设置。",
        ed_max_silence: "最长静默时间（小时）", ed_scan: "同时列出不可用的实体", ed_battery: "低电量阈值（%，0 = 关闭）", ed_rows: "最大行数",
        ed_theme: "主题", th_auto: "自动", th_dark: "深色", th_light: "浅色" },
  ar: { checking: "جارٍ التحقق من آخر التقارير…", ok_scan: "لا شيء غير متوفر", scan_hint: "المستشعر المتجمد على آخر قيمة لا يُفحص بعد: أضفه إلى «المستشعرات التي يجب أن تواصل الإبلاغ».",
        welcome: "لا شيء للمراقبة بعد", welcome_hint: "افتح محرر البطاقة واختر المستشعرات التي يجب أن تواصل الإبلاغ، أو فعّل «اعرض أيضًا الكيانات غير المتوفرة».",
        bad_watch: "قائمة المستشعرات المراقَبة غير صالحة. افتح محرر البطاقة واخترها من جديد.",
        ed_title: "العنوان (اختياري)", ed_watch: "المستشعرات التي يجب أن تواصل الإبلاغ", ed_watch_help: "تُضبط حدود كل مستشعر وقائمة الاستثناء في YAML.",
        ed_max_silence: "أقصى مدة صمت (ساعات)", ed_scan: "اعرض أيضًا الكيانات غير المتوفرة", ed_battery: "حد البطارية الضعيفة (%، 0 = معطّل)", ed_rows: "أقصى عدد للصفوف",
        ed_theme: "السمة", th_auto: "تلقائي", th_dark: "داكن", th_light: "فاتح" },
};
for (const l of Object.keys(HB_I18N_NEW)) Object.assign(HB_I18N[l], HB_I18N_NEW[l]);

// Visual editor (ha-form). Only the fields of the schema are ever written back, and only when the user changed them: opening the editor or
// editing the title never adds a default value to the YAML, and every other key (ignore, domains, language...) stays exactly as it was.
// `watch` entries can be {entity, max_silence}: the form shows the entity ids, the per-entity limits are kept (and edited in YAML).
const HB_ED_DEFAULTS = { max_silence: 2, scan_unavailable: true, battery_threshold: 20, max_rows: 8, theme: "auto" };
const hbWatchIds = (w) => (typeof w === "string" ? [w] : Array.isArray(w) ? w : []).map((x) => (typeof x === "string" ? x : x && x.entity)).filter((x) => typeof x === "string" && x);
class SFHeartbeatEditor extends HTMLElement {
  constructor() { super(); this._cfg = {}; this._hass = null; this._form = null; this._lastEmitted = null; this._schemaLang = null; }
  setConfig(c) {
    const cfg = c && typeof c === "object" ? { ...c } : {};
    // Home Assistant hands back the configuration we just emitted: the form already shows it, and resetting its data would put a default back
    // into a field the user has just emptied (so that a new value could not be typed).
    const echo = this._lastEmitted !== null && JSON.stringify(cfg) === this._lastEmitted;
    this._cfg = cfg; this._sync(!echo);
  }
  set hass(h) { this._hass = h; this._sync(false); }
  get hass() { return this._hass; }
  _lang() { const o = this._cfg && this._cfg.language; return typeof o === "string" && o ? o.slice(0, 2).toLowerCase() : sfLang(this._hass); }
  schema(t) {
    return [
      { name: "title", selector: { text: {} } },
      { name: "watch", selector: { entity: { multiple: true } } },
      { name: "max_silence", selector: { number: { min: 0.25, max: 72, step: 0.25, mode: "box", unit_of_measurement: "h" } } },
      { name: "scan_unavailable", selector: { boolean: {} } },
      { name: "battery_threshold", selector: { number: { min: 0, max: 100, step: 1, mode: "box", unit_of_measurement: "%" } } },
      { name: "max_rows", selector: { number: { min: 1, max: 50, step: 1, mode: "box" } } },
      { name: "theme", selector: { select: { mode: "dropdown", options: [{ value: "auto", label: t("th_auto") }, { value: "dark", label: t("th_dark") }, { value: "light", label: t("th_light") }] } } },
    ];
  }
  // What the form displays: the configured values, defaults only for the fields that are not configured (display only, never written back).
  data() { const c = this._cfg; return { ...HB_ED_DEFAULTS, ...c, title: c.title ?? "", watch: hbWatchIds(c.watch) }; }
  merge(v) {
    const out = { ...this._cfg };
    for (const f of this.schema(() => "")) {
      const x = v[f.name], was = f.name in this._cfg;
      if (f.name === "watch") {
        const shown = hbWatchIds(this._cfg.watch), now = Array.isArray(x) ? x.filter((i) => typeof i === "string" && i) : [];
        if (JSON.stringify(shown) === JSON.stringify(now)) continue;        // untouched: keep the YAML as written (string, objects with limits)
        const prev = Array.isArray(this._cfg.watch) ? this._cfg.watch : [];
        if (!now.length) delete out.watch; else out.watch = now.map((id) => prev.find((p) => p && typeof p === "object" && p.entity === id) || id);
        continue;
      }
      if (x === undefined || x === null || x === "" || (!was && x === HB_ED_DEFAULTS[f.name])) delete out[f.name]; else out[f.name] = x;
    }
    return out;
  }
  _sync(dataChanged) {
    sfLoadHaForm();
    if (!this._form) { this._form = document.createElement("ha-form"); this._form.addEventListener("value-changed", (ev) => this._changed(ev)); this.appendChild(this._form); dataChanged = true; }
    const f = this._form, L = this._lang(), t = (k) => sfT(HB_I18N, L, k);
    if (this._schemaLang !== L) {
      this._schemaLang = L;
      const keys = { title: "ed_title", watch: "ed_watch", max_silence: "ed_max_silence", scan_unavailable: "ed_scan", battery_threshold: "ed_battery", max_rows: "ed_rows", theme: "ed_theme" };
      f.computeLabel = (s) => (keys[s.name] ? t(keys[s.name]) : s.name);
      f.computeHelper = (s) => (s.name === "watch" ? t("ed_watch_help") : "");
      f.schema = this.schema(t);
    }
    f.hass = this._hass;
    if (dataChanged) f.data = this.data();
  }
  _changed(ev) {
    ev.stopPropagation();
    this._cfg = this.merge((ev.detail && ev.detail.value) || {});
    this._lastEmitted = JSON.stringify(this._cfg);
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._cfg }, bubbles: true, composed: true }));
  }
}
if (!customElements.get("sf-heartbeat-card-editor")) customElements.define("sf-heartbeat-card-editor", SFHeartbeatEditor);

class SFHeartbeatCard extends SFCard {
  static getConfigElement() { return document.createElement("sf-heartbeat-card-editor"); }
  // Card picker preview / first add: watch up to three temperature or humidity sensors of this very installation that reported within the
  // last hour (so the new card starts green, not with a false alarm). With none, `watch` stays empty and the card still lists unavailable entities (`scan_unavailable` is on by default). Only `watch` is written: the other options keep their defaults.
  static getStubConfig(hass) {
    const states = (hass && hass.states) || {}, now = Date.now();
    const watch = Object.keys(states).sort().filter((id) => {
      const st = states[id], dc = st && st.attributes && st.attributes.device_class;
      return id.startsWith("sensor.") && (dc === "temperature" || dc === "humidity") && st.state !== "unavailable" && st.state !== "unknown" && hbAgeSeconds(st, now) < 3600;
    }).slice(0, 3);
    return { watch };
  }
  normalize(c) {
    const hours = sfNum(c.max_silence, 2);
    // `watch: sensor.x` (a single id) is accepted; anything that is not a list of ids / {entity} objects is flagged and the card says so.
    let watch = c.watch, bad = false;
    if (watch == null) watch = []; else if (typeof watch === "string") watch = [watch]; else if (!Array.isArray(watch)) { watch = []; bad = true; }
    const okItem = (w) => (typeof w === "string" && w) || (w && typeof w === "object" && typeof w.entity === "string" && w.entity);
    if (watch.some((w) => !okItem(w))) { bad = true; watch = watch.filter(okItem); }
    const ignore = typeof c.ignore === "string" ? [c.ignore] : Array.isArray(c.ignore) ? c.ignore : [];
    return { ...c, watch, ignore, max_silence: hours > 0 ? hours : 2, _bad_watch: bad,
      scan_unavailable: c.scan_unavailable !== false, battery_threshold: sfNum(c.battery_threshold, 20), max_rows: Math.max(1, Math.round(sfNum(c.max_rows, 8))),
      domains: Array.isArray(c.domains) && c.domains.length ? c.domains : ["sensor", "binary_sensor", "switch", "light", "climate", "cover", "lock", "fan", "media_player", "number", "select", "humidifier", "water_heater", "vacuum"] };
  }
  // Nothing configured to look at: no list, "also list unavailable" off, battery check off. Shown as a welcome message, never as an empty "all good".
  _nothing() { const c = this._cfg; return !c.watch.length && !c.scan_unavailable && !(c.battery_threshold > 0); }
  get tick() { return 60000; }          // ages move with time even when no state changes
  _res() { const h = this._hass; return hbClassify(h ? h.states : {}, this._cfg, Date.now(), h, h && typeof h.callApi === "function" ? (this._seen = this._seen || new Map()) : null); }
  // Asks the server when the suspects last reported: one at a time, each at most once a minute (see hbClassify), nothing for the others.
  async _ask(ids) {
    if (this._asking || !ids.length) return; this._asking = true;
    let cut = false;   // a connection that is cut can leave a question without any answer: 15 s, then the browser's own date is used, for all of them
    for (const id of ids) {
      let t = NaN, timer; if (!cut) try { const s = await Promise.race([this._hass.callApi("GET", "states/" + id), new Promise((_, no) => { timer = setTimeout(() => { cut = true; no(); }, 15000); })]); t = Date.parse((s && s.last_reported) || ""); } catch (e) { /* no answer */ }
      clearTimeout(timer);
      const old = this._seen.get(id), n = Date.now();
      this._seen.set(id, Number.isFinite(t) ? { at: n, t, asked: n, fails: 0 } : { at: old ? old.at : n, t: old ? old.t : NaN, asked: n, fails: (old ? old.fails : 0) + 1 });
    }
    this._asking = false; this._sig = this.signature(); this._draw();
  }
  // Signature: ids + reasons + coarse state of what matters; ages are refreshed by the 60 s timer, so a stream of state changes elsewhere never re-renders.
  signature() { const r = this._res(); this._ask(r.ask); return r.pending.length + "/" + r.silent.map((s) => s.id + ":" + s.reason + ":" + s.name).join("|") + "#" + r.low.map((l) => l.id + ":" + l.pct).join("|") + this._theme(); }
  title() { return this._cfg.title || sfT(HB_I18N, this._lang(), "title"); }
  tag() { if (this._cfg._bad_watch || this._nothing()) return null; const r = this._res(), L = this._lang(); if (!r.silent.length && r.pending.length) return null; return r.silent.length ? { cls: "bad", text: r.silent.length + " " + sfT(HB_I18N, L, "silent") } : { cls: "ok", text: "OK" }; }
  get css() { return `
    .pulse { display:block; width:100%; height:46px; margin:-4px 0 10px; } .pulse path { fill:none; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
    .pulse.ok path { stroke:var(--sf-green); filter:drop-shadow(0 0 4px rgb(var(--sf-green-rgb) / .7)); stroke-dasharray:240; animation:beat 2.6s linear infinite; }
    :host([motion="off"]) .pulse path { stroke-dasharray:none; } @media (prefers-reduced-motion: reduce) { .pulse.ok path { stroke-dasharray:none; } } :host([look="calm"]) .pulse path { filter:none; }
    .pulse.bad path { stroke:var(--sf-red); filter:drop-shadow(0 0 4px rgb(var(--sf-red-rgb) / .7)); }
    @keyframes beat { from { stroke-dashoffset:240; } to { stroke-dashoffset:-240; } }
    .row { display:flex; flex-wrap:wrap; align-items:center; gap:10px; padding:7px 4px; border-top:1px solid rgb(var(--sf-cyan-rgb) / .12); }
    .row:first-of-type { border-top:0; } .row:hover { background:rgb(var(--sf-cyan-rgb) / .06); }
    .dot { width:8px; height:8px; border-radius:50%; flex:none; background:var(--sf-red); box-shadow:0 0 6px var(--sf-red); }
    .dot.unavailable { background:var(--sf-amber); box-shadow:0 0 6px var(--sf-amber); } .dot.batt { background:var(--sf-amber); box-shadow:0 0 6px var(--sf-amber); }
    .nm { flex:1 1 9em; min-width:0; overflow-wrap:anywhere; color:var(--sf-strong); }   /* a long name goes to the next line: a sensor that cannot be named is of no use */
    .why { color:var(--sf-dim); font-size:12px; text-align:end; flex:0 1 auto; margin-inline-start:18px; overflow-wrap:anywhere; }
    .sub { margin:12px 0 4px; font-family:Orbitron, ui-sans-serif, sans-serif; font-size:12px; letter-spacing:.2em; text-transform:uppercase; color:var(--sf-amber); }
    .more { padding:6px 4px; color:var(--sf-dim); font-size:12px; }
    .empty small { font-size:12px; line-height:1.5; letter-spacing:normal; } .empty strong { color:var(--sf-strong); }
    .row { min-height:44px; }`; }
  body() {
    const r = this._res(), L = this._lang(), t = (k, v) => sfT(HB_I18N, L, k, v), max = this._cfg.max_rows;
    if (this._cfg._bad_watch) return `<div class="empty" role="alert">${sfEsc(t("bad_watch"))}</div>`;
    if (this._nothing()) return `<div class="empty"><strong>${sfEsc(t("welcome"))}</strong><br><small>${sfEsc(t("welcome_hint"))}</small></div>`;
    const ECG = "M0 24 H70 L82 24 L90 8 L100 40 L108 24 H150 L160 24 L168 14 L176 34 L184 24 H240";
    this._ask(r.ask);
    let h = `<svg class="pulse ${r.silent.length ? "bad" : "ok"}" viewBox="0 0 240 48" preserveAspectRatio="none" aria-hidden="true"><path d="${ECG}"/></svg>`;
    if (!r.silent.length && r.pending.length) h += `<div class="empty" role="status">${sfEsc(t("checking"))}</div>`;
    // without a list to watch, silence is not checked at all: saying "all sensors reporting" would be false
    else if (!r.silent.length && !r.low.length) return h + (r.watched ? `<div class="empty">${sfEsc(t("ok"))}<br><small>${sfEsc(t("nominal", { n: r.watched }))}</small></div>` : `<div class="empty">${sfEsc(t("ok_scan"))}<br><small>${sfEsc(t("scan_hint"))}</small></div>`);
    const row = (cls, id, name, why) => `<div class="row" data-act="info" data-id="${sfEsc(id)}" role="button" tabindex="0" aria-label="${sfEsc(name + ", " + why)}"><span class="dot ${cls}" aria-hidden="true"></span><span class="nm">${sfEsc(name)}</span><span class="why">${sfEsc(why)}</span></div>`;
    for (const s of r.silent.slice(0, max)) h += row(s.reason, s.id, s.name, s.reason === "stale" ? t("stale", { age: sfAge(s.age, L) }) : s.reason === "missing" ? t("missing") : t("unavailable") + (Number.isFinite(s.age) ? " · " + sfAge(s.age, L) : ""));
    if (r.silent.length > max) h += `<div class="more">${sfEsc(t("more", { n: r.silent.length - max }))}</div>`;
    if (r.low.length) { h += `<div class="sub">${sfEsc(t("batt"))}</div>`; for (const b of r.low.slice(0, max)) h += row("batt", b.id, b.name, Math.round(b.pct) + " %"); }
    return h;
  }
  onAct(el) { if (el.dataset.act === "info") sfMoreInfo(this, el.dataset.id); }
}
sfRegister("sf-heartbeat-card", SFHeartbeatCard, "SF Heartbeat", { en: "Lists the sensors that stopped reporting, and the low batteries.", fr: "Liste les capteurs qui ne répondent plus, et les piles faibles.", de: "Zeigt Sensoren, die sich nicht mehr melden, und schwache Batterien.", es: "Muestra los sensores que ya no responden y las pilas bajas.", nl: "Toont sensoren die zich niet meer melden, en zwakke batterijen.", it: "Elenca i sensori che non rispondono più e le batterie scariche.", pt: "Mostra os sensores que deixaram de reportar e as pilhas fracas.", pl: "Pokazuje czujniki, które przestały się zgłaszać, i słabe baterie.", ru: "Показывает датчики, которые перестали отвечать, и разряженные батареи.", zh: "列出停止上报的传感器和低电量电池。", ar: "يعرض المستشعرات التي توقفت عن الإبلاغ والبطاريات الضعيفة." });
window.__sfHeartbeat = { classify: hbClassify, i18n: HB_I18N };   // exposed for the test page only
