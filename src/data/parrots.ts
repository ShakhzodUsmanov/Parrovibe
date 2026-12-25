import { formatPrice } from "@/lib/utils";
import { buildTelegramLink } from "./site.config";
import type {
  AppLocale,
  CurrencyCode,
  LocalizedString,
  MediaAsset,
  ParrotSpeciesId,
} from "./types";

/**
 * Карточка попугая в продаже для каталога `/parrots` и детальной страницы `/parrots/[slug]`.
 *
 * КАК ДОБАВИТЬ НОВОГО ПОПУГАЯ:
 * 1. Скопируйте один из объектов в массиве `PARROT_LISTINGS` ниже.
 * 2. Задайте уникальные `id` и `slug` (латиницей через дефис, например `"blue-gold-ara"`).
 * 3. Положите фотографии птицы в папку `/public/images/parrots/` и укажите пути в `gallery`.
 * 4. Укажите актуальную цену `price`, валюту `currency` (`"USD"` или `"UZS"`) и статус `status` (`"available"` или `"reserved"`).
 */
export interface ParrotVideoPreview {
  /** Путь к короткому MP4-ролику в `/public/images/parrots/`, например `/images/parrots/blue-gold-ara-video.mp4` */
  src: string;
  /** Обложка видео (постер) */
  posterSrc: string;
  /** Длительность ролика для бейджа, например `"0:24"` */
  duration: string;
  /** Подпись к видео на 3 языках */
  caption: LocalizedString;
  /** Подсказка формата для плейсхолдера, пока видео не загружено */
  formatHint: string;
}

export interface ParrotListing {
  /** Внутренний уникальный идентификатор */
  id: string;
  /** URL-слаг для страницы `/parrots/[slug]` */
  slug: string;
  /** Категория вида для фильтрации: `'jaco' | 'ara' | 'cockatoo' | 'caique' | 'lori'` */
  species: ParrotSpeciesId;
  /** Точное название вида/подвида на 3 языках */
  subspeciesTitle: LocalizedString;
  /** Имя или заголовок карточки птицы на 3 языках */
  name: LocalizedString;
  /** Краткое журнальное описание для превью карточки */
  shortDescription: LocalizedString;
  /** Подробное описание характера, словарного запаса и социализации */
  personality: LocalizedString;
  /** Ветеринарный статус, оперение и рацион в питомнике */
  healthNotes: LocalizedString;
  /** Возраст текстом на 3 языках */
  age: LocalizedString;
  /** Возраст в месяцах (для сортировки и аналитики) */
  ageMonths: number;
  /** Пол птицы (или уточнение у кипера) */
  gender: "male" | "female" | "dna_pending" | "upon_request";
  /** Выкормлен ли попугай вручную и приручен ли к человеку */
  handFed: boolean;
  /** Маркировка кольца / каталожный код */
  ringNumber: string;
  /** Комплект передаваемых документов и стартового сопровождения на 3 языках */
  documents: LocalizedString;
  /** Открытая стоимость птицы (отображается всегда) */
  price: number;
  /** Валюта стоимости (`"USD"` или `"UZS"`) */
  currency: CurrencyCode;
  /** Статус доступности (`"available"` — в наличии, `"reserved"` — в резерве) */
  status: "available" | "reserved";
  /** Фотогалерея птицы (первое фото используется как обложка карточки) */
  gallery: MediaAsset[];
  /** Слот под короткое живое видео с птицей */
  videoPreviewPlaceholder: ParrotVideoPreview;
}

export const PARROT_LISTINGS: ParrotListing[] = [
  {
    id: "parrot-blue-gold-ara-5y",
    slug: "blue-gold-ara",
    species: "ara",
    subspeciesTitle: {
      ru: "Сине-желтый Ара (Ara ararauna)",
      uz: "Ko‘k-sariq Ara (Ara ararauna)",
      en: "Blue-and-Gold Macaw (Ara ararauna)",
    },
    name: {
      ru: "Сине-желтый Ара — 15–20 слов",
      uz: "Ko‘k-sariq Ara — 15–20 ta so‘z biladi",
      en: "Blue-and-Gold Macaw — Speaks 15–20 Words",
    },
    shortDescription: {
      ru: "Величественный взрослый ручной Сине-желтый Ара (5 лет) с активным словарным запасом 15–20 слов. Контактный, уверенный и полностью социализированный компаньон.",
      uz: "15–20 ta so‘zni aniq aytadigan ulug‘vor 5 yoshli qo‘lga o‘rgatilgan Ko‘k-sariq Ara. Insonga o‘rgangan, xarizmatik va kirishimli hamroh.",
      en: "A majestic, tame 5-year-old Blue-and-Gold Macaw with an active spoken vocabulary of 15–20 words. Confident, charismatic, and deeply socialized around people.",
    },
    personality: {
      ru: "Сформировавшийся 5-летний Сине-желтый Ара с ярким интеллектом и устойчивой психикой: четко произносит 15–20 слов и фраз к месту, охотно общается с семьей, берет орехи из рук и комфортно чувствует себя на игровом стенде. Отличный выбор для тех, кто ищет уже взрослого говорящего Ара с понятным, открытым характером.",
      uz: "5 yoshli voyaga yetgan Ko‘k-sariq Ara barqaror xarakter va yuqori intellektga ega: 15–20 ta so‘zni ravon aytadi, oila a’zolari bilan faol muloqot qiladi, qo‘ldan yong‘oq oladi va o‘yin stendida erkin o‘tiradi. Tayyor gapiradigan yirik to‘ti izlayotganlar uchun ajoyib tanlov.",
      en: "At 5 years of age, this Blue-and-Gold Macaw combines adult poise with playful charisma—speaking 15–20 clear words in context, taking whole nuts gently from the hand, and thriving on an indoor wooden playstand.",
    },
    healthNotes: {
      ru: "Глянцевое бирюзово-золотое оперение в полном порядке, крепкий мышечный тонус, правильная геометрия клюва и когтей. Получает сбалансированный зерновой и орехово-фруктовый рацион собственного производства ParroVibe.",
      uz: "Yaltiroq firuza-oltin patlari mukammal holatda, mushak tonusi kuchli, tumshug‘i va tirnoqlari tekis. ParroVibe mualliflik donli va yong‘oq-mevali ozuqasi bilan parvarishlanadi.",
      en: "Glossy turquoise-and-saffron plumage, strong flight muscle tone, and healthy beak and claw symmetry. Fed daily on ParroVibe house-crafted grain, nut, and fresh fruit blends.",
    },
    age: {
      ru: "5 лет",
      uz: "5 yosh",
      en: "5 years",
    },
    ageMonths: 60,
    gender: "upon_request",
    handFed: true,
    ringNumber: "ARA • 15-20 СЛОВ",
    documents: {
      ru: "Ветеринарный осмотр, стартовый запас фирменного корма ParroVibe и личное сопровождение кипера по обустройству вольера",
      uz: "Veterinar ko‘rigi, ParroVibe mualliflik ozuqasi boshlang‘ich to‘plami va volyer jihozlash bo‘yicha mutaxassis maslahati",
      en: "Veterinary wellness check, starter pack of ParroVibe house feed, and direct keeper guidance on aviary setup",
    },
    price: 2000,
    currency: "USD",
    status: "available",
    gallery: [
      {
        src: "/images/parrots/blue-gold-ara-1.jpg",
        alt: {
          ru: "Сине-желтый Ара (5 лет, говорит 15–20 слов) в питомнике ParroVibe",
          uz: "ParroVibe pitomnigidagi 5 yoshli gapiradigan Ko‘k-sariq Ara",
          en: "5-year-old talking Blue-and-Gold Macaw at ParroVibe Sanctuary",
        },
        aspectRatio: "4:5",
        formatHint: "4:5 вертикальный портрет Сине-желтого Ара (960×1200 px, JPG)",
      },
      {
        src: "/images/guides/ara/blue-and-gold-hero.jpg",
        alt: {
          ru: "Оперение и профиль Сине-желтого Ара крупным планом",
          uz: "Ko‘k-sariq Araning firuza va oltinrang patlari yirik planda",
          en: "Close-up profile of Blue-and-Gold Macaw turquoise and saffron plumage",
        },
        aspectRatio: "16:9",
        formatHint: "16:9 кадр Сине-желтого Ара на присаде",
      },
    ],
    videoPreviewPlaceholder: {
      src: "/images/parrots/blue-gold-ara-video.mp4",
      posterSrc: "/images/parrots/blue-gold-ara-1.jpg",
      duration: "0:25",
      caption: {
        ru: "Запросите свежее живое видео разговора Сине-желтого Ара в Telegram",
        uz: "Telegram orqali Ko‘k-sariq Araning gapirgan jonli videosini so‘rang",
        en: "Request a fresh live video clip of this Macaw speaking via Telegram",
      },
      formatHint: "MP4 H.264 до 10 МБ",
    },
  },
  {
    id: "parrot-jaco-young-3m",
    slug: "young-jaco-3m",
    species: "jaco",
    subspeciesTitle: {
      ru: "Краснохвостый Жако (Psittacus erithacus)",
      uz: "Qizil dumli Jako (Psittacus erithacus)",
      en: "Congo Red-Tailed African Grey (Psittacus erithacus)",
    },
    name: {
      ru: "Краснохвостый Жако — молодые выкормыши",
      uz: "Qizil dumli Jako — yosh qo‘lda boqilgan polaponlar",
      en: "Congo African Grey — Young Hand-Reared Chicks",
    },
    shortDescription: {
      ru: "Молодые 3-месячные окольцованные птенцы-выкормыши Жако с темными птенцовыми глазками. Идеальный возраст для переезда в семью и обучения речи.",
      uz: "Qora ko‘zli 3 oylik yechilmas uzukli, qo‘lda boqilgan yosh Jako polaponlari. Oila a’zolariga o‘rganish va gapirishni o‘rgatish uchun eng ideal yosh.",
      en: "3-month-old closed-ringed, hand-reared African Grey fledglings with authentic dark baby eyes—the golden age for effortless family bonding and future speech.",
    },
    personality: {
      ru: "Птенцы выкормлены вручную человеком, полностью доверяют рукам, не знают страха и агрессии. В возрасте 3 месяцев у Жако еще темная птенцовая радужка глаз и максимальная нейропластичность: малыш легко принимает всех членов новой семьи и быстро начинает копировать человеческую речь и интонации.",
      uz: "Polaponlar inson qo‘lida mehr bilan boqilgan, qo‘lga to‘liq o‘rgangan va tishlamaydi. 3 oylik yoshda Jakoning ko‘zlari hali qoramtir bolalik rangida bo‘lib, yangi oilaga juda yengil ko‘nikadi hamda inson nutqi va ohanglarini tez o‘zlashtira boshlaydi.",
      en: "Hand-fed by experienced keepers, these 3-month-old fledglings step eagerly onto hands with zero fear or nipping. Still sporting their dark charcoal baby eyes, they bond effortlessly with every family member and enter peak vocal learning right in your home.",
    },
    healthNotes: {
      ru: "Несъемное заводское кольцо на лапке, плотное серебристо-пепельное перо и яркий алый хвост. Переведены на самостоятельное питание: замоченное и пророщенное зерно, овощи, гранулы и фирменный корм ParroVibe.",
      uz: "Panjasida yechilmaydigan uzuk mavjud, kumushrang-kulrang patlari zich va dumi yorqin qizil. Mustaqil oziqlanishga o‘tgan: ivitilgan va undirilgan donlar, sabzavotlar hamda ParroVibe mualliflik ozuqasi.",
      en: "Fitted with closed breeder leg rings, sporting dense scalloped silver-grey feathers and vivid crimson tails. Smoothly transitioning onto sprouted grains, fresh vegetables, and ParroVibe house feed.",
    },
    age: {
      ru: "3 месяца",
      uz: "3 oylik",
      en: "3 months",
    },
    ageMonths: 3,
    gender: "upon_request",
    handFed: true,
    ringNumber: "ОКОЛЬЦОВАН • 3 МЕС.",
    documents: {
      ru: "Несъемное идентификационное кольцо, стартовый набор корма ParroVibe и полная консультация по кормлению и УФ-освещению",
      uz: "Yechilmaydigan uzuk, ParroVibe boshlang‘ich ozuqa to‘plami hamda parvarish va UF-yorug‘lik bo‘yicha to‘liq yo‘riqnoma",
      en: "Closed breeder leg ring, starter pack of ParroVibe house feed, and complete fledgling care & UV-B mentorship",
    },
    price: 900,
    currency: "USD",
    status: "available",
    gallery: [
      {
        src: "/images/parrots/baby-jaco-1.jpg",
        alt: {
          ru: "Молодой 3-месячный окольцованный выкормыш Жако с темными птенцовыми глазками",
          uz: "3 oylik uzukli qo‘lda boqilgan yosh Jako polaponi",
          en: "3-month-old closed-ringed hand-reared baby Congo African Grey with dark baby eyes",
        },
        aspectRatio: "4:5",
        formatHint: "4:5 портрет 3-месячного птенца Жако с кольцом (960×1200 px, JPG)",
      },
      {
        src: "/images/guides/jaco/jaco-wings-tail.jpg",
        alt: {
          ru: "Серебристое перо и алый хвост Краснохвостого Жако",
          uz: "Qizil dumli Jakoning kumushrang patlari va qizil dumi",
          en: "Scalloped silver wing plumage and crimson tail of Congo African Grey",
        },
        aspectRatio: "16:9",
        formatHint: "16:9 деталь оперения Краснохвостого Жако",
      },
    ],
    videoPreviewPlaceholder: {
      src: "/images/parrots/baby-jaco-video.mp4",
      posterSrc: "/images/parrots/baby-jaco-1.jpg",
      duration: "0:20",
      caption: {
        ru: "Пришлем свежие видеокружочки 3-месячных птенцов Жако в Telegram",
        uz: "Telegram orqali 3 oylik Jako polaponlarining jonli videolarini yuboramiz",
        en: "Message us on Telegram for fresh live nursery videos of our 3-month-old African Grey chicks",
      },
      formatHint: "MP4 H.264 до 8 МБ",
    },
  },
  {
    id: "parrot-hybrid-lori-6m",
    slug: "hybrid-lori",
    species: "lori",
    subspeciesTitle: {
      ru: "Гибридный Лори / Лорикет (Trichoglossus hybrid)",
      uz: "Gibrid Lori / Loriket (Trichoglossus hybrid)",
      en: "Hybrid Rainbow Lory / Lorikeet (Trichoglossus hybrid)",
    },
    name: {
      ru: "Гибридный Лори — выкормыш (5–8 слов)",
      uz: "Gibrid Lori — qo‘lda boqilgan (5–8 ta so‘z)",
      en: "Hybrid Lory — Hand-Reared (Speaks 5–8 Words)",
    },
    shortDescription: {
      ru: "Экзотический 6-месячный окольцованный выкормыш гибридного Лори в сияющем кобальтово-коралловом оперении. Уже говорит 5–8 слов и обожает игры с человеком.",
      uz: "Yorqin kobalt-marjon patli 6 oylik uzukli, qo‘lda boqilgan gibrid Lori. Allaqachon 5–8 ta so‘zni gapiradi va inson bilan o‘ynashni juda yaxshi ko‘radi.",
      en: "A vibrant 6-month-old closed-ringed, hand-reared Hybrid Lory draped in cobalt, coral, and emerald plumage—already speaking 5–8 clear words.",
    },
    personality: {
      ru: "Невероятно жизнерадостный, ласковый и ручной 6-месячный выкормыш с несъемным кольцом. Несмотря на юный возраст, уже активно произносит 5–8 слов, смешно прыгает, любит кататься на плече и играть с мячиками и колокольчиками. Настоящий сгусток тропической энергии и дружелюбия.",
      uz: "Yechilmas uzukli, nihoyatda quvnoq va mehribon 6 oylik qo‘lda boqilgan to‘ti. Yosh bo‘lishiga qaramay, 5–8 ta so‘zni aytadi, yelkada o‘tirishni, sakrab o‘ynashni va qo‘ng‘iroqli o‘yinchoqlarni xush ko‘radi.",
      en: "Playful, fearless, and overflowing with affection, this closed-ringed 6-month-old hand-reared Hybrid Lory already speaks 5–8 distinct words, hops comically across tabletops, and loves shoulder rides and bell toys.",
    },
    healthNotes: {
      ru: "Окольцованный выкормыш в идеальной кондиции пера с ярким коралловым клювом и чистыми лапками. Приучен к специализированному нектарно-фруктовому рациону для лориевых, сладким яблокам, груше и мягким кашам.",
      uz: "Yechilmas uzukli, patlari yaltiroq va sog‘lom. Lorilar uchun maxsus nektar-mevali bo‘tqa hamda yangi shirin mevalarga to‘liq o‘rgatilgan.",
      en: "Closed-ringed fledgling in radiant feather condition with a smooth coral beak. Fully accustomed to specialized lory nectar mash alongside fresh sweet orchard fruits.",
    },
    age: {
      ru: "6 месяцев",
      uz: "6 oylik",
      en: "6 months",
    },
    ageMonths: 6,
    gender: "upon_request",
    handFed: true,
    ringNumber: "ОКОЛЬЦОВАН • 5-8 СЛОВ",
    documents: {
      ru: "Несъемное кольцо выкормыша, памятка по нектарно-фруктовому питанию Лори и поддержка кипера ParroVibe в Telegram",
      uz: "Yechilmaydigan uzuk, Lori meva-nektar ratsioni bo‘yicha yo‘riqnoma va Telegramda mutaxassis ko‘magi",
      en: "Closed breeder leg ring, specialized Lory nectar & fruit nutrition guide, and direct keeper support via Telegram",
    },
    price: 500,
    currency: "USD",
    status: "available",
    gallery: [
      {
        src: "/images/parrots/hybrid-lori-1.jpg",
        alt: {
          ru: "Гибридный Лори (6 месяцев, окольцованный выкормыш, говорит 5–8 слов)",
          uz: "6 oylik uzukli qo‘lda boqilgan gapiradigan Gibrid Lori",
          en: "6-month-old closed-ringed hand-reared Hybrid Lory on a natural perch",
        },
        aspectRatio: "4:5",
        formatHint: "4:5 вертикальный портрет Гибридного Лори (960×1200 px, JPG)",
      },
    ],
    videoPreviewPlaceholder: {
      src: "/images/parrots/hybrid-lori-video.mp4",
      posterSrc: "/images/parrots/hybrid-lori-1.jpg",
      duration: "0:18",
      caption: {
        ru: "Запросите живое видео, как Гибридный Лори говорит и играет на руке",
        uz: "Telegramda Gibrid Lorining gapirishi va o‘ynashi aks etgan videoni so‘rang",
        en: "Request a live Telegram video of this Hybrid Lory talking and playing on hand",
      },
      formatHint: "MP4 H.264 до 8 МБ",
    },
  },
];

/**
 * Поиск карточки попугая по URL-слагу (`/parrots/[slug]`).
 */
export function getParrotBySlug(slug: string): ParrotListing | undefined {
  return PARROT_LISTINGS.find((item) => item.slug === slug);
}

/**
 * Фильтрация попугаев по виду (`'all' | 'jaco' | 'ara' | 'cockatoo' | 'caique' | 'lori'`).
 */
export function getParrotsBySpecies(
  species: ParrotSpeciesId | "all" = "all"
): ParrotListing[] {
  if (species === "all") {
    return PARROT_LISTINGS;
  }
  return PARROT_LISTINGS.filter((item) => item.species === species);
}

/**
 * Генерирует предзаполненную ссылку в Telegram под конкретную птицу с видом, возрастом и открытой ценой.
 */
export function buildParrotInquiryLink(
  parrot: ParrotListing,
  locale: AppLocale
): string {
  const isReserved = parrot.status === "reserved";
  const priceText = formatPrice(parrot.price, parrot.currency, locale);

  const templates: Record<AppLocale, string> = {
    ru: isReserved
      ? `Здравствуйте! Меня интересует ${parrot.name.ru} (${parrot.age.ru}) за ${priceText} с сайта parrovibe.uz. Вижу, что птица сейчас в броне — подскажите, ожидаются ли ближайшие птенцы этого вида?`
      : `Здравствуйте! Меня интересует ${parrot.name.ru} (${parrot.age.ru}) за ${priceText} с сайта parrovibe.uz. Подскажите, актуально ли предложение и когда можно познакомиться с птицей?`,
    uz: isReserved
      ? `Assalomu alaykum! Meni parrovibe.uz saytidagi ${priceText} narxli ${parrot.name.uz} (${parrot.age.uz}) qiziqtirmoqda. Qush band qilingan ekan — shu turdagi navbatdagi polaponlar qachon bo‘ladi?`
      : `Assalomu alaykum! Meni parrovibe.uz saytidagi ${priceText} narxli ${parrot.name.uz} (${parrot.age.uz}) qiziqtirmoqda. Taklif dolzarbmi va qush bilan qachon tanishish mumkin?`,
    en: isReserved
      ? `Hello! I am interested in ${parrot.name.en} (${parrot.age.en}) priced at ${priceText} on parrovibe.uz. I see this bird is reserved—could you share availability for upcoming fledglings of this species?`
      : `Hello! I am interested in ${parrot.name.en} (${parrot.age.en}) priced at ${priceText} on parrovibe.uz. Is this bird available for a private introduction in Tashkent?`,
  };

  return buildTelegramLink(templates[locale]);
}

/**
 * Генерирует ссылку в Telegram для запроса уведомления о ближайших птенцах нужного вида.
 */
export function buildWaitlistTelegramLink(locale: AppLocale): string {
  const messages: Record<AppLocale, string> = {
    ru: "Здравствуйте, ParroVibe! Ищу ручного попугая с сайта parrovibe.uz — подскажите, какие птицы и птенцы сейчас есть или ожидаются в ближайшее время?",
    uz: "Assalomu alaykum, ParroVibe! parrovibe.uz saytidan qo‘lda boqilgan to‘ti qidiryapman — hozir qanday qushlar bor yoki yaqin orada kutilmoqda?",
    en: "Hello ParroVibe! I visited parrovibe.uz and am looking for a hand-reared parrot—could you share current availability and upcoming fledglings?",
  };
  return buildTelegramLink(messages[locale]);
}
