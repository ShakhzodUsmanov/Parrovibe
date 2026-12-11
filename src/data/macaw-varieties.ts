import type { RatingScale } from "./species-guide";
import type { LocalizedString, MediaAsset } from "./types";

/**
 * Атлас видов и гибридов Ара (`/guide/ara` и `/guide/ara/[variety]`).
 *
 * СТРУКТУРА:
 * 1. Природные виды (`lineage: "pure"`):
 *    - Сине-желтый Ара (`blue-and-gold`)
 *    - Красный Ара Скарлет (`scarlet`)
 *    - Зеленокрылый Ара (`green-winged`)
 *    - Гиацинтовый Ара (`hyacinth`)
 * 2. Гибридные Ара 1-го и 2-го поколения (`lineage: "hybrid_f1" | "hybrid_f2"`):
 *    - Ара Арлекин (`harlequin` = Сине-желтый × Зеленокрылый)
 *    - Ара Каталина (`catalina` = Скарлет × Сине-желтый)
 *    - Ара Камелот (`camelot` = Каталина × Скарлет, F2)
 *
 * КАК ДОБАВИТЬ НОВЫЙ ВИД ИЛИ ГИБРИД АРА (например, Рубиновый Ара, Милиголд, Верде):
 * Добавьте новый объект в массив `MACAW_VARIETIES` ниже и положите фото `16:9` в `/public/images/guides/ara/`.
 * Страница `/guide/ara/<slug>`, карточка в хабе Ара, строка сравнения и запись в `sitemap.xml` создадутся автоматически!
 */
export type MacawLineageType = "pure" | "hybrid_f1" | "hybrid_f2";

export interface MacawHybridParentage {
  parentASlug: string;
  parentAName: LocalizedString;
  parentBSlug: string;
  parentBName: LocalizedString;
  generationBadge: string;
  geneticsNote: LocalizedString;
}

export interface MacawVarietyGuide {
  id: string;
  /** URL-слаг маршрута `/guide/ara/[variety]` */
  slug: string;
  /** Порядковый номер для кинематографичного Header (`01`..`07`) */
  indexNumber: string;
  lineage: MacawLineageType;
  /** Заполняется для гибридных Ара (интерактивная формула скрещивания с кликабельными родителями) */
  parentage?: MacawHybridParentage;
  /** Гигантское фоновое слово позади попугая в Header (в духе обложек National Geographic) */
  displayWord: string;
  /** 3 природных оттенка оперения данного вида для концентрического ореола и шкал */
  chromaticColors: readonly [string, string, string];
  themeAccent: "coral" | "turquoise" | "botanical";
  name: LocalizedString;
  shortName: LocalizedString;
  /** Двухстрочный журнальный заголовок для полноэкранного Header */
  heroHeadline: LocalizedString;
  /** Латинское название вида или генетическая формула гибрида */
  latinOrFormula: string;
  /** Ареал в дикой природе или происхождение гибридной линии */
  originOrBreeding: LocalizedString;
  /** Короткая энциклопедическая цитата с вертикальной линией в Header */
  heroQuote: LocalizedString;
  /** Полноэкранное темное фото Header (`16:9`, птица справа, темная тень джунглей слева) */
  heroImage: MediaAsset;
  /** Длина тела от макушки до кончика хвоста */
  bodyLength: LocalizedString;
  wingspan: LocalizedString;
  weight: LocalizedString;
  lifespan: LocalizedString;
  /** Мягкость и покладистость характера (1–5) */
  gentlenessScore: RatingScale;
  /** Способность к речи и имитации (1–5) */
  talkingAbility: RatingScale;
  /** Громкость голоса (1–5) */
  noiseLevel: RatingScale;
  /** Требование к простору вольера и комнаты (1–5) */
  spaceRequirement: RatingScale;
  /** Визуальный паспорт оперения: как безошибочно отличить этот вид */
  plumageSignature: LocalizedString[];
  /** Подробный разбор характера и психологии */
  temperamentDeepDive: LocalizedString;
  /** Кому идеально подойдет этот вид */
  idealOwnerProfile: LocalizedString;
  /** Особенности рациона, орехового баланса и ухода за клювом/пером */
  dietAndCareSpecifics: LocalizedString;
}

/**
 * Обложка для обобщенного раздела о роде Ара (`/guide/ara`).
 */
export const MACAW_FAMILY_HERO_MEDIA: MediaAsset = {
  src: "/images/guides/ara/ara-overview-hero.jpg",
  alt: {
    ru: "Пара королевских попугаев Ара в сумерках тропического леса — Энциклопедия ParroVibe",
    uz: "Tropik o‘rmon oqshomidagi juft Ara to‘tilari — ParroVibe Ensiklopediyasi",
    en: "Pair of Royal Macaws in nocturnal rainforest twilight — ParroVibe Encyclopedia",
  },
  aspectRatio: "16:9",
  formatHint:
    "16:9 полноэкранный темный кадр: попугаи Ара справа, глубокая тень #06110D слева (1920×1080 px)",
};

export const MACAW_VARIETIES: MacawVarietyGuide[] = [
  {
    id: "macaw-blue-and-gold",
    slug: "blue-and-gold",
    indexNumber: "01",
    lineage: "pure",
    displayWord: "ARARAUNA",
    chromaticColors: ["#00C2FF", "#4ADE80", "#F59E0B"],
    themeAccent: "turquoise",
    name: {
      ru: "Сине-желтый Ара",
      uz: "Ko‘k-sariq Ara",
      en: "Blue-and-Gold Macaw",
    },
    shortName: {
      ru: "Сине-желтый",
      uz: "Ko‘k-sariq",
      en: "Blue-and-Gold",
    },
    heroHeadline: {
      ru: "БИРЮЗОВАЯ КЛАССИКА\nТРОПИЧЕСКОЙ АМАЗОНИИ",
      uz: "AMAZONIYA MOVIY\nVA ZA’FARON AFSONASI",
      en: "SAPPHIRE & SAFFRON\nHEART OF AMAZONIA",
    },
    latinOrFormula: "Ara ararauna",
    originOrBreeding: {
      ru: "Влажные галерейные леса бассейна Амазонки, Венесуэлы, Бразилии и Перу",
      uz: "Amazonka havzasi, Venesuela, Braziliya va Peru tropik o‘rmonlari",
      en: "Tropical gallery rainforests of Amazonia, Venezuela, Brazil & Peru",
    },
    heroQuote: {
      ru: "Самый общительный, артистичный и легко обучаемый представитель рода Ara — идеальный первый крупный Ара для активной семьи.",
      uz: "Ara urug‘ining eng kirishimli, artistona va tez o‘rganuvchi vakili — faol oila uchun eng mukammal birinchi yirik Ara.",
      en: "The most outgoing, comedic, and trainable ambassador of genus Ara—celebrated worldwide as the premier family Macaw.",
    },
    heroImage: {
      src: "/images/guides/ara/blue-and-gold-hero.jpg",
      alt: {
        ru: "Сине-желтый Ара (Ara ararauna) крупным планом на фоне ночных джунглей",
        uz: "Ko‘k-sariq Ara (Ara ararauna) tungi o‘rmon fonida yirik planda",
        en: "Blue-and-Gold Macaw (Ara ararauna) close-up portrait in dark jungle shadow",
      },
      aspectRatio: "16:9",
      formatHint:
        "16:9 портрет Сине-желтого Ара справа на глубоком темном фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "80–88 см",
      uz: "80–88 sm",
      en: "80–88 cm",
    },
    wingspan: {
      ru: "104–114 см",
      uz: "104–114 sm",
      en: "104–114 cm",
    },
    weight: {
      ru: "950–1 250 г",
      uz: "950–1 250 g",
      en: "950–1,250 g",
    },
    lifespan: {
      ru: "50–65 лет",
      uz: "50–65 yil",
      en: "50–65 years",
    },
    gentlenessScore: 4,
    talkingAbility: 4,
    noiseLevel: 4,
    spaceRequirement: 4,
    plumageSignature: [
      {
        ru: "Бирюзово-лазурная спина, крылья и верх хвоста в контрасте с теплым шафраново-желтым брюшком",
        uz: "Firuza-moviy qanot va orqa patlari iliq za’faron-sariq ko‘krak bilan uyg‘unlashgan",
        en: "Iridescent turquoise-sapphire back and wings paired with a rich saffron-gold breast",
      },
      {
        ru: "Изумрудно-зеленая «корона» на лбу и бархатный черный «галстук» под подклювьем",
        uz: "Peshonasida zumrad-yashil toj va tumshuq ostida qora baxmal hoshiya",
        en: "Emerald-green forehead crown accented by a matte black feathered throat bib",
      },
      {
        ru: "Полностью черный серповидный клюв и белые щеки с аккуратными линиями мелких черных перышек (при волнении кожа щек розовеет!)",
        uz: "To‘liq qora egri tumshuq va hayajonlanganda pushti tusga kiruvchi oq yonoq terisi",
        en: "All-black curved beak and creamy white cheek skin traced with black feather lines that blush pink when excited",
      },
    ],
    temperamentDeepDive: {
      ru: "Сине-желтый Ара — прирожденный экстраверт и комик. Он обожает находиться в центре семейных событий, легко разучивает акробатические трюки (раскрытие крыльев по жесту, переворот на руке, укладка предметов в корзину) и отличается самой четкой речью среди всех Ара. Умеет буквально «краснеть» щеками от радости при виде любимого человека.",
      uz: "Ko‘k-sariq Ara — tug‘ma ekstravert va quvnoq san’atkor. Oila davrasida bo‘lishni yaxshi ko‘radi, qanot yozish va turli akrobatik mashqlarni tez o‘zlashtiradi hamda Aralar orasida eng aniq so‘zlashuv qobiliyatiga ega. Sevimli insonini ko‘rganda oq yonoqlari quvonchdan pushti rangga kiradi.",
      en: "An exuberant extrovert and natural comedian, the Blue-and-Gold thrives at the center of family life. Quick to master cue-based tricks and boasting the clearest speech clarity among large Macaws, its bare white cheeks visibly blush soft pink with affection.",
    },
    idealOwnerProfile: {
      ru: "Идеальный выбор для семьи или владельца, который впервые заводит крупного Ара и ищет жизнерадостного, открытого к обучению и общительного компаньона.",
      uz: "Ilk bor yirik Ara boqmoqchi bo‘lgan, quvnoq va mashg‘ulotlarga qiziquvchan hamroh izlayotgan oilalar uchun eng to‘g‘ri tanlov.",
      en: "Best suited for active families or first-time large-Macaw guardians seeking an adaptable, playful, trick-loving companion.",
    },
    dietAndCareSpecifics: {
      ru: "Основа: ParroVibe Daily Balance + 15–20% орехово-фруктового микса Rainforest Nut & Fruit (грецкий орех, миндаль, кедровый орех) + оранжевые овощи (тыква, морковь, чили) для яркости шафранового пера. Ежедневные погрызушки из яблони или ивы обязательны.",
      uz: "Ratsion asosi: ParroVibe Daily Balance + 15–20% Rainforest Nut & Fruit yong‘oqli miksi hamda pat yorqinligi uchun qovoq, sabzi va qizil qalampir. Har kuni kemirish uchun tabiiy yog‘och bo‘lishi zarur.",
      en: "Core diet: ParroVibe Daily Balance + 15–20% Rainforest Nut & Fruit (raw walnuts, almonds, pine nuts) plus beta-carotene vegetables (pumpkin, chili, carrot) to nourish saffron plumage.",
    },
  },
  {
    id: "macaw-scarlet",
    slug: "scarlet",
    indexNumber: "02",
    lineage: "pure",
    displayWord: "SCARLET",
    chromaticColors: ["#FF4D2E", "#FACC15", "#2563EB"],
    themeAccent: "coral",
    name: {
      ru: "Красный Ара (Скарлет)",
      uz: "Qizil Ara (Skarlet)",
      en: "Scarlet Macaw",
    },
    shortName: {
      ru: "Скарлет",
      uz: "Skarlet",
      en: "Scarlet",
    },
    heroHeadline: {
      ru: "ОГНЕННЫЙ СИМВОЛ\nДИКИХ ДЖУНГЛЕЙ",
      uz: "TROPİK O‘RMONLARNING\nOLOVLI TIMSOLI",
      en: "PURE SCARLET FIRE\nOF THE RAINFOREST",
    },
    latinOrFormula: "Ara macao",
    originOrBreeding: {
      ru: "Низинные тропические леса Центральной Америки (Коста-Рика, Гондурас — национальная птица) и Амазонии",
      uz: "Markaziy Amerika (Kosta-Rika, Gonduras milliy qushi) va Amazonka pasttekislik o‘rmonlari",
      en: "Lowland humid rainforests of Central America (National Bird of Honduras) & the Amazon Basin",
    },
    heroQuote: {
      ru: "Живое пламя тропиков: алое тело, ослепительно-желтый пояс на крыльях и сапфировые маховые перья в сочетании с бесстрашным интеллектом.",
      uz: "Tropiklarning tirik alangasi: yorqin qizil tana, qanot o‘rtasidagi quyoshdek sariq chiziq va sapfir patlar hamda jasur intellekt.",
      en: "Living rainforest flame—vermilion plumage, a dazzling sun-yellow wing band, and cobalt flight feathers housing a fearless intellect.",
    },
    heroImage: {
      src: "/images/guides/ara/scarlet-hero.jpg",
      alt: {
        ru: "Красный Ара Скарлет (Ara macao) с желто-синим крылом на темной ветке",
        uz: "Sariq-ko‘k qanotli Qizil Ara Skarlet (Ara macao) tungi o‘rmon fonida",
        en: "Scarlet Macaw (Ara macao) displaying red, yellow, and blue plumage in dark jungle",
      },
      aspectRatio: "16:9",
      formatHint:
        "16:9 портрет Красного Ара Скарлет (желтая полоса на крыле, чистые белые щеки) на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "84–90 см",
      uz: "84–90 sm",
      en: "84–90 cm",
    },
    wingspan: {
      ru: "105–120 см",
      uz: "105–120 sm",
      en: "105–120 cm",
    },
    weight: {
      ru: "950–1 150 г",
      uz: "950–1 150 g",
      en: "950–1,150 g",
    },
    lifespan: {
      ru: "50–70 лет",
      uz: "50–70 yil",
      en: "50–70 years",
    },
    gentlenessScore: 3,
    talkingAbility: 3,
    noiseLevel: 5,
    spaceRequirement: 5,
    plumageSignature: [
      {
        ru: "Главное отличие от Зеленокрылого Ара: широкая ЯРКО-ЖЕЛТАЯ полоса посередине крыла с тонкой зеленой окантовкой на сгибе",
        uz: "Yashil qanotli Aradan asosiy farqi: qanot o‘rtasidagi keng YORQIN SARIQ chiziq",
        en: "Key distinction from Green-Winged Macaws: a broad, blazing SUN-YELLOW median wing band",
      },
      {
        ru: "Гладкая кремово-белая кожа щек ПРАКТИЧЕСКИ БЕЗ красных перьевых полосок вокруг глаз",
        uz: "Ko‘z atrofida qizil pat chiziqlari bo‘lmagan silliq oq-krem yonoq terisi",
        en: "Smooth bare ivory-white facial cheek patch completely free of red feather lines",
      },
      {
        ru: "Двухцветный клюв (верхняя часть цвета слоновой кости с темным уголком, нижняя — обсидианово-черная) и очень длинный ступенчатый алый хвост",
        uz: "Ikki rangli tumshuq (yuqorisi fil suyagi rangida, pastkisi qora) va juda uzun qizil dum",
        en: "Bi-colored beak (horn-ivory upper maxilla, jet-black lower mandible) and extra-long scarlet tail streamers",
      },
    ],
    temperamentDeepDive: {
      ru: "Скарлет — яркая, гордая и темпераментная личность с молниеносной реакцией и пытливым умом. Ручной выкормыш Скарлета невероятно предан, смел и любознателен, но всегда проверяет уверенность владельца: ему нужны четкие, добрые правила, ежедневные головоломки и уважительное партнерство без сюсюканья и страха.",
      uz: "Skarlet — g‘ururli, chaqqon va o‘tkir aqlga ega yorqin shaxsiyat. Qo‘lda boqilgan Skarlet egasiga nihoyatda sadoqatli bo‘ladi, biroq xotirjam qat’iyat, aniq tartib va har kuni yangi intellektual o‘yinchoqlarni talab qiladi.",
      en: "Bold, proud, and razor-sharp, the Scarlet Macaw possesses fiery curiosity and theatrical presence. Hand-reared Scarlets bond passionately when guided with calm, confident leadership, daily puzzle challenges, and clear boundaries.",
    },
    idealOwnerProfile: {
      ru: "Для уверенного, вовлеченного владельца, который восхищается ярким лидерским темпераментом птицы и готов уделять время ежедневным тренировкам.",
      uz: "Qush bilan muntazam shug‘ullanishga tayyor, o‘ziga ishongan va faol xarakterli to‘tilarni yoqtiruvchi insonlar uchun.",
      en: "Ideal for confident, engaged keepers who appreciate high-spirited intelligence and enjoy daily positive-reinforcement training.",
    },
    dietAndCareSpecifics: {
      ru: "Повышенная потребность в полезных жирах (макадамия, грецкий и бразильский орех из микса ParroVibe Rainforest Nut & Fruit) и бета-каротине. Обязательны частые тропические спа-купания для эластичности длинного хвостового пера.",
      uz: "Makadamiya va yong‘oq kabi foydali yog‘lar (ParroVibe Rainforest Nut & Fruit) hamda uzun dum patlari jilosi uchun muntazam tropik spa-cho‘milish zarur.",
      en: "Requires higher healthy lipids (macadamia, Brazil nut, walnut in ParroVibe Rainforest Nut & Fruit) and frequent warm mist baths for long tail feathers.",
    },
  },
  {
    id: "macaw-green-winged",
    slug: "green-winged",
    indexNumber: "03",
    lineage: "pure",
    displayWord: "CHLOROPTERUS",
    chromaticColors: ["#E11D48", "#4ADE80", "#00C2FF"],
    themeAccent: "coral",
    name: {
      ru: "Зеленокрылый Ара",
      uz: "Yashil qanotli Ara",
      en: "Green-Winged Macaw",
    },
    shortName: {
      ru: "Зеленокрылый",
      uz: "Yashil qanotli",
      en: "Green-Winged",
    },
    heroHeadline: {
      ru: "НЕЖНЫЙ РУБИНОВЫЙ\nГИГАНТ ЮЖНОЙ АМЕРИКИ",
      uz: "JANUBIY AMERIKANING\nMULOYIM YOQUT BAHODIRI",
      en: "THE RUBY & EMERALD\nGENTLE GIANT",
    },
    latinOrFormula: "Ara chloropterus",
    originOrBreeding: {
      ru: "Тропические леса Колумбии, Венесуэлы, Гвианы, Бразилии и северной Аргентины",
      uz: "Kolumbiya, Venesuela, Braziliya va shimoliy Argentina tropik o‘rmonlari",
      en: "Forested river basins of Colombia, Venezuela, Brazil & northern Argentina",
    },
    heroQuote: {
      ru: "Второй по величине Ара на Земле после Гиацинтового — прославленный во всем мире своим удивительно мягким, терпеливым и ласковым нравом.",
      uz: "Giatsint Aradan keyingi eng yirik vakil — butun dunyoda o‘zining hayratlanarli darajada vazmin, sabrli va mehribon fe’l-atvori bilan mashhur.",
      en: "Second in stature only to the Hyacinth—revered by aviculturists globally as the 'Gentle Giant' for its patient, affectionate soul.",
    },
    heroImage: {
      src: "/images/guides/ara/green-winged-hero.jpg",
      alt: {
        ru: "Зеленокрылый Ара (Ara chloropterus) с рубиновым пером и красными линиями на щеке",
        uz: "Yashil qanotli Ara (Ara chloropterus) — yoqut va zumrad patlar",
        en: "Green-Winged Macaw (Ara chloropterus) close-up showing red facial feather lines and emerald wing",
      },
      aspectRatio: "16:9",
      formatHint:
        "16:9 портрет Зеленокрылого Ара (красные линии на щеке, зеленая полоса крыла без желтого) на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "90–96 см",
      uz: "90–96 sm",
      en: "90–96 cm",
    },
    wingspan: {
      ru: "115–126 см",
      uz: "115–126 sm",
      en: "115–126 cm",
    },
    weight: {
      ru: "1 150–1 550 г",
      uz: "1 150–1 550 g",
      en: "1,150–1,550 g",
    },
    lifespan: {
      ru: "55–75 лет",
      uz: "55–75 yil",
      en: "55–75 years",
    },
    gentlenessScore: 5,
    talkingAbility: 3,
    noiseLevel: 4,
    spaceRequirement: 5,
    plumageSignature: [
      {
        ru: "Благородный темно-рубиновый (винно-красный) цвет головы и груди — заметно глубже и темнее, чем алый у Скарлета",
        uz: "To‘q yoqut-qizil bosh va ko‘krak patlari — Skarletnikidan ancha chuqurroq va to‘yingan rangda",
        en: "Deep crimson-garnet head and breast plumage—richer and darker than the Scarlet Macaw's bright vermilion",
      },
      {
        ru: "Широкая ИЗУМРУДНО-ЗЕЛЕНАЯ полоса посередине крыла (полное отсутствие желтых перьев!), переходящая в небесно-синий",
        uz: "Qanot o‘rtasida keng ZUMRAD-YASHIL chiziq (sariq patlar umuman yo‘q!) va moviy uchish patlari",
        en: "Broad EMERALD-GREEN median wing band (strictly zero yellow feathers!) flowing into cerulean-blue primaries",
      },
      {
        ru: "Фирменные концентрические ряды мелких КРАСНЫХ перышек на белой коже щек и особо массивная голова со светлым надклювьем",
        uz: "Oq yonoq terisida mayda QIZIL patlardan iborat chiziqlar va yirik salobatli bosh tuzilishi",
        en: "Distinctive concentric rows of fine RED feathers etched across the bare white cheeks and a monumental head/beak",
      },
    ],
    temperamentDeepDive: {
      ru: "При самом внушительном клюве среди рода Ara Зеленокрылый Ара парадоксально является самым деликатным и уравновешенным. В отличие от взрывного Скарлета, он не склонен к резким перепадам настроения, обожает спокойные объятия, неспешно изучает мир и очень бережно взаимодействует с руками владельца.",
      uz: "Katta va kuchli tumshug‘iga qaramay, Yashil qanotli Ara tabiatdan eng muloyim va vazmin to‘tidir. U keskin kayfiyat o‘zgarishiga moyil emas, sokin erkalashni, bilakda o‘tirib muloqot qilishni juda yaxshi ko‘radi.",
      en: "Despite wielding one of the largest beaks in the parrot world, the Green-Winged Macaw is famously serene, cuddle-loving, and emotionally steady—earning its universal nickname as the Gentle Giant.",
    },
    idealOwnerProfile: {
      ru: "Для ценителей статусных, спокойных и максимально ласковых птиц при наличии просторного дома или больших апартаментов.",
      uz: "Keng xonadon yoki xususiy uyga ega, salobatli, sokin va nihoyatda mehribon qushni orzu qiluvchilar uchun.",
      en: "Perfect for spacious residences seeking calm majesty, deep emotional warmth, and steady family companionship.",
    },
    dietAndCareSpecifics: {
      ru: "Нуждается в самых толстых деревянных жердочках (диаметр 5–7 см), усиленном вольере из прута 5 мм и ежедневном раскалывании орехов макадамия и грецкого ореха в скорлупе для тренировки мощной челюсти.",
      uz: "Diametri 5–7 sm bo‘lgan yo‘g‘on qo‘noqlar, 5 mm simli mustahkam volyer hamda kuchli tumshug‘i uchun har kuni po‘choqli makadamiya va yong‘oq zarur.",
      en: "Requires thick 5–7 cm hardwood perches, 5 mm-gauge steel aviary bars, and daily shell-on macadamia/walnuts for jaw conditioning.",
    },
  },
  {
    id: "macaw-hyacinth",
    slug: "hyacinth",
    indexNumber: "04",
    lineage: "pure",
    displayWord: "HYACINTH",
    chromaticColors: ["#3B82F6", "#00C2FF", "#FACC15"],
    themeAccent: "turquoise",
    name: {
      ru: "Гиацинтовый Ара",
      uz: "Giatsint Ara",
      en: "Hyacinth Macaw",
    },
    shortName: {
      ru: "Гиацинтовый",
      uz: "Giatsint",
      en: "Hyacinth",
    },
    heroHeadline: {
      ru: "КОБАЛЬТОВЫЙ МОНАРХ\nМИРА ПОПУГАЕВ",
      uz: "TO‘TILAR OLAMINING\nKOBALT QIROLI",
      en: "COBALT SOVEREIGN\nOF THE AVIAN WORLD",
    },
    latinOrFormula: "Anodorhynchus hyacinthinus",
    originOrBreeding: {
      ru: "Пальмовые саванны Пантанала и Серрадо (Бразилия, Боливия, Парагвай)",
      uz: "Pantanal va Serrado palma savannalari (Braziliya, Boliviya, Paragvay)",
      en: "Palm savannas & Pantanal wetlands of Brazil, Bolivia & Paraguay",
    },
    heroQuote: {
      ru: "Самый крупный летающий попугай на планете Земля длиной до одного метра: королевский индиго-кобальт и обезоруживающе добрая улыбка.",
      uz: "Sayyoramizdagi eng yirik uchuvchi to‘ti (uzunligi 1 metrgacha): qirollik kobalt rangi va maftunkor samimiy nigoh.",
      en: "Earth’s largest flying parrot—reaching one full meter in length with royal indigo plumage and an unforgettable golden-rimmed smile.",
    },
    heroImage: {
      src: "/images/guides/ara/hyacinth-hero.jpg",
      alt: {
        ru: "Гиацинтовый Ара (Anodorhynchus hyacinthinus) с кобальтовым пером и желтыми кольцами у глаз",
        uz: "Kobalt patli Giatsint Ara (Anodorhynchus hyacinthinus) yirik planda",
        en: "Hyacinth Macaw (Anodorhynchus hyacinthinus) portrait with cobalt feathers and yellow eye ring",
      },
      aspectRatio: "16:9",
      formatHint:
        "16:9 портрет Гиацинтового Ара (кобальтово-синий с желтым кольцом у глаза и подклювья) на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "95–100 см",
      uz: "95–100 sm",
      en: "95–100 cm",
    },
    wingspan: {
      ru: "125–140 см",
      uz: "125–140 sm",
      en: "125–140 cm",
    },
    weight: {
      ru: "1 300–1 700 г",
      uz: "1 300–1 700 g",
      en: "1,300–1,700 g",
    },
    lifespan: {
      ru: "50–70 лет",
      uz: "50–70 yil",
      en: "50–70 years",
    },
    gentlenessScore: 5,
    talkingAbility: 2,
    noiseLevel: 4,
    spaceRequirement: 5,
    plumageSignature: [
      {
        ru: "Монохромное глубокое кобальтово-индиговое оперение всего тела без единого зеленого или красного пера",
        uz: "Butun tanasi bo‘ylab tekis va chuqur kobalt-indigo ko‘k patlar",
        en: "Uniform, velvety cobalt-hyacinth blue plumage across crown, breast, wings, and tail",
      },
      {
        ru: "Ярко-желтые кольца голой кожи вокруг темных выразительных глаз и желтый полумесяц вдоль основания подклювья, создающий эффект «улыбки»",
        uz: "Qora ko‘zlari atrofida yorqin sariq halqa va tumshuq asosida tabassumni eslatuvchi sariq yarim oy",
        en: "Iconic bright lemon-yellow bare skin eye-rings and yellow lower-mandible crescents creating a permanent warm smile",
      },
      {
        ru: "Гигантский черный клюв с силой сжатия свыше 20 атмосфер (способен легко расколоть скорлупу кокоса и ореха макадамия)",
        uz: "Makadamiya va kokos po‘chog‘ini oson chaqa oladigan ulkan qora tumshuq",
        en: "Monumental jet-black beak engineered by evolution to crack rock-hard palm nuts and macadamias effortlessly",
      },
    ],
    temperamentDeepDive: {
      ru: "Вопреки грозному размеру клюва, Гиацинтовый Ара — воплощение добродушия, спокойного юмора и нежности. Они обожают играть лежа на спине, трепетно привязываются к семье и редко проявляют территориальную агрессию. Коллекционная редкость мирового уровня (CITES Appendix I — доступен только по индивидуальному предзаказу из сертифицированных питомников).",
      uz: "Ulkan o‘lchamiga qaramay, Giatsint Ara nihoyatda ko‘ngilchan, muloyim va o‘ynoqi qushdir. Dunyo bo‘yicha eng noyob kolleksion tur hisoblanadi (CITES I ilovasi — faqat maxsus individual buyurtma asosida).",
      en: "Despite possessing the strongest beak in the avian kingdom, Hyacinths are famously sweet-natured, affectionate, and playfully puppy-like. An ultra-rare CITES I treasure available strictly via bespoke sanctuary inquiry.",
    },
    idealOwnerProfile: {
      ru: "Для опытных ценителей и владельцев загородных резиденций со специализированным авиарием из нержавеющей стали.",
      uz: "Zanglamas po‘latdan maxsus keng volyer-xonaga ega tajribali kolleksionerlar va xususiy rezidensiya egalari uchun.",
      en: "Reserved for dedicated connoisseurs with stainless-steel walk-in aviaries and deep commitment to specialized palm-nut nutrition.",
    },
    dietAndCareSpecifics: {
      ru: "Уникальный высокожировой и низкобелковый обмен веществ: ежедневная норма орехов макадамия, бразильского ореха, кокоса и пальмовых плодов значительно выше, чем у любых других попугаев. Обычные клетки разгибает — требуется только сварная нержавеющая сталь.",
      uz: "Maxsus yuqori yog‘li ratsion talab etadi: har kuni makadamiya, Braziliya yong‘og‘i va kokos zarur. Volyer faqat payvandlangan qalin zanglamas po‘latdan bo‘lishi shart.",
      en: "Unique high-lipid metabolism requiring daily whole macadamia nuts, coconut, and Brazil nuts—housed exclusively in heavy welded stainless-steel aviaries.",
    },
  },
  {
    id: "macaw-harlequin",
    slug: "harlequin",
    indexNumber: "05",
    lineage: "hybrid_f1",
    parentage: {
      parentASlug: "blue-and-gold",
      parentAName: {
        ru: "Сине-желтый Ара",
        uz: "Ko‘k-sariq Ara",
        en: "Blue-and-Gold Macaw",
      },
      parentBSlug: "green-winged",
      parentBName: {
        ru: "Зеленокрылый Ара",
        uz: "Yashil qanotli Ara",
        en: "Green-Winged Macaw",
      },
      generationBadge: "F1 Hybrid (50% × 50%)",
      geneticsNote: {
        ru: "Гибрид первого поколения: сочетает игривый артистизм и разговорчивость Сине-желтого Ара с легендарным спокойствием Зеленокрылого «нежного гиганта».",
        uz: "Birinchi avlod gibridi: Ko‘k-sariq Araning quvnoq artistizmi va so‘zlashuv qobiliyatini Yashil qanotli Araning vazmin muloyimligi bilan birlashtiradi.",
        en: "First-generation F1 cross uniting the Blue-and-Gold’s comedic trainability with the Green-Winged Macaw’s serene Gentle Giant poise.",
      },
    },
    displayWord: "HARLEQUIN",
    chromaticColors: ["#FF5A36", "#00C2FF", "#4ADE80"],
    themeAccent: "coral",
    name: {
      ru: "Ара Арлекин (Гибрид F1)",
      uz: "Ara Arlekin (F1 Gibrid)",
      en: "Harlequin Macaw (F1 Hybrid)",
    },
    shortName: {
      ru: "Арлекин",
      uz: "Arlekin",
      en: "Harlequin",
    },
    heroHeadline: {
      ru: "АРЛЕКИН: КОРАЛЛ, БИРЮЗА\nИ ИДЕАЛЬНЫЙ БАЛАНС ХАРАКТЕРА",
      uz: "ARLEKİN: MARJON, FİRUZA\nVA MUKAMMAL XARAKTER UYG‘UNLIGI",
      en: "HARLEQUIN: CORAL, TURQUOISE\n& BALANCED TEMPERAMENT",
    },
    latinOrFormula: "Ara ararauna × Ara chloropterus",
    originOrBreeding: {
      ru: "Селекционный гибрид F1 первого поколения (Сине-желтый Ара × Зеленокрылый Ара)",
      uz: "Birinchi avlod F1 seleksion gibridi (Ko‘k-sariq Ara × Yashil qanotli Ara)",
      en: "First-generation F1 avicultural hybrid (Blue-and-Gold × Green-Winged Macaw)",
    },
    heroQuote: {
      ru: "Самый востребованный гибридный Ара в мире: ни один Арлекин не повторяет рисунок пера другого, а характер берет лучшее от обоих родителей.",
      uz: "Dunyodagi eng mashhur gibrid Ara: har bir Arlekinning pat naqshi betakror, fe’l-atvori esa ikkala ota-onaning eng yaxshi jihatlarini olgan.",
      en: "The world’s most sought-after hybrid Macaw—every fledgling wears a one-of-a-kind painterly palette paired with deeply affectionate intelligence.",
    },
    heroImage: {
      src: "/images/guides/ara/harlequin-hero.jpg",
      alt: {
        ru: "Гибридный Ара Арлекин с медно-коралловой грудью и бирюзово-зелеными крыльями",
        uz: "Marjon-to‘q sariq ko‘krakli va firuza-yashil qanotli Ara Arlekin",
        en: "Harlequin Macaw hybrid portrait displaying burnt coral chest and turquoise-emerald wings",
      },
      aspectRatio: "16:9",
      formatHint:
        "16:9 портрет Ара Арлекин (кораллово-медная грудь, бирюзово-зеленое крыло) на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "86–94 см",
      uz: "86–94 sm",
      en: "86–94 cm",
    },
    wingspan: {
      ru: "110–122 см",
      uz: "110–122 sm",
      en: "110–122 cm",
    },
    weight: {
      ru: "1 050–1 400 г",
      uz: "1 050–1 400 g",
      en: "1,050–1,400 g",
    },
    lifespan: {
      ru: "50–70 лет",
      uz: "50–70 yil",
      en: "50–70 years",
    },
    gentlenessScore: 5,
    talkingAbility: 4,
    noiseLevel: 4,
    spaceRequirement: 5,
    plumageSignature: [
      {
        ru: "Насыщенная тыквенно-коралловая и медно-алая грудь с живописными золотисто-оливковыми переливами по бокам",
        uz: "Mis-marjon va to‘q olovrang ko‘krak patlari yon tomonlarda zaytun-oltin tusga o‘tadi",
        en: "Rich burnt-coral and copper-orange breast plumage with painterly olive-amber shading along the flanks",
      },
      {
        ru: "Крылья глубокого бирюзово-сапфирового и изумрудного цвета, изумрудно-бирюзовая шапочка на лбу, переходящая в коралловый затылок",
        uz: "Firuza-sapfir va zumrad qanotlar, peshonasida yashil-moviy toj va marjonrang bo‘yin",
        en: "Deep turquoise-sapphire and emerald wings crowned by a teal-green forehead fading into a coral nape",
      },
      {
        ru: "Двухцветный или дымчато-роговой клюв (наследие обоих видов) и выразительные красновато-темные линии перышек на белых щеках",
        uz: "Tutun-fil suyagi tusli ikki rangli tumshuq va oq yonoqlarda nozik qizg‘ish-qora pat chiziqlari",
        en: "Smoky horn-and-ebony bi-tone mandible and delicate maroon-black feather lines across creamy cheeks",
      },
    ],
    temperamentDeepDive: {
      ru: "Арлекин считается «золотой серединой» психологии Ара. От отца (обычно Зеленокрылого Ара) он наследует крупную статную фигуру и философскую невозмутимость, а от матери (Сине-желтого Ара) — живое чувство юмора, любовь к танцам, трюкам и отличную способность запоминать человеческую речь.",
      uz: "Arlekin Ara psixologiyasining eng mukammal muvozanati sanaladi: Yashil qanotli Aradan salobatli qomat va vazminlikni, Ko‘k-sariq Aradan esa quvnoq o‘ynoqilik, raqsga qiziqish hamda so‘zlarni eslab qolish qobiliyatini meros qilib oladi.",
      en: "Harlequins strike an extraordinary behavioural sweet spot: inheriting the imposing stature and calm patience of the Green-Winged alongside the playful humour and vocal clarity of the Blue-and-Gold.",
    },
    idealOwnerProfile: {
      ru: "Для тех, кто мечтает об эксклюзивном по окрасу и максимально дружелюбном семейном Ара с мягким характером.",
      uz: "Betakror pat rangiga va butun oilaga mehribon, muloyim fe’l-atvorga ega eksklyuziv Ara izlayotganlar uchun.",
      en: "Tailor-made for families seeking one-of-a-kind exotic coloration paired with steady, affectionate disposition.",
    },
    dietAndCareSpecifics: {
      ru: "Рацион аналогичен крупным Ара: купаж ParroVibe Daily Balance + Rainforest Nut & Fruit (грецкий орех, миндаль, макадамия), проростки Sprout Vitality и просторный вольер от 120×90×185 см.",
      uz: "Yirik Aralar ratsioni: ParroVibe Daily Balance + Rainforest Nut & Fruit yong‘oqli aralashmasi, Sprout Vitality kurtaklari va 120×90×185 sm+ keng volyer.",
      en: "Thrives on ParroVibe Daily Balance + Rainforest Nut & Fruit reserve, morning Sprout Vitality, and a spacious 120×90×185 cm+ aviary.",
    },
  },
  {
    id: "macaw-catalina",
    slug: "catalina",
    indexNumber: "06",
    lineage: "hybrid_f1",
    parentage: {
      parentASlug: "scarlet",
      parentAName: {
        ru: "Красный Ара (Скарлет)",
        uz: "Qizil Ara (Skarlet)",
        en: "Scarlet Macaw",
      },
      parentBSlug: "blue-and-gold",
      parentBName: {
        ru: "Сине-желтый Ара",
        uz: "Ko‘k-sariq Ara",
        en: "Blue-and-Gold Macaw",
      },
      generationBadge: "F1 Hybrid (50% × 50%)",
      geneticsNote: {
        ru: "Знаменитый «Радужный Ара» F1: берет тропический огненный окрас Скарлета, но значительно смягчает его нрав благодаря дружелюбной генетике Сине-желтого Ара.",
        uz: "Mashhur «Kamalak Ara» F1: Skarletning olovli ranglarini olgan holda, Ko‘k-sariq Ara genlari tufayli ancha muloyim va kirishimli tabiatga ega bo‘ladi.",
        en: "Known affectionately as the 'Rainbow Macaw'—capturing the Scarlet’s fiery spectrum while softening its intensity with Blue-and-Gold warmth.",
      },
    },
    displayWord: "CATALINA",
    chromaticColors: ["#FF6B2B", "#84CC16", "#00C2FF"],
    themeAccent: "botanical",
    name: {
      ru: "Ара Каталина (Гибрид F1)",
      uz: "Ara Katalina (F1 Gibrid)",
      en: "Catalina Macaw (F1 Hybrid)",
    },
    shortName: {
      ru: "Каталина",
      uz: "Katalina",
      en: "Catalina",
    },
    heroHeadline: {
      ru: "КАТАЛИНА: ЖИВАЯ РАДУГА\nОГНЯ И ИЗУМРУДА",
      uz: "KATALİNA: OLOV VA ZUMRADNING\nKAMALAK UYG‘UNLIGI",
      en: "CATALINA: LIVING RAINBOW\nOF FLAME & EMERALD",
    },
    latinOrFormula: "Ara macao × Ara ararauna",
    originOrBreeding: {
      ru: "Селекционный гибрид F1 первого поколения (Красный Ара Скарлет × Сине-желтый Ара)",
      uz: "Birinchi avlod F1 seleksion gibridi (Qizil Ara Skarlet × Ko‘k-sariq Ara)",
      en: "First-generation F1 avicultural hybrid (Scarlet Macaw × Blue-and-Gold Macaw)",
    },
    heroQuote: {
      ru: "Семицветный градиент оперения от пламенного мандарина до лайма и сапфира в сочетании с острым умом и отзывчивым характером.",
      uz: "Olovrang mandarindan tortib laym va sapfirgacha bo‘lgan yetti rangli pat jilosi hamda sezgir, zukkolar xarakteri.",
      en: "A seven-hue gradient from fiery tangerine to botanical lime and sapphire, driven by quick intelligence and responsive bonding.",
    },
    heroImage: {
      src: "/images/guides/ara/catalina-hero.jpg",
      alt: {
        ru: "Гибридный Ара Каталина с пламенно-оранжевой грудью и зелено-синими крыльями",
        uz: "Olovrang-amber ko‘krakli va zumrad-moviy qanotli Ara Katalina",
        en: "Catalina Macaw hybrid close-up with flame-orange chest and emerald-turquoise wings",
      },
      aspectRatio: "16:9",
      formatHint:
        "16:9 портрет Ара Каталина (огненно-оранжевая грудь, изумрудно-золотисто-синее крыло) на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "84–90 см",
      uz: "84–90 sm",
      en: "84–90 cm",
    },
    wingspan: {
      ru: "106–118 см",
      uz: "106–118 sm",
      en: "106–118 cm",
    },
    weight: {
      ru: "950–1 250 г",
      uz: "950–1 250 g",
      en: "950–1,250 g",
    },
    lifespan: {
      ru: "50–68 лет",
      uz: "50–68 yil",
      en: "50–68 years",
    },
    gentlenessScore: 4,
    talkingAbility: 4,
    noiseLevel: 4,
    spaceRequirement: 4,
    plumageSignature: [
      {
        ru: "Светящаяся пламенно-оранжевая и янтарная грудь (теплее и мягче чистого красного у Скарлета)",
        uz: "Yorqin olovrang-kahrabo ko‘krak (Skarletning qizil rangidan iliqroq va yumshoqroq)",
        en: "Glowing sunset-tangerine and warm amber breast feathers spanning neck to undertail",
      },
      {
        ru: "Широкий изумрудно-оливковый и лаймовый плащ на плечах и спине, плавно перетекающий в кобальтово-бирюзовые маховые перья",
        uz: "Yelka va orqasida zumrad-laym patlar moviy-sapfir uchish patlariga ravon o‘tadi",
        en: "Broad emerald-olive and sunlit lime upper wing mantle cascading into cobalt-turquoise flight feathers",
      },
      {
        ru: "Тонкие темные перьевые штрихи на кремовых щеках и мраморный черно-роговой клюв",
        uz: "Kremrang yonoqlarda ingichka pat chiziqlari va marmarsimon ikki rangli tumshuq",
        en: "Fine dark feather lines bordering creamy cheeks and a marbled horn-and-charcoal beak",
      },
    ],
    temperamentDeepDive: {
      ru: "Многие мечтают о многоцветности Скарлета, но опасаются его своенравного характера — и именно Каталина решает эту задачу. Она гораздо охотнее идет на контакт со всеми членами семьи, обожает танцевать, быстро схватывает голосовые интонации и отличается высокой эмоциональной отзывчивостью.",
      uz: "Skarletning yorqin ko‘p rangli ko‘rinishini yoqtiradigan, ammo yumshoqroq va butun oila bilan tez til topishadigan qush izlayotganlar uchun Katalina eng ajoyib yechimdir.",
      en: "For admirers of the Scarlet Macaw’s polychrome brilliance who prefer a more forgiving, family-social disposition, the Catalina delivers radiant beauty with quick, eager bonding.",
    },
    idealOwnerProfile: {
      ru: "Для активных семей, ценящих редкий многоцветный окрас, артистизм, обучение трюкам и живой диалог с птицей.",
      uz: "Kamalakdek noyob pat rangi, turlicha mashqlar o‘rgatish va jonli muloqotni qadrlaydigan oilalar uchun.",
      en: "Suited to active households seeking dramatic rainbow plumage, trick enthusiasm, and outgoing affection.",
    },
    dietAndCareSpecifics: {
      ru: "Сбалансированный рацион ParroVibe Daily Balance + Rainforest Nut & Fruit, много свежей зелени, моркови, папайи и граната для сохранения яркости оранжево-изумрудного градиента пера.",
      uz: "ParroVibe Daily Balance + Rainforest Nut & Fruit aralashmasi hamda olovrang-zumrad patlar jilosi uchun anor, papayya va sabzi.",
      en: "ParroVibe Daily Balance + Rainforest Nut & Fruit enriched with papaya, pomegranate, and carrots to intensify tangerine-emerald pigmentation.",
    },
  },
  {
    id: "macaw-camelot",
    slug: "camelot",
    indexNumber: "07",
    lineage: "hybrid_f2",
    parentage: {
      parentASlug: "catalina",
      parentAName: {
        ru: "Ара Каталина (F1)",
        uz: "Ara Katalina (F1)",
        en: "Catalina Macaw (F1)",
      },
      parentBSlug: "scarlet",
      parentBName: {
        ru: "Красный Ара (Скарлет)",
        uz: "Qizil Ara (Skarlet)",
        en: "Scarlet Macaw",
      },
      generationBadge: "F2 Hybrid (75% Scarlet • 25% B&G)",
      geneticsNote: {
        ru: "Редкий гибрид второго поколения (F2): 75% генов Скарлета дают ослепительно ало-оранжевое тело и широчайшие золотисто-желтые крылья, а 25% Сине-желтого Ара сохраняют контактность.",
        uz: "Noyob ikkinchi avlod (F2) gibridi: 75% Skarlet genlari ko‘zni qamashtiruvchi qizil-olovrang tana va keng sariq qanotlarni bersa, 25% Ko‘k-sariq Ara qoni muloyimlikni saqlaydi.",
        en: "Rare second-generation F2 cross (75% Scarlet, 25% Blue-and-Gold) producing expanded sun-yellow wing shoulders over fiery coral-red plumage.",
      },
    },
    displayWord: "CAMELOT",
    chromaticColors: ["#FF4D2E", "#FACC15", "#38BDF8"],
    themeAccent: "coral",
    name: {
      ru: "Ара Камелот (Гибрид F2)",
      uz: "Ara Kamelot (F2 Gibrid)",
      en: "Camelot Macaw (F2 Hybrid)",
    },
    shortName: {
      ru: "Камелот",
      uz: "Kamelot",
      en: "Camelot",
    },
    heroHeadline: {
      ru: "КАМЕЛОТ: КОРОЛЕВСКИЙ ГИБРИД\nВТОРОГО ПОКОЛЕНИЯ",
      uz: "KAMELOT: İKKİNCHİ AVLOD\nQİROLLİK GİBRİDİ",
      en: "CAMELOT: SECOND-GENERATION\nCROWN JEWEL",
    },
    latinOrFormula: "(Ara macao × Ara ararauna) × Ara macao",
    originOrBreeding: {
      ru: "Коллекционный гибрид F2 второго поколения (Ара Каталина × Красный Ара Скарлет)",
      uz: "Ikkinchi avlod F2 kolleksion gibridi (Ara Katalina × Qizil Ara Skarlet)",
      en: "Second-generation F2 collector hybrid (Catalina Macaw × Scarlet Macaw)",
    },
    heroQuote: {
      ru: "Один из самых живописных попугаев мира: солнечный размах желто-лаймовых плеч Камелота превосходит по ширине даже природного Скарлета.",
      uz: "Dunyodagi eng go‘zal gibridlardan biri: Kamelot qanotlaridagi quyoshdek sariq-laym chiziqlar hatto tabiiy Skarletnikidan ham kengroq.",
      en: "Among the most breathtaking birds alive—its expanded golden-lime wing mantle outshines even the wild Scarlet in chromatic drama.",
    },
    heroImage: {
      src: "/images/guides/ara/camelot-hero.jpg",
      alt: {
        ru: "Гибридный Ара Камелот F2 с огненно-алой грудью и широкими желто-голубыми крыльями",
        uz: "Olovrang-qizil ko‘krakli va keng sariq-moviy qanotli Ara Kamelot F2",
        en: "Camelot Macaw F2 hybrid portrait with fiery coral-red body and broad golden-yellow and royal-blue wings",
      },
      aspectRatio: "16:9",
      formatHint:
        "16:9 портрет Ара Камелот (ало-оранжевая грудь, широкие желто-зеленые плечи крыла и синие маховые) на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "85–91 см",
      uz: "85–91 sm",
      en: "85–91 cm",
    },
    wingspan: {
      ru: "108–120 см",
      uz: "108–120 sm",
      en: "108–120 cm",
    },
    weight: {
      ru: "980–1 250 г",
      uz: "980–1 250 g",
      en: "980–1,250 g",
    },
    lifespan: {
      ru: "50–70 лет",
      uz: "50–70 yil",
      en: "50–70 years",
    },
    gentlenessScore: 4,
    talkingAbility: 4,
    noiseLevel: 4,
    spaceRequirement: 5,
    plumageSignature: [
      {
        ru: "Интенсивный кораллово-алый и пламенно-оранжевый корпус с переливами каждого пера на свету",
        uz: "Yorug‘likda tovlanuvchi yorqin marjon-qizil va olovrang ko‘krak patlari",
        en: "Luminous coral-scarlet and fiery vermilion crown and breast shimmering under directional light",
      },
      {
        ru: "Рекордно широкие солнечно-желтые и салатово-изумрудные кроющие перья крыла с электрически-синими концами",
        uz: "Qanot yelkasida juda keng quyoshdek sariq va zumrad patlar hamda yorqin ko‘k uchish patlari",
        en: "Exceptionally broad sun-yellow and chartreuse wing coverts bordered by electric royal-blue primaries",
      },
      {
        ru: "Светлое надклювье цвета слоновой кости (наследие 75% Скарлета) и почти чистые белые щеки с едва заметным пушком",
        uz: "Fil suyagi rangidagi och yuqori tumshuq (75% Skarlet merosi) va deyarli silliq oq yonoqlar",
        en: "Ivory-horn upper mandible (reflecting 75% Scarlet heritage) and clean creamy-white facial cheeks",
      },
    ],
    temperamentDeepDive: {
      ru: "Камелот обладает феноменальным любопытством и энергией: он обожает сложные интерактивные стенды, поиск спрятанных орехов и изучение жестов. Благодаря четверти генов Сине-желтого Ара он заметно мягче и уступчивее в быту, чем чистокровный Скарлет, оставаясь при этом невероятно эффектной коллекционной птицей.",
      uz: "Kamelot kuchli qiziquvchanlik va g‘ayratga to‘la: u murakkab boshqotirmalar va yashirilgan yong‘oqlarni topishni yaxshi ko‘radi. Chorak qism Ko‘k-sariq Ara qoni uni sof Skarletga qaraganda muloyimroq va oilaga tezroq moslashuvchan qiladi.",
      en: "Brimming with athletic curiosity and puzzle-solving drive, the Camelot channels high Scarlet intelligence tempered by that crucial 25% Blue-and-Gold social warmth.",
    },
    idealOwnerProfile: {
      ru: "Для эстетов и коллекционеров экзотических попугаев, ищущих редчайший тропический окрас F2 и яркий интеллект.",
      uz: "Noyob F2 tropik ranglar uyg‘unligi va yuqori intellektga ega eksklyuziv qush izlayotgan estetlar uchun.",
      en: "For avian aesthetes seeking museum-grade F2 plumage rarity combined with interactive intelligence.",
    },
    dietAndCareSpecifics: {
      ru: "Богатый каротиноидами и полезными орехами рацион (ParroVibe Rainforest Nut & Fruit + проростки Sprout Vitality), полноспектральный птичий УФ-свет для сияния желто-алого пигмента и регулярное тропическое орошение.",
      uz: "Karotinoid va yong‘oqlarga boy ratsion (ParroVibe Rainforest Nut & Fruit + Sprout Vitality), to‘liq spektrli UF-yorug‘lik va muntazam tropik cho‘milish.",
      en: "Carotenoid-rich diet (ParroVibe Rainforest Nut & Fruit + Sprout Vitality), full-spectrum avian UV-B lighting, and weekly rainforest misting.",
    },
  },
];

export function getMacawVarietyBySlug(
  slug: string
): MacawVarietyGuide | undefined {
  return MACAW_VARIETIES.find((item) => item.slug === slug);
}

export function getPureMacawVarieties(): MacawVarietyGuide[] {
  return MACAW_VARIETIES.filter((item) => item.lineage === "pure");
}

export function getHybridMacawVarieties(): MacawVarietyGuide[] {
  return MACAW_VARIETIES.filter((item) => item.lineage !== "pure");
}
