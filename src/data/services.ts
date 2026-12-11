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
 * - Измените поле `price` (цены всегда отображаются открыто на сайте).
 * - Поле `telegramMessage` задает готовый текст сообщения при клике на «Записаться в Telegram».
 */
export interface ServiceSizePriceTier {
  id: "medium" | "large" | "giant";
  /** Категория размера птицы (например: Средние / Жако и Какаду / Крупные Ара) */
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
  /** Базовая стоимость (для крупных попугаев — Жако / Какаду / Амазон) */
  price: number;
  currency: CurrencyCode;
  /** Открытая градация стоимости по размеру попугая */
  sizeTiers: ServiceSizePriceTier[];
  /** Единица тарификации: за сеанс, в сутки и т.д. */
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
    id: "service-tropical-bath",
    slug: "tropical-bath",
    orderNumber: "01",
    category: "spa",
    title: {
      ru: "Купание (тропический спа-уход)",
      uz: "Cho‘milish (tropik spa-parvarish)",
      en: "Tropical Mist & Spa Bathing",
    },
    subtitle: {
      ru: "Мелкодисперсное тропическое орошение теплой очищенной водой с экстрактом алоэ и бережной сушкой без сквозняков",
      uz: "Aloe ekstraktli iliq tozalangan suv bilan mayda tropik purkash va yelvizaksiz ehtiyotkor quritish",
      en: "Warm purified rainforest misting infused with organic aloe vera, followed by draft-free climate drying",
    },
    price: 150000,
    currency: "UZS",
    sizeTiers: [
      {
        id: "medium",
        label: {
          ru: "Средние попугаи",
          uz: "O‘rta to‘tilar",
          en: "Medium Parrots",
        },
        examples: {
          ru: "Корелла, Ожереловый, Сенегал",
          uz: "Korella, Halqali, Senegal",
          en: "Cockatiel, Ringneck, Senegal",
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
          ru: "Жако, Амазон, Эклектус, Какаду",
          uz: "Jako, Amazon, Eklektus, Kakadu",
          en: "African Grey, Amazon, Cockatoo",
        },
        price: 150000,
      },
      {
        id: "giant",
        label: {
          ru: "Королевские Ара",
          uz: "Yirik Aralar",
          en: "Large Macaws",
        },
        examples: {
          ru: "Сине-желтый, Зеленокрылый Ара",
          uz: "Ko‘k-sariq, Yashil qanotli Ara",
          en: "Blue-and-Gold, Green-Winged Macaw",
        },
        price: 190000,
      },
    ],
    priceUnit: {
      ru: "за сеанс",
      uz: "1 seans uchun",
      en: "per session",
    },
    duration: {
      ru: "45–60 минут",
      uz: "45–60 daqiqa",
      en: "45–60 min",
    },
    description: {
      ru: "Сухой климат Ташкента и работа кондиционеров пересушивают кожу и перьевую пудру Жако, Какаду и Ара. Мы воссоздаем мягкий тропический дождь комфортной температуры (36–38 °C), стимулируя естественную чистку пера и снимая зуд во время линьки.",
      uz: "Toshkentning quruq iqlimi va konditsionerlar Jako, Kakadu hamda Aralarning terisi va pat kukunini quritib yuboradi. Biz 36–38 °C haroratdagi yumshoq tropik yomg‘ir muhitini yaratib, tullash davridagi qichishishni kamaytiramiz va pat jilosini tiklaymiz.",
      en: "Tashkent's dry continental air and indoor AC dehydrate avian skin and feather follicles. Our warm 36–38 °C rainforest misting session restores natural preening vitality, softens pin-feather sheaths during molting, and revives plumage sheen.",
    },
    processSteps: [
      {
        ru: "Адаптация птицы в тихой прогретой спа-зоне без резких звуков",
        uz: "Qushni tinch va iliq spa-hududda stresssiz moslashtirish",
        en: "Calm acclimation inside our warm, acoustically quiet spa suite",
      },
      {
        ru: "Деликатное мелкодисперсное орошение сверху вниз (эффект тропического ливня)",
        uz: "Tepadan pastga mayda tomchili purkash (tropik yomg‘ir effekti)",
        en: "Fine overhead rainforest misting that mimics natural canopy rainfall",
      },
      {
        ru: "Естественное обсыхание под инфракрасной тепловой лампой без фена с тефлоном",
        uz: "Teflonsiz va xavfsiz infraqizil issiqlik lampasi ostida tabiiy quritish",
        en: "Safe drying under avian-grade radiant warmth (strictly zero PTFE/Teflon dryers)",
      },
    ],
    indications: [
      {
        ru: "Сезонная линька и обилие нераскрывшихся «трубочек» пера",
        uz: "Mavsumiy tullash va ochilmagan pat naychalari ko‘payganda",
        en: "Seasonal molting with dense keratin pin-feather sheaths",
      },
      {
        ru: "Тусклое перо, сухость кожи и повышенное осыпание пудры у Жако и Какаду",
        uz: "Pat xiralashishi, teri quruqligi va Jako hamda Kakadularda kukun ko‘payishi",
        en: "Dull plumage, dry flaky skin, or excessive powder-down buildup",
      },
      {
        ru: "Птица боится купаться дома в ванной или под обычным пульверизатором",
        uz: "Qush uyda cho‘milishdan yoki oddiy purkagichdan qo‘rqqanda",
        en: "Parrots hesitant to bathe in home bathrooms or standard spray bottles",
      },
    ],
    image: {
      src: "/images/services/tropical-bath.jpg",
      alt: {
        ru: "Тропическое спа-купание попугая в студии ParroVibe",
        uz: "ParroVibe studiyasida to‘tining tropik spa-cho‘milishi",
        en: "Parrot enjoying warm rainforest misting at ParroVibe Studio",
      },
      aspectRatio: "4:5",
      formatHint: "4:5 кадр попугая в капельках воды на темном фоне (1200×1500 px)",
    },
    telegramMessage: {
      ru: "Здравствуйте, ParroVibe! Хочу записать попугая на услугу «Купание (тропический спа-уход)». Подскажите свободное время.",
      uz: "Assalomu alaykum, ParroVibe! To‘timni «Cho‘milish (tropik spa-parvarish)» xizmatiga yozdirmoqchiman. Bo‘sh vaqtlarni aytsangiz.",
      en: "Hello ParroVibe! I would like to book a 'Tropical Mist & Spa Bathing' session for my parrot. What times are available?",
    },
  },
  {
    id: "service-claw-trimming",
    slug: "claw-trimming",
    orderNumber: "02",
    category: "grooming",
    title: {
      ru: "Стрижка когтей",
      uz: "Tirnoqlarni tekislash va olish",
      en: "Precision Claw Trimming",
    },
    subtitle: {
      ru: "Атравматичная коррекция длины и скругление острых кончиков профессиональным гриндером без повреждения сосуда",
      uz: "Qon tomiriga zarar yetkazmasdan professional grinder yordamida tirnoq uzunligini xavfsiz tekislash",
      en: "Atraumatic length correction and smooth tip rounding with a low-noise rotary grinder, respecting the vascular quick",
    },
    price: 120000,
    currency: "UZS",
    sizeTiers: [
      {
        id: "medium",
        label: {
          ru: "Средние попугаи",
          uz: "O‘rta to‘tilar",
          en: "Medium Parrots",
        },
        examples: {
          ru: "Корелла, Ожереловый, Какарики",
          uz: "Korella, Halqali, Kakariki",
          en: "Cockatiel, Ringneck, Kakariki",
        },
        price: 90000,
      },
      {
        id: "large",
        label: {
          ru: "Крупные попугаи",
          uz: "Yirik to‘tilar",
          en: "Large Parrots",
        },
        examples: {
          ru: "Жако, Амазон, Какаду",
          uz: "Jako, Amazon, Kakadu",
          en: "African Grey, Amazon, Cockatoo",
        },
        price: 120000,
      },
      {
        id: "giant",
        label: {
          ru: "Королевские Ара",
          uz: "Yirik Aralar",
          en: "Large Macaws",
        },
        examples: {
          ru: "Сине-желтый, Зеленокрылый Ара",
          uz: "Ko‘k-sariq, Yashil qanotli Ara",
          en: "Blue-and-Gold, Green-Winged Macaw",
        },
        price: 150000,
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
      ru: "Переросшие когти мешают попугаю правильно обхватывать жердочку, провоцируют намины на лапах (пододерматит) и цепляются за одежду и ткани. Мы бережно фиксируем птицу мягким полотенцем и аккуратно шлифуем кончик когтя до анатомической нормы.",
      uz: "Haddan tashqari o‘sgan tirnoqlar to‘tining qo‘noqni to‘g‘ri ushlashiga xalaqit beradi, panjada yara paydo qilishi va matolarga ilinib qolishi mumkin. Biz qushni yumshoq sochiq bilan ehtiyotkor ushlab, tirnoq uchini anatomik me’yorgacha silliqlaymiz.",
      en: "Overgrown claws distort foot posture on perches, risk fabric entanglement, and scratch human skin. Using gentle towel restraint and a whisper-quiet diamond grinder, we restore natural anatomical length while sealing smooth edges.",
    },
    processSteps: [
      {
        ru: "Визуальная оценка длины кровеносного сосуда (пульпы) каждого когтя",
        uz: "Har bir tirnoqdagi qon tomiri (pulpa) chegarasini aniqlash",
        en: "Trans-illumination check of each claw's vascular quick boundary",
      },
      {
        ru: "Мягкая фиксация птицы без давления на грудную клетку",
        uz: "Ko‘krak qafasiga bosim o‘tkazmasdan qushni ehtiyotkor ushlash",
        en: "Diaphragm-safe avian towel wrap ensuring effortless breathing",
      },
      {
        ru: "Точечная шлифовка и полировка кончиков для комфортной посадки на руку",
        uz: "Qo‘lga chiqqanda tirnamasligi uchun tirnoq uchini silliqlash",
        en: "Micro-grinding and tip buffing so perching on bare arms feels comfortable",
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
        en: "Needle-sharp tips making hand-perching painful for family members",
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
      formatHint: "4:5 макро-кадр лапы попугая на натуральной ветке или работы мастера (1200×1500 px)",
    },
    telegramMessage: {
      ru: "Здравствуйте, ParroVibe! Хочу записать попугая на услугу «Стрижка когтей». Когда можно подъехать?",
      uz: "Assalomu alaykum, ParroVibe! To‘timni «Tirnoqlarni tekislash» xizmatiga yozdirmoqchiman. Qachon olib borsam bo‘ladi?",
      en: "Hello ParroVibe! I would like to book a 'Precision Claw Trimming' appointment for my parrot.",
    },
  },
  {
    id: "service-beak-grooming",
    slug: "beak-grooming",
    orderNumber: "03",
    category: "grooming",
    title: {
      ru: "Подтачивание клюва",
      uz: "Tumshuqni korreksiya qilish va silliqlash",
      en: "Anatomical Beak Conditioning",
    },
    subtitle: {
      ru: "Деликатная коррекция длины, симметрии и отслоившегося рогового слоя клюва низковибрационной насадкой",
      uz: "Past tebranishli uskuna yordamida tumshuq uzunligi, simmetriyasi va ko‘chgan shox qatlamini ehtiyotkor tekislash",
      en: "Low-vibration shaping of overgrown mandibles and flaking keratin layers to restore natural bite symmetry",
    },
    price: 160000,
    currency: "UZS",
    sizeTiers: [
      {
        id: "medium",
        label: {
          ru: "Средние попугаи",
          uz: "O‘rta to‘tilar",
          en: "Medium Parrots",
        },
        examples: {
          ru: "Корелла, Ожереловый, Розелла",
          uz: "Korella, Halqali, Rozella",
          en: "Cockatiel, Ringneck, Rosella",
        },
        price: 120000,
      },
      {
        id: "large",
        label: {
          ru: "Крупные попугаи",
          uz: "Yirik to‘tilar",
          en: "Large Parrots",
        },
        examples: {
          ru: "Жако, Амазон, Какаду",
          uz: "Jako, Amazon, Kakadu",
          en: "African Grey, Amazon, Cockatoo",
        },
        price: 160000,
      },
      {
        id: "giant",
        label: {
          ru: "Королевские Ара",
          uz: "Yirik Aralar",
          en: "Large Macaws",
        },
        examples: {
          ru: "Сине-желтый, Зеленокрылый Ара",
          uz: "Ko‘k-sariq, Yashil qanotli Ara",
          en: "Blue-and-Gold, Green-Winged Macaw",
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
      ru: "25–40 минут",
      uz: "25–40 daqiqa",
      en: "25–40 min",
    },
    description: {
      ru: "Клюв попугая растет всю жизнь и содержит множество нервных окончаний. При недостатке твердой древесины кончик может перерастать или слоиться, мешая птице лущить зерно. Мы снимаем только избыточный мертвый кератин, возвращая клюву природную геометрию и гладкость.",
      uz: "To‘ti tumshug‘i umr bo‘yi o‘sadi va sezgir nerv tolalariga boy. Qattiq yog‘och kam kemirilganda tumshuq uchi o‘sib ketishi yoki qatlamlanib, don chaqishga xalaqit berishi mumkin. Biz faqat ortiqcha shox qatlamini olib, tabiiy shaklni tiklaymiz.",
      en: "A parrot's beak grows continuously and houses sensitive nerve endings. When indoor birds chew insufficient hardwood, excess keratin can overgrow or flake. We sculpt away only dead excess horn tissue and finish with organic coconut-oil conditioning.",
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
        en: "Organic oil buffing plus hardwood chew recommendations to prevent recurrence",
      },
    ],
    indications: [
      {
        ru: "Заметное удлинение кончика надклювья или асимметрия прикуса",
        uz: "Yuqori tumshuq uchining sezilarli uzayishi yoki qiyshayishi",
        en: "Visible elongation of the upper beak tip or slight lateral asymmetry",
      },
      {
        ru: "Сильное шелушение и ступенчатые сколы рогового чехла",
        uz: "Tumshuq yuzasining kuchli po‘st tashlashi va qatlamlanishi",
        en: "Pronounced keratin peeling, ridges, or rough lateral ledges",
      },
      {
        ru: "Птице стало труднее захватывать мелкие зерна и очищать орехи",
        uz: "Qush mayda donlarni ushlash va yong‘oq tozalashda qiynalayotgan bo‘lsa",
        en: "Difficulty husking smaller seeds or cracking familiar nuts cleanly",
      },
    ],
    image: {
      src: "/images/services/beak-grooming.jpg",
      alt: {
        ru: "Коррекция и полировка клюва крупного попугая в ParroVibe",
        uz: "ParroVibe studiyasida yirik to‘ti tumshug‘ini silliqlash",
        en: "Close-up of healthy conditioned parrot beak at ParroVibe Studio",
      },
      aspectRatio: "4:5",
      formatHint: "4:5 макро-портрет головы и гладкого клюва Ара или Жако (1200×1500 px)",
    },
    telegramMessage: {
      ru: "Здравствуйте, ParroVibe! Нужна услуга «Подтачивание клюва» для попугая. Могу прислать фото клюва для предварительной оценки.",
      uz: "Assalomu alaykum, ParroVibe! To‘tim uchun «Tumshuqni korreksiya qilish» xizmati kerak edi. Oldindan baholash uchun rasm yuborsam bo‘ladimi?",
      en: "Hello ParroVibe! I need 'Anatomical Beak Conditioning' for my parrot. Can I share a close-up photo for pre-assessment?",
    },
  },
  {
    id: "service-full-grooming",
    slug: "full-grooming",
    orderNumber: "04",
    category: "grooming",
    isSignature: true,
    title: {
      ru: "Комплексный груминг",
      uz: "Kompleks spa-gruming",
      en: "Signature Complete Spa & Grooming",
    },
    subtitle: {
      ru: "Полный ритуал ухода за один визит: осмотр пера и кожи, коррекция когтей, шлифовка клюва и тропическое спа-купание",
      uz: "Bir tashrifda to‘liq parvarish: pat va teri ko‘rigi, tirnoq hamda tumshuq silliqlash va tropik spa-cho‘milish",
      en: "All-in-one sanctuary ritual: plumage wellness check, claw rounding, beak conditioning, and warm rainforest misting",
    },
    price: 350000,
    currency: "UZS",
    sizeTiers: [
      {
        id: "medium",
        label: {
          ru: "Средние попугаи",
          uz: "O‘rta to‘tilar",
          en: "Medium Parrots",
        },
        examples: {
          ru: "Корелла, Ожереловый, Сенегал",
          uz: "Korella, Halqali, Senegal",
          en: "Cockatiel, Ringneck, Senegal",
        },
        price: 270000,
      },
      {
        id: "large",
        label: {
          ru: "Крупные попугаи",
          uz: "Yirik to‘tilar",
          en: "Large Parrots",
        },
        examples: {
          ru: "Жако, Амазон, Какаду",
          uz: "Jako, Amazon, Kakadu",
          en: "African Grey, Amazon, Cockatoo",
        },
        price: 350000,
      },
      {
        id: "giant",
        label: {
          ru: "Королевские Ара",
          uz: "Yirik Aralar",
          en: "Large Macaws",
        },
        examples: {
          ru: "Сине-желтый, Зеленокрылый Ара",
          uz: "Ko‘k-sariq, Yashil qanotli Ara",
          en: "Blue-and-Gold, Green-Winged Macaw",
        },
        price: 430000,
      },
    ],
    priceUnit: {
      ru: "за комплекс",
      uz: "to‘liq kompleks",
      en: "full package",
    },
    duration: {
      ru: "75–90 минут",
      uz: "75–90 daqiqa",
      en: "75–90 min",
    },
    description: {
      ru: "Наш флагманский комплекс экономит время владельца и минимизирует стресс для птицы: все гигиенические процедуры проводятся за один спокойный визит с перерывом на угощение авторским кормом ParroVibe. Попугай возвращается домой ухоженным, чистым и с гладкими когтями.",
      uz: "Flagman kompleksimiz vaqtingizni tejaydi va qush uchun stressni kamaytiradi: barcha gigiyenik muolajalar bitta sokin tashrif davomida, ParroVibe tabiiy yeguliklari bilan tanaffus qilgan holda bajariladi. To‘tingiz uyga toza va parvarishlangan holda qaytadi.",
      en: "Our signature package combines every essential hygiene step into one unhurried appointment, saving an extra trip while saving you ~19% compared to individual bookings. Includes a complimentary tasting of ParroVibe house feed.",
    },
    processSteps: [
      {
        ru: "Внешний чек-ап упитанности, состояния лап, восковицы и оперения",
        uz: "Qush vazni, panjalari, burun teshiklari va pat holatini ko‘zdan kechirish",
        en: "Holistic body-condition, footpad, nares, and plumage wellness check",
      },
      {
        ru: "Атравматичная шлифовка когтей + коррекция и полировка клюва",
        uz: "Tirnoqlarni silliqlash + tumshuq shakli va yuzasini tekislash",
        en: "Precision claw rounding paired with keratin beak conditioning",
      },
      {
        ru: "Теплый тропический спа-душ с алоэ, сушка в тепле и дегустация корма ParroVibe",
        uz: "Aloeli iliq tropik dush, issiqda quritish va ParroVibe ozuqasidan tatib ko‘rish",
        en: "Aloe rainforest misting, radiant warm drying, and ParroVibe treat bar",
      },
    ],
    indications: [
      {
        ru: "Плановый сезонный уход каждые 2–3 месяца для крупных и средних попугаев",
        uz: "Yirik va o‘rta to‘tilar uchun har 2–3 oyda rejali mavsumiy parvarish",
        en: "Routine seasonal maintenance every 8–12 weeks for medium and large parrots",
      },
      {
        ru: "Подготовка птицы после покупки или перед заселением в новый вольер",
        uz: "Qushni yangi volyerga ko‘chirishdan oldingi to‘liq gigiyenik tayyorgarlik",
        en: "Complete refresh during heavy molts or before transitioning to a new aviary",
      },
    ],
    image: {
      src: "/images/services/full-grooming.jpg",
      alt: {
        ru: "Комплексный спа-груминг экзотических попугаев в ParroVibe",
        uz: "ParroVibe studiyasida ekzotik to‘tilar uchun kompleks spa-gruming",
        en: "Signature full avian grooming ritual at ParroVibe Tashkent",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 атмосферный кадр студии груминга с ухоженным попугаем (1600×900 px)",
    },
    telegramMessage: {
      ru: "Здравствуйте, ParroVibe! Хочу записать попугая на «Комплексный груминг» (350 000 сум). Подскажите ближайшие свободные окна.",
      uz: "Assalomu alaykum, ParroVibe! To‘timni «Kompleks spa-gruming» (350 000 so‘m) xizmatiga yozdirmoqchiman. Yaqin kunlardagi bo‘sh vaqtlarni aytsangiz.",
      en: "Hello ParroVibe! I would like to book the 'Signature Complete Spa & Grooming' package (350,000 UZS) for my parrot.",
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
        id: "medium",
        label: {
          ru: "Средние попугаи",
          uz: "O‘rta to‘tilar",
          en: "Medium Parrots",
        },
        examples: {
          ru: "Корелла, Ожереловый, Сенегал",
          uz: "Korella, Halqali, Senegal",
          en: "Cockatiel, Ringneck, Senegal",
        },
        price: 85000,
      },
      {
        id: "large",
        label: {
          ru: "Крупные попугаи",
          uz: "Yirik to‘tilar",
          en: "Large Parrots",
        },
        examples: {
          ru: "Жако, Амазон, Какаду",
          uz: "Jako, Amazon, Kakadu",
          en: "African Grey, Amazon, Cockatoo",
        },
        price: 110000,
      },
      {
        id: "giant",
        label: {
          ru: "Королевские Ара",
          uz: "Yirik Aralar",
          en: "Large Macaws",
        },
        examples: {
          ru: "Сине-желтый, Зеленокрылый Ара",
          uz: "Ko‘k-sariq, Yashil qanotli Ara",
          en: "Blue-and-Gold, Green-Winged Macaw",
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
      ru: "Безопасны ли стрижка когтей и подтачивание клюва — не испытает ли попугай сильный стресс?",
      uz: "Tirnoq olish va tumshuq silliqlash xavfsizmi — to‘ti qattiq stress olmaydimi?",
      en: "Are claw trimming and beak conditioning safe and low-stress for sensitive parrots?",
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
      ru: "Как заказать фирменный корм ParroVibe и какой срок хранения у ваших смесей?",
      uz: "ParroVibe ozuqasiga qanday buyurtma beriladi va saqlash muddati qancha?",
      en: "How do I order ParroVibe house-crafted feed and what is its shelf life?",
    },
    answer: {
      ru: "Нажмите «Заказать в Telegram» на нужной позиции — отправим свежую партию Яндекс-доставкой по Ташкенту в день обращения (или почтой по регионам Узбекистана). Благодаря zip-пакету и отсутствию консервантов срок хранения в прохладном сухом месте составляет 6 месяцев.",
      uz: "Kerakli ozuqa kartochkasidagi «Telegramda buyurtma qilish» tugmasini bosing — Toshkent bo‘ylab shu kunning o‘zida kuryer orqali (yoki viloyatlarga pochta orqali) yuboramiz. Salqin va quruq joyda 6 oygacha yangiligini saqlaydi.",
      en: "Tap 'Order on Telegram' on any blend for same-day courier dispatch across Tashkent (or regional shipping across Uzbekistan). Stored sealed in a cool dry pantry, our preservative-free blends stay peak-fresh for 6 months.",
    },
  },
];
