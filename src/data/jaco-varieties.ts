import type { RatingScale } from "./species-guide";
import type { LocalizedString, MediaAsset } from "./types";

/**
 * Атлас видов и редких селекционных линий Жако — род Psittacus (`/guide/jaco` и `/guide/jaco/[variety]`),
 * а также кураторская фотогалерея «Интеллект и палитра Жако».
 *
 * СТРУКТУРА:
 * 1. `JACO_FAMILY_HERO_MEDIA` — обложка обобщенного раздела `/guide/jaco`.
 * 2. `JACO_VARIETIES` — 3 персональные монографии:
 *    - Краснохвостый (Конголезский) жако (`congo`, Psittacus erithacus)
 *    - Бурохвостый жако Тимне (`timneh`, Psittacus timneh)
 *    - Королевский жако / Red-Factor (`royal`, Psittacus erithacus var. Royal Red-Factor)
 * 3. `JACO_GALLERY_ITEMS` — 6 широкоформатных авторских кадров для интерактивной галереи
 *    с фильтрацией по рубрикам и полноэкранным просмотром (Lightbox).
 */
export type JacoTaxonomyType = "wild_species" | "rare_mutation";
export type JacoGalleryCategory = "comparison" | "behavior" | "royal";

export interface JacoIdentificationMarkers {
  plumageTone: LocalizedString;
  beakSignature: LocalizedString;
  tailColor: LocalizedString;
  irisAndMaturity: LocalizedString;
}

export interface JacoGalleryItem {
  id: string;
  category: JacoGalleryCategory;
  /** Если true — карточка занимает крупный двойной слот в журнальной Bento-раскладке */
  featuredSpan?: boolean;
  tag: LocalizedString;
  title: LocalizedString;
  caption: LocalizedString;
  ornithologyNote: LocalizedString;
  image: MediaAsset;
}

export interface JacoVarietyGuide {
  id: string;
  /** URL-слаг маршрута `/guide/jaco/[variety]` */
  slug: string;
  /** Порядковый индекс для Header (`01`..`03`) */
  indexNumber: string;
  taxonomyType: JacoTaxonomyType;
  /** Монументальное фоновое слово в полноэкранном Header */
  displayWord: string;
  /** 3 оттенка оперения для акцентов, концентрического ореола и шкал */
  chromaticColors: readonly [string, string, string];
  themeAccent: "coral" | "turquoise" | "botanical";
  name: LocalizedString;
  shortName: LocalizedString;
  /** Двухстрочный журнальный заголовок в Header */
  heroHeadline: LocalizedString;
  /** Латинское название вида или генетической линии */
  latinOrLineage: string;
  /** Природный ареал или история селекционной линии */
  originOrHistory: LocalizedString;
  /** Энциклопедическая цитата в Header */
  heroQuote: LocalizedString;
  /** Полноэкранное фото `16:9` (птица справа, темная тень джунглей слева) */
  heroImage: MediaAsset;
  bodyLength: LocalizedString;
  wingspan: LocalizedString;
  weight: LocalizedString;
  lifespan: LocalizedString;
  /** 4 диагностических признака (перо, клюв, хвост, глаза/созревание) */
  markers: JacoIdentificationMarkers;
  /** Осмысленная речь и словарный запас (1–5) */
  speechMasteryScore: RatingScale;
  /** Стрессоустойчивость к новым людям и обстановке (1–5) */
  emotionalStabilityScore: RatingScale;
  /** Эмпатия и тонкая связь с владельцем (1–5) */
  empathyScore: RatingScale;
  /** Громкость голоса в квартире (1–5) */
  noiseLevel: RatingScale;
  /** Подробный визуальный паспорт оперения */
  plumageSignature: LocalizedString[];
  /** Глубокий разбор характера, интеллекта и речи */
  temperamentDeepDive: LocalizedString;
  /** Кому идеально подойдет именно этот Жако */
  idealOwnerProfile: LocalizedString;
  /** Особенности рациона (кальций, УФ-B, бета-каротин, красное пальмовое масло) */
  dietAndCareSpecifics: LocalizedString;
}

export const JACO_FAMILY_HERO_MEDIA: MediaAsset = {
  src: "/images/guides/jaco/jaco-overview-hero.jpg",
  alt: {
    ru: "Африканский серый попугай Жако с жемчужно-чешуйчатым пером и ярко-алым хвостом на фоне ночного тропического леса",
    uz: "Marvarid-kulrang patli va yorqin qizil dumli Afrika Jakosi tungi tropik o‘rmon fonida",
    en: "Congo African Grey parrot showcasing pearl-scalloped plumage and crimson tail in dark rainforest twilight",
  },
  aspectRatio: "16:9",
  formatHint:
    "16:9 полноэкранный темный портрет Жако справа на фоне #06110D (1920×1080 px)",
};

export const JACO_VARIETIES: JacoVarietyGuide[] = [
  {
    id: "jaco-congo",
    slug: "congo",
    indexNumber: "01",
    taxonomyType: "wild_species",
    displayWord: "ERITHACUS",
    chromaticColors: ["#FF3B2F", "#C8D3CD", "#FACC15"],
    themeAccent: "coral",
    name: {
      ru: "Краснохвостый (Конголезский) жако",
      uz: "Qizil dumli (Kongo) jako",
      en: "Congo Red-tailed African Grey",
    },
    shortName: {
      ru: "Краснохвостый",
      uz: "Qizil dumli",
      en: "Congo Grey",
    },
    heroHeadline: {
      ru: "СЕРЕБРО ЭКВАТОРА\nИ КАРМИННО-АЛЫЙ ХВОСТ",
      uz: "KUMUSH PATLAR VA\nYORQIN QIZIL DUM",
      en: "PEARL SILVER &\nCRIMSON TAIL",
    },
    latinOrLineage: "Psittacus erithacus",
    originOrHistory: {
      ru: "Влажные экваториальные леса бассейна Конго, Камеруна, Габона, Анголы, Уганды и Кении",
      uz: "Kongo havzasi, Kamerun, Gabon, Angola, Uganda va Keniya ekvatorial o‘rmonlari",
      en: "Equatorial rainforests of the Congo Basin, Cameroon, Gabon, Uganda & western Kenya",
    },
    heroQuote: {
      ru: "Классический и самый крупный представитель рода Psittacus: жемчужно-серебристая чешуя пера, угольно-черный клюв, алый хвост и когнитивная глубина пятилетнего ребенка.",
      uz: "Psittacus urug‘ining eng yirik va mumtoz vakili: marvarid-kumush patlar, qop-qora tumshuq, alvon dum va besh yoshli boladek teran aql-idrok.",
      en: "The flagship of genus Psittacus—pearl-scalloped silver plumage, solid jet-black beak, blazing scarlet tail, and world-renowned contextual speech.",
    },
    heroImage: {
      src: "/images/guides/jaco/congo-hero.jpg",
      alt: {
        ru: "Краснохвостый конголезский жако (Psittacus erithacus) с черным клювом и алым хвостом крупным планом",
        uz: "Qizil dumli Kongo jakosi (Psittacus erithacus) moxli shoxda yirik planda",
        en: "Congo Red-tailed African Grey (Psittacus erithacus) portrait with black beak and scarlet tail",
      },
      aspectRatio: "16:9",
      formatHint:
        "16:9 полноэкранный портрет Краснохвостого жако справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "33–36 см",
      uz: "33–36 sm",
      en: "33–36 cm",
    },
    wingspan: {
      ru: "46–52 см",
      uz: "46–52 sm",
      en: "46–52 cm",
    },
    weight: {
      ru: "420–550 г",
      uz: "420–550 g",
      en: "420–550 g",
    },
    lifespan: {
      ru: "45–60 лет",
      uz: "45–60 yil",
      en: "45–60 years",
    },
    markers: {
      plumageTone: {
        ru: "Светло-пепельный и серебристо-жемчужный корпус с выраженной светлой чешуйчатой каймой на шее и груди",
        uz: "Bo‘yin va ko‘krakda och kumush hoshiyali marvarid-kulrang patlar",
        en: "Light ash-grey body with crisp pearl-silver scalloped feather edging across head and chest",
      },
      beakSignature: {
        ru: "Полностью глянцево-черный верхний и нижний клюв на протяжении всей жизни",
        uz: "Yuqori va pastki jag‘i to‘liq yaltiroq qop-qora tumshuq",
        en: "Solid glossy jet-black upper and lower mandibles throughout life",
      },
      tailColor: {
        ru: "Чистый ярко-алый / карминно-красный хвост и подхвостье",
        uz: "Toza yorqin alvon-qizil dum va dum osti patlari",
        en: "Brilliant scarlet-crimson tail and undertail coverts",
      },
      irisAndMaturity: {
        ru: "У птенцов до 6 мес. глаза почти черные; к 12–18 месяцам радужка светлеет до благородного соломенно-желтого тона",
        uz: "Polaponlarda ko‘zi to‘q qoramtir bo‘lib, 12–18 oyligida somon-sariq rangga kiradi",
        en: "Dark slate-black juvenile iris gradually lightens to pale straw-gold by 12–18 months",
      },
    },
    speechMasteryScore: 5,
    emotionalStabilityScore: 4,
    empathyScore: 5,
    noiseLevel: 2,
    plumageSignature: [
      {
        ru: "Тончайший градиент стального и серебристого оттенков: маховые перья крыла темнее (графит), а надхвостье и нижняя часть груди высветлены до жемчужного тумана",
        uz: "Qanot uchlaridagi to‘q grafit patlardan bel va ko‘krakdagi och marvarid ranggacha nafis o‘tish",
        en: "Refined monochrome gradient from deeper slate flight primaries to luminous pearl-mist rump and lower breast",
      },
      {
        ru: "Белоснежная бархатистая неоперенная зона вокруг глаза подчеркивает мимику и взгляд золотисто-соломенной радужки взрослой птицы",
        uz: "Ko‘z atrofidagi oppoq patsiz maydon qushning nigohi va mimikasini yaqqol ifodalaydi",
        en: "Crisp snow-white bare facial patch frames the expressive straw-yellow adult iris",
      },
      {
        ru: "Веер рулевых перьев хвоста окрашен пигментом пситтакофульвином в чистый алый тон без бурого или коричневого налета",
        uz: "Dum patlari psittakofulvin pigmenti tufayli hech qanday jigarrang aralashmasiz yorqin alvon rangda yonadi",
        en: "Tail rectrices glow pure scarlet-red via natural psittacofulvin pigment without brownish tint",
      },
    ],
    temperamentDeepDive: {
      ru: "Именно краснохвостый жако стал героем тридцатилетних исследований профессора Айрин Пепперберг с попугаем Алексом, доказавших способность этих птиц понимать категории цвета, формы, количества и понятие «ноль». В семье конголезский жако ведет себя как чуткий, интеллигентный собеседник: он не просто копирует звуки, а воспроизводит интонацию конкретного члена семьи, уместно говорит «Доброе утро» при открытии штор и тонко считывает настроение хозяина. Требует деликатного уважения к личным границам и спокойного знакомства с новыми предметами.",
      uz: "Aynan qizil dumli jako professor Ayrin Pepperbergning mashhur Aleks to‘tisi bilan o‘tkazgan 30 yillik ilmiy tadqiqotlari orqali qushlar rang, shakl, son va mantiqiy bog‘liqlikni anglay olishini isbotlagan. Oilada Kongo jakosi shunchaki so‘z yodlamaydi — u oila a’zolarining ovoz ohangini aynan takrorlaydi, vaziyatga mos gapiradi va egasining kayfiyatini nozik his etadi.",
      en: "Immortalized by Dr. Irene Pepperberg's 30-year cognitive research with Alex, the Congo African Grey comprehends shape, matter, quantity, and contextual speech. At home, a well-socialized Congo speaks in the exact vocal cadence of family members, greets morning routines in context, and thrives on calm, respectful intellectual partnership.",
    },
    idealOwnerProfile: {
      ru: "Для вдумчивых владельцев и семей без хаотичной суеты, которые мечтают о тихом для квартиры, феноменально говорящем попугае-интеллектуале и готовы ежедневно общаться с ним, обучать словам и предлагать развивающие головоломки.",
      uz: "Kvartira uchun sokin, ammo favqulodda aqlli va ma’noli so‘zlashuvchi hamroh izlayotgan, har kuni muloqot va intellektual o‘yinlarga vaqt ajratadigan vazmin oilalar uchun.",
      en: "Tailor-made for thoughtful guardians seeking a quiet, apartment-friendly conversationalist with unmatched verbal intelligence and daily puzzle engagement.",
    },
    dietAndCareSpecifics: {
      ru: "Главная физиологическая особенность конголезского жако — повышенная потребность в биодоступном кальции, магнии, витамине D3 (специальная птичья УФ-B лампа) и природном бета-каротине. Обязательно включайте в рацион темно-зеленую листовую зелень, брокколи, кунжут, миндаль, пророщенное зерно ParroVibe и каплю нерафинированного красного пальмового масла 2–3 раза в неделю (природный рацион жако в Конго!).",
      uz: "Kongo jakolari organizmi kalsiy, D3 vitamini (maxsus qush UF-B lampasi) va beta-karotinga yuqori ehtiyoj sezadi. Ratsionga to‘q yashil ko‘katlar, brokkoli, bodom, kunjut, ParroVibe undirilgan donlari hamda haftada 2–3 marta tabiiy qizil palma yog‘ini (Afrikadagi tabiiy ozuqasi!) qo‘shish juda foydali.",
      en: "Congo Greys require diligent calcium, magnesium, avian UV-B exposure (for vitamin D3 synthesis), and rich beta-carotene. Pair formulated pellets and ParroVibe sprouted grains with dark leafy greens, broccoli, almonds, sesame, and a drop of unrefined red palm fruit oil—their native African staple—2–3 times weekly.",
    },
  },
  {
    id: "jaco-timneh",
    slug: "timneh",
    indexNumber: "02",
    taxonomyType: "wild_species",
    displayWord: "TIMNEH",
    chromaticColors: ["#9F3A47", "#9EB0A6", "#E7C5A8"],
    themeAccent: "turquoise",
    name: {
      ru: "Бурохвостый жако (Тимне)",
      uz: "Qo‘ng‘ir dumli jako (Timne)",
      en: "Timneh Maroon-tailed African Grey",
    },
    shortName: {
      ru: "Бурохвостый (Тимне)",
      uz: "Qo‘ng‘ir dumli",
      en: "Timneh Grey",
    },
    heroHeadline: {
      ru: "ДЫМЧАТЫЙ БАРХАТ\nИ БОРДОВЫЙ ШЛЕЙФ",
      uz: "TUTUNRANG BAXMAL VA\nTO‘Q BORDO DUM",
      en: "SMOKY CHARCOAL &\nMAROON VELVET",
    },
    latinOrLineage: "Psittacus timneh",
    originOrHistory: {
      ru: "Западная Африка: влажные прибрежные и саванновые леса Сьерра-Леоне, Либерии, Кот-д’Ивуара и юга Гвинеи",
      uz: "G‘arbiy Afrika: Syerra-Leone, Liberiya, Kot-d’Ivuar va janubiy Gvineya tropik o‘rmonlari",
      en: "Upper Guinean forests of West Africa: Sierra Leone, Liberia, Ivory Coast & southern Guinea-Bissau",
    },
    heroQuote: {
      ru: "Самостоятельный вид рода Psittacus: компактнее конголезского, с благородным винно-бордовым хвостом, светлым роговым надклювьем и удивительно смелым, устойчивым характером.",
      uz: "Psittacus urug‘ining alohida mustaqil turi: ixchamroq gavda, to‘q bordo-kashtan dum, och shox rangli ustki tumshuq hamda hayratlanarli darajada dadil va barqaror fe’l-atvor.",
      en: "Recognized as a full distinct species— prized by avian behaviorists for its sandstone-ivory upper mandible, deep maroon tail, early speech, and fearless emotional poise.",
    },
    heroImage: {
      src: "/images/guides/jaco/timneh-hero.jpg",
      alt: {
        ru: "Бурохвостый жако Тимне (Psittacus timneh) со светлым роговым пятном на верхнем клюве и бордово-бурым хвостом",
        uz: "Qo‘ng‘ir dumli Timne jakosi (Psittacus timneh) och rangli ustki tumshug‘i va to‘q bordo dumi bilan",
        en: "Timneh African Grey (Psittacus timneh) displaying pale horn upper mandible and dark maroon tail",
      },
      aspectRatio: "16:9",
      formatHint:
        "16:9 полноэкранный портрет Бурохвостого жако Тимне справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "28–31 см",
      uz: "28–31 sm",
      en: "28–31 cm",
    },
    wingspan: {
      ru: "42–46 см",
      uz: "42–46 sm",
      en: "42–46 cm",
    },
    weight: {
      ru: "275–375 г",
      uz: "275–375 g",
      en: "275–375 g",
    },
    lifespan: {
      ru: "40–55 лет",
      uz: "40–55 yil",
      en: "40–55 years",
    },
    markers: {
      plumageTone: {
        ru: "Глубокий дымчато-угольный окрас спины и крыльев с контрастной серебристой чешуей на груди и брюшке",
        uz: "Qanot va orqasi to‘q tutun-ko‘mir rangda, ko‘kragida esa och kumush tangachali patlar",
        en: "Deeper smoky-charcoal mantle and wings contrasting with silvery scalloped breast feathers",
      },
      beakSignature: {
        ru: "Главный маркер вида: светлое рогово-песочное (розовато-слоновое) надклювье с темным кончиком и черным подклювьем",
        uz: "Asosiy belgisi: ustki tumshuq markazida och qum-fil suyagi rangli zona, uchi va pastki tumshug‘i qora",
        en: "Signature pale sandstone / pinkish-horn upper mandible patch with dark tip and black lower mandible",
      },
      tailColor: {
        ru: "Благородный темно-бордовый, винно-каштановый или шоколадно-бурый хвост",
        uz: "To‘q vino-bordo yoki shokolad-qo‘ng‘ir rangli dum",
        en: "Deep burgundy-maroon to dark chestnut-wine tail feathers",
      },
      irisAndMaturity: {
        ru: "Взрослеет чуть быстрее конголезского: часто произносит первые четкие слова уже в 5–8 месяцев!",
        uz: "Tezroq ulg‘ayadi: ko‘pincha ilk aniq so‘zlarini 5–8 oyligidayoq ayta boshlaydi!",
        en: "Matures earlier—frequently speaking clear first words at just 5–8 months of age",
      },
    },
    speechMasteryScore: 5,
    emotionalStabilityScore: 5,
    empathyScore: 5,
    noiseLevel: 2,
    plumageSignature: [
      {
        ru: "Безошибочный ориентир даже с расстояния — двухцветное надклювье теплого оттенка слоновой кости/песчаника, которого никогда не бывает у взрослых краснохвостых жако",
        uz: "Uzoqdan ham darhol ajratib turuvchi belgi — ustki tumshuqdagi och fil suyagi rangli zona (qizil dumli jakoda tumshuq doimo qop-qora bo‘ladi)",
        en: "Instant field identifier: warm sandstone-ivory upper mandible center—never present on adult Congo Greys",
      },
      {
        ru: "Камерный, обтекаемый силуэт (на 120–150 г легче конголезского вида) в благородной графитово-дымчатой гамме",
        uz: "Kongo jakosidan 120–150 gramm yengilroq, ixcham va nafis tutun-grafit siluet",
        en: "Streamlined, agile 300-gram frame wrapped in rich charcoal-slate plumage",
      },
      {
        ru: "Хвост цвета выдержанного бордо и темного каштана гармонично продолжает сдержанную камерную эстетику оперения",
        uz: "To‘q bordo va kashtan tusli dum patlari qushning vazmin zodagon qiyofasini to‘ldiradi",
        en: "Aged-burgundy maroon tail feathers complete an understated aristocratic palette",
      },
    ],
    temperamentDeepDive: {
      ru: "С 2012 года международная орнитология официально выделяет бурохвостого жако Тимне (Psittacus timneh) в отдельный биологический вид, а не подвид. Среди профессиональных тренеров и ветеринарных специалистов по птицам Тимне пользуется особой любовью за свою психологическую гибкость: при том же гениальном таланте к осмысленной речи он гораздо спокойнее переносит перестановку мебели, новые игрушки и приход гостей, реже выбирает только «одного-единственного» человека в семье и охотнее идет на контакт со всеми домочадцами.",
      uz: "2012-yildan buyon xalqaro ornitologlar Timne jakosini (Psittacus timneh) alohida mustaqil tur sifatida e’tirof etadi. Mutaxassislar uni barqaror asab tizimi uchun alohida qadrlashadi: Kongo jakosi kabi ajoyib gapirish qobiliyatiga ega bo‘lgan holda, Timne yangi o‘yinchoqlar, mehmonlar va muhit o‘zgarishiga ancha tez ko‘nikadi hamda oilaning barcha a’zolari bilan oson do‘stlashadi.",
      en: "Elevated to full species status (Psittacus timneh) in 2012, the Timneh Grey is cherished by avian behaviorists for pairing Congo-level verbal brilliance with noticeably sturdier emotional resilience—adapting easily to new toys, household guests, and whole-family bonding without shyness.",
    },
    idealOwnerProfile: {
      ru: "Идеальный выбор для активных семей с детьми школьного возраста и для тех, кто впервые заводит интеллектуального жако: компактнее для городской квартиры, смелее в общении и максимально стрессоустойчив.",
      uz: "Maktab yoshidagi farzandlari bor oilalar hamda birinchi marta intellektual jako boqmoqchi bo‘lganlar uchun eng qulay, ixcham va stressga chidamli tanlov.",
      en: "An exceptional choice for active households and first-time Grey guardians desiring top-tier speech in a slightly more compact, confident, adaptable package.",
    },
    dietAndCareSpecifics: {
      ru: "Рацион бурохвостого жако строится на органических гранулах, пророщенной зерносмеси ParroVibe, овощах оранжевого и темно-зеленого спектра (перец, тыква, брокколи, морковь), ягодах и умеренной доле грецкого ореха и миндаля для когнитивной работы мозга. Любит мелкие деревянные головоломки и кору ивы/яблони.",
      uz: "Timne ratsioni organik granulalar, ParroVibe undirilgan don aralashmasi, to‘q yashil va olovrang sabzavotlar (brokkoli, qovoq, qalampir, sabzi), rezavorlar hamda miya faoliyati uchun oz miqdorda yong‘oq va bodomga asoslanadi.",
      en: "Thrives on formulated pellets, ParroVibe sprouted multi-grain blends, beta-carotene-rich vegetables (peppers, squash, broccoli), berries, and measured walnut/almond pieces tucked inside wooden foraging puzzles.",
    },
  },
  {
    id: "jaco-royal",
    slug: "royal",
    indexNumber: "03",
    taxonomyType: "rare_mutation",
    displayWord: "ROYAL GREY",
    chromaticColors: ["#FF2E43", "#F4F7F5", "#9EB0A6"],
    themeAccent: "coral",
    name: {
      ru: "Королевский жако (Red-Factor)",
      uz: "Qirollik jakosi (Red-Factor)",
      en: "Royal African Grey (Red-Factor)",
    },
    shortName: {
      ru: "Королевский",
      uz: "Qirollik jakosi",
      en: "Royal Grey",
    },
    heroHeadline: {
      ru: "КАРМИННАЯ МАНТИЯ\nКОРОЛЕВСКОГО ЖАКО",
      uz: "ALVON LIBOSDAGI\nNOYOB QIROLLIK JAKOSI",
      en: "THE CRIMSON MANTLE\nOF ROYAL GREYS",
    },
    latinOrLineage: "Psittacus erithacus • Royal Red-Factor",
    originOrHistory: {
      ru: "Редчайшая природная и закрепленная селекционная вариация конголезского жако (Центральная Африка и элитные питомники мира)",
      uz: "Markaziy Afrika tabiatida uchragan va jahonning eng sara pitomniklarida mustahkamlangan o‘ta noyob genetik shakl",
      en: "Ultra-rare Central African 'King Grey' heritage & heritable selective Red-Factor avicultural lineage",
    },
    heroQuote: {
      ru: "Легендарный «Король жако»: редкий феномен природы и высокой селекции, при котором алый пигмент хвоста расцветает живой рубиновой чешуей по серебристой груди, плечам и крыльям.",
      uz: "Afsonaviy «Qirol jako»: dumdagi yorqin qizil pigment kumushrang ko‘krak, yelka va qanotlar bo‘ylab yoqutdek yoyilgan tabiat va seleksiyaning eng noyob mo‘jizasi.",
      en: "The legendary 'King Grey'—where vibrant scarlet psittacofulvin pigment blossoms beyond the tail across pearl-silver breast, shoulders, and wing coverts.",
    },
    heroImage: {
      src: "/images/guides/jaco/royal-hero.jpg",
      alt: {
        ru: "Редкий Королевский жако (Red-Factor Psittacus erithacus) с ало-серебристым чешуйчатым оперением груди и крыльев",
        uz: "Alvon va kumush patli noyob Qirollik jakosi (Red-Factor Psittacus erithacus) moxli shoxda",
        en: "Rare Royal Red-Factor Congo African Grey displaying scarlet-and-silver scalloped chest and wing plumage",
      },
      aspectRatio: "16:9",
      formatHint:
        "16:9 полноэкранный портрет Королевского жако (Red-Factor) справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "33–36 см",
      uz: "33–36 sm",
      en: "33–36 cm",
    },
    wingspan: {
      ru: "46–52 см",
      uz: "46–52 sm",
      en: "46–52 cm",
    },
    weight: {
      ru: "420–540 г",
      uz: "420–540 g",
      en: "420–540 g",
    },
    lifespan: {
      ru: "45–60 лет",
      uz: "45–60 yil",
      en: "45–60 years",
    },
    markers: {
      plumageTone: {
        ru: "Россыпь или сплошная мантия карминно-алых чешуйчатых перьев поверх жемчужно-серебристого оперения корпуса и кроющих крыла",
        uz: "Kumush-kulrang tana va qanot qoplamasi ustida alvon-qizil tangachali patlar mozaikasi yoki yaxlit yoqut mantiya",
        en: "Mosaic tapestry or full crimson mantle of scarlet-edged feathers across pearl-silver chest, belly & wing coverts",
      },
      beakSignature: {
        ru: "Классический глянцево-черный клюв и белоснежная лицевая маска конголезского вида",
        uz: "Kongo turiga xos yaltiroq qop-qora tumshuq va oppoq yuz maskasi",
        en: "Classic glossy jet-black Congo beak framed by crisp snow-white facial skin",
      },
      tailColor: {
        ru: "Интенсивно-алый хвост, бесшовно переходящий в красное подхвостье, бедра и брюшко",
        uz: "To‘q alvon dum, qizil qorin va son patlari bilan yaxlit uyg‘unlashgan",
        en: "Blazing scarlet tail flowing seamlessly into crimson undertail, thighs & abdomen",
      },
      irisAndMaturity: {
        ru: "У истинных генетических Red-Factor птенцов алое перо сохраняется и усиливается с каждой взрослой линькой",
        uz: "Haqiqiy genetik Red-Factor liniyasida qizil patlar har bir tullashdan keyin saqlanib, yanada boyib boradi",
        en: "In true heritable Red-Factor bloodlines, crimson body plumage persists and deepens across adult molts",
      },
    },
    speechMasteryScore: 5,
    emotionalStabilityScore: 4,
    empathyScore: 5,
    noiseLevel: 2,
    plumageSignature: [
      {
        ru: "Природный пигмент пситтакофульвин (уникальный для попугаев — он не выцветает и синтезируется самим фолликулом пера) активируется не только в хвосте, но и по всему контуру контурного пера корпуса",
        uz: "To‘tilarga xos noyob psittakofulvin pigmenti faqat dumdagina emas, balki ko‘krak va qanot patlarida ham faollashib, takrorlanmas yoqut jilo yaratadi",
        en: "Endogenous psittacofulvin red pigment expresses beyond the tail follicles into body contour and wing-covert feathers",
      },
      {
        ru: "Каждый экземпляр Королевского жако уникален как отпечаток пальца: от изящного «алого воротника и плеч» (Red Pied / Red Scalloped) до почти полного рубинового одеяния (Complete Red Factor)",
        uz: "Har bir Qirollik jakosining naqshi barmoq izidek betakror: nafis «alvon yelka va ko‘krak»dan tortib to‘liq qizil libosgacha",
        en: "Every Royal Grey wears a one-of-a-kind feather pattern—ranging from regal scarlet-scalloped breast and shoulders to full crimson suffusion",
      },
      {
        ru: "Важное экспертное правило ParroVibe: истинный генетический Королевский жако определяется по здоровой биохимии крови и родословной родителей — в отличие от единичных красных перьев, которые иногда появляются у обычных жако из-за дефицита питания и сходят после коррекции рациона",
        uz: "ParroVibe ekspert eslatmasi: haqiqiy genetik Qirollik jakosi naslli ota-onasi va sog‘lom qon tahlili bilan tasdiqlanadi — u ozuqa yetishмовchiligidan vaqtincha paydo bo‘ladigan yakka qizil patlardan tubdan farq qiladi",
        en: "Avicultural distinction: true genetic Royal Red-Factor Greys carry verified lineage and pristine blood panels—distinct from transient stray red feathers caused by nutritional imbalances in standard Greys",
      },
    ],
    temperamentDeepDive: {
      ru: "Еще в XIX веке африканские племена бассейна Конго и европейские натуралисты называли редчайших краснопегих птиц «Королями жако» (King Jaco), считая их священными талисманами вождей. В конце XX — начале XXI века ведущим селекционерам ЮАР и Европы удалось закрепить здоровую наследственную линию Red-Factor. По интеллекту, мягкому камерному голосу, эмпатии и феноменальной способности к осознанному разговору Королевский жако полностью сохраняет благородный характер конголезского вида, объединяя его с коллекционной эксклюзивностью музейного уровня.",
      uz: "XIX asrdayoq Kongo havzasidagi qabilalar va yevropalik tabiatshunoslar qizil-kumush patli bunday noyob qushlarni «Qirol jako» (King Jaco) deb ulug‘lashgan. Zamonaviy seleksiya ushbu sog‘lom irsiy yo‘nalishni mustahkamlashga muvaffaq bo‘ldi. Intellekti, sokin ovozi va ma’noli so‘zlashuv iste’dodi bo‘yicha Qirollik jakosi klassik Kongo jakosining barcha fazilatlarini noyob kolleksion go‘zallik bilan birlashtiradi.",
      en: "Revered since the 19th century in the Congo Basin as 'King Greys', modern selective aviculture established healthy, heritable Red-Factor bloodlines. In cognition, gentle indoor volume, emotional sensitivity, and uncanny contextual speech, a Royal Grey shares the full genius of the Congo African Grey wrapped in museum-level rarity.",
    },
    idealOwnerProfile: {
      ru: "Для коллекционеров редчайших экзотических птиц и ценителей уникальной природной эстетики, желающих объединить высший речевой интеллект Жако с неповторимым ало-серебристым оперением (доступны только по индивидуальному предварительному запросу у партнерских питомников).",
      uz: "Noyob ekzotik qushlar kolleksionerlari va Jakoning buyuk intellektini betakror alvon-kumush go‘zallik bilan birlashtirishni istagan chinakam ishqibozlar uchun (maxsus oldindan buyurtma asosida).",
      en: "For discerning collectors and lifelong Grey admirers seeking unmatched cognitive companionship paired with one-of-a-kind scarlet-and-silver plumage (sourced exclusively via private waitlist inquiry).",
    },
    dietAndCareSpecifics: {
      ru: "Уход и рацион идентичны краснохвостому конголезскому жако: полноспектральное птичье освещение UV-B, баланс кальция и витамина D3, пророщенные многозерновые смеси ParroVibe, гранат, красный перец, брокколи, темно-зеленая ботва, грецкий орех и регулярные теплые спа-опрыскивания для шелковистого блеска алой и серебристой чешуи.",
      uz: "Parvarishi va oziqlanishi Kongo jakosi bilan bir xil: maxsus qush UF-B yoritgichi, kalsiy va D3 muvozanati, ParroVibe undirilgan don aralashmalari, anor, qizil qalampir, brokkoli hamda alvon-kumush patlar jilosi uchun muntazam iliq spa-cho‘milish.",
      en: "Husbandry mirrors the Congo African Grey: full-spectrum avian UV-B lighting, optimal calcium-to-D3 balance, ParroVibe sprouted grains, pomegranate, red peppers, broccoli, walnuts, and regular warm rainforest mist baths to keep crimson and silver scallops luminous.",
    },
  },
];

export const JACO_GALLERY_ITEMS: JacoGalleryItem[] = [
  {
    id: "jaco-gal-duo",
    category: "comparison",
    featuredSpan: true,
    tag: {
      ru: "Два вида рода Psittacus в одном кадре",
      uz: "Psittacus urug‘ining ikki turi bitta kadrda",
      en: "Two Psittacus species side by side",
    },
    title: {
      ru: "Краснохвостый и Бурохвостый жако: наглядное сравнение",
      uz: "Qizil dumli va Qo‘ng‘ir dumli jako: yonma-yon taqqoslash",
      en: "Congo & Timneh Greys perched side by side",
    },
    caption: {
      ru: "Слева — крупный светло-серебристый конголезский жако с угольно-черным клювом и алым хвостом; справа — компактный дымчато-угольный жако Тимне со светлым роговым надклювьем и бордовым хвостом.",
      uz: "Chapda — yirik kumushrang patli, qop-qora tumshuqli va alvon dumli Kongo jakosi; o‘ngda — ixchamroq tutunrang patli, och shox rangli ustki tumshuqli va to‘q bordo dumli Timne jakosi.",
      en: "Left: the larger pearl-silver Congo Grey with solid jet-black beak and scarlet tail. Right: the sleeker smoky-charcoal Timneh Grey with pale sandstone upper mandible and maroon tail.",
    },
    ornithologyNote: {
      ru: "Psittacus erithacus × Psittacus timneh • Естественные ареалы разделены лесным коридором Кот-д’Ивуара",
      uz: "Psittacus erithacus va Psittacus timneh • Tabiiy yashash hududlari G‘arbiy va Markaziy Afrikada ajralgan",
      en: "Psittacus erithacus & Psittacus timneh • Separated geographically across West and Central Africa",
    },
    image: {
      src: "/images/guides/jaco/jaco-gallery-duo-comparison.jpg",
      alt: {
        ru: "Краснохвостый конголезский жако и бурохвостый жако Тимне сидят рядом на мшистой тропической ветке",
        uz: "Qizil dumli Kongo jakosi va qo‘ng‘ir dumli Timne jakosi bitta shoxda yonma-yon",
        en: "Congo Red-tailed African Grey and Timneh Maroon-tailed African Grey perched side by side on a mossy branch",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 парное сравнительное фото Краснохвостого и Бурохвостого жако (1920×1080 px)",
    },
  },
  {
    id: "jaco-gal-royal-macro",
    category: "royal",
    tag: {
      ru: "Редкая генетика • Королевский жако",
      uz: "Noyob genetika • Qirollik jakosi",
      en: "Rare genetics • Royal Red-Factor",
    },
    title: {
      ru: "Рубиново-серебристая чешуя Королевского жако в каплях росы",
      uz: "Shudring tomchilaridagi Qirollik jakosining yoqut-kumush patlari",
      en: "Dew-misted scarlet & silver scallops of a Royal Grey",
    },
    caption: {
      ru: "Макропортрет редкой вариации Red-Factor после тропического опрыскивания: карминно-алые и жемчужно-серые перья образуют живой мозаичный узор.",
      uz: "Tropik suv purkalgandan keyingi Red-Factor jakosi: alvon va marvarid-kulrang patlar betakror mozaika hosil qiladi.",
      en: "Close-up study after a warm rainforest misting, revealing the velvet mosaic of scarlet psittacofulvin and pearl-grey scallops.",
    },
    ornithologyNote: {
      ru: "Psittacus erithacus var. Royal Red-Factor • Наследственная экспрессия пситтакофульвина",
      uz: "Psittacus erithacus var. Royal Red-Factor • Psittakofulvin pigmentining irsiy namoyon bo‘lishi",
      en: "Psittacus erithacus var. Royal Red-Factor • Heritable psittacofulvin expression",
    },
    image: {
      src: "/images/guides/jaco/jaco-gallery-royal-detail.jpg",
      alt: {
        ru: "Королевский жако с ало-серебристыми чешуйчатыми перьями в мелких каплях воды на фоне тропического листа",
        uz: "Suv tomchilari bilan qoplangan alvon-kumush patli Qirollik jakosi",
        en: "Royal Red-Factor African Grey close-up with fine water droplets on crimson and silver scalloped feathers",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 макро-портрет Королевского жако в каплях росы (1920×1080 px)",
    },
  },
  {
    id: "jaco-gal-wings",
    category: "behavior",
    tag: {
      ru: "Архитектура крыла и хвоста",
      uz: "Qanot va dum arxitekturasi",
      en: "Wing & tail architecture",
    },
    title: {
      ru: "Раскрытие серебристых крыльев и алого веера",
      uz: "Kumush qanotlar yozuvi va alvon dum yelpug‘ichi",
      en: "Full silver wing stretch & fanned crimson tail",
    },
    caption: {
      ru: "В момент потягивания на ветке видна безупречная многослойная геометрия кроющих перьев с тонкой белой каймой и контрастный карминный хвост.",
      uz: "Qanot yoyilganda kumush hoshiyali patlarning ko‘p qavatli geometriyasi va yorqin qizil dum bor go‘zalligi bilan namoyon bo‘ladi.",
      en: "A canopy wing-stretch exposes the multi-tiered silver-edged covert geometry above a blazing scarlet tail fan.",
    },
    ornithologyNote: {
      ru: "Размах крыльев конголезского жако достигает 46–52 см при весе около 480 г",
      uz: "Kongo jakosining qanot yozuvi 46–52 sm ga yetadi",
      en: "Congo Grey wingspan reaches 46–52 cm across layered slate primaries",
    },
    image: {
      src: "/images/guides/jaco/jaco-gallery-wings-tail.jpg",
      alt: {
        ru: "Краснохвостый жако раскрывает серебристо-серые крылья и ярко-алый веер хвоста на мшистой ветке",
        uz: "Qizil dumli jako moxli shoxda kumush qanotlari va alvon dumini yoymoqda",
        en: "Congo African Grey stretching silver-scalloped wings and fanning its bright scarlet tail on a mossy perch",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 кадр раскрытия крыльев и алого хвоста Жако (1920×1080 px)",
    },
  },
  {
    id: "jaco-gal-cognition",
    category: "behavior",
    featuredSpan: true,
    tag: {
      ru: "Когнитивный гений птиц",
      uz: "Qushlar olamining dahosi",
      en: "Avian cognitive genius",
    },
    title: {
      ru: "Взгляд мыслителя и тонкая моторика лапки",
      uz: "Mutafakkir nigohi va nozik panja motorikasi",
      en: "Focused problem-solving & dexterous foot control",
    },
    caption: {
      ru: "Жако исследует деревянное кольцо-головоломку, удерживая его зигодактильной лапой как кистью руки: легкий наклон головы и распушенное перо затылка выдают глубокую концентрацию.",
      uz: "Jako yog‘och boshqotirma halqani panjasida xuddi qo‘ldek ushlab sinchiklab o‘rganmoqda — boshning biroz egilishi chuqur diqqat belgisi.",
      en: "Holding a raw hardwood ring like a human hand, head tilted in concentration—showcasing why African Greys solve multi-step logic puzzles.",
    },
    ornithologyNote: {
      ru: "Способны запоминать до 500–800 слов и соотносить их со смыслом предметов и действий",
      uz: "500–800 tagacha so‘zni eslab qolib, ularni buyum va harakat ma’nosi bilan bog‘lay oladi",
      en: "Capable of contextualizing hundreds of spoken words, shapes, colors & requests",
    },
    image: {
      src: "/images/guides/jaco/jaco-gallery-cognition.jpg",
      alt: {
        ru: "Жако внимательно изучает деревянную игрушку-головоломку, удерживая ее поднятой лапкой",
        uz: "Jako panjasida yog‘och o‘yinchoqni ushlab diqqat bilan o‘rganmoqda",
        en: "Congo African Grey holding a natural wooden puzzle ring in one foot and examining it intently",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 крупный план Жако с деревянной головоломкой в лапке (1920×1080 px)",
    },
  },
  {
    id: "jaco-gal-timneh-portrait",
    category: "comparison",
    tag: {
      ru: "Западная Африка • Вид Тимне",
      uz: "G‘arbiy Afrika • Timne turi",
      en: "West Africa • Timneh species",
    },
    title: {
      ru: "Благородный профиль Бурохвостого жако Тимне",
      uz: "Qo‘ng‘ir dumli Timne jakosining zodagon qiyofasi",
      en: "Aristocratic profile of the Timneh African Grey",
    },
    caption: {
      ru: "Крупный план двухцветного рогово-песочного надклювья, графитового крыла и темно-бордового хвоста самого смелого и коммуникабельного вида жако.",
      uz: "Ikki rangli och shoxsimon ustki tumshuq, tutun-grafit qanot va to‘q bordo dum — eng kirishimli jako turining aniq portreti.",
      en: "Detailed look at the sandstone-horn upper mandible, smoky charcoal wing coverts, and deep burgundy tail of Psittacus timneh.",
    },
    ornithologyNote: {
      ru: "Psittacus timneh • Выделен в самостоятельный вид в 2012 году",
      uz: "Psittacus timneh • 2012-yilda alohida biologik tur sifatida tasdiqlangan",
      en: "Psittacus timneh • Recognized as an independent species since 2012",
    },
    image: {
      src: "/images/guides/jaco/timneh-hero.jpg",
      alt: {
        ru: "Портрет бурохвостого жако Тимне на лишайниковой ветке в сумерках тропиков",
        uz: "Qo‘ng‘ir dumli Timne jakosi portreti",
        en: "Timneh Maroon-tailed African Grey portrait in dark rainforest shadow",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Бурохвостого жако Тимне (1920×1080 px)",
    },
  },
  {
    id: "jaco-gal-congo-portrait",
    category: "comparison",
    tag: {
      ru: "Бассейн Конго • Классический эталон",
      uz: "Kongo havzasi • Klassik etalon",
      en: "Congo Basin • Classic archetype",
    },
    title: {
      ru: "Жемчужная чешуя и черный клюв Краснохвостого жако",
      uz: "Qizil dumli jakoning marvarid patlari va qop-qora tumshug‘i",
      en: "Pearl-silver scalloping & jet-black beak of the Congo Grey",
    },
    caption: {
      ru: "Эталонный фронтальный портрет взрослого конголезского жако: светлая серебристая кайма каждого пера на груди, соломенно-желтая радужка и яркий карминный хвост.",
      uz: "Voyaga yetgan Kongo jakosining mumtoz portreti: ko‘krakdagi har bir patning kumush hoshiyasi, somon-sariq ko‘z va alvon dum.",
      en: "Archetypal adult Congo Grey portrait showing crisp silver-edged breast feathers, straw-gold iris, solid black mandibles, and scarlet tail.",
    },
    ornithologyNote: {
      ru: "Psittacus erithacus • Крупнейший представитель рода (до 550 г)",
      uz: "Psittacus erithacus • Urug‘ning eng yirik vakili (550 g gacha)",
      en: "Psittacus erithacus • Largest member of the genus (up to 550 g)",
    },
    image: {
      src: "/images/guides/jaco/congo-hero.jpg",
      alt: {
        ru: "Фронтальный портрет краснохвостого конголезского жако на мшистой ветке",
        uz: "Qizil dumli Kongo jakosining moxli shoxdagi portreti",
        en: "Front-three-quarter portrait of an adult Congo Red-tailed African Grey",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Краснохвостого конголезского жако (1920×1080 px)",
    },
  },
];

export function getJacoVarietyBySlug(
  slug: string
): JacoVarietyGuide | undefined {
  return JACO_VARIETIES.find((item) => item.slug === slug);
}
