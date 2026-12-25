/* Светлый вариант. Блюда, цены и контакты лежат в menu.js, контуры логотипа в logo.js */
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
const money = v => String(v).replace(/\B(?=(\d{3})+$)/g, "\u00a0") + (MENU.currency ? "\u00a0" + MENU.currency : "");
const tidy = v => v.replace(/ (с|и) /g, " $1\u00a0");   // «с» и «и» не остаются в конце строки
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!calm) document.documentElement.classList.add("anim");

const main = $("main"), top_ = $(".top"), tabs = $(".tabs");
const dishSheet = $("#dish"), cartSheet = $("#cart"), sheets = [dishSheet, cartSheet];

/* Контакты нужны и корзине, и футеру */
const c = MENU.contacts, digits = v => v.replace(/\D/g, "");
const wa = c.whatsapp.trim().toLowerCase() === "нет" ? "" : c.whatsapp.trim() || c.phone;   // пусто = номер телефона

/* Корзина: название блюда -> количество. Хранится только на телефоне гостя, до закрытия вкладки */
const ordering = Boolean(MENU.order && wa), LIMIT = 99;
const menuItems = MENU.sections.flatMap(s => s.items);
const dishes = new Map(menuItems.flatMap(i => i.units || [i]).map(i => [i.ru, i]));   // units, виды блюда, собирает lang.js: каждый вид в корзине отдельной строкой
const cart = new Map(), watchers = [];
try {
  for (const [name, n] of JSON.parse(sessionStorage.getItem("cart") || "[]"))
    if (dishes.has(name) && Number.isInteger(n) && n > 0) cart.set(name, Math.min(n, LIMIT));
} catch { /* хранилище недоступно: корзина живёт до перезагрузки */ }
const qty = item => cart.get(item.ru) || 0;
function setQty(item, n) {
  n = Math.max(0, Math.min(LIMIT, n));
  if (n) cart.set(item.ru, n); else cart.delete(item.ru);
  try { sessionStorage.setItem("cart", JSON.stringify([...cart])); } catch { /* см. выше */ }
  for (const f of watchers) f();
}
const SIGN = { "+": "M12 6v12M6 12h12", "−": "M6 12h12" };
function button(cls, label, text, onclick) {
  const b = el("button", cls, SIGN[text] ? null : text);
  if (SIGN[text]) b.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="${SIGN[text]}"/></svg>`;
  b.type = "button";
  if (label) b.setAttribute("aria-label", label);
  b.onclick = onclick;
  return b;
}
/* Количество прямо в меню: «+» всегда на одном месте, «−» и число появляются слева от него */
function counter(item) {
  const box = el("div", "qty"), num = el("span", "num");
  const minus = button("minus", say("less", item.name), "−", () => { setQty(item, qty(item) - 1); if (!qty(item)) plus.focus({ preventScroll: true }); });
  const plus = button("plus", null, "+", () => setQty(item, qty(item) + 1));
  num.setAttribute("aria-hidden", "true");
  box.append(minus, num, plus);
  return [box, () => {
    const n = qty(item);
    num.textContent = n;
    minus.hidden = num.hidden = !n;
    box.classList.toggle("has", n > 0);
    plus.setAttribute("aria-label", say("add", item.name) + (n ? say("already", n) : ""));
  }];
}
/* У блюда с видами «+» открывает выбор, а рядом стоит общее число порций */
function chooser(item) {
  const box = el("div", "qty choose"), num = el("span", "num"), plus = button("plus", null, "+", () => openDish(item));
  plus.setAttribute("aria-haspopup", "dialog");
  num.setAttribute("aria-hidden", "true");
  box.append(num, plus);
  return [box, () => {
    const n = item.units.reduce((sum, u) => sum + qty(u), 0);
    num.textContent = n;
    num.hidden = !n;
    box.classList.toggle("has", n > 0);
    plus.setAttribute("aria-label", say("choose", item.name) + (n ? say("inCart", n) : ""));
  }];
}
function control(item) {
  const [box, show] = item.units ? chooser(item) : counter(item);
  watchers.push(show);
  show();
  return box;
}
function stepper(item) {
  const box = el("div", "stepper"), num = el("span", "num");
  num.setAttribute("aria-live", "polite");
  box.append(button("", say("less", item.name), "−", () => setQty(item, qty(item) - 1)), num,
    button("", say("more", item.name), "+", () => setQty(item, qty(item) + 1)));
  return [box, () => { num.textContent = qty(item); }];
}

/* Окна. Кнопка «назад» на телефоне закрывает окно, а не уводит из меню. */
let after = null;
function openSheet(d) {
  history.pushState({ sheet: true }, "");
  d.showModal();
  d.scrollTop = 0;
}
function closeSheet(then) {
  after = then || null;
  if (history.state && history.state.sheet) history.back();
  else finishClose();
}
function finishClose() {
  for (const d of sheets) if (d.open) d.close();
  if (after) { const f = after; after = null; setTimeout(f, 30); }
}
addEventListener("popstate", finishClose);
for (const d of sheets) {
  $(".close", d).onclick = () => closeSheet();
  d.addEventListener("cancel", e => { e.preventDefault(); closeSheet(); });
  d.addEventListener("click", e => { if (e.target === d) closeSheet(); });
}

function openDish(item) {
  const img = $(".stage img", dishSheet);
  dishSheet.classList.toggle("plain", !item.photo);
  if (item.photo) { img.src = `img/${item.photo}@l.webp`; img.alt = item.name; }
  $("h2", dishSheet).textContent = tidy(item.name);
  $(".price", dishSheet).textContent = money(item.price);
  $(".note", dishSheet).textContent = [item.weight, !(ordering && item.kinds) && item.note].filter(Boolean).join(" · ");
  $(".about", dishSheet).textContent = item.about || "";
  showDishOrder(item);
  openSheet(dishSheet);
}
/* Низ экрана блюда: сначала «Добавить», потом количество и переход в корзину. Если есть виды, счётчик у каждого свой */
let syncDish = null;
function showDishOrder(item) {
  if (!ordering) return;
  const box = $(".order", dishSheet), go = button("pill", null, say("openCart"), () => closeSheet(openCart));
  if (item.units) {
    const list = el("ul", "kinds"), shows = [];
    item.units.forEach((unit, i) => {
      const li = el("li"), [count, show] = counter(unit);
      li.append(el("span", "name", item.kinds[i].replace(/^./, ch => ch.toLocaleUpperCase(LANG))), count);
      list.append(li);
      shows.push(show);
    });
    box.replaceChildren(list, go);
    syncDish = () => {
      for (const f of shows) f();
      go.disabled = !item.units.some(qty);
      go.textContent = say(go.disabled ? "chooseShort" : "openCart");
    };
  } else {
    const [step, sync] = stepper(item);
    const first = button("pill", null, say("addShort"), () => { setQty(item, 1); step.lastChild.focus({ preventScroll: true }); });
    box.replaceChildren(first, step, go);
    syncDish = () => { const n = qty(item); first.hidden = n > 0; step.hidden = go.hidden = !n; sync(); };
  }
  box.hidden = false;
  syncDish();
}
watchers.push(() => syncDish && syncDish());

/* Логотип линиями. Со временем start он рисуется контуром, потом заливается; без него просто показан */
const NS = "http://www.w3.org/2000/svg";
function logo(part, start, px, time = 1.1) {   // px - примерная ширина на экране, для толщины линии
  const { box, paths } = LOGO[part], s = document.createElementNS(NS, "svg");
  s.setAttribute("viewBox", box);
  s.setAttribute("aria-hidden", "true");
  if (start == null || calm) {
    s.innerHTML = `<path fill="var(--wine)" fill-rule="evenodd" d="${paths.join("")}"/>`;
    return s;
  }
  /* Контуры букв лежат отдельно, чтобы рисовались одновременно, а заливка одна: иначе закрасятся просветы */
  s.innerHTML = paths.map((d, i) => `<path class="stroke" pathLength="1" stroke-width="${(box.split(" ")[2] / px * 1.1).toFixed(1)}" d="${d}" style="animation-delay:${(start + i / paths.length * .45).toFixed(2)}s;animation-duration:${time}s"/>`).join("")
    + `<path class="ink" fill-rule="evenodd" d="${paths.join("")}" style="animation-delay:${start + time + .1}s"/>`;
  s.classList.add("draw");
  return s;
}
/* Тюльпан первого экрана: правая половина и её отражение */
const LALE = [
  "M0 30C20 74 26 128 0 184", "M0 184C46 186 80 154 72 98C68 68 54 44 40 14C38 50 30 74 17 92", "M0 172C34 170 62 146 59 104C57 84 52 66 46 50",
  "M5 186C5 300 5 440 5 560", "M5 402C66 394 146 354 172 282C186 240 180 202 158 172C160 212 128 240 92 270C46 306 14 346 5 392",
  "M9 396C70 356 146 296 160 196", "M60 372C76 340 104 306 134 280", "M96 350C108 322 128 296 150 270",
  "M5 456C66 458 158 446 208 398C246 360 246 306 214 294C188 285 172 312 190 326C202 335 214 322 206 314",
  "M150 432C176 440 212 434 238 408C216 404 184 408 162 426",
  "M5 556C40 552 90 540 122 512C92 500 40 506 5 540", "M5 520C22 486 40 470 66 462C64 486 40 508 5 530", "M118 330C152 322 192 296 200 250", "M200 250C222 246 232 226 224 200C218 206 212 210 206 211C206 194 200 178 190 164C182 180 178 196 180 212C174 211 168 208 162 203C160 230 174 250 200 250",
  "M206 211C208 228 206 240 200 250M180 212C182 230 190 242 200 250",
];

/* Первый экран. Заставка с логотипом один раз за посещение, дальше меню открывается сразу */
let seen = calm || Boolean(location.hash);
try { seen = seen || sessionStorage.getItem("seen") === "1"; sessionStorage.setItem("seen", "1"); } catch { /* без хранилища заставка просто повторится */ }
const late = seen ? 0 : 1.75;
document.documentElement.style.setProperty("--late", late + "s");
if (!seen) {
  const intro = el("div", "intro"), done = () => intro.remove();
  intro.setAttribute("aria-hidden", "true");
  intro.append(logo("tugra", 0, 190, .85));
  intro.onclick = done;
  document.body.append(intro);
  setTimeout(done, 2200);
}
$(".lale").innerHTML = [1, -1].map(k => `<g transform="scale(${k} 1)">${LALE.map(d => `<path pathLength="1" d="${d}"/>`).join("")}</g>`).join("");
$(".top-logo").append(logo("slovo"));
$(".word").setAttribute("aria-label", say("logo"));
$(".word").append(logo("slovo", late, 360));
$(".tugra").append(logo("tugra", late + .6, 115));
$(".end-logo").append(logo("slovo"), LANG === "ru" ? logo("podpis") : el("p", "", say("kitchen")));
$(".how").textContent = ordering ? say("how") : say("howPlain");

/* Меню: лента фото на узоре и список */
const eye = "IntersectionObserver" in window && !calm ? new IntersectionObserver(list => {
  for (const e of list) if (e.isIntersecting) { e.target.classList.replace("wait", "seen"); eye.unobserve(e.target); }
}, { rootMargin: "0px 0px -8% 0px" }) : null;
MENU.sections.forEach((s, n) => {
  const sec = el("section");
  sec.id = s.id;
  const shown = s.items.filter(i => i.photo);
  if (shown.length) {
    const strip = el("div", "strip" + (shown.length === 1 ? " solo" : ""));
    for (const item of shown) {
      const b = button("", say("seeBig", item.name), null, () => openDish(item)), img = el("img");
      img.loading = n ? "lazy" : "eager";
      img.decoding = "async";
      img.alt = "";
      img.width = img.height = 214;
      img.sizes = shown.length === 1 ? "(min-width: 1024px) 400px, (min-width: 500px) 330px, 68vw" : "(min-width: 1024px) 330px, (min-width: 550px) 214px, 39vw";
      img.srcset = `img/${item.photo}.webp 560w, img/${item.photo}@l.webp 1100w`;
      img.src = `img/${item.photo}.webp`;
      b.append(img);
      /* Подпись под фото видна только на компьютере; имя и цена уже есть в списке и в названии кнопки */
      const cap = el("span", "cap");
      cap.setAttribute("aria-hidden", "true");
      cap.append(el("span", "", tidy(item.name)), el("span", "", money(item.price)));
      b.append(cap);
      strip.append(b);
    }
    sec.append(strip);
  }
  const body = el("div", "body" + (eye ? " wait" : ""));
  body.append(el("h2", "", tidy(s.title)));
  let list;
  for (const item of s.items) {
    if (!list || item.group) {
      if (item.group) body.append(el("h3", "", item.group));
      list = el("ul", "rows");
      body.append(list);
    }
    const li = el("li"), opens = item.photo || item.about || item.note || item.units;
    const name = opens ? button("name", null, tidy(item.name), () => openDish(item)) : el("span", "name", tidy(item.name));
    li.append(name, el("span", "price", money(item.price)));
    if (ordering) li.append(control(item));
    /* В списке две строки описания, полностью оно в окне блюда. Имя уже открывает окно, поэтому строка скрыта от чтения дважды */
    const about = [item.weight, item.note, item.about].filter(Boolean).join(". ").replace(/\.\. /g, ". ");
    if (about.length > 60) { const more = button("about", null, about, () => openDish(item)); more.tabIndex = -1; li.append(more); }
    else if (about) li.append(el("p", "about", about));
    list.append(li);
  }
  sec.append(body);
  main.append(sec);
  if (eye) eye.observe(body);
  const a = el("a", "", s.nav || s.title);
  a.href = "#" + s.id;
  a.dataset.id = s.id;
  tabs.append(a);
});

/* Значки и контакты. Ссылки строятся только из menu.js */
const icons = {
  phone: '<path d="M6.5 3.5h3l1.6 4.3-2 1.5a12.5 12.5 0 0 0 5.6 5.6l1.5-2 4.3 1.6v3a2 2 0 0 1-2.2 2C11 18.9 5.1 13 4.5 5.7a2 2 0 0 1 2-2.2z"/>',
  whatsapp: '<path class="solid" transform="translate(2 2) scale(1.25)" d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>',   // Bootstrap Icons, лицензия MIT: icons-LICENSE.txt
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M16.9 7.1h.01"/>',
  address: '<path d="M12 21.2s7-6.3 7-11.5a7 7 0 1 0-14 0c0 5.2 7 11.5 7 11.5z"/><circle cx="12" cy="9.7" r="2.6"/>',
};
const insta = c.instagram.trim().replace(/^@/, ""), instaUrl = "https://www.instagram.com/" + encodeURIComponent(insta) + "/";
const svg = key => `<svg class="icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">${icons[key]}</svg>`;
const outside = a => { a.target = "_blank"; a.rel = "noopener"; };
function pill(cls, label, href, key) {
  const a = el("a", "pill " + cls);
  a.href = href;
  if (key) a.innerHTML = svg(key);
  a.append(el("span", "", label));
  if (/^https:/.test(href)) outside(a);
  return a;
}
function contact(label, value, href) {
  if (!value && !MENU.draft) return null;
  const li = el("li"), v = el(value && href ? "a" : "span", "value", value || say("later"));
  if (value && href) { v.href = href; if (/^https:/.test(href)) outside(v); }
  li.append(el("span", "label", label), v);
  $(".contacts").append(li);
  return li;
}
contact(say("address"), c.address);
const same = digits(wa) === digits(c.phone);
const phone = contact(same && wa ? say("phoneBoth") : say("phone"), c.phone);
if (wa && !same) contact("WhatsApp", wa);
if (phone && (c.phone || wa)) {
  const acts = el("div", "acts");
  if (c.phone) acts.append(pill("", say("call"), "tel:+" + digits(c.phone), "phone"));
  if (wa) acts.append(pill("line", "WhatsApp", "https://wa.me/" + digits(wa), "whatsapp"));
  phone.append(acts);
}
contact("Instagram", insta && "@" + insta, insta && instaUrl);
/* Карта. Пока её не нажали, палец листает страницу, а не карту */
if (/^https:\/\/yandex\.ru\/map-widget\//.test(c.mapWidget)) {
  const box = $(".map"), view = el("div", "map-view"), frame = el("iframe"), wake = el("button", "map-wake");
  frame.loading = "lazy";
  frame.title = say("mapTitle");
  frame.allowFullscreen = true;
  frame.tabIndex = -1;
  frame.src = c.mapWidget;
  wake.type = "button";
  wake.append(el("span", "", say("mapMove")));
  const live = on => { view.classList.toggle("live", on); frame.tabIndex = on ? 0 : -1; };
  wake.onclick = () => live(true);
  document.addEventListener("pointerdown", e => { if (!view.contains(e.target)) live(false); });
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) live(false); }).observe(view);
  view.append(el("p", "", say("mapWait")), frame, wake);
  box.append(view);
  if (/^https:\/\//.test(c.map)) {
    const full = el("a", "pill line", say("mapOpen"));
    full.href = c.map;
    outside(full);
    box.append(full);
  }
  box.hidden = false;
}
$(".draft").textContent = MENU.draft ? say("draft") : "";

/* Крупные планы: кадр сменяется раз в 5 секунд, пока блок виден и показ не остановлен */
const FILM = [["kofte", "Кефте"], ["kebap", "Кебап"], ["lahmacun", "Лахмаджун"], ["pide", "Пиде ассорти"], ["salat", "Салат"], ["baklava", "Баклава"]];
const film = $(".film"), shots = $(".shots"), run = $(".run");
if (insta) {
  $(".chip").href = instaUrl;
  $(".chip").textContent = "@" + insta;
  $(".insta").append(pill("", say("insta"), instaUrl));
} else $(".chip").remove();
FILM.forEach(([file, name], i) => {
  const img = el("img");
  img.alt = say("closeUpOf", word(name));
  img.dataset.src = `img/krupno-${file}.webp`;
  if (!i) img.src = img.dataset.src;
  shots.append(img);
});
let frame = -1;
function show(i) {
  frame = (i + FILM.length) % FILM.length;
  [...shots.children].forEach((img, k) => {
    if (k === frame || k === (frame + 1) % FILM.length) img.src = img.src || img.dataset.src;
    img.classList.toggle("on", k === frame);
    img.setAttribute("aria-hidden", String(k !== frame));
  });
  $(".caption").textContent = word(FILM[frame][1]);
  run.classList.remove("go-on");
  void run.offsetWidth;
  run.classList.add("go-on");
}
let stopped = calm;
const still = on => { film.classList.toggle("still", on); $(".pause").setAttribute("aria-label", say(stopped ? "play" : "pause")); };
run.addEventListener("animationend", () => show(frame + 1));
$(".pause").onclick = () => { if (calm) { show(frame + 1); return; } stopped = !stopped; still(stopped); };
show(0);
still(stopped);
if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => still(stopped || !e.isIntersecting)).observe(film);

/* Экран корзины. Заказ никуда не уходит сам: ссылка открывает WhatsApp с готовым текстом */
const lines = $(".lines", cartSheet), wish = $("textarea", cartSheet), send = $(".send", cartSheet), basket = $(".basket");
const chosen = () => [...cart].map(([name, n]) => ({ item: dishes.get(name), n }));
const total = () => chosen().reduce((sum, { item, n }) => sum + item.price * n, 0);
/* Текст заказа читает ресторан, поэтому он по-русски, а рядом название на языке гостя */
function orderText() {
  const note = wish.value.trim();
  return ["Здравствуйте! Хочу сделать заказ:", "",
    ...chosen().map(({ item, n }, i) => `${i + 1}. ${item.ru}${item.name === item.ru ? "" : ` / ${item.name}`}: ${n} шт.`),
    ...(note ? ["", `Комментарий: ${note}`] : [])].join("\n");
}
let syncLines = [];
function fillCart() {
  syncLines = chosen().map(({ item }) => {
    const li = el("li"), sum = el("span", "price"), [step, sync] = stepper(item);
    li.append(el("span", "name", tidy(item.name)), step, sum);
    lines.append(li);
    return () => { const n = qty(item); if (!n) li.remove(); else { sync(); sum.textContent = money(item.price * n); } };
  });
}
function openCart() {
  lines.replaceChildren();
  fillCart();
  syncCart();
  openSheet(cartSheet);
}
function syncCart() {
  for (const f of syncLines) f();
  const count = [...cart.values()].reduce((a, b) => a + b, 0), any = count > 0;
  cartSheet.classList.toggle("is-empty", !any);
  $(".checkout .price").textContent = money(total());
  if (any) send.href = `https://wa.me/${digits(wa)}?text=${encodeURIComponent(orderText())}`; else send.removeAttribute("href");
  const num = $(".count", basket);
  if (num.textContent !== String(count)) {
    num.textContent = count;
    basket.classList.remove("bump");
    void basket.offsetWidth;
    basket.classList.add("bump");
  }
  basket.setAttribute("aria-label", say("cartCount", count));
}
if (ordering) {
  send.innerHTML = svg("whatsapp");
  send.append(el("span", "", say("send")));
  /* Сайт не знает, отправил ли гость сообщение, поэтому после возвращения из WhatsApp спрашивает */
  const sent = $(".sent", cartSheet);
  let asked = false, away = false;
  const ask = on => { asked = on; sent.hidden = !on; };
  send.onclick = () => { asked = true; };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { away = asked; return; }
    if (!away || !cart.size) return;
    away = false;
    ask(true);
    $(".cart-body").scrollTop = 0;
  });
  const empty = () => { for (const { item } of chosen()) setQty(item, 0); wish.value = ""; try { sessionStorage.removeItem("wish"); } catch { /* см. выше */ } ask(false); };
  $(".yes", sent).onclick = () => { empty(); closeSheet(); };
  $(".no", sent).onclick = () => ask(false);
  /* Комментарий переживает обновление страницы и смену языка */
  try { wish.value = sessionStorage.getItem("wish") || ""; } catch { /* см. выше */ }
  wish.oninput = () => { try { sessionStorage.setItem("wish", wish.value); } catch { /* см. выше */ } syncCart(); };
  $(".clear", cartSheet).onclick = empty;
  basket.onclick = openCart;
  basket.hidden = false;
  watchers.push(syncCart);
  syncCart();
}

/* Клавиатура телефона. Пока она открыта, корзина занимает только видимую часть экрана, а поле комментария прокручивается в неё */
const view = window.visualViewport;
if (ordering && view) {
  const box = $(".cart-body");
  let width = view.width, full = view.height;
  const reveal = () => {
    const field = wish.getBoundingClientRect(), top = box.getBoundingClientRect().top + $("h2", cartSheet).offsetHeight, bottom = $(".checkout", cartSheet).getBoundingClientRect().top;
    if (field.top < top + 34 || field.bottom > bottom - 12) box.scrollTop += (field.top + field.bottom) / 2 - (top + bottom + 22) / 2;
  };
  const fit = () => {
    if (Math.abs(view.width - width) > 1 && view.scale < 1.05) { width = view.width; full = view.height; }   // телефон повернули
    const active = document.activeElement === wish;
    full = active ? Math.max(full, view.height) : view.height;   // высота экрана без клавиатуры
    const typing = cartSheet.open && active && view.scale < 1.05 && full - view.height > 120;
    cartSheet.classList.toggle("typing", typing);
    if (!typing) return;
    cartSheet.style.setProperty("--see", view.height + "px");
    cartSheet.style.setProperty("--from", view.offsetTop + "px");
    reveal();
  };
  view.addEventListener("resize", fit);
  view.addEventListener("scroll", fit);
  wish.addEventListener("focus", () => { for (const t of [80, 350, 700]) setTimeout(fit, t); });
  wish.addEventListener("blur", () => cartSheet.classList.remove("typing"));
  wish.addEventListener("input", fit);
  cartSheet.addEventListener("close", () => cartSheet.classList.remove("typing"));
}

/* Прокрутка: полоса сверху, логотип в шапке и текущий раздел */
const secs = [...document.querySelectorAll("section")], bar = $(".progress");
let current = "", queued = false;
function mark() {
  queued = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  top_.classList.toggle("on", $(".word").getBoundingClientRect().bottom < 70);
  let now = null;
  for (const s of secs) if (s.getBoundingClientRect().top <= 180) now = s;
  const id = now ? now.id : "";
  if (id === current) return;
  current = id;
  for (const a of tabs.children) {
    if (a.dataset.id === id) {
      a.setAttribute("aria-current", "true");
      tabs.scrollTo({ left: a.offsetLeft - 40, behavior: calm ? "auto" : "smooth" });
    } else a.removeAttribute("aria-current");
  }
}
/* К разделу переходим сразу, без долгой прокрутки через всё меню */
tabs.addEventListener("click", e => {
  const a = e.target.closest("a");
  if (!a) return;
  e.preventDefault();
  document.getElementById(a.dataset.id).scrollIntoView({ behavior: "instant" });
  mark();
});
addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
addEventListener("resize", mark);
if (location.hash.length > 1) { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) t.scrollIntoView({ behavior: "instant" }); }
mark();
