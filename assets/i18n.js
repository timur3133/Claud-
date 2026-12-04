/* Simple RU/EN switcher.
   The page is written in Russian; every text is translated by its exact Russian wording.
   To change a translation, edit the right-hand side of EN below. */
(function () {
  "use strict";

  const EN = {
    // meta
    "Lumiere — корейская косметика оптом": "Lumiere — Korean cosmetics wholesale",
    "Оптовые поставки корейской косметики напрямую от производителей. Доставка в любую точку мира.":
      "Wholesale Korean cosmetics straight from manufacturers. Delivery anywhere in the world.",

    // nav
    "О нас": "About",
    "География": "Delivery map",
    "Ассортимент": "Products",
    "Контакты": "Contacts",
    "Получить прайс": "Get price list",
    "Связаться": "Contact us",
    "Логотип Lumiere": "Lumiere logo",

    // hero
    "K-Beauty · Оптовые поставки из Кореи": "K-Beauty · Wholesale from Korea",
    "Корейская косметика": "Korean cosmetics",
    "оптом": "wholesale",
    "— с доставкой в любую точку мира": "— delivered anywhere in the world",
    "Работаем напрямую с производителями и дистрибьюторами Южной Кореи. Подбираем ассортимент, проверяем сертификаты, упаковываем и привозим партию туда, где она нужна вам.":
      "We work directly with manufacturers and distributors in South Korea. We put together your assortment, check certificates, pack the goods and deliver your order wherever you need it.",
    "Связаться с нами": "Contact us",
    "Куда доставляем": "Where we deliver",

    // about
    "Коротко о нас": "About us",
    "Привезём любую партию — от одной коробки до контейнера": "Any order size — from a single box to a full container",
    "корейских брендов": "Korean brands",
    "стран доставки": "countries served",
    "дней — средний срок": "days average delivery",
    "оригинальная продукция": "genuine products",
    "Прямые поставки": "Direct supply",
    "Закупаем у производителей в Сеуле, Пусане и Инчхоне — без лишних посредников и наценок.":
      "We buy from manufacturers in Seoul, Busan and Incheon — no extra middlemen or markups.",
    "Любая точка мира": "Anywhere in the world",
    "Авиа, море, авто и ж/д. Берём на себя таможенное оформление и доставку до вашего склада.":
      "Air, sea, road and rail. We handle customs clearance and delivery to your warehouse.",
    "Документы и сертификаты": "Documents & certificates",
    "Предоставляем сертификаты, декларации и всю документацию для легальной продажи.":
      "We provide certificates, declarations and all the paperwork you need to sell legally.",
    "Гибкий минимальный заказ": "Flexible minimum order",
    "Подходит и для небольших магазинов, и для крупных сетей. Сборные и монобрендовые партии.":
      "Suits small shops and large retail chains alike. Mixed and single-brand shipments.",

    // globe
    "География доставки": "Delivery map",
    "Из Сеула — к вам": "From Seoul to you",
    "Покрутите глобус: золотые линии показывают направления, куда мы уже отправляем грузы. Не нашли свой город? Напишите — доставим и туда.":
      "Spin the globe: the gold lines show where we already ship. Don't see your city? Message us — we'll deliver there too.",
    "Перетаскивайте глобус мышью или пальцем, колесо — масштаб": "Drag the globe with your mouse or finger, scroll to zoom",
    "Интерактивный глобус с маршрутами доставки": "Interactive globe with delivery routes",
    "Сеул": "Seoul",
    "Сеул · склад": "Seoul · warehouse",
    "Сеул — наш склад": "Seoul — our warehouse",
    "Москва": "Moscow", "Алматы": "Almaty", "Ташкент": "Tashkent", "Дубай": "Dubai",
    "Стамбул": "Istanbul", "Берлин": "Berlin", "Нью-Йорк": "New York", "Лос-Анджелес": "Los Angeles",
    "Сан-Паулу": "São Paulo", "Сидней": "Sydney", "Бангкок": "Bangkok", "Владивосток": "Vladivostok", "Лагос": "Lagos",

    // catalog
    "Всё, что ищут ваши покупатели": "Everything your customers are looking for",
    "Уход за лицом": "Skincare",
    "Тонеры, эссенции, сыворотки, кремы": "Toners, essences, serums, creams",
    "Тканевые маски": "Sheet masks",
    "Маски, патчи, ночные маски": "Masks, eye patches, sleeping masks",
    "Солнцезащита": "Sun care",
    "SPF-кремы, стики, флюиды": "SPF creams, sticks, fluids",
    "Декоративная": "Makeup",
    "Кушоны, тинты, тушь": "Cushions, tints, mascara",
    "Волосы и тело": "Hair & body",
    "Шампуни, бальзамы, лосьоны": "Shampoos, conditioners, lotions",
    "Под ваш бренд": "Your own brand",
    "Private label и OEM-производство": "Private label and OEM manufacturing",
    "Заявка": "Request",
    "Пишете нам удобным способом": "Message us any way you like",
    "Прайс и подбор": "Price list & selection",
    "Отправляем каталог и считаем партию": "We send the catalogue and quote your order",
    "Закупка": "Purchasing",
    "Выкупаем и проверяем товар в Корее": "We buy and inspect the goods in Korea",
    "Доставка": "Delivery",
    "Привозим до двери с документами": "Door-to-door, with all documents",

    // contacts
    "Способы связи": "Get in touch",
    "Напишите нам — ответим в течение часа": "Message us — we reply within an hour",
    "Телефон": "Phone",
    "Или оставьте заявку": "Or send a request",
    "Ваше имя": "Your name",
    "Телефон / Telegram / e-mail": "Phone / Telegram / e-mail",
    "Город и страна доставки": "Delivery city and country",
    "Объём партии": "Order size",
    "До $1 000": "Up to $1,000",
    "$1 000 – $5 000": "$1,000 – $5,000",
    "$5 000 – $20 000": "$5,000 – $20,000",
    "Более $20 000": "Over $20,000",
    "Какие бренды или категории интересуют?": "Which brands or categories are you interested in?",
    "Отправить заявку": "Send request",
    "Нажимая кнопку, вы откроете письмо в почтовой программе с заполненной заявкой.":
      "The button opens a pre-filled e-mail in your mail app.",
    "Lumiere. Корейская косметика оптом с доставкой по всему миру.": "Lumiere. Korean cosmetics wholesale with worldwide delivery.",

    // e-mail generated by the form
    "Заявка на опт": "Wholesale request",
    "Имя": "Name", "Контакт": "Contact", "Город": "City", "Объём": "Order size",
  };

  const ATTRS = ["placeholder", "aria-label", "content"];
  const textNodes = [];   // [node, originalRu]
  const attrNodes = [];   // [el, attr, originalRu]
  let lang = "ru";

  function collect() {
    const w = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode;
      if (n.parentElement.closest("script,style")) continue;
      if (EN[n.nodeValue.trim()]) textNodes.push([n, n.nodeValue]);
    }
    ATTRS.forEach((a) => document.querySelectorAll("[" + a + "]").forEach((el) => {
      const v = el.getAttribute(a);
      if (EN[v]) attrNodes.push([el, a, v]);
    }));
  }

  function t(ru) { return lang === "en" ? (EN[ru] || ru) : ru; }

  function apply(next) {
    lang = next === "en" ? "en" : "ru";
    document.documentElement.lang = lang;
    textNodes.forEach(([n, ru]) => {
      const key = ru.trim();
      n.nodeValue = ru.replace(key, t(key)); // keep surrounding whitespace
    });
    attrNodes.forEach(([el, a, ru]) => el.setAttribute(a, t(ru)));
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    try { localStorage.setItem("lang", lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }

  window.i18n = { t, get lang() { return lang; }, set: apply };

  collect();
  document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => apply(b.dataset.lang)));

  let initial = new URLSearchParams(location.search).get("lang");
  if (!initial) { try { initial = localStorage.getItem("lang"); } catch (e) {} }
  if (!initial) initial = (navigator.language || "ru").toLowerCase().startsWith("ru") ? "ru" : "en";
  apply(initial);
})();
