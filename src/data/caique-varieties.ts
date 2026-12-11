import type { RatingScale } from "./species-guide";
import type { LocalizedString, MediaAsset } from "./types";

/**
 * Атлас видов и подвидов рода Каик — Pionites (`/guide/caique` и `/guide/caique/[variety]`),
 * а также фотогалерея фирменного поведения каиков («Акробаты Амазонии»).
 *
 * СТРУКТУРА:
 * 1. `CAIQUE_FAMILY_HERO_MEDIA` — парная обложка обобщенного раздела `/guide/caique`.
 * 2. `CAIQUE_BEHAVIOR_MOMENTS` — 3 живых фотосюжета уникальных повадок каиков:
 *    - Борьба и жонглирование игрушками лежа на спине
 *    - «Серфинг» грудкой и щеками по мокрым листьям
 *    - Пружинистые прыжки «кенгуру» и приветствие лапкой
 * 3. `CAIQUE_VARIETIES` — 3 монографии представителей рода Pionites:
 *    - Черноголовый каик (`black-headed`, Pionites melanocephalus)
 *    - Рыжеголовый желтобедрый каик (`white-bellied`, Pionites leucogaster xanthomerius)
 *    - Зеленобедрый белобрюхий каик (`green-thighed`, Pionites leucogaster leucogaster)
 *
 * КАК ДОБАВИТЬ НОВУЮ ФОРМУ КАИКА В БУДУЩЕМ (например, Желтохвостого каика Pionites xanthurus):
 * Добавьте объект в массив `CAIQUE_VARIETIES` ниже и загрузите фото `16:9` в `/public/images/guides/caique/`.
 * Страница `/guide/caique/<slug>`, карточка в атласе, таблица сравнения и запись в `sitemap.xml` появятся автоматически!
 */
export interface CaiqueBehaviorMoment {
  id: string;
  tag: LocalizedString;
  title: LocalizedString;
  description: LocalizedString;
  image: MediaAsset;
}

export interface CaiqueIdentificationMarkers {
  crownColor: LocalizedString;
  beakColor: LocalizedString;
  thighColor: LocalizedString;
  feetColor: LocalizedString;
}

export interface CaiqueVarietyGuide {
  id: string;
  /** URL-слаг маршрута `/guide/caique/[variety]` */
  slug: string;
  /** Порядковый индекс для Header (`01`..`03`) */
  indexNumber: string;
  /** Фоновое латинское/видовое слово для полноэкранного Header */
  displayWord: string;
  /** 3 ключевых цвета оперения для акцентов и шкал */
  chromaticColors: readonly [string, string, string];
  themeAccent: "coral" | "turquoise" | "botanical";
  name: LocalizedString;
  shortName: LocalizedString;
  /** Двухстрочный журнальный заголовок в Header */
  heroHeadline: LocalizedString;
  /** Латинское таксономическое название */
  latinName: string;
  /** Природный ареал обитания в Амазонии */
  originRegion: LocalizedString;
  /** Энциклопедическая цитата в Header */
  heroQuote: LocalizedString;
  /** Полноэкранное фото `16:9` (птица справа, темная тень джунглей слева) */
  heroImage: MediaAsset;
  bodyLength: LocalizedString;
  wingspan: LocalizedString;
  weight: LocalizedString;
  lifespan: LocalizedString;
  /** Быстрые маркеры распознавания (шапочка, клюв, «штанишки», лапки) */
  markers: CaiqueIdentificationMarkers;
  /** Игривость и акробатическая энергия (1–5) */
  playfulnessScore: RatingScale;
  /** Мягкость и тактильная ласковость (1–5) */
  gentlenessScore: RatingScale;
  /** Мелодичность свиста и звукоподражания (1–5) */
  whistleMelodyScore: RatingScale;
  /** Громкость голоса (1–5) */
  noiseLevel: RatingScale;
  /** Подробные признаки оперения */
  plumageSignature: LocalizedString[];
  /** Разбор характера и поведения в доме */
  temperamentDeepDive: LocalizedString;
  /** Кому идеально подходит именно этот вид каика */
  idealOwnerProfile: LocalizedString;
  /** Особенности питания, купания и фуражировки */
  dietAndCareSpecifics: LocalizedString;
}

export const CAIQUE_FAMILY_HERO_MEDIA: MediaAsset = {
  src: "/images/guides/caique/caique-overview-hero.jpg",
  alt: {
    ru: "Пара попугаев Каик — черноголовый и рыжеголовый белобрюхий каик на мшистой ветке в тропическом лесу",
    uz: "Juft Kaik to‘tilari — qora boshli va olovrang boshli oq qorinli kaik tropik shoxda",
    en: "Affectionate pair of Black-headed and Apricot-headed White-bellied Caiques perched in rainforest twilight",
  },
  aspectRatio: "16:9",
  formatHint:
    "16:9 полноэкранный темный кадр: пара каиков справа, глубокая тень #06110D слева (1920×1080 px)",
};

export const CAIQUE_BEHAVIOR_MOMENTS: CaiqueBehaviorMoment[] = [
  {
    id: "caique-moment-acrobat",
    tag: {
      ru: "Акробатика на спине",
      uz: "Chalqancha akrobatika",
      en: "Back-wrestling acrobatics",
    },
    title: {
      ru: "Играют лежа на спине, как котята и щенки",
      uz: "Mushukchalar kabi chalqancha yotib o‘ynashadi",
      en: "Wrestle on their backs like playful kittens",
    },
    description: {
      ru: "В отличие от большинства попугаев, для которых поза на спине означает защиту, ручной каик добровольно кувыркается на ладони или широкой ветке, жонглируя деревянными кубиками и шишками обеими лапками.",
      uz: "Ko‘pchilik to‘tilardan farqli ravishda, qo‘lga o‘rgatilgan kaik kaftda yoki keng shoxda o‘z xohishi bilan chalqancha yotib, ikkala panjasi bilan yog‘och kubik va qubbalarni o‘ynaydi.",
      en: "Unlike most parrots that guard their underside, a trusting Caique flops onto its back on a wide branch or your palm, juggling wooden blocks and pine cones overhead with both feet.",
    },
    image: {
      src: "/images/guides/caique/caique-play-acrobat.jpg",
      alt: {
        ru: "Рыжеголовый белобрюхий каик лежит на спине на коре дерева и держит лапками деревянный кубик и шишку",
        uz: "Olovrang boshli kaik daraxt po‘stlog‘ida chalqancha yotib panjalari bilan o‘yinchoq o‘ynamoqda",
        en: "Apricot-headed White-bellied Caique lying on its back juggling a raw wood cube and pine cone",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 горизонтальное фото игры каика на спине (1920×1080 px)",
    },
  },
  {
    id: "caique-moment-surfing",
    tag: {
      ru: "Листовой «серфинг»",
      uz: "Barg ustida «serfing»",
      en: "Wet-leaf surfing",
    },
    title: {
      ru: "Фирменный «серфинг» по мокрым листьям и полотенцам",
      uz: "Nam barglar va yumshoq sochiq ustida sirpanish odati",
      en: "Signature 'surfing' across misted tropical leaves",
    },
    description: {
      ru: "Природный ритуал рода Pionites: в дождевых лесах Амазонии каики чистят белоснежную манишку, скользя грудкой и щеками по мокрой листве. Дома после опрыскивания теплой водой они с восторгом «серфят» по свежей зелени или мягкому махровому полотенцу.",
      uz: "Pionites urug‘ining tabiiy odati: Amazoniya yomg‘irli o‘rmonlarida kaiklar ko‘krak va yonoqlarini nam barglarga ishqalab oppoq patlarini tozalaydi. Uyda iliq suv purkalgach, ular yumshoq sochiq ustida xuddi shunday zavq bilan sirpanadi.",
      en: "An instinctive Amazonian canopy ritual: Caiques keep their snowy-white waistcoats spotless by sliding cheek-first across rain-slicked broad leaves—and happily surf clean cotton towels after a warm mist bath at home.",
    },
    image: {
      src: "/images/guides/caique/caique-leaf-surfing.jpg",
      alt: {
        ru: "Черноголовый каик скользит грудкой и щекой по крупному влажному тропическому листу с каплями росы",
        uz: "Qora boshli kaik suv tomchilari bilan qoplangan yirik tropik barg ustida sirpanmoqda",
        en: "Black-headed Caique leaf-surfing across a mist-beaded emerald tropical leaf",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 макро-кадр купания и серфинга каика по мокрому листу (1920×1080 px)",
    },
  },
  {
    id: "caique-moment-hopping",
    tag: {
      ru: "Прыжки и жест лапкой",
      uz: "Sakrash va salomlashish",
      en: "Kangaroo hops & foot wave",
    },
    title: {
      ru: "Предпочитают пружинистые прыжки и марш вместо полета",
      uz: "Uchishdan ko‘ra prujinadek sakrash va yurishni yaxshi ko‘radi",
      en: "Springy vertical hops and charismatic foot waves",
    },
    description: {
      ru: "У каиков необычайно мускулистые бедра («штанишки»): по комнате они чаще передвигаются комичным маршем или вертикальными прыжками на месте, высоко поднимая лапку для приветствия и исследования предметов.",
      uz: "Kaiklarning son mushaklari juda kuchli rivojlangan: xona bo‘ylab ular ko‘pincha kulgili marsh qadamlari yoki prujinadek sakrash bilan harakatlanib, panjasini baland ko‘tarib salomlashadi.",
      en: "Built with powerful thighs for bounding through dense fruiting crowns, Caiques famously march across tables, bounce straight up on the spot like tiny kangaroos, and lift a foot in friendly greeting.",
    },
    image: {
      src: "/images/hero/caiques-hero.jpg",
      alt: {
        ru: "Черноголовый и рыжеголовый каики сидят рядом на ветке, правый каик приветственно поднял лапку",
        uz: "Qora boshli va olovrang boshli kaiklar shoxda yonma-yon, o‘ngdagisi panjasini ko‘tarib salomlashmoqda",
        en: "Black-headed and Apricot-headed Caiques side by side, one playfully waving a lifted foot",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 парный портрет приветствующих каиков (1920×1080 px)",
    },
  },
];

export const CAIQUE_VARIETIES: CaiqueVarietyGuide[] = [
  {
    id: "caique-black-headed",
    slug: "black-headed",
    indexNumber: "01",
    displayWord: "MELANOCEPHALUS",
    chromaticColors: ["#FF6B35", "#4ADE80", "#FACC15"],
    themeAccent: "coral",
    name: {
      ru: "Черноголовый каик",
      uz: "Qora boshli kaik",
      en: "Black-headed Caique",
    },
    shortName: {
      ru: "Черноголовый",
      uz: "Qora boshli",
      en: "Black-headed",
    },
    heroHeadline: {
      ru: "ЧЕРНЫЙ БАРХАТ\nИ ОГНЕННЫЙ ВОРОТНИК",
      uz: "QORA BAXMAL TOJ\nVA OLOVRANG YOQA",
      en: "VELVET CROWN &\nAPRICOT COLLAR",
    },
    latinName: "Pionites melanocephalus",
    originRegion: {
      ru: "Северная Амазония к северу от реки Амазонки: Гвиана, Венесуэла, Колумбия и север Бразилии",
      uz: "Amazonka daryosidan shimoldagi o‘rmonlar: Gviana, Venesuela, Kolumbiya va shimoliy Braziliya",
      en: "Northern Amazonia north of the Amazon River: Colombia, Venezuela, Guiana Shield & northern Brazil",
    },
    heroQuote: {
      ru: "Контрастный смокинг мира попугаев: угольно-черная шапочка, изумрудная искра у клюва, белоснежный жилет и неутомимый темперамент исследователя.",
      uz: "To‘tilar olamining eng kontrastli vakili: ko‘mirdek qora toj, tumshuq yonidagi zumrad nuqta, oppoq ko‘krak va tinib-tinchimas quvnoq xarakter.",
      en: "Dressed in nature's crispest tuxedo—glossy black cap, emerald lore spark, snowy waistcoat, and boundless comedic courage.",
    },
    heroImage: {
      src: "/images/guides/caique/black-headed-hero.jpg",
      alt: {
        ru: "Черноголовый каик (Pionites melanocephalus) крупным планом на мшистой ветке в темном лесу",
        uz: "Qora boshli kaik (Pionites melanocephalus) tungi o‘rmon fonida moxli shoxda",
        en: "Black-headed Caique (Pionites melanocephalus) close-up portrait on mossy rainforest branch",
      },
      aspectRatio: "16:9",
      formatHint:
        "16:9 полноэкранный портрет Черноголового каика справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "23–24 см",
      uz: "23–24 sm",
      en: "23–24 cm",
    },
    wingspan: {
      ru: "38–42 см",
      uz: "38–42 sm",
      en: "38–42 cm",
    },
    weight: {
      ru: "145–170 г",
      uz: "145–170 g",
      en: "145–170 g",
    },
    lifespan: {
      ru: "25–35 лет",
      uz: "25–35 yil",
      en: "25–35 years",
    },
    markers: {
      crownColor: {
        ru: "Глянцевая угольно-черная шапочка + огненно-рыжий затылок",
        uz: "Yaltiroq qora toj va olovrang-apelsin gardan",
        en: "Glossy jet-black crown with fiery apricot-orange nape collar",
      },
      beakColor: {
        ru: "Гладкий темно-антрацитовый / черный с изумрудной точкой у уздечки",
        uz: "Qora-antratsit tumshuq, yonida mitti zumrad-yashil belgi",
        en: "Glossy charcoal-black beak with tiny emerald-green lore spot",
      },
      thighColor: {
        ru: "Ярко-абрикосовые / мандариновые «штанишки»",
        uz: "To‘q apelsin-mandarin rangli «shimchalar»",
        en: "Vivid tangerine-apricot thighs ('trousers')",
      },
      feetColor: {
        ru: "Темно-сланцевые / графитовые",
        uz: "To‘q kulrang-grafit panjalar",
        en: "Dark slate-charcoal feet",
      },
    },
    playfulnessScore: 5,
    gentlenessScore: 4,
    whistleMelodyScore: 5,
    noiseLevel: 3,
    plumageSignature: [
      {
        ru: "Четко очерченный черный «берет» от восковицы до затылка, переходящий в теплый мандариново-рыжий воротник на шее",
        uz: "Peshonadan gardangacha aniq chizilgan qora «beret» va bo‘yindagi iliq mandarin-olovrang yoqa",
        en: "Cleanly sculpted jet-black cap from cere to crown meeting a fiery tangerine hindneck collar",
      },
      {
        ru: "Фирменная изумрудно-зеленая отметина между основанием черного клюва и глазом с рубиново-карей радужкой у взрослых птиц",
        uz: "Qora tumshuq asosi bilan ko‘z orasidagi mitti zumrad-yashil nuqta va voyaga yetgan qushlarda yoqut-jigarrang ko‘z",
        en: "Signature emerald-green lore spot between the black beak and warm ruby-amber adult iris",
      },
      {
        ru: "Белоснежно-кремовая манишка на груди резко контрастирует с сочными зелеными крыльями и ярко-оранжевыми бедрами",
        uz: "Ko‘krakdagi oppoq nimcha to‘q yashil qanotlar va yorqin to‘q sariq son patlari bilan yorqin kontrast hosil qiladi",
        en: "Crisp white waistcoat breast framed by deep emerald wings and bright apricot-orange thighs",
      },
    ],
    temperamentDeepDive: {
      ru: "Черноголовый каик — воплощение бесстрашного оптимизма и комической пластики. В отличие от осторожных видов, он мгновенно включается в любую домашнюю активность: проверяет содержимое чашек, марширует по рабочему столу, легко учится кувыркаться, подавать лапку, катать мини-мячи и насвистывать сложные мелодии. У птенцов и молодых птиц грудка изначально имеет легкий кремовый оттенок, который становится ослепительно белым после первой взрослой линьки.",
      uz: "Qora boshli kaik — qo‘rqmas qiziquvchanlik va quvnoq harakat timsoli. U xonadondagi har bir jarayonda ishtirok etishni yaxshi ko‘radi: stol ustida marsh qadamlar bilan yuradi, osonlik bilan panja berish, dumalash va hushtak bilan kuylarni takrorlashni o‘rganadi. Yosh polaponlarda ko‘krak patlari biroz qaymoqrang bo‘lib, birinchi tullashdan so‘ng oppoq tusga kiradi.",
      en: "The Black-headed Caique embodies fearless optimism and physical comedy. Eager to inspect everything on your desk, it masters tricks—foot waves, somersaults, rolling miniature balls, and whistling multi-note tunes—within days. Juveniles carry a soft creamy wash across the chest that molts into crisp snow-white adulthood.",
    },
    idealOwnerProfile: {
      ru: "Идеален для жителей городских квартир, которые мечтают о невероятно тактильном, компактном и бесперьево-пудровом попугае-компаньоне без оглушительного крика крупных Ара или Какаду, но готовы ежедневно уделять птице активные игровые сессии.",
      uz: "Yirik Ara yoki Kakaduning kuchli ovozisiz va pat kukunisiz (allergiyani kamroq qo‘zg‘atuvchi), ixcham, ammo nihoyatda o‘ynoqi va qo‘lga o‘rgangan qush izlayotgan zamonaviy kvartira egalari uchun mukammal tanlov.",
      en: "Ideal for apartment dwellers seeking an intensely interactive, powder-down-free companion without the stadium-decibel calls of large Macaws or Cockatoos, provided you enjoy daily hands-on play.",
    },
    dietAndCareSpecifics: {
      ru: "У каиков быстрый обмен веществ за счет постоянной физической активности: основу рациона составляют качественные гранулы, замоченная/пророщенная зерносмесь, сезонные овощи, зелень, ягоды и немного фруктов (инжир, гранат, папайя). Не перегружайте рацион жирными семечками подсолнечника и ежедневно обеспечивайте 2–3 деревянные игрушки для стачивания клюва.",
      uz: "Tinimsiz harakat tufayli kaiklarda moddalar almashinuvi tez kechadi: ratsion asosini sifatli granulalar, ivitilgan/undirilgan donlar, yangi sabzavotlar, rezavorlar va mevalar tashkil etadi. Yog‘li kungaboqar pistasini cheklab, tumshuq charxlanishi uchun har kuni tabiiy yog‘och o‘yinchoqlar bering.",
      en: "High athletic energy drives a brisk metabolism: base the diet on formulated pellets, sprouted grains, colorful vegetables, berries, and modest tropical fruits (fig, pomegranate, papaya) while keeping sunflower seeds minimal and rotating shreddable wood toys daily.",
    },
  },
  {
    id: "caique-white-bellied",
    slug: "white-bellied",
    indexNumber: "02",
    displayWord: "XANTHOMERIUS",
    chromaticColors: ["#FF8A3D", "#FACC15", "#4ADE80"],
    themeAccent: "botanical",
    name: {
      ru: "Рыжеголовый белобрюхий каик",
      uz: "Olovrang boshli oq qorinli kaik",
      en: "Apricot-headed White-bellied Caique",
    },
    shortName: {
      ru: "Рыжеголовый",
      uz: "Olovrang boshli",
      en: "White-bellied",
    },
    heroHeadline: {
      ru: "СОЛНЕЧНЫЙ АБРИКОС\nЗАПАДНОЙ АМАЗОНИИ",
      uz: "G‘ARBIY AMAZONIYA\nQUYOSHLI AKROBATI",
      en: "SUNLIT APRICOT\nOF WESTERN AMAZONIA",
    },
    latinName: "Pionites leucogaster xanthomerius",
    originRegion: {
      ru: "Западный бассейн Амазонки: Перу, восточный Эквадор, север Боливии и запад Бразилии",
      uz: "G‘arbiy Amazonka havzasi: Peru, sharqiy Ekvador, shimoliy Boliviya va g‘arbiy Braziliya",
      en: "Western Amazon Basin: eastern Peru, Ecuador, northern Bolivia & western Brazil",
    },
    heroQuote: {
      ru: "Самый узнаваемый и солнечный каик в мире: теплая абрикосовая шапочка, светлый розовый клюв, лимонные «штанишки» и обезоруживающая нежность к своей семье.",
      uz: "Dunyodagi eng mashhur va quyoshli kaik: iliq o‘rik rangli toj, och pushti tumshuq, limon-sariq «shimchalar» va o‘z oilasiga cheksiz mehr.",
      en: "The sunniest icon of genus Pionites—glowing apricot crown, smooth horn-pink beak, lemon-yellow trousers, and infectious affection.",
    },
    heroImage: {
      src: "/images/guides/caique/white-bellied-hero.jpg",
      alt: {
        ru: "Рыжеголовый желтобедрый белобрюхий каик (Pionites leucogaster xanthomerius) на ветке на темном фоне джунглей",
        uz: "Olovrang boshli sariq sonli oq qorinli kaik (Pionites leucogaster xanthomerius) tungi o‘rmon fonida",
        en: "Yellow-thighed Apricot-headed White-bellied Caique (Pionites leucogaster xanthomerius) in dark rainforest",
      },
      aspectRatio: "16:9",
      formatHint:
        "16:9 полноэкранный портрет Рыжеголового белобрюхого каика справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "23–24 см",
      uz: "23–24 sm",
      en: "23–24 cm",
    },
    wingspan: {
      ru: "39–43 см",
      uz: "39–43 sm",
      en: "39–43 cm",
    },
    weight: {
      ru: "155–175 г",
      uz: "155–175 g",
      en: "155–175 g",
    },
    lifespan: {
      ru: "25–35 лет",
      uz: "25–35 yil",
      en: "25–35 years",
    },
    markers: {
      crownColor: {
        ru: "Теплая абрикосово-рыжая шапочка и солнечно-желтые щеки",
        uz: "Iliq o‘rik-olovrang toj va quyoshdek sariq yonoqlar",
        en: "Warm apricot-orange crown & nape with sunlit golden cheeks",
      },
      beakColor: {
        ru: "Светлый рогово-розовый (слоновая кость)",
        uz: "Och pushti-fil suyagi rangidagi silliq tumshuq",
        en: "Smooth pale horn-pink / ivory beak",
      },
      thighColor: {
        ru: "Яркие лимонно-желтые «штанишки» (подвид xanthomerius)",
        uz: "Yorqin limon-sariq «shimchalar» (xanthomerius kenja turi)",
        en: "Bright lemon-yellow thighs (xanthomerius subspecies)",
      },
      feetColor: {
        ru: "Темно-серые (у подвида xanthomerius) или розовые",
        uz: "To‘q kulrang (xanthomerius shaklida)",
        en: "Charcoal-grey feet (in western xanthomerius form)",
      },
    },
    playfulnessScore: 5,
    gentlenessScore: 5,
    whistleMelodyScore: 4,
    noiseLevel: 3,
    plumageSignature: [
      {
        ru: "Полное отсутствие черного пигмента на голове у взрослых птиц: вся шапочка окрашена в насыщенный цвет спелого абрикоса (у маленьких птенцов бывают темные перышки, которые полностью сходят после ювенильной линьки!)",
        uz: "Voyaga yetgan qushlar boshida qora patlar bo‘lmaydi — butun toj pishgan o‘rik rangida tovlanadi (mitti polaponlardagi qoramtir patlar birinchi tullashda to‘liq apelsin rangga almashadi!)",
        en: "Adult crown glows pure ripe apricot-orange with zero black feathers (juvenile dark crown flecking molts completely clear by 12–16 months!)",
      },
      {
        ru: "Светлый рогово-розовый клюв и нежное розовое окологлазничное кольцо придают взгляду открытое, «улыбающееся» выражение",
        uz: "Och pushti-fil suyagi rangli tumshuq va ko‘z atrofidagi och xalqa qushga doimo «jilmayib turgan» ifoda beradi",
        en: "Pale horn-pink beak and soft bare eye-ring give the face an unmistakably warm, smiling expression",
      },
      {
        ru: "Сочетание белоснежного нагрудника, изумрудных крыльев и солнечно-желтых бедер делает эту форму самой яркой и популярной в домашних питомниках",
        uz: "Oppoq ko‘krak, zumrad qanotlar va limon-sariq son patlari uyg‘unligi bu kenja turni eng sevimli uy to‘tisiga aylantirgan",
        en: "Snow-white chest paired with emerald wings and lemon-yellow trousers makes xanthomerius the most sought-after companion Caique worldwide",
      },
    ],
    temperamentDeepDive: {
      ru: "Рыжеголового белобрюхого каика часто называют «щенок в перьях». Он обожает зарываться в волосы или ладони хозяина, засыпать под почесывание щечек после бурной 30-минутной игры с колокольчиками и деревянными кольцами, а также устраивать синхронные танцы с черноголовыми каиками — оба вида прекрасно понимают язык тела друг друга и образуют крепкие дружеские дуэты.",
      uz: "Olovrang boshli oq qorinli kaikni ko‘pincha «patli kuchukcha» deb atashadi. U o‘yinchoqlar bilan 30 daqiqa sho‘x o‘ynagach, egasining kaftida yonoqlarini qashlatib uxlab qolishni yaxshi ko‘radi hamda qora boshli kaiklar bilan ajoyib do‘stona juftlik hosil qiladi.",
      en: "Affectionately nicknamed 'a puppy in feathers', the Apricot-headed Caique alternates 30-minute acrobatic toy marathons with melting into your palm for cheek scratches—and bonds effortlessly in joyful duos with Black-headed Caiques.",
    },
    idealOwnerProfile: {
      ru: "Прекрасный выбор для семей и пар, которым близок теплый солнечный окрас птицы, высокая тактильность, дружелюбное отношение ко всем членам семьи при правильной социализации и отсутствие перьевой пыли.",
      uz: "Quyoshdek yorqin ranglar, barcha oila a’zolari bilan iliq muloqot va pat changisiz toza muhitni qadrlaydigan oilalar uchun ajoyib hamroh.",
      en: "Wonderful for families and couples drawn to radiant warm plumage, whole-household sociability when properly socialized, and zero feather dander.",
    },
    dietAndCareSpecifics: {
      ru: "Обожает влажные купания из пульверизатора с теплой водой и последующий «серфинг» по чистым листьям салата ромэн или мягкому полотенцу — эта привычка помогает сохранять белое оперение грудки идеально чистым без пересушивания кожи в климате Ташкента.",
      uz: "Iliq suv purkagichda cho‘milishni va keyin barra salat barglari yoki toza paxtali sochiq ustida «serfing» qilishni juda yoqtiradi — bu Toshkent iqlimida ko‘krak patlarini oppoq va terini nam saqlashga yordam beradi.",
      en: "Thrives on frequent warm mist showers followed by surfing across fresh romaine leaves or a clean cotton towel—keeping its snowy breast plumage immaculate even during dry Tashkent summers.",
    },
  },
  {
    id: "caique-green-thighed",
    slug: "green-thighed",
    indexNumber: "03",
    displayWord: "LEUCOGASTER",
    chromaticColors: ["#4ADE80", "#FF8A3D", "#F4F7F5"],
    themeAccent: "turquoise",
    name: {
      ru: "Зеленобедрый белобрюхий каик",
      uz: "Yashil sonli oq qorinli kaik",
      en: "Green-thighed White-bellied Caique",
    },
    shortName: {
      ru: "Зеленобедрый",
      uz: "Yashil sonli",
      en: "Green-thighed",
    },
    heroHeadline: {
      ru: "ИЗУМРУДНАЯ РЕДКОСТЬ\nЮЖНОЙ АМАЗОНИИ",
      uz: "SHARQIY AMAZONIYA\nZUMRAD NOYOB TURI",
      en: "EMERALD RARITY OF\nEASTERN AMAZONIA",
    },
    latinName: "Pionites leucogaster leucogaster",
    originRegion: {
      ru: "Восточная Амазония к югу от устья Амазонки: бразильские штаты Пара, Мараньян и север Мату-Гросу",
      uz: "Sharqiy Amazoniya (Braziliyaning Para, Maranyan va shimoliy Matu-Grosu o‘rmonlari)",
      en: "Eastern Amazonia south of the Amazon estuary: Pará, Maranhão & northern Mato Grosso, Brazil",
    },
    heroQuote: {
      ru: "Номинативная и самая редкая коллекционная форма белобрюхого каика: абрикосовая корона, изумрудные «штанишки» в тон крыльям и нежно-розовые лапки.",
      uz: "Oq qorinli kaikning eng noyob nominativ shakli: o‘rik rangli toj, qanotlar bilan uyg‘un zumrad-yashil «shimchalar» va och pushti panjalar.",
      en: "The rare nominal jewel of Eastern Amazonia—distinguished by emerald-green trousers matching its wings, an apricot crown, and delicate pink feet.",
    },
    heroImage: {
      src: "/images/guides/caique/green-thighed-hero.jpg",
      alt: {
        ru: "Зеленобедрый белобрюхий каик (Pionites leucogaster leucogaster) с зелеными бедрами и светлыми лапками на ветке",
        uz: "Yashil sonli oq qorinli kaik (Pionites leucogaster leucogaster) moxli shoxda",
        en: "Nominal Green-thighed White-bellied Caique (Pionites leucogaster leucogaster) showing green thighs and pinkish feet",
      },
      aspectRatio: "16:9",
      formatHint:
        "16:9 полноэкранный портрет Зеленобедрого белобрюхого каика справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "23 см",
      uz: "23 sm",
      en: "23 cm",
    },
    wingspan: {
      ru: "38–41 см",
      uz: "38–41 sm",
      en: "38–41 cm",
    },
    weight: {
      ru: "150–168 г",
      uz: "150–168 g",
      en: "150–168 g",
    },
    lifespan: {
      ru: "25–35 лет",
      uz: "25–35 yil",
      en: "25–35 years",
    },
    markers: {
      crownColor: {
        ru: "Яркая абрикосово-оранжевая шапочка и золотисто-желтое горло",
        uz: "Yorqin o‘rik-olovrang toj va oltin-sariq tomoq",
        en: "Rich apricot-orange cap with golden-yellow cheeks & throat",
      },
      beakColor: {
        ru: "Светлый рогово-розовый, гладкий",
        uz: "Silliq och pushti-fil suyagi rangida",
        en: "Smooth pale pinkish-horn beak",
      },
      thighColor: {
        ru: "Изумрудно-зеленые «штанишки» и зеленое надхвостье (главное отличие!)",
        uz: "Zumrad-yashil «shimchalar» va yashil dum usti (asosiy farqi!)",
        en: "Emerald-green thighs & green uppertail (key diagnostic marker!)",
      },
      feetColor: {
        ru: "Светло-розовые / телесно-коралловые лапки",
        uz: "Och pushti panjalar",
        en: "Pale pinkish-flesh feet",
      },
    },
    playfulnessScore: 5,
    gentlenessScore: 5,
    whistleMelodyScore: 4,
    noiseLevel: 3,
    plumageSignature: [
      {
        ru: "Главный диагностический признак: бедра («штанишки») и бока у лапок окрашены в глубокий изумрудно-зеленый цвет в продолжение крыла, а не в желтый или оранжевый",
        uz: "Asosiy farqlovchi belgisi: son patlari («shimchalar») sariq yoki to‘q sariq emas, balki qanotlar kabi quyuq zumrad-yashil rangda bo‘ladi",
        en: "Primary diagnostic marker: thighs and lower flanks are deep emerald-green matching the wings rather than yellow or orange",
      },
      {
        ru: "Лапки светло-розового оттенка у взрослых птиц (тогда как у желтобедрого и черноголового каиков лапки темно-серые)",
        uz: "Voyaga yetgan qushlarda panjalar och pushti rangda (sariq sonli va qora boshli kaiklarda esa panjalar to‘q kulrang)",
        en: "Adults retain pale pinkish-flesh feet, contrasting clearly with the dark charcoal feet of Black-headed and Yellow-thighed Caiques",
      },
      {
        ru: "Изумрудно-зеленый хвост сверху с теплым желто-абрикосовым подхвостьем и безупречно белым брюшком",
        uz: "Ustki tomondan zumrad-yashil dum, ostki tomondan o‘rik-sariq patlar va oppoq qorin",
        en: "Emerald-green uppertail paired with warm apricot undertail coverts and a pristine white belly",
      },
    ],
    temperamentDeepDive: {
      ru: "Зеленобедрый каик (Pionites leucogaster leucogaster) — редкая жемчужина европейских и частных питомников, ставшая эталоном, по которому в XVIII веке впервые описали весь вид белобрюхих попугаев. По характеру он столь же жизнерадостен и акробатичен, как желтобедрый собрат, но многие заводчики отмечают его чуть более мягкую, уравновешенную манеру в вечерние часы отдыха.",
      uz: "Yashil sonli kaik (Pionites leucogaster leucogaster) — XVIII asrda butun oq qorinli kaiklar turiga asos bo‘lgan noyob nominativ shakl. Xarakteri xuddi sariq sonli qarindoshidek quvnoq va akrobatik, shu bilan birga kechki dam olish vaqtida biroz bosiq va muloyimligi bilan ajralib turadi.",
      en: "The nominal form first described by ornithologists in the 18th century, Green-thighed Caiques are prized rarities in private sanctuaries—sharing all the acrobatic joy of their western cousins with a subtly calmer evening demeanor.",
    },
    idealOwnerProfile: {
      ru: "Для ценителей редких природных форм и коллекционеров экзотических птиц, которые хотят сочетать уникальный изумрудно-абрикосовый окрас с живым интеллектом и компактным размером каика.",
      uz: "Noyob tabiiy shakllarni qadrlovchi va zumrad-o‘rik rangli betakror ko‘rinishni quvnoq hamroh xarakteri bilan uyg‘unlashtirmoqchi bo‘lgan ishqibozlar uchun.",
      en: "For connoisseurs of rare natural Amazonian taxa who appreciate subtle emerald-and-apricot elegance paired with unmistakable Caique charisma.",
    },
    dietAndCareSpecifics: {
      ru: "В природе Восточной Амазонии кормятся мякотью тропических плодов, цветами и семенами в верхнем ярусе крон: дома важно сочетать базовые гранулы, пророщенную зерносмесь, брокколи, сладкий перец, ягоды и ветки фруктовых деревьев с корой для ежедневного разгрызания.",
      uz: "Sharqiy Amazoniya daraxtlari shoxlarida meva, gul va urug‘lar bilan oziqlangani sababli, uyda granulalar, undirilgan donlar, brokkoli, shirin qalampir, rezavorlar hamda po‘stloqli mevali daraxt novdalarini berib borish muhim.",
      en: "Canopy fruit-and-flower browsers in the wild: thrive on high-grade pellets, sprouted seed blends, broccoli, sweet bell peppers, berries, and fresh bark-on fruitwood branches for daily chewing.",
    },
  },
];

export function getCaiqueVarietyBySlug(
  slug: string
): CaiqueVarietyGuide | undefined {
  return CAIQUE_VARIETIES.find((item) => item.slug === slug);
}
