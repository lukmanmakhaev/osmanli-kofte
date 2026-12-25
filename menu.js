/* ДАННЫЕ МЕНЮ. Чтобы поменять название или цену, правьте только этот файл.
   Источник цен и названий: «новые цены.xlsx», колонка C. Состав, граммовка и виды: печатное меню и экраны ресторана.
   Первые разделы (Основное, Лахмаджун, Пиде, Супы) повторяют экраны ресторана.
   code  - постоянный код блюда, по нему строка Google Таблицы находит блюдо; не менять
   name  - название        price - цена (число)
   note  - пояснение       photo - имя файла из папки img без .webp (нет фото - нет строки)
   weight - граммовка      about - состав, виден на экране блюда
   kinds - виды по одной цене: гость выбирает вид при добавлении в корзину
   one   - начало названия вида в заказе: «Соус» даёт «Соус сырный»; без него будет «Дюрюм, Урфа»
   group - подзаголовок внутри раздела (ставится у первой позиции группы)
   wide  - большая карточка во всю ширину телефона
   even  - фото выравнивается по ширине тарелки, а не по высоте снимка
   cover - фото раздела в навигации
   Пометка «ПРОВЕРИТЬ» - вопрос описан в proverka/index.html */
const MENU = {
  currency: "₽",           // знак валюты у всех цен
  draft: false,            // true - черновик: видны пустые места под контакты; false - они скрыты

  /* Ссылка на Google Таблицу с названиями, описаниями и ценами. Пусто - меню берётся только из этого файла.
     Пока ссылка стоит, цены ниже запасные: их видно, только если таблица не открылась. Работает в светлом варианте */
  sheet: "https://docs.google.com/spreadsheets/d/1qF5JERPphEYAFCGo6vFL4RvO3Wd7aDxjSsW_krlS5I4/edit",

  order: true,             // true - корзина с отправкой заказа в WhatsApp (на номер из contacts); false - просто меню

  /* Контакты в футере. Впишите данные между кавычками, ссылка появится сама. */
  contacts: {
    phone: "+7 904 727-90-63",             // телефон в международном виде, с + и кодом страны
    whatsapp: "",          // пусто - тот же номер, что и телефон; другой номер - впишите его; "нет" - без WhatsApp
    instagram: "osmanli_kofte_rest",         // имя аккаунта, без @ и без ссылки
    address: "Умара Садаева 3, 1-й микрорайон, Грозный",           // адрес текстом
    map: "https://yandex.ru/maps/org/9720150735/",   // карточка ресторана в Яндекс Картах
    // виджет Яндекс Карт («Поделиться», «Виджет с картой»), ключ не нужен; пусто - без карты
    mapWidget: "https://yandex.ru/map-widget/v1/org/9720150735/?ll=45.724227%2C43.323121&z=17",
  },

  sections: [
    { id: "goryachee", title: "Основное", cover: "kebap", items: [
      { code: "kebap-ris", name: "Кебап с рисом", price: 750, note: "Урфа или Адана", kinds: ["Урфа", "Адана (острый)"], weight: "160 г", photo: "kebap", wide: true,
        about: "Рубленые кусочки говядины с добавлением курдюка и восточных пряностей, болгарский перец, зелень, салат из овощей." },
      { code: "kofte-ris", name: "Кефте с рисом", price: 690, weight: "210 г", photo: "kofte", wide: true,
        about: "Говяжий фарш с добавлением восточных пряностей, салат из овощей." },
      { code: "durum", name: "Дюрюм", price: 540, note: "Урфа или Адана", kinds: ["Урфа", "Адана (острый)"], weight: "160 г", photo: "durum", wide: true,
        about: "Рубленые кусочки говядины с добавлением курдюка и восточных пряностей, болгарский перец, зелень, лук, помидор." },
      { code: "tombik", name: "Томбик", price: 350, weight: "110 г", photo: "tombik", even: true,
        about: "Говяжий фарш с добавлением восточных пряностей, фри, лук, солёный огурец, помидор, сыр." },
      { code: "burger", name: "Бургер", price: 340, weight: "100 г", photo: "burger", even: true,
        about: "Говяжий фарш с добавлением восточных пряностей, лук, солёный огурец, помидор, сыр." },
      { code: "kofte-fri", name: "Кефте с фри", price: 720 },
      { code: "kebap-fri", name: "Кебап с фри", price: 780, note: "Урфа или Адана", kinds: ["Урфа", "Адана (острый)"] },
      { code: "steyk-mal", name: "Стейк маленький", price: 850, note: "350 г. Сочный, нежный кусок мяса, идеально приготовленный до желаемой степени прожарки, с богатым вкусом и ароматной корочкой. Гарнир: фри или картошка по-деревенски." },
      { code: "steyk-bol", name: "Стейк большой", price: 1050, note: "600 г. Сочный, нежный кусок мяса, идеально приготовленный до желаемой степени прожарки, с богатым вкусом и ароматной корочкой. Гарнир: фри или картошка по-деревенски." },
      { code: "krylyshki", name: "Крылышки куриные", price: 750 },
    ]},
    { id: "lahmadzhun", title: "Лахмаджун", cover: "lahmacun", items: [
      { code: "lahmacun", name: "Лахмаджун", price: 300, weight: "120 г", photo: "lahmacun",
        about: "Говяжий фарш с добавлением восточных пряностей, помидоры, болгарский перец." },
      { code: "lahmacun-syr", name: "Лахмаджун сырный", price: 320, weight: "120 г", photo: "lahmacun-peynir",
        about: "Говяжий фарш с добавлением восточных пряностей, помидоры, болгарский перец, сыр." },
      { code: "lahmacun-ostr", name: "Лахмаджун острый", price: 300 },
      { code: "nut-salat", group: "С нутом и фасолью", name: "Нут с салатом", price: 470, photo: "nohut-salat",
        about: "Лист салата, красный лук, огурец, помидор, морковь, красная капуста, нут, говядина, лимонный соус на оливковом масле." },
      { code: "fasol-salat", name: "Фасоль с салатом", price: 450, photo: "fasulye-salat",
        about: "Лист салата, красный лук, огурец, помидор, морковь, красная капуста, фасоль, лимонный соус на оливковом масле." },
    ]},
    { id: "pide", title: "Пиде", cover: "pide-assorti", items: [
      { code: "pide-osmanli", name: "Пиде османлы", price: 490, weight: "170 г", photo: "pide-osmanli",
        about: "Рубленые кусочки мяса с добавлением восточных пряностей, помидоры, болгарский перец, сыр." },
      { code: "pide-assorti", name: "Пиде ассорти", price: 400, weight: "170 г", photo: "pide-assorti",
        about: "Рубленые кусочки мяса с добавлением восточных пряностей, помидоры, болгарский перец, сыр." },
      { code: "pide-farsh", name: "Пиде фарш", price: 390, weight: "200 г", photo: "pide-kiyma",
        about: "Говяжий фарш с добавлением восточных пряностей, помидоры, болгарский перец." },
      { code: "pide-syr", name: "Пиде сырный", price: 350, weight: "130 г", photo: "pide-peynir",
        about: "Пиде с большим количеством голландского сыра и моцареллы." },
    ]},
    { id: "supy", title: "Супы", cover: "sup-mercimek", items: [
      { code: "sup-chechevica", name: "Суп чечевица", price: 300, photo: "sup-mercimek" },
      { code: "sup-kuriny", name: "Суп куриный", price: 300, photo: "sup-tavuk" },
      { code: "sup-fasol", name: "Суп фасоль", price: 300, photo: "sup-fasulye" },
      { code: "sup-nut", name: "Суп нут", price: 350, photo: "sup-nohut" },
    ]},
    { id: "salaty", title: "Салаты", cover: "salat", items: [
      { code: "salat", name: "Салат", price: 300, photo: "salat", wide: true,
        about: "Лист салата, красный лук, огурец, помидор, морковь, красная капуста, лимонный соус на оливковом масле." },
    ]},
    { id: "garniry", title: "Гарниры и соусы", nav: "Гарниры", cover: "fri", items: [
      { code: "fri", name: "Фри", price: 280, photo: "fri" },
      { code: "derevenski", name: "По-деревенски", price: 300, photo: "derevenski" },
      { code: "ris", name: "Рис", price: 100, photo: "ris" },
      { code: "lavash", name: "Лаваш", price: 65, weight: "500 г", photo: "lavash" },
      { code: "sousy", name: "Соусы", price: 50, note: "Сырный, томатный или чесночный", one: "Соус", kinds: ["сырный", "томатный", "чесночный"] },
    ]},
    { id: "deserty", title: "Десерты", cover: "baklava", items: [
      { code: "irmik-mor", name: "Ирмик с мороженым", price: 400, photo: "irmik", wide: true },
      { code: "sutlac", name: "Сютлач", price: 350, photo: "sutlac" },
      { code: "baklava", name: "Баклава", price: 350, note: "Порция 2 шт.", photo: "baklava" },
      { code: "baklava-havuc", name: "Баклава «Хавуч»", price: 350 },
      { code: "irmik", name: "Ирмик", price: 350 },
      { code: "morozhenoe", name: "Мороженое", price: 300, note: "120 г, с шоколадной стружкой или сиропом" },
      { code: "med-orehi", name: "Мёд с орехами", price: 350 },
      { code: "varenye", name: "Варенье", price: 300, note: "Инжир, белая черешня, клубника, чёрный тутовник, белый тутовник, кокос, грецкий орех или персик",
        kinds: ["инжир", "белая черешня", "клубника", "чёрный тутовник", "белый тутовник", "кокос", "грецкий орех", "персик"] },
      { code: "pasta-kokos", name: "Кокосовая паста", price: 300 },
      { code: "pasta-arahis", name: "Арахисовая паста", price: 300 },
      { code: "pirog-karamel", name: "Пирог карамельный", price: 300 },
      { code: "san-sebastian", name: "Сан-Себастьян", price: 350 },
      { code: "tart-malina", name: "Малиновый тарт", price: 350 },
    ]},
    { id: "chay", title: "Чай и кофе", cover: "chay", items: [
      { code: "kofe", name: "Кофе", price: 390, note: "Турецкий или мененгич", one: "Кофе", kinds: ["турецкий", "мененгич"], photo: "kofe", wide: true },
      { code: "chay-stakan", name: "Стакан чая", price: 40, photo: "chay" },
      { code: "chaynik", name: "Чайник чёрный", price: 390, photo: "chaynik" },
      { code: "chay-frukt", name: "Фруктовые чаи", price: 440 },
      { code: "chay-zeleny", name: "Чай зелёный", price: 440 },
      { code: "chay-vishnya", name: "Чай «Дикая вишня»", price: 440 },
      { code: "chay-orlov", name: "Чай «Граф Орлов»", price: 440 },
      { code: "chay-chabrec", name: "Чай с чабрецом", price: 440 },
      { code: "chay-geysha", name: "Чай «Улыбка гейши»", price: 440 },
      { code: "chay-princ", name: "Чай «Чёрный принц»", price: 440 },
      { code: "chay-lev", name: "Чай «Лев»", price: 440 },
      { code: "chay-shampan", name: "Чай «Брызги шампанского»", price: 440 },
    ]},
    { id: "napitki", title: "Холодные напитки", nav: "Напитки", cover: "coca-cola", items: [
      { code: "cola", group: "Кола и пепси", name: "Кока-кола", price: 110 },
      { code: "cola-steklo", name: "Кола, стекло", price: 150 },
      { code: "pepsi", name: "Пепси", price: 110 },
      { code: "pepsi-steklo", name: "Пепси, стекло", price: 150 },
      { code: "cola-stom", name: "Кола Стом", price: 110 },
      { code: "lipton", group: "Холодный чай", name: "Липтон 0,5", price: 120 },
      { code: "stom-chay", name: "Стом чай 0,5", price: 110 },
      { code: "voda", group: "Вода", name: "Вода", price: 50 },
      { code: "voda-limon", name: "Вода с лимоном", price: 70 },
      { code: "voda-min", name: "Минеральная вода", price: 100 },
      { code: "stom-pet", group: "Другие напитки", name: "Стом 0,5 ПЭТ", price: 150 },
      { code: "chiassr", name: "Чиасср", price: 120 },                                        // ПРОВЕРИТЬ название: так в прайсе
    ]},
  ],
};
