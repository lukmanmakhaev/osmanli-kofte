/* GOOGLE ТАБЛИЦА. Берёт названия, описания и цены из таблицы по ссылке MENU.sheet и только потом запускает сайт.
   Если таблица не открылась за WAIT, показывается последняя сохранённая в телефоне копия, а без неё меню из menu.js.
   Правила: нет строки или пустая цена - блюда нет в меню; строка без кода - новое блюдо без фото; порядок как в таблице. */
function menuFromSheet(sections, csv) {
  const rows = [[""]];
  let quoted = false;
  for (let i = 0; i < csv.length; i++) {
    const ch = csv[i], row = rows[rows.length - 1], end = row.length - 1;
    if (quoted) {
      if (ch !== '"') row[end] += ch;
      else if (csv[i + 1] === '"') { row[end] += '"'; i++; }
      else quoted = false;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") row.push("");
    else if (ch === "\n") rows.push([""]);
    else if (ch !== "\r") row[end] += ch;
  }
  const clean = v => (v || "").replace(/[\s\u00a0\u202f]+/g, " ").trim(), low = v => clean(v).toLowerCase().replace(/ё/g, "е");
  /* Столбцы ищутся по заголовкам, поэтому их можно двигать */
  const COLUMNS = { code: "код", section: "раздел", name: "название", price: "цена", weight: "вес", text: "описание", nameTr: "название tr", nameEn: "название en", textTr: "описание tr", textEn: "описание en" };
  const title = v => low(v).replace(/[,(].*$/, "").trim();
  const head = rows.slice(0, 5).findIndex(r => ["код", "название", "цена", "описание"].every(t => r.map(title).includes(t)));
  if (head < 0) return null;
  const at = {};
  for (const key in COLUMNS) at[key] = rows[head].map(title).indexOf(COLUMNS[key]);
  const price = v => {
    v = v.replace(/[\s\u00a0\u202f₽]|руб\.?|р\.?$/gi, "");
    if (/^\d{1,3}([.,]\d{3})+$/.test(v)) v = v.replace(/[.,]/g, "");   // 1,050 и 1.050 - это тысяча пятьдесят
    return /^\d{1,6}([.,]\d{1,2})?$/.test(v) ? Math.round(Number(v.replace(",", "."))) : 0;
  };
  const known = new Map(), names = new Set(), result = sections.map(s => ({ ...s, items: [] }));
  sections.forEach((s, n) => { let group; for (const i of s.items) { group = i.group || group; known.set(i.code, { item: i, group, n }); } });
  let last = null;
  for (const r of rows.slice(head + 1)) {
    const cell = key => at[key] < 0 ? "" : clean(r[at[key]]);
    const old = known.get(cell("code")), base = old ? old.item : {}, name = cell("name") || base.name;
    if (old) known.delete(cell("code"));   // второй раз тот же код - это новое блюдо из скопированной строки
    const wanted = low(cell("section")), found = result.findIndex(s => wanted && [s.title, s.nav].some(t => t && low(t) === wanted));
    const n = found >= 0 ? found : old ? old.n : last ? last.n : -1;
    if (!name || n < 0) continue;
    const group = old && old.n === n ? old.group : last && last.n === n ? last.group : undefined;
    last = { n, group };
    const cost = price(cell("price"));
    if (!cost || names.has(low(name))) continue;
    names.add(low(name));
    const field = base.kinds || base.about || !base.note ? "about" : "note";
    const item = { ...base, name, price: cost, group, weight: at.weight < 0 ? base.weight : cell("weight"), [field]: cell("text") };
    item.words = { name: { tr: cell("nameTr"), en: cell("nameEn") }, [field]: { tr: cell("textTr"), en: cell("textEn") } };
    result[n].items.push(item);
  }
  for (const s of result) {
    /* Подзаголовок ставится один раз, блюда с одним подзаголовком стоят рядом */
    const groups = new Set(["", ...s.items.map(i => i.group || "")]);   // сначала блюда без подзаголовка
    s.items = [...groups].flatMap(g => s.items.filter(i => (i.group || "") === g).map((i, k) => ({ ...i, group: k ? undefined : g || undefined })));
  }
  const full = result.filter(s => s.items.length);
  return full.length ? full : null;
}

(() => {
  const WAIT = 3000, AGAIN = 5 * 60000, KEY = "tablica";
  const version = (document.currentScript.src.match(/\?.*$/) || [""])[0], html = document.documentElement;
  const [, id] = (MENU.sheet || "").match(/\/spreadsheets\/d\/([\w-]+)/) || [], [, gid] = (MENU.sheet || "").match(/[?#&]gid=(\d+)/) || [];
  const url = id && `https://docs.google.com/spreadsheets/d/${id}/export?format=csv${gid ? "&gid=" + gid : ""}`;
  const origin = MENU.sections;
  let started = false, shown = "", checked = 0, waiting = false;

  function start(csv) {
    if (started) return;
    started = true;
    const sections = csv && menuFromSheet(origin, csv);
    if (sections) { MENU.sections = sections; shown = csv; }
    const files = ["lang.js", "logo.js", "app.js"].map(name => {
      const s = document.createElement("script");
      s.src = name + version;
      s.async = false;   // по порядку
      return s;
    });
    files[2].onload = files[2].onerror = () => html.classList.remove("zhdem");
    document.body.append(...files);
  }
  if (!url) { start(); return; }

  const saved = () => { try { const c = JSON.parse(localStorage.getItem(KEY)); return c && c.url === url ? c.csv : ""; } catch { return ""; } };
  async function load() {
    checked = Date.now();
    const r = await fetch(url, { cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer" });
    if (!r.ok) throw new Error("таблица не открылась: " + r.status);
    const csv = await r.text();
    if (!menuFromSheet(origin, csv)) throw new Error("в таблице нет нужных столбцов или ни одного блюда с ценой");
    try { localStorage.setItem(KEY, JSON.stringify({ url, csv })); } catch { /* хранилище недоступно: без копии */ }
    if (!started) start(csv); else if (csv !== shown && saved() === csv) renew();
  }
  /* Таблицу поменяли, пока страница открыта: обновляем её, но не под руками у гостя, а когда окна закрыты. Корзина остаётся */
  function renew() {
    if (waiting) return;
    waiting = true;
    const go = () => { if (document.querySelector("dialog[open]")) { setTimeout(go, 700); return; } location.reload(); };
    go();
  }
  const check = () => load().catch(e => { console.warn("Меню из сохранённой копии.", e.message); start(saved()); });

  let visit = false;
  try { visit = sessionStorage.getItem("seen") === "1"; } catch { /* как первый заход */ }
  if (visit && saved()) start(saved());            // обновление страницы и смена языка: сразу, а таблица проверяется следом
  else setTimeout(() => start(saved()), WAIT);
  check();
  document.addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() - checked > AGAIN) check(); });
})();
