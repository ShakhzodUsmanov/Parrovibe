import { buildTelegramLink } from "./site.config";
import type {
  AppLocale,
  CurrencyCode,
  LocalizedString,
  MediaAsset,
} from "./types";

/**
 * Услуга студии груминга и передержки ParroVibe (`/services`).
 *
 * КАК РЕДАКТИРОВАТЬ ЦЕНЫ И УСЛУГИ:
 * - Поле `price` содержит базовый тариф для средних попугаев (Жако, Амазоны и др.).
 * - Массив `sizeTiers` задает открытую градацию цен по 3 размерам птиц:
 *   `small` (Малые: Лори, Каики и др.), `medium` (Средние: Жако, Амазоны и др.), `large` (Крупные: Ара, Какаду).
 * - Поле `telegramMessage` задает готовый текст сообщения при клике на «Записаться в Telegram».
 */
export interface ServiceSizePriceTier {
  id: "small" | "medium" | "large";
  /** Категория размера птицы */
  label: LocalizedString;
  /** Примеры видов */
  examples: LocalizedString;
  price: number;
}

export interface ServiceFaqEntry {
  question: LocalizedString;
  answer: LocalizedString;
}

export interface AvianService {
  id: string;
  slug: string;
  /** Порядковый журнальный номер (`01`..`05`) */
  orderNumber: string;
  category: "spa" | "grooming" | "boarding";
  /** Выделить ли услугу как флагманский пакет в Bento-сетке */
  isSignature?: boolean;
  title: LocalizedString;
  subtitle: LocalizedString;
  /** Базовая стоимость (для средних попугаев — Жако, Амазоны и др.) */
  price: number;
  currency: CurrencyCode;
  /** Открытая градация стоимости по размеру попугая */
  sizeTiers: ServiceSizePriceTier[];
  /** Единица тарификации: за комплекс, за процедуру, в сутки */
  priceUnit: LocalizedString;
  duration: LocalizedString;
  description: LocalizedString;
  /** Пошаговое описание процедуры */
  processSteps: LocalizedString[];
  /** Показания: в каких случаях попугаю необходима услуга */
  indications: LocalizedString[];
  /** Дополнительные акценты условий (используется для отеля-передержки) */
  specialHighlights?: Array<{
    title: LocalizedString;
    detail: LocalizedString;
  }>;
  image: MediaAsset;
  /** Предзаполненный текст для записи через Telegram */
  telegramMessage: LocalizedString;
}

export const STUDIO_SERVICES: AvianService[] = [
  {
    id: "service-full-grooming",
    slug: "full-grooming",
    orderNumber: "01",
    category: "spa",
    isSignature: true,
    title: {
      ru: "Комплексный груминг: Купание + клюв + когти + крылья",
      uz: "Kompleks gruming: Cho‘milish + tumshuq + tirnoq + qanotlar",
      en: "Complete Spa Grooming: Bath + Beak + Claws + Wings",
    },
    subtitle: {
      ru: "Полный ритуал ухода «всё включено» за один спокойный визит: теплое тропическое спа-купание, шлифовка клюва, стрижка когтей и коррекция крыльев",
      uz: "Bir tashrifda barcha muolajalar: iliq tropik spa-cho‘milish, tumshuq va tirnoqlarni silliqlash hamda qanot patlarini tekislash",
      en: "All-inclusive sanctuary ritual in a single calm visit: warm rainforest mist bath, beak conditioning, claw rounding, and wing trim",
    },
    price: 400000,
    currency: "UZS",
    sizeTiers: [
      {
        id: "small",
        label: {
          ru: "Малые попугаи",
          uz: "Kichik to‘tilar",
          en: "Small Parrots",
        },
        examples: {
          ru: "Лори, Каики, Кореллы, Ожереловые",
          uz: "Lori, Kaik, Korella, Halqali",
          en: "Lories, Caiques, Cockatiels",
        },
        price: 250000,
      },
      {
        id: "medium",
        label: {
          ru: "Средние попугаи",
          uz: "O‘rta to‘tilar",
          en: "Medium Parrots",
        },
        examples: {
          ru: "Жако, Амазоны, Эклектусы",
          uz: "Jako, Amazon, Eklektus",
          en: "African Greys, Amazons, Eclectus",
        },
        price: 400000,
      },
      {
        id: "large",
        label: {
          ru: "Крупные попугаи",
          uz: "Yirik to‘tilar",
          en: "Large Parrots",
        },
        examples: {
          ru: "Ара, крупные Какаду",
          uz: "Yirik Ara va Kakadular",
          en: "Macaws, Large Cockatoos",
        },
        price: 500000,
      },
    ],
    priceUnit: {
      ru: "за весь комплекс",
      uz: "to‘liq kompleks",
      en: "full package",
    },
    duration: {
      ru: "60–90 минут",
      uz: "60–90 daqiqa",
      en: "60–90 min",
    },
    description: {
      ru: "Самый выгодный и бережный формат ухода без наркоза: за один визит мы проводим аккуратную коррекцию клюва и когтей низковибрационным гриндером, симметричную подрезку маховых перьев (по желанию владельца для безопасности полетов) и завершаем процедуру теплым тропическим спа-купанием с бережной сушкой без сквозняков.",
      uz: "Narkozsiz eng qulay va to‘liq parvarish paketi: bitta sokin tashrif davomida tumshuq va tirnoqlarni maxsus past shovqinli grinderda tekislaymiz, qanot patlarini xavfsiz korreksiya qilamiz hamda iliq tropik spa-cho‘milish o‘tkazamiz.",
      en: "Our flagship anesthesia-free package saves you a separate trip while keeping stress minimal: low-vibration beak and claw conditioning, optional symmetric flight-feather safety trim, and a warm 37 °C rainforest mist bath with draft-free drying.",
    },
    processSteps: [
      {
        ru: "Осмотр состояния пера, кожи, лапок и прикуса в тихой прогретой спа-зоне",
        uz: "Iliq va sokin spa-xonada patlar, panjalar va tumshuq holatini ko‘zdan kechirish",
        en: "Gentle plumage, footpad, and beak symmetry check in our warm spa suite",
      },
      {
        ru: "Атравматичная коррекция клюва и когтей + аккуратная коррекция крыльев",
        uz: "Tumshuq va tirnoqlarni og‘riqsiz silliqlash + qanot patlarini tekislash",
        en: "Precision diamond-grinder beak & claw care plus symmetric wing trim",
      },
      {
        ru: "Тропическое спа-купание теплой очищенной водой и сушка в тепле с угощением кормом ParroVibe",
        uz: "Iliq toza suvda tropik spa-cho‘milish, quritish va ParroVibe ozuqasi bilan siylash",
        en: "Warm purified rainforest misting, radiant drying, and ParroVibe treat tasting",
      },
    ],
    indications: [
      {
        ru: "Плановый комплексный уход каждые 2–3 месяца для домашних попугаев",
        uz: "Har 2–3 oyda uy to‘tilari uchun rejali to‘liq gigiyenik parvarish",
        en: "Routine all-in-one seasonal maintenance every 8–12 weeks",
      },
      {
        ru: "Сезонная линька, сухость пера, отросшие острые когти и слоение клюва",
        uz: "Mavsumiy tullash, pat quruqligi hamda o‘sib ketgan tirnoq va tumshuq",
        en: "Seasonal molting, dry plumage, sharp claws, or overgrown beak tips",
      },
      {
        ru: "Выгоднее на 100 000 сум, чем запись на процедуры по отдельности",
        uz: "Alohida muolajalarga nisbatan sezilarli darajada tejamkor to‘plam",
        en: "Significant savings compared to booking individual grooming treatments",
      },
    ],
    image: {
      src: "/images/services/full-grooming.jpg",
      alt: {
        ru: "Комплексный спа-груминг попугаев (купание, клюв, когти, крылья) в ParroVibe",
        uz: "ParroVibe studiyasida to‘tilar uchun to‘liq kompleks spa-gruming",
        en: "Complete avian spa grooming ritual at ParroVibe Tashkent",
      },
      aspectRatio: "4:5",
      formatHint: "4:5 атмосферный кадр спа-груминга попугая в студии (1200×1500 px)",
    },
    telegramMessage: {
      ru: "Здравствуйте, ParroVibe! Хочу записать попугая на «Комплексный груминг (Купание + клюв + когти + крылья)». Подскажите свободное время.",
      uz: "Assalomu alaykum, ParroVibe! To‘timni «Kompleks gruming (Cho‘milish + tumshuq + tirnoq + qanotlar)» xizmatiga yozdirmoqchiman.",
      en: "Hello ParroVibe! I would like to book the 'Complete Spa Grooming (Bath + Beak + Claws + Wings)' package for my parrot.",
    },
  },
  {
    id: "service-beak-grooming",
    slug: "beak-grooming",
    orderNumber: "02",
    category: "grooming",
    title: {
      ru: "Подтачивание и коррекция клюва",
      uz: "Tumshuqni korreksiya qilish va silliqlash",
      en: "Anatomical Beak Conditioning",
    },
    subtitle: {
      ru: "Деликатная коррекция длины, симметрии и отслоившегося рогового слоя клюва низковибрационной насадкой",
      uz: "Past tebranishli uskuna yordamida tumshuq uzunligi, simmetriyasi va ko‘chgan shox qatlamini ehtiyotkor tekislash",
      en: "Low-vibration shaping of overgrown mandibles and flaking keratin layers to restore natural bite symmetry",
    },
    price: 150000,
    currency: "UZS",
    sizeTiers: [
      {
        id: "small",
        label: {
          ru: "Малые попугаи",
          uz: "Kichik to‘tilar",
          en: "Small Parrots",
        },
        examples: {
          ru: "Лори, Каики, Кореллы, Ожереловые",
          uz: "Lori, Kaik, Korella, Halqali",
          en: "Lories, Caiques, Cockatiels",
        },
        price: 100000,
      },
      {
        id: "medium",
        label: {
          ru: "Средние попугаи",
          uz: "O‘rta to‘tilar",
          en: "Medium Parrots",
        },
        examples: {
          ru: "Жако, Амазоны, Эклектусы",
          uz: "Jako, Amazon, Eklektus",
          en: "African Greys, Amazons, Eclectus",
        },
        price: 150000,
      },
      {
        id: "large",
        label: {
          ru: "Крупные попугаи",
          uz: "Yirik to‘tilar",
          en: "Large Parrots",
        },
        examples: {
          ru: "Ара, крупные Какаду",
          uz: "Yirik Ara va Kakadular",
          en: "Macaws, Large Cockatoos",
        },
        price: 200000,
      },
    ],
    priceUnit: {
      ru: "за процедуру",
      uz: "1 muolaja uchun",
      en: "per procedure",
    },
    duration: {
      ru: "20–35 минут",
      uz: "20–35 daqiqa",
      en: "20–35 min",
    },
    description: {
      ru: "Клюв попугая растет всю жизнь и содержит чувствительные нервные окончания. При недостатке твердой древесины кончик может перерастать или слоиться, мешая птице лущить зерно и орехи. Мы снимаем только избыточный ороговевший кератин, возвращая клюву природную форму и гладкость.",
      uz: "To‘ti tumshug‘i umr bo‘yi o‘sadi va sezgir nerv tolalariga boy. Qattiq yog‘och kam kemirilganda tumshuq uchi o‘sib ketishi yoki qatlamlanib, don chaqishga xalaqit berishi mumkin. Biz faqat ortiqcha shox qatlamini olib, tabiiy shaklni tiklaymiz.",
      en: "A parrot's beak grows continuously and houses sensitive nerve endings. When indoor birds chew insufficient hardwood, excess keratin can overgrow or flake. We sculpt away only dead excess horn tissue and finish with organic oil conditioning.",
    },
    processSteps: [
      {
        ru: "Осмотр смыкания надклювья и подклювья, выявление зон расслоения",
        uz: "Yuqori va pastki tumshuq tutashuvini hamda qatlamlangan joylarni ko‘zdan kechirish",
        en: "Assessment of upper and lower mandible occlusion and keratin flaking",
      },
      {
        ru: "Поэтапная низкооборотистая шлифовка без нагрева тканей клюва",
        uz: "To‘qimalarni qizdirmasdan past tezlikda bosqichma-bosqich silliqlash",
        en: "Cool, low-RPM micro-shaping with pauses to keep stress minimal",
      },
      {
        ru: "Полировка рогового слоя каплей органического масла и рекомендации по погрызушкам",
        uz: "Organik moy bilan jilolash va kemirish uchun tabiiy yog‘ochlar tavsiyasi",
        en: "Organic oil buffing plus hardwood chew recommendations",
      },
    ],
    indications: [
      {
        ru: "Заметное удлинение кончика надклювья или асимметрия прикуса",
        uz: "Yuqori tumshuq uchining sezilarli uzayishi yoki qiyshayishi",
        en: "Visible elongation of the upper beak tip or lateral asymmetry",
      },
      {
        ru: "Шелушение и ступенчатые сколы рогового чехла клюва",
        uz: "Tumshuq yuzasining po‘st tashlashi va qatlamlanishi",
        en: "Pronounced keratin peeling, ridges, or rough lateral ledges",
      },
      {
        ru: "Птице стало труднее захватывать зерна и раскалывать привычные орехи",
        uz: "Qush donlarni ushlash va yong‘oq tozalashda qiynalayotgan bo‘lsa",
        en: "Difficulty husking smaller seeds or cracking familiar nuts cleanly",
      },
    ],
    image: {
      src: "/images/services/beak-grooming.jpg",
      alt: {
        ru: "Подтачивание и полировка клюва попугая в студии ParroVibe",
        uz: "ParroVibe studiyasida to‘ti tumshug‘ini ehtiyotkor silliqlash",
        en: "Gentle anatomical parrot beak conditioning at ParroVibe Studio",
      },
      aspectRatio: "4:5",
      formatHint: "4:5 макро-портрет головы и гладкого клюва попугая (1200×1500 px)",
    },
    telegramMessage: {
      ru: "Здравствуйте, ParroVibe! Хочу записать попугая на услугу «Подтачивание клюва». Могу прислать фото для предварительной оценки.",
      uz: "Assalomu alaykum, ParroVibe! To‘tim uchun «Tumshuqni korreksiya qilish» xizmatiga yozilmoqchiman.",
      en: "Hello ParroVibe! I would like to book 'Anatomical Beak Conditioning' for my parrot.",
    },
  },
  {
    id: "service-claw-trimming",
    slug: "claw-trimming",
    orderNumber: "03",
    category: "grooming",
    title: {
      ru: "Стрижка и шлифовка когтей",
      uz: "Tirnoqlarni tekislash va silliqlash",
      en: "Precision Claw Trimming",
    },
    subtitle: {
      ru: "Атравматичная коррекция длины и скругление острых кончиков профессиональным гриндером без повреждения сосуда",
      uz: "Qon tomiriga zarar yetkazmasdan professional grinder yordamida tirnoq uzunligini xavfsiz tekislash",
      en: "Atraumatic length correction and smooth tip rounding with a low-noise rotary grinder, respecting the vascular quick",
    },
    price: 150000,
    currency: "UZS",
    sizeTiers: [
      {
        id: "small",
        label: {
          ru: "Малые попугаи",
          uz: "Kichik to‘tilar",
          en: "Small Parrots",
        },
        examples: {
          ru: "Лори, Каики, Кореллы, Ожереловые",
          uz: "Lori, Kaik, Korella, Halqali",
          en: "Lories, Caiques, Cockatiels",
        },
        price: 100000,
      },
      {
        id: "medium",
        label: {
          ru: "Средние попугаи",
          uz: "O‘rta to‘tilar",
          en: "Medium Parrots",
        },
        examples: {
          ru: "Жако, Амазоны, Эклектусы",
          uz: "Jako, Amazon, Eklektus",
          en: "African Greys, Amazons, Eclectus",
        },
        price: 150000,
      },
      {
        id: "large",
        label: {
          ru: "Крупные попугаи",
          uz: "Yirik to‘tilar",
          en: "Large Parrots",
        },
        examples: {
          ru: "Ара, крупные Какаду",
          uz: "Yirik Ara va Kakadular",
          en: "Macaws, Large Cockatoos",
        },
        price: 200000,
      },
    ],
    priceUnit: {
      ru: "за процедуру",
      uz: "1 muolaja uchun",
      en: "per procedure",
    },
    duration: {
      ru: "20–30 минут",
      uz: "20–30 daqiqa",
      en: "20–30 min",
    },
    description: {
      ru: "Переросшие когти мешают попугаю правильно обхватывать жердочку, провоцируют намины на лапах и цепляются за одежду и ткани. Мы бережно фиксируем птицу мягким дышащим полотенцем без давления на грудь и аккуратно шлифуем кончик каждого когтя до анатомической нормы.",
      uz: "Haddan tashqari o‘sgan tirnoqlar to‘tining qo‘noqni to‘g‘ri ushlashiga xalaqit beradi va matolarga ilinib qolishi mumkin. Biz qushni yumshoq sochiq bilan ehtiyotkor ushlab, tirnoq uchini anatomik me’yorgacha silliqlaymiz.",
      en: "Overgrown claws distort foot posture on perches, risk fabric entanglement, and scratch bare arms. Using gentle diaphragm-safe towel restraint and a quiet diamond grinder, we restore natural length with smooth rounded tips.",
    },
    processSteps: [
      {
        ru: "Визуальная оценка границы кровеносного сосуда (пульпы) каждого когтя",
        uz: "Har bir tirnoqdagi qon tomiri (pulpa) chegarasini aniqlash",
        en: "Careful check of each claw's vascular quick boundary",
      },
      {
        ru: "Мягкая фиксация птицы полотенцем без давления на грудную клетку",
        uz: "Ko‘krak qafasiga bosim o‘tkazmasdan qushni ehtiyotkor ushlash",
        en: "Diaphragm-safe avian towel wrap ensuring effortless breathing",
      },
      {
        ru: "Точечная шлифовка и полировка кончиков для комфортной посадки на руку",
        uz: "Qo‘lga chiqqanda tirnamasligi uchun tirnoq uchini silliqlash",
        en: "Micro-grinding and tip buffing for comfortable bare-arm perching",
      },
    ],
    indications: [
      {
        ru: "Пальцы попугая заваливаются набок на ровной поверхности",
        uz: "Tekis yuzada to‘ti barmoqlari yon tomonga qiyshayib qolganda",
        en: "Toes twisting sideways when standing on flat surfaces",
      },
      {
        ru: "Когти цепляются за плечо, полотенца или канатные присады",
        uz: "Tirnoqlar kiyim, sochiq yoki arqon qo‘noqlarga ilinib qolganda",
        en: "Claws snagging on clothing, knitwear, or rope perches",
      },
      {
        ru: "Острые игольчатые кончики оставляют царапины на коже владельца",
        uz: "O‘tkir tirnoq uchlari egasining qo‘lini tirnay boshlaganda",
        en: "Needle-sharp tips making hand-perching uncomfortable",
      },
    ],
    image: {
      src: "/images/services/claw-trimming.jpg",
      alt: {
        ru: "Бережная шлифовка когтей попугая в студии ParroVibe",
        uz: "ParroVibe studiyasida to‘ti tirnoqlarini ehtiyotkor silliqlash",
        en: "Gentle rotary claw grooming for an exotic parrot at ParroVibe",
      },
      aspectRatio: "4:5",
      formatHint: "4:5 макро-кадр лапы попугая на натуральной ветке (1200×1500 px)",
    },
    telegramMessage: {
      ru: "Здравствуйте, ParroVibe! Хочу записать попугая на услугу «Стрижка когтей». Когда можно подъехать?",
      uz: "Assalomu alaykum, ParroVibe! To‘timni «Tirnoqlarni tekislash» xizmatiga yozdirmoqchiman.",
      en: "Hello ParroVibe! I would like to book a 'Precision Claw Trimming' appointment for my parrot.",
    },
  },
  {
    id: "service-wing-trimming",
    slug: "wing-trimming",
    orderNumber: "04",
    category: "grooming",
    title: {
      ru: "Бережная коррекция крыльев",
      uz: "Qanot patlarini xavfsiz korreksiya qilish",
      en: "Balanced Safety Wing Conditioning",
    },
    subtitle: {
      ru: "Анатомически симметричная подрезка крайних маховых перьев для безопасного планирования дома без риска улететь в окно",
      uz: "Qushning muvozanatli pastga qo‘nishini saqlagan holda uchish patlarini simmetrik va og‘riqsiz tekislash",
      en: "Symmetric, painless conditioning of outer primary flight feathers allowing controlled indoor gliding without window escape risk",
    },
    price: 100000,
    currency: "UZS",
    sizeTiers: [
      {
        id: "small",
        label: {
          ru: "Малые попугаи",
          uz: "Kichik to‘tilar",
          en: "Small Parrots",
        },
        examples: {
          ru: "Лори, Каики, Кореллы, Ожереловые",
          uz: "Lori, Kaik, Korella, Halqali",
          en: "Lories, Caiques, Cockatiels",
        },
        price: 50000,
      },
      {
        id: "medium",
        label: {
          ru: "Средние попугаи",
          uz: "O‘rta to‘tilar",
          en: "Medium Parrots",
        },
        examples: {
          ru: "Жако, Амазоны, Эклектусы",
          uz: "Jako, Amazon, Eklektus",
          en: "African Greys, Amazons, Eclectus",
        },
        price: 100000,
      },
      {
        id: "large",
        label: {
          ru: "Крупные попугаи",
          uz: "Yirik to‘tilar",
          en: "Large Parrots",
        },
        examples: {
          ru: "Ара, крупные Какаду",
          uz: "Yirik Ara va Kakadular",
          en: "Macaws, Large Cockatoos",
        },
        price: 100000,
      },
    ],
    priceUnit: {
      ru: "за процедуру",
      uz: "1 muolaja uchun",
      en: "per procedure",
    },
    duration: {
      ru: "15–25 минут",
      uz: "15–25 daqiqa",
      en: "15–25 min",
    },
    description: {
      ru: "Неправильная односторонняя обрезка крыла дома опасна потерей равновесия и травмами киля. Наши специалисты проверяют отсутствие растущих кровяных («живых») перьев и выполняют строго симметричную эстетичную коррекцию обоих крыльев: попугай не может набрать опасную высоту или улететь в открытую дверь, но плавно и мягко планирует на пол.",
      uz: "Uy sharoitida bir tomonlama noto‘g‘ri kesilgan qanot qushning muvozanatni yo‘qotib shikastlanishiga olib keladi. Biz o‘sayotgan qon tomirli patlarni tekshirib, har ikki qanotni qat’iy simmetrik tekislaymiz — qush yumshoq qo‘nish qobiliyatini saqlab qoladi.",
      en: "Improper one-sided home clipping causes dangerous balance loss and keel injuries. We carefully inspect for active blood feathers first, then perform a strictly symmetric two-wing trim calibrated to your bird's body weight so it glides safely without gaining dangerous altitude.",
    },
    processSteps: [
      {
        ru: "Проверка каждого крыла на наличие растущих кровяных («трубочных») перьев",
        uz: "Har ikki qanotda o‘sayotgan qon tomirli yosh patlar yo‘qligini tekshirish",
        en: "Thorough inspection of both wings to protect vascular growing blood feathers",
      },
      {
        ru: "Строго симметричная коррекция нужного числа маховых перьев под вес вида",
        uz: "Qush vazniga mos ravishda har ikki qanotni bir xil simmetrik tekislash",
        en: "Weight-calibrated symmetric trim across both wings beneath the covert line",
      },
      {
        ru: "Контрольная проверка плавного планирования на мягкую поверхность",
        uz: "Yumshoq qo‘nish muvozanatini nazorat qilish",
        en: "Gentle glide balance verification before returning to the carrier",
      },
    ],
    indications: [
      {
        ru: "Период начального приручения и адаптации попугая в новом доме",
        uz: "To‘tini yangi uyga moslashtirish va qo‘lga o‘rgatish davrida",
        en: "Initial home bonding phase and safe indoor hand-training",
      },
      {
        ru: "Дом с большими панорамными окнами, зеркалами или частым выходом во двор",
        uz: "Katta oynalar, ko‘zgular yoki hovliga tez-tez ochiladigan eshiklar bo‘lganda",
        en: "Homes with expansive glass windows, mirrors, or frequent courtyard doors",
      },
      {
        ru: "Отрастание новых маховых перьев после завершения сезонной линьки",
        uz: "Mavsumiy tullashdan so‘ng yangi uchish patlari o‘sib chiqqanda",
        en: "Post-molt regrowth of primary flight feathers",
      },
    ],
    image: {
      src: "/images/services/wing-trimming.jpg",
      alt: {
        ru: "Бережная симметричная коррекция крыльев попугая в студии ParroVibe",
        uz: "ParroVibe studiyasida to‘ti qanotlarini simmetrik tekislash",
        en: "Symmetric avian wing conditioning at ParroVibe Studio",
      },
      aspectRatio: "4:5",
      formatHint: "4:5 кадр раскрытого крыла попугая крупным планом (1200×1500 px)",
    },
    telegramMessage: {
      ru: "Здравствуйте, ParroVibe! Хочу записать попугая на услугу «Бережная коррекция крыльев». Когда можно подъехать?",
      uz: "Assalomu alaykum, ParroVibe! To‘timni «Qanot patlarini korreksiya qilish» xizmatiga yozdirmoqchiman.",
      en: "Hello ParroVibe! I would like to book 'Balanced Safety Wing Conditioning' for my parrot.",
    },
  },
  {
    id: "service-parrot-boarding",
    slug: "parrot-boarding",
    orderNumber: "05",
    category: "boarding",
    isSignature: true,
    title: {
      ru: "Передержка попугаев (отель для птиц)",
      uz: "To‘tilar mehmonxonasi (vaqtincha parvarish)",
      en: "Boutique Avian Boarding Hotel",
    },
    subtitle: {
      ru: "Просторные продезинфицированные вольеры, климат-контроль с увлажнением, свежий рацион ParroVibe и ежедневные видеоотчеты в Telegram",
      uz: "Keng dezinfeksiyalangan volyerlar, namlantirilgan iqlim nazorati, yangi ParroVibe ratsioni va Telegramda kunlik videohisobotlar",
      en: "Sanitized spacious suites, humidity-controlled air, fresh daily ParroVibe nutrition, and daily Telegram video updates",
    },
    price: 110000,
    currency: "UZS",
    sizeTiers: [
      {
        id: "small",
        label: {
          ru: "Малые попугаи",
          uz: "Kichik to‘tilar",
          en: "Small Parrots",
        },
        examples: {
          ru: "Лори, Каики, Кореллы, Ожереловые",
          uz: "Lori, Kaik, Korella, Halqali",
          en: "Lories, Caiques, Cockatiels",
        },
        price: 85000,
      },
      {
        id: "medium",
        label: {
          ru: "Средние попугаи",
          uz: "O‘rta to‘tilar",
          en: "Medium Parrots",
        },
        examples: {
          ru: "Жако, Амазоны, Эклектусы",
          uz: "Jako, Amazon, Eklektus",
          en: "African Greys, Amazons, Eclectus",
        },
        price: 110000,
      },
      {
        id: "large",
        label: {
          ru: "Крупные попугаи",
          uz: "Yirik to‘tilar",
          en: "Large Parrots",
        },
        examples: {
          ru: "Ара, крупные Какаду",
          uz: "Yirik Ara va Kakadular",
          en: "Macaws, Large Cockatoos",
        },
        price: 140000,
      },
    ],
    priceUnit: {
      ru: "в сутки",
      uz: "1 sutka uchun",
      en: "per night",
    },
    duration: {
      ru: "от 1 суток (скидка от 10 дней)",
      uz: "1 sutkadan boshlab (10+ kunga chegirma)",
      en: "from 1 night (10+ nights discount)",
    },
    description: {
      ru: "Уезжая в отпуск или командировку, не оставляйте высокоинтеллектуального попугая в одиночестве. В нашем камерном отеле для птиц ваш питомец получает 12-часовой световой режим, общение с опытным кипером, свежие фрукты, проростки и фирменный корм ParroVibe, а вы — спокойствие и живые кружочки в Telegram каждый день.",
      uz: "Safar yoki ta’til paytida aqlli to‘tingizni yolg‘iz qoldirmang. Qushlar mehmonxonamizda uy hayvoningiz 12 soatlik yorug‘lik rejimi, tajribali mutaxassis e’tibori, yangi mevalar hamda ParroVibe ozuqasi bilan ta’minlanadi, siz esa har kuni Telegram orqali jonli videohisobot olasiz.",
      en: "Traveling out of Tashkent? Highly social parrots suffer when left alone in empty apartments. At our boutique avian hotel, guests enjoy UV-balanced 12-hour daylight cycles, keeper enrichment, fresh produce + ParroVibe blends, and daily Telegram video check-ins.",
    },
    processSteps: [
      {
        ru: "Прием здоровой птицы, заполнение анкеты привычек, любимых лакомств и режима сна",
        uz: "Sog‘lom qushni qabul qilish, uning odatlari, sevimli yeguliklari va uyqu rejimini yozib olish",
        en: "Health intake check and personalized charter covering routines, favorite treats, and bedtime cues",
      },
      {
        ru: "Размещение в индивидуальном кварцованном вольере с натуральными жердочками (или в вашей клетке)",
        uz: "Kvarslangan alohida keng volyerga (yoki o‘z qafasiga) tabiiy qo‘noqlar bilan joylashtirish",
        en: "Placement in an individually UV-sanitized suite with natural wood perches (or their familiar home cage)",
      },
      {
        ru: "Двухразовое свежее кормление, прогулки на стенде и ежедневный фото/видеоотчет владельцу",
        uz: "Kuniga ikki mahal yangi ozuqa, o‘yin stendida mashg‘ulot va egasiga kunlik foto/videohisobot",
        en: "Twice-daily fresh meals, supervised playstand time, and daily video updates direct to your Telegram",
      },
    ],
    indications: [
      {
        ru: "Отпуск, командировка или семейная поездка за пределы Ташкента",
        uz: "Ta’til, xizmat safari yoki oilaviy sayohat davrida",
        en: "Vacations, business travel, or family holidays outside Tashkent",
      },
      {
        ru: "Ремонт, покраска или переезд в доме (пары краски и строительная пыль опасны для птиц!)",
        uz: "Uyda ta’mirlash, bo‘yoq ishlari yoki ko‘chish vaqtida (bo‘yoq hidi va chang qushlar uchun xavfli!)",
        en: "Home renovation, painting, or moving (paint fumes and dust are hazardous to avian lungs)",
      },
    ],
    specialHighlights: [
      {
        title: {
          ru: "Ежедневные видеоотчеты в Telegram",
          uz: "Telegramda har kuni jonli videohisobot",
          en: "Daily Live Telegram Video Updates",
        },
        detail: {
          ru: "Каждое утро и вечер отправляем владельцу живые кружочки и фото аппетита, прогулки и настроения птицы.",
          uz: "Har kuni ertalab va kechqurun qushning ishtahasi hamda kayfiyati aks etgan jonli video yuboramiz.",
          en: "Morning and evening video check-ins showing your bird's appetite, playstand energy, and mood.",
        },
      },
      {
        title: {
          ru: "Свежий рацион ParroVibe включен",
          uz: "ParroVibe tabiiy ratsioni narx ichida",
          en: "House-Crafted ParroVibe Nutrition Included",
        },
        detail: {
          ru: "Утренние живые проростки Sprout Vitality, сезонные овощи/фрукты и вечерний купаж Daily Balance уже входят в стоимость.",
          uz: "Undirilgan donlar, yangi meva-sabzavotlar va Daily Balance ozuqasi kunlik narx ichiga kiritilgan.",
          en: "Morning living sprouts, fresh seasonal produce, and Daily Balance seed reserve are all included.",
        },
      },
      {
        title: {
          ru: "Микроклимат 55% и УФ-освещение",
          uz: "55% namlik, HEPA-filtr va UF-yorug‘lik",
          en: "55% Humidity, HEPA Air & Avian UV-B",
        },
        detail: {
          ru: "Кварцованные просторные вольеры, мойка воздуха без озона и строгий 12-часовой цикл «день / тихий сон».",
          uz: "Kvarslangan toza volyerlar, ozonsiz havo tozalash va qat’iy 12 soatlik sokin tungi uyqu rejimi.",
          en: "UV-sanitized spacious suites, ozone-free HEPA filtration, and a calm 12-hour dark sleep schedule.",
        },
      },
    ],
    image: {
      src: "/images/services/parrot-boarding.jpg",
      alt: {
        ru: "Камерный отель-передержка для попугаев ParroVibe в Ташкенте",
        uz: "Toshkentdagi ParroVibe to‘tilar mehmonxonasi",
        en: "Boutique avian boarding suite at ParroVibe Tashkent",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 кадр чистой светлой/тропической зоны вольеров и игровых стендов (1600×900 px)",
    },
    telegramMessage: {
      ru: "Здравствуйте, ParroVibe! Интересует «Передержка попугаев (отель для птиц)». Хочу уточнить наличие мест на мои даты.",
      uz: "Assalomu alaykum, ParroVibe! «To‘tilar mehmonxonasi (vaqtincha parvarish)» xizmati qiziqtirmoqda. Men rejalashtirgan sanalarga bo‘sh joy bormi?",
      en: "Hello ParroVibe! I am interested in your 'Boutique Avian Boarding Hotel'. Could I check suite availability for my travel dates?",
    },
  },
];

/**
 * Генерирует прямую ссылку в Telegram для записи на выбранную услугу
 * (с опциональным уточнением выбранной категории размера попугая и стоимости).
 */
export function buildServiceBookingLink(
  service: AvianService,
  locale: AppLocale,
  selectedTier?: ServiceSizePriceTier
): string {
  if (!selectedTier) {
    return buildTelegramLink(service.telegramMessage[locale]);
  }

  const tierText: Record<AppLocale, string> = {
    ru: `${service.telegramMessage.ru} (Категория: ${selectedTier.label.ru} — ${selectedTier.price.toLocaleString("ru-RU")} сум).`,
    uz: `${service.telegramMessage.uz} (Toifa: ${selectedTier.label.uz} — ${selectedTier.price.toLocaleString("ru-RU")} so‘m).`,
    en: `${service.telegramMessage.en} (Tier: ${selectedTier.label.en} — ${selectedTier.price.toLocaleString("en-US")} UZS).`,
  };

  return buildTelegramLink(tierText[locale]);
}

/**
 * Частые вопросы по грумингу, отелю-передержке и заказу корма (`/services`).
 */
export const SERVICES_FAQ: ServiceFaqEntry[] = [
  {
    question: {
      ru: "Безопасны ли стрижка когтей, коррекция клюва и крыльев — не испытает ли попугай стресс?",
      uz: "Tirnoq, tumshuq va qanot tekislash xavfsizmi — to‘ti qattiq stress olmaydimi?",
      en: "Are claw, beak, and wing conditioning safe and low-stress for sensitive parrots?",
    },
    answer: {
      ru: "Мы никогда не используем наркоз или грубую фиксацию с давлением на грудину. Птица бережно оборачивается мягким дышащим полотенцем, а обработка ведется тихим низковибрационным алмазным гриндером с паузами и угощением.",
      uz: "Biz hech qachon narkoz yoki ko‘krak qafasini siquvchi qo‘pol usullarni qo‘llamaymiz. Qush yumshoq nafas oluvchi sochiq bilan ehtiyotkor ushlanib, past shovqinli maxsus grinder yordamida og‘riqsiz silliqlanadi.",
      en: "We never use anesthesia or chest-compressing restraint. Birds are cradled in a diaphragm-safe soft towel wrap while we work with a whisper-quiet, low-vibration diamond rotary tool at an unhurried pace.",
    },
  },
  {
    question: {
      ru: "Нужно ли привозить свою клетку и корм при заселении в отель-передержку?",
      uz: "To‘tilar mehmonxonasiga o‘z qafasimiz va ozuqamizni olib kelish kerakmi?",
      en: "Should I bring my own cage and food for the Avian Boarding Hotel?",
    },
    answer: {
      ru: "Не обязательно: у нас оборудованы просторные индивидуальные вольеры, прошедшие УФ-кварцевание и дезинфекцию, а свежий рацион ParroVibe, проростки и фрукты уже включены в тариф. По желанию вы можете привезти любимые игрушки птицы или собственную клетку (для небольших попугаев).",
      uz: "Shart emas: bizda kvarslangan va to‘liq dezinfeksiyalangan keng volyerlar tayyor, yangi ParroVibe ozuqasi hamda mevalar esa narx ichiga kiradi. Xohishingizga ko‘ra to‘tingiz yaxshi ko‘rgan 1–2 ta o‘yinchog‘ini olib kelishingiz mumkin.",
      en: "No need—we provide spacious UV-sanitized individual suites, natural wood perches, and full twice-daily ParroVibe nutrition + fresh produce. You are welcome to pack 1–2 favorite familiar toys from home.",
    },
  },
  {
    question: {
      ru: "Как часто вы присылаете фото и видео во время передержки?",
      uz: "Mehmonxonada qolgan vaqtda foto va videohisobotlar qanchalik tez-tez yuboriladi?",
      en: "How often will I receive photo and video updates during boarding?",
    },
    answer: {
      ru: "Ежедневно! Утром и вечером кипер отправляет вам в личный Telegram живые видео-кружочки или фото: как попугай позавтракал, играет на стенде и готовится ко сну.",
      uz: "Har kuni! Ertalab va kechqurun mutaxassisimiz Telegram orqali to‘tingiz qanday ovqatlangani, o‘ynagani va dam olayotgani haqida jonli video yuboradi.",
      en: "Every single day! Morning and evening, our keeper sends live Telegram video clips showing mealtime appetite, out-of-cage playstand sessions, and bedtime comfort.",
    },
  },
  {
    question: {
      ru: "Как правильно перевозить попугая по Ташкенту в студию груминга зимой или в жару?",
      uz: "Qishda yoki yozgi jaziramada to‘tini Toshkent bo‘ylab studiyaga qanday xavfsiz olib kelish mumkin?",
      en: "How should I safely transport my parrot across Tashkent in summer heat or winter chill?",
    },
    answer: {
      ru: "Перевозите птицу в закрытой переноске с жесткой деревянной жердочкой внутри прогретого или умеренно охлажденного салона автомобиля (без прямого потока кондиционера на переноску). Зимой накройте переноску плотным пледом от подъезда до машины.",
      uz: "Qushni ichida yog‘och qo‘nog‘i bor yopiq ko‘chma qafasda, avtomobil salonida konditsioner shamolini to‘g‘ri yo‘naltirmasdan olib keling. Sovuq kunlarda mashinagacha qafas ustini iliq mato bilan yoping.",
      en: "Use an enclosed carrier fitted with a secure wooden perch inside a pre-warmed or gently cooled car cabin (never aim AC vents directly at the carrier). In cold months, drape a breathable blanket from door to car.",
    },
  },
  {
    question: {
      ru: "Сколько стоит фирменный корм ParroVibe и есть ли доставка по Ташкенту?",
      uz: "ParroVibe mualliflik ozuqasi narxi qancha va Toshkent bo‘ylab yetkazib berish bormi?",
      en: "How much is ParroVibe house-crafted feed and do you deliver across Tashkent?",
    },
    answer: {
      ru: "Стоимость свежего фирменного корма собственного производства — 75 000 сум за 1 кг. Нажмите «Заказать в Telegram» — отправим свежую партию Яндекс-доставкой по Ташкенту в день обращения (или почтой по регионам Узбекистана).",
      uz: "O‘zimizda ishlab chiqarilgan yangi mualliflik ozuqasi narxi — 1 kg uchun 75 000 so‘m. «Telegramda buyurtma qilish» tugmasini bosing — Toshkent bo‘ylab shu kunning o‘zida kuryer orqali yuboramiz.",
      en: "Our fresh small-batch house feed is 75,000 UZS per 1 kg. Tap 'Order on Telegram' for same-day Yandex courier dispatch across Tashkent or shipping across Uzbekistan.",
    },
  },
];
