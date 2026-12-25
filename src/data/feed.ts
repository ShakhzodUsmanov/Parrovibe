import { buildTelegramLink } from "./site.config";
import type {
  AppLocale,
  CurrencyCode,
  LocalizedString,
  MediaAsset,
  ParrotSpeciesId,
} from "./types";

/**
 * Позиция фирменного корма собственного производства ParroVibe (`/services`).
 *
 * КАК РЕДАКТИРОВАТЬ ИЛИ ДОБАВЛЯТЬ КОРМ:
 * - Обновите `price`, `weightGrams` / `weightLabel` или список ингредиентов `ingredients`.
 * - Фотографии упаковок/текстуры зерна кладите в `/public/images/feed/`.
 */
export interface FeedIngredient {
  name: LocalizedString;
  share?: string;
}

export interface ParrotFeedProduct {
  id: string;
  slug: string;
  badge: LocalizedString;
  name: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  weightGrams: number;
  weightLabel: LocalizedString;
  price: number;
  currency: CurrencyCode;
  /** Для каких видов попугаев оптимизирован купаж */
  targetSpecies: ParrotSpeciesId[];
  /** Подробный состав без искусственных красителей и сахара */
  ingredients: FeedIngredient[];
  /** Ключевая польза для здоровья и оперения */
  benefits: LocalizedString[];
  /** Рекомендация по суточной норме и подаче */
  feedingGuide: LocalizedString;
  image: MediaAsset;
  /** Готовый текст заказа в Telegram */
  telegramMessage: LocalizedString;
}

export const HOUSE_FEED_PRODUCTS: ParrotFeedProduct[] = [
  {
    id: "feed-daily-balance",
    slug: "daily-balance-large",
    badge: {
      ru: "Базовый рацион • 0% пыли",
      uz: "Kundalik asos • 0% chang",
      en: "Daily Core • Triple-Sifted",
    },
    name: {
      ru: "ParroVibe Daily Balance — Премиум-купаж для крупных попугаев",
      uz: "ParroVibe Daily Balance — Yirik to‘tilar uchun premium don aralashmasi",
      en: "ParroVibe Daily Balance — Large Parrot Seed & Grain Reserve",
    },
    subtitle: {
      ru: "16 отборных зерновых и масличных культур ручной очистки с пониженным содержанием жирного подсолнечника",
      uz: "Qo‘lda tozalangan 16 xil saralangan don va urug‘lar — yog‘li kungaboqar miqdori kamaytirilgan",
      en: "16 hand-screened botanical grains and seeds formulated with controlled low-sunflower lipid balance",
    },
    description: {
      ru: "Массовые магазинные корма часто перегружены дешевой черной семечкой, которая бьет по печени Жако и Какаду, и содержат зерновую пыль. Мы сами закупаем фермерское зерно высокой всхожести, продуваем каждую партию от шелухи и смешиваем малыми тиражами в Ташкенте.",
      uz: "Oddiy do‘kon ozuqalarida ko‘pincha Jako va Kakadu jigariga zarar yetkazuvchi yog‘li qora pista hamda chang ko‘p bo‘ladi. Biz yuqori sifatli donlarni saralab, changdan tozalab, Toshkentda kichik partiyalarda yangi holatda tayyorlaymiz.",
      en: "Commercial pet-store mixes often overload African Greys and Cockatoos with cheap black sunflower seeds and storage dust. Crafted in small fresh batches in Tashkent, Daily Balance delivers clean, human-grade grains triple-winnowed for respiratory safety.",
    },
    weightGrams: 1000,
    weightLabel: {
      ru: "1 кг / 1 000 г (крафт-пакет с zip-замком)",
      uz: "1 kg / 1 000 g (zip-qulfli kraft qadoq)",
      en: "1 kg / 1,000 g (resealable barrier pouch)",
    },
    price: 75000,
    currency: "UZS",
    targetSpecies: ["jaco", "ara", "cockatoo", "caique"],
    ingredients: [
      {
        name: {
          ru: "Сафлор, белая и полосатая семечка (дозированно)",
          uz: "Maxsar, oq va yo‘l-yo‘l kungaboqar (me’yorida)",
          en: "Safflower, white & striped sunflower (lipid-controlled)",
        },
        share: "24%",
      },
      {
        name: {
          ru: "Овес голозерный, зеленая гречка, киноа и сорго белое",
          uz: "Po‘stsiz suli, yashil grechka, kinoa va oq jo‘xori",
          en: "Hulled oats, raw green buckwheat, quinoa & white Dari sorghum",
        },
        share: "34%",
      },
      {
        name: {
          ru: "Семена расторопши (поддержка печени), тыквенная семечка и кунжут",
          uz: "Qushqo‘nmas urug‘i (jigar himoyasi), qovoq urug‘i va kunjut",
          en: "Milk thistle seed (hepatic support), pumpkin pepitas & sesame",
        },
        share: "22%",
      },
      {
        name: {
          ru: "Красное и желтое просо, канареечник, льняное семя и сушеный шиповник",
          uz: "Qizil va sariq tariq, kanareyka urug‘i, zig‘ir urug‘i va na’matak",
          en: "Red & yellow millet, canary seed, golden flaxseed & whole rosehips",
        },
        share: "20%",
      },
    ],
    benefits: [
      {
        ru: "Защита печени благодаря семенам расторопши и строгому контролю жиров",
        uz: "Qushqo‘nmas urug‘i va yog‘ balansi tufayli jigarni himoya qiladi",
        en: "Supports long-term liver health via milk thistle and controlled fat ratios",
      },
      {
        ru: "Трехступенчатая продувка от пыли — чистые воздушные мешки и дыхание",
        uz: "Changdan 3 bosqichli tozalash — toza nafas yo‘llari garovi",
        en: "Zero-dust winnowing protects sensitive avian air sacs",
      },
      {
        ru: "Омега-3 и природный витамин C для плотного, эластичного оперения",
        uz: "Mustahkam va yaltiroq patlar uchun Omega-3 hamda tabiiy C vitamini",
        en: "Natural Omega-3 fatty acids and rosehip Vitamin C boost feather elasticity",
      },
    ],
    feedingGuide: {
      ru: "35–55 г в сутки для Жако и Какаду, 60–80 г для крупных Ара в сочетании со свежими овощами, зеленью и чистой водой.",
      uz: "Jako va Kakadu uchun kuniga 35–55 g, yirik Aralar uchun 60–80 g — yangi sabzavot va toza suv bilan birga.",
      en: "Feed 35–55 g daily for African Greys and Cockatoos, or 60–80 g for large Macaws, alongside fresh seasonal vegetables and clean water.",
    },
    image: {
      src: "/images/feed/daily-balance.jpg",
      alt: {
        ru: "Фирменный зерновой корм ParroVibe Daily Balance крупным планом",
        uz: "ParroVibe Daily Balance mualliflik donli ozuqasi",
        en: "ParroVibe Daily Balance artisanal large-parrot seed blend",
      },
      aspectRatio: "4:5",
      formatHint: "4:5 предметное фото упаковки и россыпи зерна сверху на темном камне/листе (1200×1500 px)",
    },
    telegramMessage: {
      ru: "Здравствуйте, ParroVibe! Хочу заказать ваш фирменный корм «ParroVibe Daily Balance» (1 кг — 75 000 сум).",
      uz: "Assalomu alaykum, ParroVibe! «ParroVibe Daily Balance» (1 kg — 75 000 so‘m) mualliflik ozuqasiga buyurtma bermoqchiman.",
      en: "Hello ParroVibe! I would like to order 'ParroVibe Daily Balance' house feed (1 kg — 75,000 UZS).",
    },
  },
  {
    id: "feed-tropical-fruit-nut",
    slug: "tropical-fruit-nut",
    badge: {
      ru: "Энергия Ара • Без сахара и SO₂",
      uz: "Ara quvvati • Shakarsiz tabiiy",
      en: "Macaw Reserve • Zero Sulfites",
    },
    name: {
      ru: "ParroVibe Rainforest Nut & Fruit — Тропический орехово-фруктовый микс",
      uz: "ParroVibe Rainforest Nut & Fruit — Tropik yong‘oq va mevali miks",
      en: "ParroVibe Rainforest Nut & Fruit — Botanical Canopy Blend",
    },
    subtitle: {
      ru: "Бережно высушенные без сахарного сиропа фрукты, ягоды, целый орех в скорлупе для тренировки клюва и кокосовые чипсы",
      uz: "Shakarsiz tabiiy quritilgan mevalar, rezavorlar, tumshuq mashqi uchun po‘choqli yong‘oqlar va kokos bo‘laklari",
      en: "Low-temp dehydrated unsweetened fruits, berries, shell-on nuts for beak enrichment, and raw coconut flakes",
    },
    description: {
      ru: "Идеальное обогащение рациона и полезное поощрение при приручении. Никаких цукатов в сахаре и сернистого ангидрида: только низкотемпературная сушка (45 °C), цельные орехи для природной фуражировки и стручки острого перца чили, богатые бета-каротином (птицы не чувствуют жжения капсаицина, но обожают его вкус!).",
      uz: "Qo‘lga o‘rgatish va ratsionni boyitish uchun eng foydali aralashma. Tarkibida shakarli sukatlar va konservantlar yo‘q: faqat 45 °C haroratda quritilgan mevalar, saralangan yong‘oqlar va beta-karotinga boy quritilgan chili qalampiri.",
      en: "Designed for training rewards, foraging toys, and high-energy Macaw diets. Zero candied sugar or sulfur preservatives—just 45 °C dehydrated fruits, shell-on nuts that exercise powerful beaks, and beta-carotene-rich whole chili pods.",
    },
    weightGrams: 1000,
    weightLabel: {
      ru: "1 кг / 1 000 г (крафт-тубус / zip-пакет)",
      uz: "1 kg / 1 000 g (zip-qulfli kraft qadoq)",
      en: "1 kg / 1,000 g (resealable craft pouch)",
    },
    price: 75000,
    currency: "UZS",
    targetSpecies: ["ara", "jaco", "cockatoo", "caique"],
    ingredients: [
      {
        name: {
          ru: "Грецкий орех, миндаль в скорлупе, кедровый орех и фундук (без жарки и соли)",
          uz: "Qovurilmagan va tuzsiz yong‘oq, po‘choqli bodom, kedr yong‘og‘i va funduk",
          en: "Raw unsalted walnut halves, shell-on almond, pine nuts & hazelnuts",
        },
        share: "36%",
      },
      {
        name: {
          ru: "Натуральная папайя, манго, банан, яблоко и органическая кокосовая стружка-чипс",
          uz: "Tabiiy papayya, mango, banan, olma va organik kokos bo‘laklari",
          en: "Unsweetened papaya, mango, banana chips, orchard apple & raw coconut chips",
        },
        share: "38%",
      },
      {
        name: {
          ru: "Ягоды рябины, боярышника, инжир и цельные стручки красного чили",
          uz: "Chetan, do‘lana rezavorlari, anjir va butun qizil chili qalampiri",
          en: "Rowan berries, hawthorn, sun-dried fig & whole red chili peppers",
        },
        share: "26%",
      },
    ],
    benefits: [
      {
        ru: "Природный провитамин A (бета-каротин) для яркости пигмента пера и иммунитета слизистых",
        uz: "Patlar rangi yorqinligi va immunitet uchun tabiiy A provitamini (beta-karotin)",
        en: "Rich natural beta-carotene intensifies feather pigment and mucosal immunity",
      },
      {
        ru: "Орехи в скорлупе обеспечивают правильную нагрузку и естественное стачивание клюва",
        uz: "Po‘choqli yong‘oqlar tumshuqning tabiiy charxlanishiga yordam beradi",
        en: "Shell-on nuts provide mental stimulation and natural beak conditioning",
      },
      {
        ru: "100% без сахара, диоксида серы и искусственных ароматизаторов",
        uz: "100% shakarsiz, oltingugurt dioksidisiz va sun’iy qo‘shimchalarsiz",
        en: "100% free from added sugar, sulfur dioxide, and artificial dyes",
      },
    ],
    feedingGuide: {
      ru: "15–25% от дневного рациона для Ара или 3–5 кусочков в день как лакомство в фуражировочные игрушки для Жако и Какаду.",
      uz: "Aralar kunlik ratsionining 15–25% qismi yoki Jako va Kakadular uchun o‘yinchoq ichiga solinadigan foydali mukofot sifatida.",
      en: "Serve as 15–25% of daily intake for Macaws, or hide 4–6 pieces inside foraging puzzles as daily enrichment for Greys and Cockatoos.",
    },
    image: {
      src: "/images/feed/tropical-fruit-nut.jpg",
      alt: {
        ru: "Тропический орехово-фруктовый корм ParroVibe Rainforest Nut & Fruit",
        uz: "ParroVibe Rainforest Nut & Fruit yong‘oq va mevali to‘ti ozuqasi",
        en: "ParroVibe Rainforest Nut & Fruit artisanal blend with raw nuts and chili",
      },
      aspectRatio: "4:5",
      formatHint: "4:5 фактурное макро-фото орехов, кокоса, сушеных фруктов и стручка чили (1200×1500 px)",
    },
    telegramMessage: {
      ru: "Здравствуйте, ParroVibe! Хочу заказать «ParroVibe Rainforest Nut & Fruit» (1 кг — 75 000 сум).",
      uz: "Assalomu alaykum, ParroVibe! «ParroVibe Rainforest Nut & Fruit» (1 kg — 75 000 so‘m) aralashmasiga buyurtma bermoqchiman.",
      en: "Hello ParroVibe! I would like to order 'ParroVibe Rainforest Nut & Fruit' (1 kg — 75,000 UZS).",
    },
  },
  {
    id: "feed-sprout-vitality",
    slug: "sprout-vitality",
    badge: {
      ru: "Живые энзимы • 98% всхожесть",
      uz: "Tiriklik quvvati • 98% unuvchanlik",
      en: "Living Enzymes • 98% Sprout Rate",
    },
    name: {
      ru: "ParroVibe Sprout Vitality — Смесь для замачивания и проращивания",
      uz: "ParroVibe Sprout Vitality — Ivitis va undirish uchun tirik don aralashmasi",
      en: "ParroVibe Sprout Vitality — Living Soak & Sprout Complex",
    },
    subtitle: {
      ru: "Специально подобранные культуры синхронного прорастания (12–24 часа) для мягкого влажного кормления как в диких джунглях",
      uz: "Yovvoyi tabiatdagidek yumshoq va vitaminlarga boy oziqlantirish uchun 12–24 soatda baravar unadigan donlar",
      en: "Synchronized-germination legumes and grains (12–24h soak) replicating wild rainforest sprouted buds",
    },
    description: {
      ru: "В природе попугаи редко едят абсолютно сухое зерно — основу их питания составляют молочной спелости семена и ростки. При проращивании крахмал превращается в легкие аминокислоты, а количество антиоксидантов и витаминов группы B вырастает в несколько раз. Все компоненты смеси подобраны по одинаковой скорости проклевывания без закисания.",
      uz: "Tabiatda to‘tilar quruq dondan ko‘ra ko‘proq yangi kurtaklar va yarim pishgan urug‘larni iste’mol qiladi. Undirilganda don tarkibidagi kraxmal yengil hazm bo‘luvchi aminokislotalarga aylanadi, B guruhi vitaminlari esa bir necha barobar ortadi.",
      en: "In the wild canopy, parrots thrive on germinating seeds and tender shoots rather than bone-dry grain. Sprouting unlocks dormant enzymes, B-complex vitamins, and bioavailable amino acids while cutting heavy starches.",
    },
    weightGrams: 1000,
    weightLabel: {
      ru: "1 кг / 1 000 г (крафт-пакет с инструкцией проращивания)",
      uz: "1 kg / 1 000 g (undirish yo‘riqnomasi bilan kraft qadoq)",
      en: "1 kg / 1,000 g (includes step-by-step sprouting card)",
    },
    price: 75000,
    currency: "UZS",
    targetSpecies: ["jaco", "cockatoo", "ara", "caique"],
    ingredients: [
      {
        name: {
          ru: "Маш зеленый отборный, нут мелкий и чечевица красная/зеленая",
          uz: "Saralangan mosh, mayda no‘xat hamda qizil va yashil yasmiq",
          en: "Whole green mung bean, petite Desi chickpea & green/red lentils",
        },
        share: "42%",
      },
      {
        name: {
          ru: "Пшеница спельта, овес голозерный и зеленая нежареная гречка",
          uz: "Spelta bug‘doyi, po‘stsiz suli va qovurilmagan yashil grechka",
          en: "Spelt wheat berries, hulless oats & raw green buckwheat",
        },
        share: "36%",
      },
      {
        name: {
          ru: "Белый сафлор, кунжут неочищенный и семена пажитника",
          uz: "Oq maxsar, tozalanmagan kunjut va xulba (pajitnik) urug‘i",
          en: "White safflower, unhulled calcium-rich sesame & fenugreek seed",
        },
        share: "22%",
      },
    ],
    benefits: [
      {
        ru: "Природный кальций из неочищенного кунжута и легкий растительный белок (особенно важен для Жако)",
        uz: "Jako suyaklari va nerv tizimi uchun muhim bo‘lgan tabiiy kalsiy hamda yengil oqsil manbai",
        en: "Bioavailable plant calcium from unhulled sesame—critical for African Grey health",
      },
      {
        ru: "Идеальный переходный корм для птенцов-выкормышей и птиц в период линьки",
        uz: "Polaponlar va tullash davridagi qushlar uchun yumshoq, tez hazm bo‘luvchi ozuqa",
        en: "Gentle, hydrating texture ideal for newly weaned fledglings and molting birds",
      },
      {
        ru: "Синхронное проклевывание ростков за 18–24 часа по прилагаемой памятке",
        uz: "18–24 soat ichida bir tekis unib chiqadigan sinxron tarkib",
        en: "Calibrated germination timing sprouts evenly within 18–24 hours",
      },
    ],
    feedingGuide: {
      ru: "Замочить порцию на 8 часов в чистой воде, промыть в сите и оставить под влажной марлей на 10–14 часов до появления ростка 1–2 мм. Подавать утром свежим.",
      uz: "8 soat toza suvda ivitib, suzgichda chayib tashlang va 1–2 mm kurtak chiqquncha 10–14 soat salqin joyda qoldiring. Ertalab yangi holatda bering.",
      en: "Soak for 8 hours in filtered water, rinse thoroughly in a mesh strainer, and sprout for 10–14 hours until 1–2 mm tails appear. Serve fresh in the morning.",
    },
    image: {
      src: "/images/feed/sprout-vitality.jpg",
      alt: {
        ru: "Живая пророщенная смесь ParroVibe Sprout Vitality для попугаев",
        uz: "ParroVibe Sprout Vitality undiriladigan tirik don aralashmasi",
        en: "Freshly sprouted ParroVibe Sprout Vitality grains and legumes",
      },
      aspectRatio: "4:5",
      formatHint: "4:5 макро-фото свежих зеленых проростков и зерен в керамической чаше (1200×1500 px)",
    },
    telegramMessage: {
      ru: "Здравствуйте, ParroVibe! Хочу заказать смесь для проращивания «ParroVibe Sprout Vitality» (1 кг — 75 000 сум).",
      uz: "Assalomu alaykum, ParroVibe! «ParroVibe Sprout Vitality» (1 kg — 75 000 so‘m) undiriladigan don aralashmasiga buyurtma bermoqchiman.",
      en: "Hello ParroVibe! I would like to order 'ParroVibe Sprout Vitality' sprouting blend (1 kg — 75,000 UZS).",
    },
  },
];

/**
 * Генерирует предзаполненную ссылку в Telegram для заказа выбранной позиции корма.
 */
export function buildFeedOrderLink(
  product: ParrotFeedProduct,
  locale: AppLocale
): string {
  return buildTelegramLink(product.telegramMessage[locale]);
}
