export type Language = "ru" | "ro";

export type CategoryKey =
  | "classic"
  | "signature"
  | "cold"
  | "tea"
  | "desserts";

export type BadgeType = "hit" | "new" | "decaf";

export interface VolumeOption {
  label: { ru: string; ro: string };
  price: number; // MDL
  kcal: number;
}

export interface MenuItem {
  id: string;
  category: CategoryKey;
  image: string;
  name: { ru: string; ro: string };
  note: { ru: string; ro: string };
  badges?: BadgeType[];
  plantMilkAvailable: boolean;
  plantMilkSurcharge?: number;
  volumes: VolumeOption[];
}

export interface AddonItem {
  id: string;
  name: { ru: string; ro: string };
  detail: { ru: string; ro: string };
  price: number;
  tag?: "plant" | "shot" | "syrup" | "cream";
}

export interface LocationItem {
  id: string;
  district: { ru: string; ro: string };
  address: string;
  hours: { ru: string; ro: string };
  note: { ru: string; ro: string };
  mapsUrl: string;
}

export const CATEGORIES: {
  key: CategoryKey;
  label: { ru: string; ro: string };
}[] = [
  { key: "classic", label: { ru: "Классика", ro: "Clasice" } },
  { key: "signature", label: { ru: "Авторские", ro: "Semnătură" } },
  { key: "cold", label: { ru: "Холодные", ro: "Reci" } },
  { key: "tea", label: { ru: "Чай и Матча", ro: "Ceai și Matcha" } },
  { key: "desserts", label: { ru: "Десерты", ro: "Deserturi" } },
];

export const MENU_ITEMS: MenuItem[] = [
  // CLASSIC
  {
    id: "cappuccino",
    category: "classic",
    image: "/menu/cappuccino.jpg",
    name: { ru: "Капучино", ro: "Cappuccino" },
    note: {
      ru: "Плотная молочная пенка, ноты молочного шоколада и фундука",
      ro: "Spumă cremoasă de lapte, note de ciocolată cu lapte și alune",
    },
    badges: ["hit"],
    plantMilkAvailable: true,
    plantMilkSurcharge: 15,
    volumes: [
      { label: { ru: "250 мл", ro: "250 ml" }, price: 38, kcal: 125 },
      { label: { ru: "350 мл", ro: "350 ml" }, price: 46, kcal: 165 },
      { label: { ru: "450 мл", ro: "450 ml" }, price: 54, kcal: 210 },
    ],
  },
  {
    id: "flat-white",
    category: "classic",
    image: "/menu/flat-white.jpg",
    name: { ru: "Флэт Уайт", ro: "Flat White" },
    note: {
      ru: "Двойной эспрессо и тонкая бархатистая микропена",
      ro: "Espresso dublu și microspumă catifelată",
    },
    badges: ["hit"],
    plantMilkAvailable: true,
    plantMilkSurcharge: 15,
    volumes: [
      { label: { ru: "250 мл", ro: "250 ml" }, price: 44, kcal: 115 },
      { label: { ru: "350 мл", ro: "350 ml" }, price: 52, kcal: 155 },
    ],
  },
  {
    id: "espresso",
    category: "classic",
    image: "/menu/espresso.jpg",
    name: { ru: "Эспрессо / Американо", ro: "Espresso / Americano" },
    note: {
      ru: "100% арабика Бразилия + Эфиопия, тёмный шоколад и ягода",
      ro: "100% arabica Brazilia + Etiopia, ciocolată neagră și fructe",
    },
    plantMilkAvailable: true,
    volumes: [
      { label: { ru: "60 мл", ro: "60 ml" }, price: 28, kcal: 5 },
      { label: { ru: "250 мл", ro: "250 ml" }, price: 32, kcal: 10 },
      { label: { ru: "350 мл", ro: "350 ml" }, price: 38, kcal: 15 },
    ],
  },

  // SIGNATURE
  {
    id: "raf-salted-caramel",
    category: "signature",
    image: "/menu/raf-salted-caramel.jpg",
    name: { ru: "Раф солёная карамель", ro: "Raf caramel sărat" },
    note: {
      ru: "Сливочный раф с домашней карамелью и щепоткой морской соли",
      ro: "Raf cremos cu caramel de casă și un praf de sare de mare",
    },
    badges: ["hit"],
    plantMilkAvailable: true,
    plantMilkSurcharge: 15,
    volumes: [
      { label: { ru: "250 мл", ro: "250 ml" }, price: 45, kcal: 230 },
      { label: { ru: "350 мл", ro: "350 ml" }, price: 55, kcal: 310 },
      { label: { ru: "450 мл", ro: "450 ml" }, price: 65, kcal: 390 },
    ],
  },
  {
    id: "honey-cortado",
    category: "signature",
    image: "/menu/lavender-raf.jpg",
    name: { ru: "Лавандовый Раф", ro: "Raf cu lavandă" },
    note: {
      ru: "Ароматная горная лаванда, ваниль и нежная сливочная текстура",
      ro: "Lavandă aromată, vanilie și textură fină de smântână",
    },
    badges: ["new"],
    plantMilkAvailable: true,
    plantMilkSurcharge: 15,
    volumes: [
      { label: { ru: "250 мл", ro: "250 ml" }, price: 48, kcal: 215 },
      { label: { ru: "350 мл", ro: "350 ml" }, price: 58, kcal: 285 },
      { label: { ru: "450 мл", ro: "450 ml" }, price: 68, kcal: 360 },
    ],
  },
  {
    id: "hazelnut-latte",
    category: "signature",
    image: "/menu/hazelnut-latte.jpg",
    name: { ru: "Латте жареный фундук", ro: "Latte alune prăjite" },
    note: {
      ru: "Мягкий эспрессо с пралине из лесного ореха и шёлковым молоком",
      ro: "Espresso fin cu pralină de alune și lapte mătăsos",
    },
    plantMilkAvailable: true,
    plantMilkSurcharge: 15,
    volumes: [
      { label: { ru: "250 мл", ro: "250 ml" }, price: 45, kcal: 195 },
      { label: { ru: "350 мл", ro: "350 ml" }, price: 55, kcal: 255 },
      { label: { ru: "450 мл", ro: "450 ml" }, price: 65, kcal: 320 },
    ],
  },

  // COLD
  {
    id: "iced-oat-latte",
    category: "cold",
    image: "/menu/iced-caramel-latte.jpg",
    name: { ru: "Айс Латте Карамель", ro: "Iced Latte Caramel" },
    note: {
      ru: "Холодное молоко, двойной шот эспрессо и карамельный сироп со льдом",
      ro: "Lapte rece, dublu espresso și sirop de caramel cu gheață",
    },
    badges: ["hit"],
    plantMilkAvailable: true,
    plantMilkSurcharge: 15,
    volumes: [
      { label: { ru: "250 мл", ro: "250 ml" }, price: 46, kcal: 150 },
      { label: { ru: "350 мл", ro: "350 ml" }, price: 56, kcal: 210 },
      { label: { ru: "450 мл", ro: "450 ml" }, price: 66, kcal: 270 },
    ],
  },
  {
    id: "cold-brew-cream",
    category: "cold",
    image: "/menu/cold-brew-cream.jpg",
    name: { ru: "Колд Брю со сливками", ro: "Cold Brew cu frișcă" },
    note: {
      ru: "18 часов холодной экстракции, чистая сладость и сливочное облако",
      ro: "18 ore extracție la rece, dulceață curată și strat cremos",
    },
    badges: ["new"],
    plantMilkAvailable: true,
    plantMilkSurcharge: 15,
    volumes: [
      { label: { ru: "250 мл", ro: "250 ml" }, price: 48, kcal: 95 },
      { label: { ru: "350 мл", ro: "350 ml" }, price: 58, kcal: 135 },
      { label: { ru: "450 мл", ro: "450 ml" }, price: 68, kcal: 175 },
    ],
  },

  // TEA & MATCHA
  {
    id: "matcha-latte",
    category: "tea",
    image: "/menu/matcha-latte.jpg",
    name: { ru: "Церемониальный Матча Латте", ro: "Matcha Latte Ceremonial" },
    note: {
      ru: "Японский чай Удзи первого сбора, мягкий травянисто-сливочный вкус",
      ro: "Ceai japonez Uji, gust fin, catifelat și energizant",
    },
    badges: ["hit"],
    plantMilkAvailable: true,
    plantMilkSurcharge: 15,
    volumes: [
      { label: { ru: "250 мл", ro: "250 ml" }, price: 52, kcal: 130 },
      { label: { ru: "350 мл", ro: "350 ml" }, price: 62, kcal: 175 },
      { label: { ru: "450 мл", ro: "450 ml" }, price: 72, kcal: 220 },
    ],
  },
  {
    id: "spiced-chai",
    category: "tea",
    image: "/menu/spiced-chai.jpg",
    name: { ru: "Пряный Масала Чай", ro: "Masala Chai aromat" },
    note: {
      ru: "Кардамон, корица, имбирь и тёплое вспененное молоко",
      ro: "Cardamom, scorțișoară, ghimbir și lapte cald spumat",
    },
    badges: ["decaf"],
    plantMilkAvailable: true,
    plantMilkSurcharge: 15,
    volumes: [
      { label: { ru: "250 мл", ro: "250 ml" }, price: 42, kcal: 140 },
      { label: { ru: "350 мл", ro: "350 ml" }, price: 50, kcal: 185 },
      { label: { ru: "450 мл", ro: "450 ml" }, price: 58, kcal: 230 },
    ],
  },

  // DESSERTS
  {
    id: "butter-croissant",
    category: "desserts",
    image: "/menu/butter-croissant.jpg",
    name: { ru: "Сливочный круассан", ro: "Croissant cu unt" },
    note: {
      ru: "Хрустящее слоёное тесто на французском масле, выпекаем каждое утро",
      ro: "Aluat foietaj crocant cu unt franțuzesc, copt zilnic dimineața",
    },
    badges: ["hit", "decaf"],
    plantMilkAvailable: false,
    volumes: [{ label: { ru: "95 г", ro: "95 g" }, price: 38, kcal: 340 }],
  },
  {
    id: "blueberry-cheesecake",
    category: "desserts",
    image: "/menu/blueberry-cheesecake.jpg",
    name: { ru: "Черничный чизкейк", ro: "Cheesecake cu afine" },
    note: {
      ru: "Нежный крем-чиз на песочной основе с конфитюром из лесной черники",
      ro: "Cremă fină de brânză pe blat crocant cu topping de afine",
    },
    badges: ["new", "decaf"],
    plantMilkAvailable: false,
    volumes: [{ label: { ru: "140 г", ro: "140 g" }, price: 62, kcal: 410 }],
  },
  {
    id: "cinnamon-roll",
    category: "desserts",
    image: "/menu/cinnamon-roll.jpg",
    name: { ru: "Шведская булочка с корицей", ro: "Rulou suedez cu scorțișoară" },
    note: {
      ru: "Тёплая сдоба с цейлонской корицей, кардамоном и жемчужным сахаром",
      ro: "Aluat pufos cu scorțișoară de Ceylon, cardamom și zahăr perlat",
    },
    badges: ["decaf"],
    plantMilkAvailable: true,
    volumes: [{ label: { ru: "120 г", ro: "120 g" }, price: 42, kcal: 360 }],
  },
];

export const ADDONS: AddonItem[] = [
  {
    id: "syrup",
    name: { ru: "Сироп на выбор", ro: "Sirop la alegere" },
    detail: {
      ru: "Солёная карамель, ваниль, фундук, кокос",
      ro: "Caramel sărat, vanilie, alune, cocos",
    },
    price: 10,
    tag: "syrup",
  },
  {
    id: "plant-milk",
    name: { ru: "Миндальное / овсяное молоко", ro: "Lapte de migdale / ovăz" },
    detail: {
      ru: "Alpro Barista — идеальная пенка без лактозы",
      ro: "Alpro Barista — spumă fină, fără lactoză",
    },
    price: 15,
    tag: "plant",
  },
  {
    id: "extra-shot",
    name: { ru: "Дополнительный шот эспрессо", ro: "Shot suplimentar de espresso" },
    detail: {
      ru: "+30 мл свежей обжарки для насыщенности",
      ro: "+30 ml proaspăt prăjit pentru intensitate",
    },
    price: 15,
    tag: "shot",
  },
  {
    id: "lactose-free",
    name: { ru: "Безлактозное молоко", ro: "Lapte fără lactoză" },
    detail: {
      ru: "Классический молочный вкус без дискомфорта",
      ro: "Gust clasic de lapte, ușor de digerat",
    },
    price: 10,
    tag: "plant",
  },
  {
    id: "whipped-cream",
    name: { ru: "Сливочная шапка / маршмеллоу", ro: "Frișcă naturală / bezele" },
    detail: {
      ru: "Для авторских рафов и холодных напитков",
      ro: "Ideal pentru raf-uri și băuturi reci",
    },
    price: 12,
    tag: "cream",
  },
];

export const LOCATIONS: LocationItem[] = [
  {
    id: "centru",
    district: { ru: "Центр", ro: "Centru" },
    address: "bd. Ștefan cel Mare 128",
    hours: { ru: "Пн–Вс, 07:30–21:00", ro: "Lun–Dum, 07:30–21:00" },
    note: {
      ru: "Рядом с Органным залом • экспресс-окно to-go",
      ro: "Lângă Sala cu Orgă • fereastră express to-go",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=bd.+%C8%98tefan+cel+Mare+128,+Chi%C8%99in%C4%83u",
  },
  {
    id: "botanica",
    district: { ru: "Ботаника", ro: "Botanica" },
    address: "bd. Dacia 24/1",
    hours: { ru: "Пн–Вс, 08:00–21:00", ro: "Lun–Dum, 08:00–21:00" },
    note: {
      ru: "У входа в парк Долина Роз • летняя стойка",
      ro: "Lângă parcul Valea Trandafirilor • bar de vară",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=bd.+Dacia+24,+Chi%C8%99in%C4%83u",
  },
  {
    id: "riscani",
    district: { ru: "Рышкановка", ro: "Rîșcani" },
    address: "bd. Moscova 11/3",
    hours: { ru: "Пн–Вс, 08:00–20:30", ro: "Lun–Dum, 08:00–20:30" },
    note: {
      ru: "Напротив McDonald's • быстрая выдача за 2 минуты",
      ro: "Vis-a-vis de McDonald's • servire rapidă în 2 minute",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=bd.+Moscova+11,+Chi%C8%99in%C4%83u",
  },
];

export const UI_COPY = {
  ru: {
    locationsBtn: "Наши точки",
    heroEyebrow: "Свежая обжарка • Кишинёв",
    heroTitle: "Кофе, который успевает за твоим ритмом",
    heroSubtitle:
      "Выбирай объём прямо в карточке, добавляй растительное молоко или сироп — готовим за 2 минуты.",
    plantToggle: "На растительном молоке",
    plantShort: "Растительное молоко",
    allLabel: "Все позиции",
    kcalUnit: "ккал",
    badges: {
      hit: "Хит",
      new: "Новинка",
      decaf: "Без кофеина",
    },
    addonsTitle: "Собери свой напиток",
    addonsSubtitle: "Нажми на добавку, чтобы прикинуть стоимость к напитку",
    addonsSelectedPrefix: "Выбрано добавок на",
    addonsReset: "Сбросить",
    emptyState: "В этой категории нет позиций с растительным молоком.",
    showAllBtn: "Сбросить фильтр",
    locationsModalTitle: "Наши кофейни в Кишинёве",
    locationsModalSubtitle: "3 мини-кофейни формата to-go • Открыты ежедневно",
    openMaps: "Маршрут",
    footerHoursLabel: "Работаем ежедневно",
    footerHours: "07:30 – 21:00",
    footerInstagram: "Instagram",
    footerReview: "Оставить отзыв",
    footerNote: "ROAST & GO Chișinău • 100% Specialty Arabica",
    reviewModalTitle: "Как вам наш кофе?",
    reviewModalSubtitle: "Поделитесь впечатлением — бариста читают каждый отзыв",
    reviewPlaceholder: "Например: идеальный солёный раф на Ботанике...",
    reviewSubmit: "Отправить отзыв",
    reviewThanksTitle: "Спасибо за отзыв!",
    reviewThanksBody: "Увидимся за следующей чашкой в Roast & Go.",
    close: "Закрыть",
    itemsCount: "поз.",
  },
  ro: {
    locationsBtn: "Locațiile noastre",
    heroEyebrow: "Prăjire proaspătă • Chișinău",
    heroTitle: "Cafeaua care ține pasul cu ritmul tău",
    heroSubtitle:
      "Alege volumul direct în card, adaugă lapte vegetal sau sirop — preparăm în 2 minute.",
    plantToggle: "Cu lapte vegetal",
    plantShort: "Lapte vegetal",
    allLabel: "Toate pozițiile",
    kcalUnit: "kcal",
    badges: {
      hit: "Hit",
      new: "Nou",
      decaf: "Fără cofeină",
    },
    addonsTitle: "Personalizează băutura",
    addonsSubtitle: "Apasă pe extra-uri pentru a calcula rapid costul",
    addonsSelectedPrefix: "Extra-uri selectate:",
    addonsReset: "Resetează",
    emptyState: "Nu există opțiuni cu lapte vegetal în această categorie.",
    showAllBtn: "Resetează filtrul",
    locationsModalTitle: "Cafenelele noastre din Chișinău",
    locationsModalSubtitle: "3 mini-cafenele to-go • Deschise zilnic",
    openMaps: "Traseu",
    footerHoursLabel: "Deschis zilnic",
    footerHours: "07:30 – 21:00",
    footerInstagram: "Instagram",
    footerReview: "Lasă o recenzie",
    footerNote: "ROAST & GO Chișinău • 100% Specialty Arabica",
    reviewModalTitle: "Cum ți s-a părut cafeaua?",
    reviewModalSubtitle: "Părerea ta ajunge direct la barista noștri",
    reviewPlaceholder: "De exemplu: raf cu caramel sărat excelent la Botanica...",
    reviewSubmit: "Trimite recenzia",
    reviewThanksTitle: "Mulțumim pentru recenzie!",
    reviewThanksBody: "Ne vedem la următoarea ceașcă la Roast & Go.",
    close: "Închide",
    itemsCount: "poz.",
  },
};
