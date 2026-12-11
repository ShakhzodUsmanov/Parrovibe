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
 * 2. Задайте уникальные `id` и `slug` (латиницей через дефис, например `"ara-rio-2"`).
 * 3. Положите фотографии птицы в папку `/public/images/parrots/` и укажите пути в `gallery`.
 * 4. Укажите актуальную цену `price`, валюту `currency` (`"UZS"` или `"USD"`) и статус `status` (`"available"` или `"reserved"`).
 */
export interface ParrotVideoPreview {
  /** Путь к короткому MP4-ролику в `/public/images/parrots/`, например `/images/parrots/jaco-richi-preview.mp4` */
  src: string;
  /** Обложка видео (постер) */
  posterSrc: string;
  /** Длительность ролика для бейджа, например `"0:18"` */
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
  /** Категория вида для фильтрации: `'jaco' | 'ara' | 'cockatoo'` */
  species: ParrotSpeciesId;
  /** Точное название подвида на 3 языках */
  subspeciesTitle: LocalizedString;
  /** Имя птицы и заголовок карточки на 3 языках */
  name: LocalizedString;
  /** Краткое журнальное описание для превью карточки */
  shortDescription: LocalizedString;
  /** Подробное описание характера, социализации и привычек */
  personality: LocalizedString;
  /** Ветеринарный статус, анализы, рацион в питомнике */
  healthNotes: LocalizedString;
  /** Возраст текстом на 3 языках */
  age: LocalizedString;
  /** Возраст в месяцах (для сортировки и аналитики) */
  ageMonths: number;
  /** Пол птицы по ДНК-тесту */
  gender: "male" | "female" | "dna_pending";
  /** Выкормлен ли птенец вручную человеком с первых недель */
  handFed: boolean;
  /** Номер несъемного идентификационного кольца */
  ringNumber: string;
  /** Комплект передаваемых документов на 3 языках */
  documents: LocalizedString;
  /** Открытая стоимость птицы (отображается всегда) */
  price: number;
  /** Валюта стоимости (`"UZS"` или `"USD"`) */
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
    id: "parrot-jaco-richi",
    slug: "jaco-richi",
    species: "jaco",
    subspeciesTitle: {
      ru: "Конголезский краснохвостый Жако (Psittacus erithacus)",
      uz: "Kongo qizil dumli Jakosi (Psittacus erithacus)",
      en: "Congo Red-Tailed African Grey (Psittacus erithacus)",
    },
    name: {
      ru: "Ричи — Краснохвостый Жако",
      uz: "Richi — Qizil dumli Jako",
      en: "Richie — Congo African Grey",
    },
    shortDescription: {
      ru: "Интеллектуальный ручной выкормыш с бархатным пепельным оперением и алым хвостом. Охотно идет на руку, имитирует интонации и обожает головоломки.",
      uz: "Baxmaldek kulrang patli va yorqin qizil dumli zukkolar sardori. Qo‘lga bemalol keladi, ohanglarni taqlid qiladi va mantiqiy o‘yinchoqlarni yaxshi ko‘radi.",
      en: "A deeply intelligent hand-reared fledgling with velvety ash plumage and a vivid crimson tail. Steps confidently onto the hand, mimics vocal tones, and loves foraging puzzles.",
    },
    personality: {
      ru: "Ричи выкормлен вручную с 21-го дня жизни в тихой домашней атмосфере питомника. Спокойно реагирует на новых людей, не кусается, любит почесывания шеи и уже произносит первые бытовые звуки и мягкий свист. Идеально подойдет семье, ценящей вдумчивый контакт и высокий интеллект птицы.",
      uz: "Richi 21 kunligidan boshlab pitomnikning sokin muhitida qo‘lda boqilgan. Yangi insonlarga xotirjam munosabatda bo‘ladi, tishlamaydi, bo‘yin qashlashni yoqtiradi va ilk tovushlar hamda mayin hushtaklarni takrorlaydi. Qush bilan yaqin muloqot va yuqori intellektni qadrlaydigan oila uchun ayni muddao.",
      en: "Hand-fed from day 21 in our quiet sanctuary nursery, Richie greets visitors calmly without nipping, enjoys gentle neck scratches, and already practices soft whistles and household cadence. Ideal for a family seeking deep cognitive bonding.",
    },
    healthNotes: {
      ru: "Пройден полный осмотр орнитолога, перо плотное с естественной пудрой, клюв и когти в эталонном состоянии. Приучен к пророщенному зерну ParroVibe Sprout Vitality, свежим овощам и гранулам.",
      uz: "Ornitolog to‘liq ko‘rigidan o‘tgan, patlari zich va tabiiy kukunga ega, tumshug‘i hamda tirnoqlari mukammal holatda. ParroVibe Sprout Vitality undirilgan donlari, yangi sabzavotlar va granulalarga o‘rgatilgan.",
      en: "Cleared by avian veterinary inspection with dense powder-down plumage, balanced beak alignment, and smooth nails. Fully weaned onto ParroVibe Sprout Vitality soaked grains, fresh greens, and organic pellets.",
    },
    age: {
      ru: "5 месяцев",
      uz: "5 oylik",
      en: "5 months",
    },
    ageMonths: 5,
    gender: "male",
    handFed: true,
    ringNumber: "PV-UZ-26-014",
    documents: {
      ru: "Несъемное кольцо питомника, сертификат ДНК-определения пола, ветеринарная справка и памятка по рациону ParroVibe",
      uz: "Yechilmaydigan pitomnik uzugi, jinsni aniqlash DNK sertifikati, veterinariya ma’lumotnomasi va ParroVibe parvarish yo‘riqnomasi",
      en: "Closed sanctuary leg ring, DNA sexing certificate, avian veterinary health record, and personalized ParroVibe nutrition dossier",
    },
    price: 24500000,
    currency: "UZS",
    status: "available",
    gallery: [
      {
        src: "/images/parrots/jaco-richi-1.jpg",
        alt: {
          ru: "Краснохвостый Жако Ричи — портрет крупным планом",
          uz: "Qizil dumli Jako Richi — yirik plandagi portret",
          en: "Richie the Congo African Grey — close-up editorial portrait",
        },
        aspectRatio: "4:5",
        formatHint: "4:5 вертикальный портрет (1200×1500 px, JPG/WebP)",
      },
      {
        src: "/images/parrots/jaco-richi-2.jpg",
        alt: {
          ru: "Жако Ричи сидит на руке кипера в студии ParroVibe",
          uz: "Jako Richi ParroVibe studiyasida mutaxassis qo‘lida",
          en: "Richie perched gently on a keeper's hand at ParroVibe",
        },
        aspectRatio: "4:5",
        formatHint: "4:5 фото на руке / контакт с человеком (1200×1500 px)",
      },
      {
        src: "/images/parrots/jaco-richi-3.jpg",
        alt: {
          ru: "Алое хвостовое оперение Жако Ричи",
          uz: "Jako Richining yorqin qizil dum patlari",
          en: "Crimson tail plumage detail of Richie the African Grey",
        },
        aspectRatio: "1:1",
        formatHint: "1:1 макро-деталь оперения и кольца (1200×1200 px)",
      },
    ],
    videoPreviewPlaceholder: {
      src: "/images/parrots/jaco-richi-video.mp4",
      posterSrc: "/images/parrots/jaco-richi-1.jpg",
      duration: "0:22",
      caption: {
        ru: "Живое видео: Ричи идет на руку и берет грецкий орех",
        uz: "Jonli video: Richi qo‘lga chiqib yong‘oq olmoqda",
        en: "Live clip: Richie stepping up and taking a walnut treat",
      },
      formatHint: "MP4 H.264 вертикальное или 16:9 видео без тяжелого веса (до 8 МБ)",
    },
  },
  {
    id: "parrot-ara-rio",
    slug: "blue-gold-ara-rio",
    species: "ara",
    subspeciesTitle: {
      ru: "Сине-желтый Ара (Ara ararauna)",
      uz: "Ko‘k-sariq Ara (Ara ararauna)",
      en: "Blue-and-Gold Macaw (Ara ararauna)",
    },
    name: {
      ru: "Рио — Сине-желтый Ара",
      uz: "Rio — Ko‘k-sariq Ara",
      en: "Rio — Blue-and-Gold Macaw",
    },
    shortDescription: {
      ru: "Величественный молодой Ара с бирюзово-сапфировым крылом и теплым шафрановым брюшком. Харизматичный, игривый и невероятно контактный компаньон.",
      uz: "Zumrad-moviy qanotli va iliq za’faron ko‘krakli ulug‘vor yosh Ara. Nihoyatda xarizmatik, o‘ynoqi va insonga tez bog‘lanadigan hamroh.",
      en: "A majestic young Macaw sporting turquoise-sapphire wings and a warm saffron chest. Charismatic, affectionate, and playfully expressive.",
    },
    personality: {
      ru: "Рио обожает внимание, раскрывает крылья по жесту и аккуратно перебирает пальцы клювом, контролируя силу сжатия. Приучен к шлейке-авиатору для безопасных прогулок и свободному нахождению на игровом стенде из натуральной кофейной лозы.",
      uz: "Rio e’tiborni juda yaxshi ko‘radi, ishora bilan qanotlarini yozadi va tumshug‘i kuchini nazorat qilgan holda barmoqlarni ehtiyotkorlik bilan ushlaydi. Xavfsiz sayrlar uchun aviator-tasmaga va tabiiy yog‘och stendda o‘ynashga o‘rgatilgan.",
      en: "Rio thrives on social interaction, spreads his wings on cue, and gently preens fingers with remarkable beak pressure control. Harness-trained for supervised outdoor enrichment and comfortable on natural wood playstands.",
    },
    healthNotes: {
      ru: "Отличный мышечный тонус, глянцевое перо без стресс-линий, чистые дыхательные пути. Ежедневно получает фирменный купаж ParroVibe Rainforest Nut & Fruit с макадамией и свежими тропическими фруктами.",
      uz: "Mushak tonusi a’lo darajada, patlari yaltiroq va stress chiziqlarisiz, nafas yo‘llari toza. Har kuni makadamiya va yangi mevalar qo‘shilgan ParroVibe Rainforest Nut & Fruit aralashmasini iste’mol qiladi.",
      en: "Strong flight muscle tone, glossy stress-bar-free feathers, and clear airways. Raised on ParroVibe Rainforest Nut & Fruit blend enriched with macadamia, walnut, and fresh seasonal produce.",
    },
    age: {
      ru: "7 месяцев",
      uz: "7 oylik",
      en: "7 months",
    },
    ageMonths: 7,
    gender: "male",
    handFed: true,
    ringNumber: "PV-UZ-26-008",
    documents: {
      ru: "Несъемное кольцо питомника, ДНК-сертификат пола, ветеринарный паспорт и индивидуальный план обустройства вольера",
      uz: "Yechilmaydigan pitomnik uzugi, DNK jins sertifikati, veterinariya pasporti va volyer jihozlash bo‘yicha individual reja",
      en: "Closed breeder ring, DNA sexing certificate, veterinary passport, and custom aviary setup blueprint",
    },
    price: 42000000,
    currency: "UZS",
    status: "available",
    gallery: [
      {
        src: "/images/parrots/ara-rio-1.jpg",
        alt: {
          ru: "Сине-желтый Ара Рио на темном изумрудном фоне",
          uz: "Ko‘k-sariq Ara Rio to‘q zumrad fonda",
          en: "Rio the Blue-and-Gold Macaw against a dark emerald backdrop",
        },
        aspectRatio: "4:5",
        formatHint: "4:5 портрет в полный рост с хвостом (1200×1500 px, JPG/WebP)",
      },
      {
        src: "/images/parrots/ara-rio-2.jpg",
        alt: {
          ru: "Размах бирюзовых крыльев Сине-желтого Ара Рио",
          uz: "Ko‘k-sariq Ara Rioning firuza qanotlari yozuvi",
          en: "Turquoise wingspan of Rio the Blue-and-Gold Macaw",
        },
        aspectRatio: "16:9",
        formatHint: "16:9 кадр с раскрытыми крыльями (1600×900 px)",
      },
    ],
    videoPreviewPlaceholder: {
      src: "/images/parrots/ara-rio-video.mp4",
      posterSrc: "/images/parrots/ara-rio-1.jpg",
      duration: "0:26",
      caption: {
        ru: "Живое видео: Рио раскрывает крылья по команде и играет на стенде",
        uz: "Jonli video: Rio buyruq bilan qanot yozib stendda o‘ynamoqda",
        en: "Live clip: Rio demonstrating his wingspan cue on a wooden perch",
      },
      formatHint: "MP4 H.264 до 10 МБ, 60 FPS",
    },
  },
  {
    id: "parrot-cockatoo-kasper",
    slug: "cockatoo-kasper",
    species: "cockatoo",
    subspeciesTitle: {
      ru: "Большой желтохохлый Какаду (Cacatua galerita)",
      uz: "Katta sariq tojli Kakadu (Cacatua galerita)",
      en: "Greater Sulphur-Crested Cockatoo (Cacatua galerita)",
    },
    name: {
      ru: "Каспер — Желтохохлый Какаду",
      uz: "Kasper — Sariq tojli Kakadu",
      en: "Casper — Sulphur-Crested Cockatoo",
    },
    shortDescription: {
      ru: "Белоснежный артист с выразительным лимонным хохолком и невероятно нежным, тактильным характером. Танцует под ритмичную музыку и обожает объятия.",
      uz: "Ibratli limonrang tojga va nihoyatda mehribon, erkalashni sevuvchi fe’l-atvorga ega oppoq san’atkor. Musiqa ritmiga raqsga tushadi.",
      en: "A snow-white showstopper crowned with an expressive lemon crest and an ultra-affectionate, cuddle-loving temperament. Dances to rhythmic music on sight.",
    },
    personality: {
      ru: "Каспер — воплощение эмпатии среди попугаев. Мягкий, ласковый, любит прижиматься щекой к ладони и комично поднимает хохолок от восторга. Воспитан в режиме правильной самостоятельности: умеет занимать себя деревянными фуражиловками, не требуя внимания криком.",
      uz: "Kasper — to‘tilar orasida mehr va sadoqat timsoli. Muloyim, yuzini kaftga bosib erkalashni yaxshi ko‘radi va hayajonlanganda tojini chiroyli ko‘taradi. Mustaqil o‘ynashga ham o‘rgatilgan: yog‘och boshqotirmalar bilan tinch mashg‘ul bo‘la oladi.",
      en: "Casper embodies avian empathy—velvety, gentle, and fond of resting his cheek against your palm while flaring his crest in excitement. Raised with structured independence training so he happily explores wooden foraging toys solo.",
    },
    healthNotes: {
      ru: "Безупречное шелковистое перо, регулярные тропические спа-купания в студии ParroVibe для увлажнения кожи. Сбалансированный рацион с контролем жиров: зерновая база Daily Balance, свежая зелень и веточный корм.",
      uz: "Ipakdek oppoq patlar, teri namligini saqlash uchun ParroVibe studiyasida muntazam tropik spa-cho‘milishdan o‘tadi. Yog‘ miqdori muvozanatlangan Daily Balance donli ozuqasi, ko‘katlar va mevali daraxt shoxlari bilan oziqlanadi.",
      en: "Silky pristine plumage maintained with weekly tropical misting baths at ParroVibe Studio. Fed a fat-balanced regimen of ParroVibe Daily Balance seeds, dark leafy greens, and safe fruitwood branches.",
    },
    age: {
      ru: "6 месяцев",
      uz: "6 oylik",
      en: "6 months",
    },
    ageMonths: 6,
    gender: "female",
    handFed: true,
    ringNumber: "PV-UZ-26-019",
    documents: {
      ru: "Несъемное кольцо питомника, сертификат ДНК-теста (самка), ветеринарный лист осмотра и гайд по режиму сна Какаду",
      uz: "Yechilmaydigan pitomnik uzugi, DNK sertifikati (moda), veterinariya ko‘rigi varaqasi va Kakadu uyqu tartibi bo‘yicha qo‘llanma",
      en: "Closed sanctuary ring, DNA sexing certificate (female), avian vet check sheet, and Cockatoo sleep & enrichment guide",
    },
    price: 38500000,
    currency: "UZS",
    status: "available",
    gallery: [
      {
        src: "/images/parrots/cockatoo-kasper-1.jpg",
        alt: {
          ru: "Желтохохлый Какаду Каспер с раскрытым хохолком",
          uz: "Tojini yozgan sariq tojli Kakadu Kasper",
          en: "Casper the Sulphur-Crested Cockatoo with crest flared",
        },
        aspectRatio: "4:5",
        formatHint: "4:5 контрастный портрет белого Какаду на фоне Dark Jungle (1200×1500 px)",
      },
      {
        src: "/images/parrots/cockatoo-kasper-2.jpg",
        alt: {
          ru: "Какаду Каспер играет с натуральной деревянной игрушкой",
          uz: "Kakadu Kasper tabiiy yog‘och o‘yinchoq bilan o‘ynamoqda",
          en: "Casper exploring a natural hardwood foraging toy",
        },
        aspectRatio: "4:5",
        formatHint: "4:5 лайфстайл-кадр на присаде (1200×1500 px)",
      },
    ],
    videoPreviewPlaceholder: {
      src: "/images/parrots/cockatoo-kasper-video.mp4",
      posterSrc: "/images/parrots/cockatoo-kasper-1.jpg",
      duration: "0:19",
      caption: {
        ru: "Живое видео: Каспер танцует и раскрывает желтый хохолок",
        uz: "Jonli video: Kasper raqsga tushib sariq tojini yozmoqda",
        en: "Live clip: Casper bobbing to music and flaring her crest",
      },
      formatHint: "MP4 H.264 до 8 МБ",
    },
  },
  {
    id: "parrot-ara-rubin",
    slug: "green-winged-ara-rubin",
    species: "ara",
    subspeciesTitle: {
      ru: "Зеленокрылый королевский Ара (Ara chloropterus)",
      uz: "Yashil qanotli qirollik Arasi (Ara chloropterus)",
      en: "Green-Winged Macaw (Ara chloropterus)",
    },
    name: {
      ru: "Рубин — Зеленокрылый Ара",
      uz: "Rubin — Yashil qanotli Ara",
      en: "Rubin — Green-Winged Macaw",
    },
    shortDescription: {
      ru: "Самый статный и спокойный представитель рода Ара («нежный гигант») в глубоком кораллово-рубиновом, изумрудном и лазурном оперении.",
      uz: "To‘q marjon-yoqut, zumrad va lojuvard patlarga burkangan, Ara oilasining eng salobatli va vazmin vakili («muloyim bahodir»).",
      en: "Known among aviculturists as the 'gentle giant' of Macaws—draped in deep coral-ruby, emerald green, and cerulean flight feathers.",
    },
    personality: {
      ru: "Рубин отличается благородным, уравновешенным темпераментом, характерным для зеленокрылых Ара. Обожает неспешное общение, уверенно сидит на предплечье и с ювелирной точностью раскалывает грецкие орехи. Сейчас находится в резерве — доступен предварительный запрос на следующий выводок.",
      uz: "Rubin yashil qanotli Aralarga xos vazmin va oliyjanob tabiatga ega. Shoshilmasdan muloqot qilishni yoqtiradi, bilakda ishonch bilan o‘tiradi. Hozirda band qilingan — navbatdagi polaponlar uchun oldindan so‘rov qoldirish mumkin.",
      en: "Rubin carries the poised, unhurried demeanor Green-Winged Macaws are prized for. Currently reserved for a private aviary in Tashkent—inquire via Telegram to join the priority waitlist for upcoming hand-reared clutches.",
    },
    healthNotes: {
      ru: "Крупный костяк, идеальный прикус и насыщенный пигмент пера. Прошел полный курс социализации и предпродажной подготовки в студии ParroVibe.",
      uz: "Yirik suyak tuzilishi, tekis tumshuq va to‘yingan pat pigmentatsiyasi. ParroVibe studiyasida to‘liq ijtimoiylashuv va veterinar ko‘rigidan o‘tgan.",
      en: "Impressive bone structure, textbook mandible symmetry, and rich feather pigmentation. Completed full socialization and pre-placement wellness checks at ParroVibe.",
    },
    age: {
      ru: "8 месяцев",
      uz: "8 oylik",
      en: "8 months",
    },
    ageMonths: 8,
    gender: "male",
    handFed: true,
    ringNumber: "PV-UZ-26-003",
    documents: {
      ru: "Несъемное кольцо питомника, ДНК-сертификат пола, ветеринарный паспорт и пакет рекомендаций по содержанию крупных Ара",
      uz: "Yechilmaydigan pitomnik uzugi, DNK jins sertifikati, veterinariya pasporti va yirik Aralarni saqlash bo‘yicha yo‘riqnoma",
      en: "Closed sanctuary ring, DNA sexing certificate, avian vet passport, and large-Macaw husbandry manual",
    },
    price: 48000000,
    currency: "UZS",
    status: "reserved",
    gallery: [
      {
        src: "/images/parrots/ara-rubin-1.jpg",
        alt: {
          ru: "Зеленокрылый Ара Рубин — рубиново-изумрудное оперение",
          uz: "Yashil qanotli Ara Rubin — yoqut va zumrad patlar",
          en: "Rubin the Green-Winged Macaw displaying ruby and emerald plumage",
        },
        aspectRatio: "4:5",
        formatHint: "4:5 студийный портрет на темном фоне (1200×1500 px, JPG/WebP)",
      },
      {
        src: "/images/parrots/ara-rubin-2.jpg",
        alt: {
          ru: "Трехцветное крыло Зеленокрылого Ара Рубина крупным планом",
          uz: "Yashil qanotli Ara Rubinning uch rangli qanoti yirik planda",
          en: "Tri-color wing detail of Rubin the Green-Winged Macaw",
        },
        aspectRatio: "1:1",
        formatHint: "1:1 макро-текстура красного, зеленого и голубого пера (1200×1200 px)",
      },
    ],
    videoPreviewPlaceholder: {
      src: "/images/parrots/ara-rubin-video.mp4",
      posterSrc: "/images/parrots/ara-rubin-1.jpg",
      duration: "0:24",
      caption: {
        ru: "Живое видео: спокойный нрав Рубина и раскалывание ореха макадамия",
        uz: "Jonli video: Rubinning vazmin tabiati va makadamiya yong‘og‘ini chaqishi",
        en: "Live clip: Rubin calmly cracking a whole macadamia shell",
      },
      formatHint: "MP4 H.264 до 10 МБ",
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
 * Фильтрация попугаев по виду (`'all' | 'jaco' | 'ara' | 'cockatoo'`).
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
 * Генерирует предзаполненную ссылку в Telegram под конкретную птицу с видом, именем, ценой и номером кольца.
 */
export function buildParrotInquiryLink(
  parrot: ParrotListing,
  locale: AppLocale
): string {
  const isReserved = parrot.status === "reserved";
  const priceText = formatPrice(parrot.price, parrot.currency, locale);

  const templates: Record<AppLocale, string> = {
    ru: isReserved
      ? `Здравствуйте! Меня интересует ${parrot.name.ru} (${parrot.subspeciesTitle.ru}, кольцо ${parrot.ringNumber}) за ${priceText} с сайта parrovibe.uz. Вижу, что птица сейчас в броне — подскажите, ожидаются ли ближайшие птенцы этого вида?`
      : `Здравствуйте! Меня интересует ${parrot.name.ru} (${parrot.subspeciesTitle.ru}, кольцо ${parrot.ringNumber}) за ${priceText} с сайта parrovibe.uz. Подскажите, актуально ли предложение и когда можно познакомиться с птицей?`,
    uz: isReserved
      ? `Assalomu alaykum! Meni parrovibe.uz saytidagi ${priceText} narxli ${parrot.name.uz} (${parrot.subspeciesTitle.uz}, uzuk ${parrot.ringNumber}) qiziqtirmoqda. Qush band qilingan ekan — shu turdagi navbatdagi polaponlar qachon bo‘ladi?`
      : `Assalomu alaykum! Meni parrovibe.uz saytidagi ${priceText} narxli ${parrot.name.uz} (${parrot.subspeciesTitle.uz}, uzuk ${parrot.ringNumber}) qiziqtirmoqda. Taklif dolzarbmi va qush bilan qachon tanishish mumkin?`,
    en: isReserved
      ? `Hello! I am interested in ${parrot.name.en} (${parrot.subspeciesTitle.en}, ring ${parrot.ringNumber}) priced at ${priceText} on parrovibe.uz. I see this bird is reserved—could you share availability for upcoming fledglings of this species?`
      : `Hello! I am interested in ${parrot.name.en} (${parrot.subspeciesTitle.en}, ring ${parrot.ringNumber}) priced at ${priceText} on parrovibe.uz. Is this bird available for a private introduction in Tashkent?`,
  };

  return buildTelegramLink(templates[locale]);
}

/**
 * Генерирует ссылку в Telegram для запроса уведомления о ближайших птенцах нужного вида.
 */
export function buildWaitlistTelegramLink(locale: AppLocale): string {
  const messages: Record<AppLocale, string> = {
    ru: "Здравствуйте, ParroVibe! Ищу ручного попугая с сайта parrovibe.uz — подскажите, какие птенцы сейчас есть или ожидаются в ближайшее время?",
    uz: "Assalomu alaykum, ParroVibe! parrovibe.uz saytidan qo‘lda boqilgan to‘ti qidiryapman — yaqin orada qanday polaponlar bo‘lishi kutilmoqda?",
    en: "Hello ParroVibe! I visited parrovibe.uz and am looking for a hand-reared parrot—could you let me know which fledglings are expected soon?",
  };
  return buildTelegramLink(messages[locale]);
}
