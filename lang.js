/* ЯЗЫКИ. Русский текст лежит в menu.js, здесь переводы: русская строка, турецкая, английская.
   Меню всегда открывается на русском. Гость может сменить язык кнопками RU TR EN, выбор запоминается.
   Ссылка с ?lang=tr или ?lang=en сразу открывает нужный язык.
   Если изменить русскую строку в menu.js, поменяйте её и здесь, иначе она останется без перевода. */
const WORDS = [
  /* Разделы */
  ["Основное", "Ana Yemekler", "Mains"],
  ["Лахмаджун", "Lahmacun", "Lahmacun"],
  ["Пиде", "Pide", "Pide"],
  ["Супы", "Çorbalar", "Soups"],
  ["Салаты", "Salatalar", "Salads"],
  ["Гарниры и соусы", "Garnitürler ve Soslar", "Sides & Sauces"],
  ["Гарниры", "Garnitürler", "Sides"],
  ["Десерты", "Tatlılar", "Desserts"],
  ["Чай и кофе", "Çay ve Kahve", "Tea & Coffee"],
  ["Холодные напитки", "Soğuk İçecekler", "Cold Drinks"],
  ["Напитки", "İçecekler", "Drinks"],
  ["С нутом и фасолью", "Nohut ve Fasulye", "Chickpeas & Beans"],
  ["Кола и пепси", "Kola ve Pepsi", "Cola & Pepsi"],
  ["Холодный чай", "Soğuk Çay", "Iced Tea"],
  ["Другие напитки", "Diğer İçecekler", "Other Drinks"],

  /* Блюда */
  ["Кебап", "Kebap", "Kebab"],
  ["Кефте", "Köfte", "Köfte"],
  ["Кебап с рисом", "Pilavlı Kebap", "Kebab with Rice"],
  ["Кефте с рисом", "Pilavlı Köfte", "Köfte with Rice"],
  ["Дюрюм", "Dürüm", "Dürüm Wrap"],
  ["Томбик", "Tombik", "Tombik"],
  ["Бургер", "Burger", "Burger"],
  ["Кефте с фри", "Patatesli Köfte", "Köfte with Fries"],
  ["Кебап с фри", "Patatesli Kebap", "Kebab with Fries"],
  ["Стейк маленький", "Küçük Biftek", "Small Steak"],
  ["Стейк большой", "Büyük Biftek", "Large Steak"],
  ["Лахмаджун сырный", "Peynirli Lahmacun", "Lahmacun with Cheese"],
  ["Нут с салатом", "Salatalı Nohut", "Chickpeas with Salad"],
  ["Фасоль с салатом", "Salatalı Fasulye", "Beans with Salad"],
  ["Пиде османлы", "Osmanlı Pide", "Osmanlı Pide"],
  ["Пиде ассорти", "Karışık Pide", "Mixed Pide"],
  ["Пиде фарш", "Kıymalı Pide", "Minced Beef Pide"],
  ["Пиде сырный", "Peynirli Pide", "Cheese Pide"],
  ["Суп чечевица", "Mercimek Çorbası", "Lentil Soup"],
  ["Суп куриный", "Tavuk Çorbası", "Chicken Soup"],
  ["Суп фасоль", "Fasulye Çorbası", "Bean Soup"],
  ["Суп нут", "Nohut Çorbası", "Chickpea Soup"],
  ["Салат", "Salata", "Salad"],
  ["Фри", "Patates Kızartması", "French Fries"],
  ["По-деревенски", "Elma Dilim Patates", "Potato Wedges"],
  ["Рис", "Pilav", "Rice"],
  ["Лаваш", "Lavaş", "Lavash Bread"],
  ["Соусы", "Soslar", "Sauces"],
  ["Ирмик с мороженым", "Dondurmalı İrmik", "İrmik with Ice Cream"],
  ["Сютлач", "Sütlaç", "Sütlaç"],
  ["Баклава", "Baklava", "Baklava"],
  ["Баклава «Хавуч»", "Havuç Baklava", "Havuç Baklava"],
  ["Ирмик", "İrmik", "İrmik"],
  ["Мороженое", "Dondurma", "Ice Cream"],
  ["Мёд с орехами", "Kuruyemişli Bal", "Honey with Nuts"],
  ["Варенье", "Reçel", "Jam"],
  ["Кофе", "Kahve", "Coffee"],
  ["Стакан чая", "Bardak Çay", "Glass of Tea"],
  ["Чайник чёрный", "Demlik Siyah Çay", "Pot of Black Tea"],
  ["Фруктовые чаи", "Meyve Çayları", "Fruit Teas"],
  ["Кока-кола", "Coca-Cola", "Coca-Cola"],
  ["Кола, стекло", "Kola, cam şişe", "Cola, glass bottle"],
  ["Пепси", "Pepsi", "Pepsi"],
  ["Пепси, стекло", "Pepsi, cam şişe", "Pepsi, glass bottle"],
  ["Кола Стом", "Stom Kola", "Stom Cola"],
  ["Липтон 0,5", "Lipton 0,5", "Lipton 0.5"],
  ["Стом чай 0,5", "Stom Çay 0,5", "Stom Tea 0.5"],
  ["Вода", "Su", "Water"],
  ["Вода с лимоном", "Limonlu Su", "Lemon Water"],
  ["Минеральная вода", "Maden Suyu", "Mineral Water"],
  ["Стом 0,5 ПЭТ", "Stom 0,5 PET", "Stom 0.5 PET"],
  ["Чиасср", "Chiassr", "Chiassr"],                                      // ПРОВЕРИТЬ: так в прайсе
  /* Добавлены из таблицы «Цены блюд» */
  ["Лахмаджун острый", "Acılı Lahmacun", "Spicy Lahmacun"],
  ["Крылышки куриные", "Tavuk Kanat", "Chicken Wings"],
  ["Кокосовая паста", "Hindistan Cevizi Ezmesi", "Coconut Spread"],
  ["Арахисовая паста", "Fıstık Ezmesi", "Peanut Butter"],
  ["Пирог карамельный", "Karamelli Turta", "Caramel Pie"],
  ["Сан-Себастьян", "San Sebastian", "San Sebastian"],
  ["Малиновый тарт", "Frambuazlı Tart", "Raspberry Tart"],
  ["Чай зелёный", "Yeşil Çay", "Green Tea"],
  ["Чай «Дикая вишня»", "Yabani Vişne Çayı", "Wild Cherry Tea"],
  ["Чай «Граф Орлов»", "Kont Orlov Çayı", "Count Orlov Tea"],
  ["Чай с чабрецом", "Kekikli Çay", "Thyme Tea"],
  ["Чай «Улыбка гейши»", "Geyşa Gülüşü Çayı", "Geisha’s Smile Tea"],
  ["Чай «Чёрный принц»", "Kara Prens Çayı", "Black Prince Tea"],
  ["Чай «Лев»", "Aslan Çayı", "Lion Tea"],
  ["Чай «Брызги шампанского»", "Şampanya Damlaları Çayı", "Champagne Splash Tea"],

  /* Виды */
  ["Урфа", "Urfa", "Urfa"],
  ["Адана (острый)", "Adana (acılı)", "Adana (spicy)"],
  ["сырный", "Peynirli", "Cheese"],
  ["томатный", "Domatesli", "Tomato"],
  ["чесночный", "Sarımsaklı", "Garlic"],
  ["Соус сырный", "Peynirli Sos", "Cheese Sauce"],
  ["Соус томатный", "Domatesli Sos", "Tomato Sauce"],
  ["Соус чесночный", "Sarımsaklı Sos", "Garlic Sauce"],
  ["турецкий", "Türk kahvesi", "Turkish"],
  ["мененгич", "Menengiç", "Menengiç"],
  ["Кофе турецкий", "Türk Kahvesi", "Turkish Coffee"],
  ["Кофе мененгич", "Menengiç Kahvesi", "Menengiç Coffee"],
  ["инжир", "İncir", "Fig"],
  ["белая черешня", "Beyaz kiraz", "White cherry"],
  ["клубника", "Çilek", "Strawberry"],
  ["чёрный тутовник", "Karadut", "Black mulberry"],
  ["белый тутовник", "Beyaz dut", "White mulberry"],
  ["кокос", "Hindistan cevizi", "Coconut"],
  ["грецкий орех", "Ceviz", "Walnut"],
  ["персик", "Şeftali", "Peach"],

  /* Пояснения и состав */
  ["Урфа или Адана", "Urfa veya Adana", "Urfa or Adana"],
  ["Сырный, томатный или чесночный", "Peynirli, domatesli veya sarımsaklı", "Cheese, tomato or garlic"],
  ["Турецкий или мененгич", "Türk kahvesi veya menengiç", "Turkish or menengiç"],
  ["Порция 2 шт.", "Porsiyon 2 adet.", "2 pieces per portion."],
  ["120 г, с шоколадной стружкой или сиропом", "120 g, çikolata parçacıklı veya şuruplu", "120 g, with chocolate shavings or syrup"],
  ["Инжир, белая черешня, клубника, чёрный тутовник, белый тутовник, кокос, грецкий орех или персик", "İncir, beyaz kiraz, çilek, karadut, beyaz dut, hindistan cevizi, ceviz veya şeftali", "Fig, white cherry, strawberry, black mulberry, white mulberry, coconut, walnut or peach"],
  ["350 г. Сочный, нежный кусок мяса, идеально приготовленный до желаемой степени прожарки, с богатым вкусом и ароматной корочкой. Гарнир: фри или картошка по-деревенски.",
    "350 g. İstediğiniz derecede pişirilmiş, sulu ve yumuşak et; zengin lezzetli, dışı mis kokulu ve kızarmış. Garnitür: patates kızartması veya elma dilim patates.",
    "350 g. Juicy, tender meat cooked to your preferred doneness, with a rich taste and a fragrant crust. Side: French fries or potato wedges."],
  ["600 г. Сочный, нежный кусок мяса, идеально приготовленный до желаемой степени прожарки, с богатым вкусом и ароматной корочкой. Гарнир: фри или картошка по-деревенски.",
    "600 g. İstediğiniz derecede pişirilmiş, sulu ve yumuşak et; zengin lezzetli, dışı mis kokulu ve kızarmış. Garnitür: patates kızartması veya elma dilim patates.",
    "600 g. Juicy, tender meat cooked to your preferred doneness, with a rich taste and a fragrant crust. Side: French fries or potato wedges."],
  ["Рубленые кусочки говядины с добавлением курдюка и восточных пряностей, болгарский перец, зелень, салат из овощей.",
    "Kuyruk yağı ve doğu baharatlarıyla hazırlanmış kıyılmış dana eti, dolmalık biber, yeşillik, sebze salatası.",
    "Chopped beef with tail fat and oriental spices, bell pepper, herbs, vegetable salad."],
  ["Рубленые кусочки говядины с добавлением курдюка и восточных пряностей, болгарский перец, зелень, лук, помидор.",
    "Kuyruk yağı ve doğu baharatlarıyla hazırlanmış kıyılmış dana eti, dolmalık biber, yeşillik, soğan, domates.",
    "Chopped beef with tail fat and oriental spices, bell pepper, herbs, onion, tomato."],
  ["Говяжий фарш с добавлением восточных пряностей, салат из овощей.",
    "Doğu baharatlarıyla hazırlanmış dana kıyma, sebze salatası.",
    "Minced beef with oriental spices, vegetable salad."],
  ["Говяжий фарш с добавлением восточных пряностей, фри, лук, солёный огурец, помидор, сыр.",
    "Doğu baharatlarıyla hazırlanmış dana kıyma, patates kızartması, soğan, salatalık turşusu, domates, peynir.",
    "Minced beef with oriental spices, fries, onion, pickled cucumber, tomato, cheese."],
  ["Говяжий фарш с добавлением восточных пряностей, лук, солёный огурец, помидор, сыр.",
    "Doğu baharatlarıyla hazırlanmış dana kıyma, soğan, salatalık turşusu, domates, peynir.",
    "Minced beef with oriental spices, onion, pickled cucumber, tomato, cheese."],
  ["Говяжий фарш с добавлением восточных пряностей, помидоры, болгарский перец.",
    "Doğu baharatlarıyla hazırlanmış dana kıyma, domates, dolmalık biber.",
    "Minced beef with oriental spices, tomatoes, bell pepper."],
  ["Говяжий фарш с добавлением восточных пряностей, помидоры, болгарский перец, сыр.",
    "Doğu baharatlarıyla hazırlanmış dana kıyma, domates, dolmalık biber, peynir.",
    "Minced beef with oriental spices, tomatoes, bell pepper, cheese."],
  ["Рубленые кусочки мяса с добавлением восточных пряностей, помидоры, болгарский перец, сыр.",
    "Doğu baharatlarıyla hazırlanmış kuşbaşı et, domates, dolmalık biber, peynir.",
    "Chopped meat with oriental spices, tomatoes, bell pepper, cheese."],
  ["Пиде с большим количеством голландского сыра и моцареллы.",
    "Bol Hollanda peyniri ve mozzarellalı pide.",
    "Pide with plenty of Dutch cheese and mozzarella."],
  ["Лист салата, красный лук, огурец, помидор, морковь, красная капуста, нут, говядина, лимонный соус на оливковом масле.",
    "Marul, kırmızı soğan, salatalık, domates, havuç, kırmızı lahana, nohut, dana eti, zeytinyağlı limon sosu.",
    "Lettuce, red onion, cucumber, tomato, carrot, red cabbage, chickpeas, beef, lemon and olive oil dressing."],
  ["Лист салата, красный лук, огурец, помидор, морковь, красная капуста, фасоль, лимонный соус на оливковом масле.",
    "Marul, kırmızı soğan, salatalık, domates, havuç, kırmızı lahana, fasulye, zeytinyağlı limon sosu.",
    "Lettuce, red onion, cucumber, tomato, carrot, red cabbage, beans, lemon and olive oil dressing."],
  ["Лист салата, красный лук, огурец, помидор, морковь, красная капуста, лимонный соус на оливковом масле.",
    "Marul, kırmızı soğan, salatalık, domates, havuç, kırmızı lahana, zeytinyağlı limon sosu.",
    "Lettuce, red onion, cucumber, tomato, carrot, red cabbage, lemon and olive oil dressing."],

  /* Контакты */
  ["Умара Садаева 3, 1-й микрорайон, Грозный", "Umara Sadaeva 3, 1. Mikrorayon, Grozni", "3 Umara Sadaeva St, 1st Microdistrict, Grozny"],
];

/* Надписи сайта. {0} - место для названия или числа */
const SITE = {
  title: ["Osmanlı Köfte: меню", "Osmanlı Köfte: menü", "Osmanlı Köfte: menu"],
  logo: ["Osmanlı Köfte. Турецкая кухня", "Osmanlı Köfte. Türk mutfağı", "Osmanlı Köfte. Turkish cuisine"],
  kitchen: ["Турецкая кухня", "Türk Mutfağı", "Turkish Cuisine"],
  sections: ["Разделы меню", "Menü bölümleri", "Menu sections"],
  allSections: ["Все разделы", "Tüm bölümler", "All sections"],
  close: ["Закрыть", "Kapat", "Close"],
  toTop: ["Osmanlı Köfte, в начало", "Osmanlı Köfte, başa dön", "Osmanlı Köfte, back to top"],
  slogan: ["Турецкая кухня\nв Грозном", "Grozni’de\nTürk mutfağı", "Turkish cuisine\nin Grozny"],
  how: ["Соберите заказ прямо в меню: он откроется готовым сообщением в WhatsApp.", "Siparişinizi menüden seçin, WhatsApp’ta hazır mesaj olarak açılsın.", "Build your order right in the menu: it opens as a ready WhatsApp message."],
  howPlain: ["Все блюда и цены в одном меню.", "Tüm yemekler ve fiyatlar tek menüde.", "All dishes and prices in one menu."],
  openMenu: ["Открыть меню", "Menüyü aç", "Open menu"],
  find: ["Как нас найти", "Bize ulaşın", "Find us"],
  closeUp: ["Osmanlı Köfte вблизи", "Yakından Osmanlı Köfte", "Osmanlı Köfte up close"],
  closeUpText: ["Кефте, кебап, пиде и лахмаджун крупным планом. Следите за нами в Instagram.", "Köfte, kebap, pide ve lahmacun yakın çekimde. Bizi Instagram’da takip edin.", "Köfte, kebab, pide and lahmacun in close-up. Follow us on Instagram."],
  insta: ["Смотреть в Instagram", "Instagram’da gör", "See on Instagram"],
  closeUpOf: ["{0} крупным планом", "{0}, yakın çekim", "{0} in close-up"],
  pause: ["Остановить показ", "Gösterimi durdur", "Pause slideshow"],
  play: ["Продолжить показ", "Gösterime devam et", "Resume slideshow"],
  less: ["Убрать одну порцию: {0}", "Bir porsiyon azalt: {0}", "Remove one portion: {0}"],
  more: ["Добавить ещё порцию: {0}", "Bir porsiyon daha ekle: {0}", "Add one more portion: {0}"],
  add: ["Добавить в корзину: {0}", "Sepete ekle: {0}", "Add to basket: {0}"],
  already: [", уже {0}", ", sepette {0}", ", {0} already"],
  choose: ["Выбрать вид: {0}", "Çeşit seç: {0}", "Choose a kind: {0}"],
  inCart: [", в корзине {0}", ", sepette {0}", ", {0} in basket"],
  addShort: ["Добавить в корзину", "Sepete ekle", "Add to basket"],
  openCart: ["Открыть корзину", "Sepeti aç", "Open basket"],
  chooseShort: ["Выберите вид", "Çeşit seçin", "Choose a kind"],
  contents: ["Состав", "İçindekiler", "Ingredients"],
  seeContents: ["{0}, состав и фото", "{0}, içindekiler ve fotoğraf", "{0}, ingredients and photo"],
  seeBig: ["{0}, посмотреть крупно", "{0}, büyük göster", "{0}, view larger"],
  later: ["Добавим позже", "Yakında eklenecek", "Coming soon"],
  phoneBoth: ["Телефон и WhatsApp", "Telefon ve WhatsApp", "Phone and WhatsApp"],
  phone: ["Телефон", "Telefon", "Phone"],
  call: ["Позвонить", "Ara", "Call"],
  address: ["Адрес", "Adres", "Address"],
  mapTitle: ["Ресторан на Яндекс Картах", "Yandex Haritalar’da restoran", "The restaurant on Yandex Maps"],
  mapMove: ["Двигать карту", "Haritayı hareket ettir", "Move the map"],
  mapWait: ["Карта загружается. Если она не появилась, откройте её по кнопке ниже.", "Harita yükleniyor. Görünmezse aşağıdaki düğmeyle açın.", "The map is loading. If it does not appear, open it with the button below."],
  mapOpen: ["Открыть в Яндекс Картах", "Yandex Haritalar’da aç", "Open in Yandex Maps"],
  draft: ["Черновик для просмотра", "İnceleme taslağı", "Draft for review"],
  cart: ["Корзина", "Sepet", "Basket"],
  cartCount: ["Корзина, порций: {0}", "Sepet, porsiyon: {0}", "Basket, portions: {0}"],
  sentAsk: ["Заказ отправлен в WhatsApp?", "Sipariş WhatsApp’tan gönderildi mi?", "Did you send the order on WhatsApp?"],
  sentYes: ["Да, очистить", "Evet, temizle", "Yes, clear"],
  sentNo: ["Ещё нет", "Henüz değil", "Not yet"],
  empty: ["Пока пусто. Добавьте блюда кнопкой «+».", "Henüz boş. Yemekleri “+” ile ekleyin.", "Nothing here yet. Add dishes with “+”."],
  wish: ["Комментарий к заказу", "Sipariş notu", "Order note"],
  wishHint: ["Например, прожарка и гарнир к стейку", "Örneğin, bifteğin pişme derecesi ve garnitürü", "For example, steak doneness and side"],
  clear: ["Очистить корзину", "Sepeti temizle", "Clear basket"],
  total: ["Итого", "Toplam", "Total"],
  send: ["Оформить заказ", "Sipariş ver", "Place order"],
  sendHint: ["Откроется WhatsApp с готовым текстом. Останется нажать «Отправить».", "WhatsApp hazır metinle açılır. Size sadece “Gönder”e basmak kalır.", "WhatsApp opens with the text ready. Just press “Send”."],
};

const LANGS = ["ru", "tr", "en"];
const LANG = (() => {
  const known = v => LANGS.includes(v) ? v : null;
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch { /* хранилище недоступно: откроется русский */ }
  return known(new URLSearchParams(location.search).get("lang")) || known(saved) || "ru";   // ссылка, прошлый выбор гостя, иначе русский
})();
const column = LANGS.indexOf(LANG), book = new Map(WORDS.map(w => [w[0], w]));
const word = ru => ru && book.has(ru) ? book.get(ru)[column] : ru;
const say = (key, ...values) => SITE[key][column].replace(/\{(\d)\}/g, (_, i) => values[i]);

/* Меню на выбранном языке. Русское название остаётся в ru: по нему хранится корзина и собирается заказ для кухни */
for (const s of MENU.sections) {
  s.title = word(s.title);
  s.nav = word(s.nav);
  for (const i of s.items) {
    i.ru = i.name;
    const own = key => (LANG !== "ru" && i.words && i.words[key] && i.words[key][LANG]) || word(i[key]);   // перевод из Google Таблицы важнее словаря
    i.name = own("name");
    i.note = own("note");
    i.about = own("about");
    i.group = word(i.group);
    if (i.weight && LANG !== "ru") i.weight = i.weight.replace(/ г$/, " g");
    if (i.kinds) {
      i.units = i.kinds.map(k => {
        const ru = i.one ? `${i.one} ${k}` : `${i.ru}, ${k}`;
        return { ru, name: book.has(ru) ? word(ru) : LANG === "ru" ? ru : `${i.name}, ${word(k)}`, price: i.price };
      });
      i.kinds = i.kinds.map(word);
    }
  }
}
MENU.contacts.address = word(MENU.contacts.address);
if (MENU.contacts.mapWidget && LANG !== "ru") MENU.contacts.mapWidget += "&lang=" + (LANG === "tr" ? "tr_TR" : "en_US");

/* Надписи в самой странице и кнопки языков */
document.documentElement.lang = LANG;
document.title = say("title");
for (const n of document.querySelectorAll("[data-say]")) n.textContent = say(n.dataset.say);
for (const n of document.querySelectorAll("[data-label]")) n.setAttribute("aria-label", say(n.dataset.label));
for (const n of document.querySelectorAll("[data-hint]")) n.placeholder = say(n.dataset.hint);
for (const n of document.querySelectorAll("[data-alt]")) n.alt = say(n.dataset.alt);
for (const box of document.querySelectorAll(".lang")) {
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", "Язык, Dil, Language");
  LANGS.forEach((code, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.lang = code;
    b.textContent = code.toUpperCase();
    b.setAttribute("aria-label", ["Русский", "Türkçe", "English"][i]);
    b.setAttribute("aria-pressed", String(code === LANG));
    b.onclick = () => {
      if (code === LANG) return;
      const url = new URL(location.href);
      url.searchParams.delete("lang");
      url.hash = "";
      try { localStorage.setItem("lang", code); } catch { url.searchParams.set("lang", code); }
      history.replaceState(history.state, "", url);
      location.reload();
    };
    box.append(b);
  });
}
