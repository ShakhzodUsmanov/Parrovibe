import type {
  LocalizedString,
  MediaAsset,
  ParrotSpeciesId,
} from "./types";

/**
 * Энциклопедия ухода и содержания крупных попугаев (`/guide` и `/guide/[species]`).
 *
 * КАК РЕДАКТИРОВАТЬ И ДОПОЛНЯТЬ ЭНЦИКЛОПЕДИЮ:
 * - Каждый объект `SpeciesGuide` описывает один вид (`jaco`, `ara`, `cockatoo`).
 * - Вы можете свободно расширять массивы `nutrition`, `dailyRoutine`, `careTips`, `essentialChecklist` и `faq`.
 * - Чтобы добавить новый вид в будущем, расширьте тип `ParrotSpeciesId` в `src/data/types.ts` и добавьте запись в `SPECIES_GUIDES`.
 */
export type RatingScale = 1 | 2 | 3 | 4 | 5;

export interface CageRequirements {
  minDimensions: LocalizedString;
  barSpacing: LocalizedString;
  materialNotes: LocalizedString;
  placementTips: LocalizedString;
}

export interface NutritionSegment {
  category: LocalizedString;
  /** Рекомендуемая доля в суточном рационе (в процентах) */
  sharePercent: number;
  details: LocalizedString;
  examples: LocalizedString[];
}

export interface DailyRoutineBlock {
  timeOfDay: LocalizedString;
  title: LocalizedString;
  description: LocalizedString;
}

export interface CareTipItem {
  title: LocalizedString;
  description: LocalizedString;
}

export interface ChecklistItem {
  item: LocalizedString;
  note: LocalizedString;
  priority: "essential" | "recommended";
}

export interface SpeciesFaqItem {
  question: LocalizedString;
  answer: LocalizedString;
}

export interface SpeciesGuide {
  id: string;
  /**
   * URL-слаг маршрута `/guide/[species]`.
   * Поддерживает как стартовые виды (`'jaco' | 'ara' | 'cockatoo'`), так и любые будущие виды (`'amazon'`, `'eclectus'` и др.).
   */
  slug: ParrotSpeciesId | (string & {});
  species: ParrotSpeciesId | (string & {});
  /** Фирменный цветовой акцент карточки и шкал вида */
  themeAccent: "coral" | "turquoise" | "botanical";
  name: LocalizedString;
  shortName: LocalizedString;
  latinName: string;
  originRegion: LocalizedString;
  tagline: LocalizedString;
  /** Короткая формула характера для сводной таблицы сравнения видов на `/guide` */
  characterSummary: LocalizedString;
  editorialIntro: LocalizedString;
  heroImage: MediaAsset;
  /** Средняя продолжительность жизни в домашних условиях */
  lifespan: LocalizedString;
  /** Числовой ориентир лет жизни для визуальной 2D-шкалы (например, 55, 65, 60) */
  lifespanYearsNumeric: number;
  /** Размах крыльев взрослой птицы */
  wingspan: LocalizedString;
  /** Средний вес взрослой птицы */
  weight: LocalizedString;
  /** Уровень громкости голоса от 1 до 5 */
  noiseLevel: RatingScale;
  /** Способность к осознанной речи и звукоподражанию от 1 до 5 */
  talkingAbility: RatingScale;
  /** Потребность в социальном контакте и тактильном внимании от 1 до 5 */
  socialityLevel: RatingScale;
  /** Требовательность к вниманию и опыту владельца от 1 до 5 */
  careDifficulty: RatingScale;
  cageRequirements: CageRequirements;
  nutrition: NutritionSegment[];
  /** Полезные продукты («Можно») */
  safeFoods: LocalizedString[];
  /** Опасные и токсичные продукты («Строго нельзя») */
  toxicFoods: LocalizedString[];
  dailyRoutine: DailyRoutineBlock[];
  careTips: CareTipItem[];
  essentialChecklist: ChecklistItem[];
  faq: SpeciesFaqItem[];
}

export const SPECIES_GUIDES: SpeciesGuide[] = [
  {
    id: "guide-jaco",
    slug: "jaco",
    species: "jaco",
    themeAccent: "coral",
    name: {
      ru: "Жако (Краснохвостый, Бурохвостый и Королевский)",
      uz: "Jako (Qizil dumli, Qo‘ng‘ir dumli va Qirollik)",
      en: "African Grey (Congo, Timneh & Royal)",
    },
    shortName: {
      ru: "Жако",
      uz: "Jako",
      en: "African Grey",
    },
    latinName: "Psittacus erithacus",
    originRegion: {
      ru: "Экваториальные леса Центральной и Западной Африки",
      uz: "Markaziy va G‘arbiy Afrikaning ekvatorial o‘rmonlari",
      en: "Equatorial rainforests of Central & West Africa",
    },
    tagline: {
      ru: "Интеллектуал мира птиц с когнитивным уровнем пятилетнего ребенка и феноменальным даром осмысленной речи",
      uz: "Besh yoshli bola darajasidagi aql-idrok va ma’noli so‘zlashuv qobiliyatiga ega qushlar olamining faylasufi",
      en: "The philosopher of the avian world—combining five-year-old human cognitive depth with uncanny contextual speech",
    },
    characterSummary: {
      ru: "Вдумчивый, наблюдательный эмпат и лучший говорун; комфортен для квартиры",
      uz: "Zukko, kuzatuvchan va eng yaxshi so‘zlashuvchi; kvartira uchun qulay",
      en: "Reflective, observant conversationalist; calmest large parrot for apartments",
    },
    editorialIntro: {
      ru: "Краснохвостый Жако выбирают не ради шумного шоу, а ради глубокого интеллектуального партнерства на десятилетия. Он улавливает эмоциональные оттенки голоса хозяина, запоминает сотни слов в контексте ситуаций и ценит предсказуемый, спокойный ритм жизни без грубости и суеты.",
      uz: "Qizil dumli Jako shovqinli tomosha uchun emas, balki o‘nlab yillarga cho‘ziladigan chuqur intellektual do‘stlik uchun tanlanadi. U egasining ovoz ohangini nozik his qiladi, yuzlab so‘zlarni vaziyatga mos ravishda eslab qoladi va sokin, tartibli muhitni qadrlaydi.",
      en: "Chosen for decades-long intellectual companionship rather than loud theatrics, the Congo African Grey perceives subtle emotional cadence, masters hundreds of words in context, and thrives in calm, respectful households.",
    },
    heroImage: {
      src: "/images/guides/jaco-hero.jpg",
      alt: {
        ru: "Краснохвостый Жако — портрет для энциклопедии ухода ParroVibe",
        uz: "Qizil dumli Jako — ParroVibe parvarish ensiklopediyasi",
        en: "Congo African Grey editorial portrait for ParroVibe Care Guide",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 кинематографичный портрет Жако на темном фоне листьев (1920×1080 px)",
    },
    lifespan: {
      ru: "45–60 лет",
      uz: "45–60 yil",
      en: "45–60 years",
    },
    lifespanYearsNumeric: 55,
    wingspan: {
      ru: "46–52 см",
      uz: "46–52 sm",
      en: "46–52 cm",
    },
    weight: {
      ru: "400–550 г",
      uz: "400–550 g",
      en: "400–550 g",
    },
    noiseLevel: 2,
    talkingAbility: 5,
    socialityLevel: 4,
    careDifficulty: 4,
    cageRequirements: {
      minDimensions: {
        ru: "Минимум 90 × 70 × 160 см (оптимально просторный вольер с плоским игровым верхом)",
        uz: "Kamida 90 × 70 × 160 sm (ustki qismida o‘yin maydonchasi bo‘lgan keng volyer)",
        en: "Minimum 90 × 70 × 160 cm (spacious play-top aviary strongly preferred)",
      },
      barSpacing: {
        ru: "20–25 мм, толщина прута от 3.5–4 мм с безопасным порошковым покрытием без цинка",
        uz: "20–25 mm, sim qalinligi 3.5–4 mm, ruxsiz (zinksiz) xavfsiz qoplama",
        en: "20–25 mm bar spacing, 3.5–4 mm gauge non-toxic zinc-free powder coat",
      },
      materialNotes: {
        ru: "Обязательны жердочки разного диаметра (2.5–4 см) из натурального фруктового дерева с корой (яблоня, тутовник, береза), а не гладкий пластик.",
        uz: "Plastik emas, balki po‘stloqli mevali daraxt shoxlaridan (olma, tut) har xil diametrli (2.5–4 sm) tabiiy qo‘noqlar bo‘lishi shart.",
        en: "Equip varied-diameter (2.5–4 cm) natural bark perches (applewood, mulberry) instead of uniform plastic dowels.",
      },
      placementTips: {
        ru: "Ставьте вольер одной стороной к стене в жилой гостиной на уровне глаз, вдали от прямого потока кондиционера, сквозняков и кухни (пары тефлона смертельно опасны для птиц).",
        uz: "Volyerni mehmonxonada bir tomoni devorga tegib turadigan joyga, konditsioner shamoli, yelvizak va oshxonadan (teflon bug‘lari xavfli!) uzoqroqqa joylashtiring.",
        en: "Position one side against a living-room wall at eye level, strictly away from direct AC vents, drafts, and kitchen PTFE/Teflon fumes.",
      },
    },
    nutrition: [
      {
        category: {
          ru: "Зерновой купаж и живые проростки",
          uz: "Donli aralashma va undirilgan urug‘lar",
          en: "Low-Fat Grain Base & Living Sprouts",
        },
        sharePercent: 45,
        details: {
          ru: "Основа утреннего и вечернего кормления с повышенным вниманием к кальцию и низкому проценту жирных семечек.",
          uz: "Kalsiyga boy va yog‘ miqdori me’yorlashtirilgan ertalabki hamda kechki asosiy ozuqa.",
          en: "Balanced morning sprout portion and dry evening seed blend prioritizing bioavailable calcium.",
        },
        examples: [
          {
            ru: "ParroVibe Sprout Vitality (пророщенный маш, нут, кунжут, спельта)",
            uz: "ParroVibe Sprout Vitality (undirilgan mosh, no‘xat, kunjut)",
            en: "ParroVibe Sprout Vitality (mung bean, chickpea, unhulled sesame)",
          },
          {
            ru: "ParroVibe Daily Balance или органические экструдированные гранулы",
            uz: "ParroVibe Daily Balance yoki organik granulalar",
            en: "ParroVibe Daily Balance & organic formulated pellets",
          },
        ],
      },
      {
        category: {
          ru: "Свежие овощи, темная зелень и корнеплоды",
          uz: "Yangi sabzavotlar va to‘q yashil ko‘katlar",
          en: "Fresh Vegetables & Dark Leafy Greens",
        },
        sharePercent: 40,
        details: {
          ru: "Главный источник витамина A, клетчатки и минералов. Подавать крупной нарезкой или на шпажке-держателе.",
          uz: "A vitamini va kletchatkaning asosiy manbai. Yirik to‘g‘ralgan yoki maxsus ilgichda beriladi.",
          en: "Primary source of beta-carotene, phytonutrients, and hydration served skewered or chopped.",
        },
        examples: [
          {
            ru: "Брокколи, морковь, тыква, сладкий и острый перец, кабачок, сельдерей",
            uz: "Brokkoli, sabzi, qovoq, shirin va achchiq qalampir, selderey",
            en: "Broccoli florets, carrot, pumpkin, bell & chili peppers, celery",
          },
          {
            ru: "Листья одуванчика, шпинат (умеренно), ботва моркови, руккола",
            uz: "Qoqi o‘t bargi, rukola, sabzi bargi",
            en: "Dandelion greens, arugula, carrot tops, bok choy",
          },
        ],
      },
      {
        category: {
          ru: "Фрукты, ягоды и полезные орехи (дозированно)",
          uz: "Mevalar, rezavorlar va foydali yong‘oqlar",
          en: "Seasonal Fruits, Berries & Training Nuts",
        },
        sharePercent: 15,
        details: {
          ru: "Используйте орехи как награду за занятия и прячьте внутрь игрушек-головоломок. Строго запрещены: авокадо, шоколад, соль, алкоголь, косточки яблока/вишни.",
          uz: "Yong‘oqlarni mashg‘ulotda mukofot sifatida bering. Qat’iyan man etiladi: avokado, shokolad, tuz, qahva va meva danaklari.",
          en: "Reserve nuts for foraging puzzles and recall training. Strictly toxic: avocado, chocolate, caffeine, salt, and fruit pits.",
        },
        examples: [
          {
            ru: "Гранат, голубика, яблоко без косточек, папайя, половинка грецкого ореха или миндаль",
            uz: "Anor, golubika, danaksiz olma, papayya, yarimta yong‘oq yoki bodom",
            en: "Pomegranate arils, blueberries, seedless apple, half a raw walnut or almond",
          },
        ],
      },
    ],
    safeFoods: [
      {
        ru: "Пророщенный маш, нут, неочищенный кунжут (природный кальций) и зеленая гречка",
        uz: "Undirilgan mosh, no‘xat, tozalanmagan kunjut (tabiiy kalsiy) va yashil grechka",
        en: "Sprouted mung beans, chickpeas, unhulled sesame (natural calcium) & raw buckwheat",
      },
      {
        ru: "Брокколи, тыква, морковь, острый перец чили, болгарский перец и зелень одуванчика",
        uz: "Brokkoli, qovoq, sabzi, achchiq chili va shirin qalampir, qoqi o‘t bargi",
        en: "Broccoli, pumpkin, carrot, hot chili pods, bell pepper & dandelion greens",
      },
      {
        ru: "Зерна граната, голубика, папайя и половинка сырого грецкого ореха за тренировку",
        uz: "Anor donalari, golubika, papayya va mashg‘ulot uchun yarimta xom yong‘oq",
        en: "Pomegranate arils, blueberries, papaya & half a raw walnut as a training reward",
      },
    ],
    toxicFoods: [
      {
        ru: "Авокадо в любом виде (содержит смертельный для птиц токсин персин)",
        uz: "Avokado har qanday ko‘rinishda (qushlar uchun halokatli persin toksiniga ega)",
        en: "Avocado in any form (contains persin, rapidly fatal to parrots)",
      },
      {
        ru: "Шоколад, кофе, алкоголь, соль, жареные/соленые орехи и молочные сливки",
        uz: "Shokolad, qahva, spirtli ichimliklar, tuz, qovurilgan yong‘oq va yog‘li sut mahsulotlari",
        en: "Chocolate, caffeine, alcohol, salt, roasted snacks & heavy dairy",
      },
      {
        ru: "Косточки яблока, груши, вишни и абрикоса, а также кухонные пары тефлона (PTFE)",
        uz: "Olma, nok, olcha va o‘rik danaklari hamda qizigan teflon (PTFE) idish bug‘lari",
        en: "Apple/cherry/apricot pits (cyanogenic) and overheated kitchen PTFE/Teflon fumes",
      },
    ],
    dailyRoutine: [
      {
        timeOfDay: {
          ru: "08:00 — 10:00",
          uz: "08:00 — 10:00",
          en: "08:00 — 10:00",
        },
        title: {
          ru: "Пробуждение, свежие проростки и утренний диалог",
          uz: "Uyg‘onish, yangi undirilgan don va ertalabki suhbat",
          en: "Uncovering, Living Sprouts & Vocal Greeting",
        },
        description: {
          ru: "Снятие ночного накрытия, смена воды, подача пророщенной смеси и овощей. Утром Жако наиболее восприимчивы к изучению новых слов.",
          uz: "Tungi yopinchiqni olish, toza suv va undirilgan don berish. Ertalab Jako yangi so‘zlarni eng tez o‘zlashtiradi.",
          en: "Remove sleep cover, refresh filtered water, serve sprouts and veggies. Greys are sharpest at learning new vocabulary in the morning.",
        },
      },
      {
        timeOfDay: {
          ru: "11:00 — 17:00",
          uz: "11:00 — 17:00",
          en: "11:00 — 17:00",
        },
        title: {
          ru: "Фуражировка, УФ-лампа и самостоятельная игра",
          uz: "Boshqotirma o‘yinchoqlar, UF-lampa va mustaqil mashg‘ulot",
          en: "Foraging Puzzles, Avian UV-B Light & Solo Play",
        },
        description: {
          ru: "Работа специализированной птичьей УФ-лампы (для усвоения кальция и витамина D3), разбор веток и поиск орехов в акриловых/деревянных головоломках.",
          uz: "Kalsiy so‘rilishi uchun maxsus qush UF-lampasi ostida dam olish, shoxlarni kemirish va o‘yinchoqlardan yegulik izlash.",
          en: "Avian full-spectrum UV-B exposure (essential for calcium metabolism in Greys) paired with wood chewing and foraging wheels.",
        },
      },
      {
        timeOfDay: {
          ru: "18:00 — 20:30",
          uz: "18:00 — 20:30",
          en: "18:00 — 20:30",
        },
        title: {
          ru: "Прогулка на стенде, общение с семьей и подготовка ко сну",
          uz: "Stendda sayr, oila bilan muloqot va tinch uyquga tayyorgarlik",
          en: "Out-of-Cage Family Time & 12-Hour Dark Sleep",
        },
        description: {
          ru: "Минимум 2–3 часа вне клетки на игровом стенде, отработка команд и ужин сухим зерном. В 20:30–21:00 — уход на 10–12-часовой непрерывный сон в тишине.",
          uz: "Kamida 2–3 soat qafasdan tashqarida muloqot, kechki donli ozuqa va soat 20:30–21:00 da 10–12 soatlik sokin uyqu.",
          en: "2–3 hours of supervised social interaction on a playstand, evening dry grain meal, then 10–12 hours of uninterrupted dark sleep.",
        },
      },
    ],
    careTips: [
      {
        title: {
          ru: "Специализированная УФ-лампа и баланс кальция",
          uz: "Maxsus UF-lampa va kalsiy balansi",
          en: "Avian UV-B Lighting & Calcium Synergy",
        },
        description: {
          ru: "Оконное стекло не пропускает UV-B лучи. Для Жако критически важна птичья лампа (CRI >90, 2.4% UVB) на высоте 35–45 см над присадой для синтеза витамина D3.",
          uz: "Deraza oynasi UV-B nurlarini o‘tkazmaydi. Jakoda D3 vitamini va kalsiy almashinuvi uchun maxsus qush UF-lampasi juda muhim.",
          en: "Window glass blocks UV-B rays. Install a flicker-free avian UV-B lamp 35–45 cm above their favorite perch to support Vitamin D3 and calcium synthesis.",
        },
      },
      {
        title: {
          ru: "Влажность воздуха 50–60% и регулярное купание",
          uz: "Havo namligi 50–60% va muntazam cho‘milish",
          en: "50–60% Humidity & Weekly Rainforest Misting",
        },
        description: {
          ru: "У Жако обильная перьевая пудра. Увлажнитель воздуха с мойкой (без ультразвукового белого налета) и еженедельное теплое орошение сохраняют перо бархатным.",
          uz: "Jako patlarida tabiiy kukun ko‘p bo‘ladi. Havo namlagich va haftalik iliq purkash yoki ParroVibe spa-cho‘milishi terini sog‘lom saqlaydi.",
          en: "Greys produce heavy powder down. Pair a HEPA air purifier/humidifier with warm weekly misting or ParroVibe spa sessions.",
        },
      },
      {
        title: {
          ru: "Интеллектуальная нагрузка вместо скуки",
          uz: "Zeriktirmaslik uchun aqliy o‘yinchoqlar",
          en: "Cognitive Enrichment Prevents Feather Picking",
        },
        description: {
          ru: "Меняйте игрушки по ротации раз в неделю: картонные коробки без клея, шишки, березовые спилы и фуражировочные барабаны занимают пытливый ум птицы.",
          uz: "Har hafta o‘yinchoqlarni almashtirib turing: tabiiy yog‘och bo‘laklari, archa qubbalari va mantiqiy oziqlantirgichlar qushni zerikishdan asraydi.",
          en: "Rotate foraging toys weekly—untreated pine cones, hardwood blocks, and puzzle feeders keep a brilliant mind happily engaged.",
        },
      },
    ],
    essentialChecklist: [
      {
        item: {
          ru: "Вольер от 90×70×160 см из стали с нетоксичным покрытием",
          uz: "Kamida 90×70×160 sm o‘lchamli xavfsiz po‘lat volyer",
          en: "Powder-coated zinc-free steel aviary (min 90×70×160 cm)",
        },
        note: {
          ru: "Никаких круглых клеток — птице нужны прямые углы для чувства безопасности",
          uz: "Dumaloq qafaslar mumkin emas — qush o‘zini xavfsiz his qilishi uchun burchak kerak",
          en: "Avoid round cages—parrots rely on corners for psychological security",
        },
        priority: "essential",
      },
      {
        item: {
          ru: "Специализированная птичья УФ-лампа с электронным ЭПРА без мерцания",
          uz: "Miltillamaydigan maxsus qush UF-lampasi",
          en: "Flicker-free avian full-spectrum UV-B lighting fixture",
        },
        note: {
          ru: "Не путать с жесткими лампами для рептилий (они могут обжечь сетчатку глаза птицы)",
          uz: "Sudralib yuruvchilar lampasini ishlatmang — faqat qushlar uchun mo‘ljallangan model",
          en: "Use avian-specific 2.4% UV-B bulbs, never high-intensity reptile lamps",
        },
        priority: "essential",
      },
      {
        item: {
          ru: "Напольный или настольный игровой стенд-дерево",
          uz: "Tabiiy yog‘ochdan yasalgan tashqi o‘yin stendi",
          en: "Natural hardwood out-of-cage playstand",
        },
        note: {
          ru: "Собственная территория попугая в гостиной для прогулок рядом с семьей",
          uz: "Mehmonxonada oila davrasida erkin o‘ynash uchun shaxsiy burchak",
          en: "Creates a dedicated social station in your living room",
        },
        priority: "essential",
      },
      {
        item: {
          ru: "Стартовый запас ParroVibe Daily Balance + Sprout Vitality и сепия/минеральный камень",
          uz: "ParroVibe Daily Balance + Sprout Vitality ozuqalari va mineral tosh",
          en: "ParroVibe Daily Balance + Sprout Vitality starter pack & cuttlebone",
        },
        note: {
          ru: "Привычный для птенца рацион без резкой смены корма в первые недели",
          uz: "Polapon ko‘nikkan ratsionni saqlab qolish adaptatsiyani yengillashtiradi",
          en: "Maintains digestive continuity during the first weeks at home",
        },
        priority: "essential",
      },
      {
        item: {
          ru: "Увлажнитель и очиститель воздуха с HEPA-фильтром (без ионизатора/озона!)",
          uz: "HEPA-filtrli havo tozalagich va namlagich (ozonatorsiz!)",
          en: "HEPA air purifier & evaporative humidifier (ionizer/ozone OFF)",
        },
        note: {
          ru: "Собирает перьевую пудру и поддерживает тропический микроклимат в Ташкенте",
          uz: "Pat kukunini ushlab qoladi va Toshkent iqlimida mo‘tadil namlik yaratadi",
          en: "Captures powder down and counters Tashkent's dry indoor air",
        },
        priority: "recommended",
      },
    ],
    faq: [
      {
        question: {
          ru: "В каком возрасте ручной выкормыш Жако начинает говорить?",
          uz: "Qo‘lda boqilgan Jako necha oyligidan gapira boshlaydi?",
          en: "At what age does a hand-reared African Grey begin speaking?",
        },
        answer: {
          ru: "Первые осознанные слова и точные имитации звуков чаще всего появляются в 6–11 месяцев, а пик расширения словарного запаса начинается после года и продолжается всю жизнь.",
          uz: "Ilk aniq so‘zlar va tovush taqlidlari odatda 6–11 oylikda boshlanadi, 1 yoshdan keyin esa so‘z boyligi jadal kengayib boradi.",
          en: "First clear words and household sound imitations typically emerge between 6 and 11 months, expanding rapidly from 12 months onward throughout life.",
        },
      },
      {
        question: {
          ru: "Шумный ли Жако для городской квартиры?",
          uz: "Jako ko‘p qavatli uyda saqlash uchun shovqinlimi?",
          en: "Is an African Grey too loud for apartment living?",
        },
        answer: {
          ru: "По сравнению с Ара и Какаду, Жако — один из самых комфортных крупных попугаев для квартиры: он предпочитает мелодичный свист, речь и бытовые звуки резким крикам.",
          uz: "Ara va Kakaduga nisbatan Jako kvartira uchun ancha sokin: u qattiq qichqirish o‘rniga yoqimli hushtak va inson nutqini afzal ko‘radi.",
          en: "Compared to Macaws and Cockatoos, African Greys are remarkably apartment-friendly, favoring conversational speech and melodic whistles over piercing calls.",
        },
      },
      {
        question: {
          ru: "Выбирает ли Жако только одного хозяина в семье?",
          uz: "Jako oilada faqat bitta insonni tanlaydimi?",
          en: "Do African Greys bond to only one person in a household?",
        },
        answer: {
          ru: "Если с первых недель дома все члены семьи спокойно угощают птенца с руки, занимаются короткими тренировками и уважают границы птицы, выкормыш дружелюбен со всей семьей.",
          uz: "Agar dastlabki kunlardanoq oilaning barcha a’zolari polaponga qo‘ldan yegulik berib, xotirjam muloqot qilsa, qush barcha bilan do‘stona munosabatda bo‘ladi.",
          en: "When multiple family members participate in gentle hand-feeding treats and daily step-up sessions early on, a hand-reared fledgling remains warm with the whole family.",
        },
      },
    ],
  },
  {
    id: "guide-ara",
    slug: "ara",
    species: "ara",
    themeAccent: "turquoise",
    name: {
      ru: "Ара (Сине-желтый и Зеленокрылый)",
      uz: "Ara (Ko‘k-sariq va Yashil qanotli)",
      en: "Macaw (Blue-and-Gold & Green-Winged)",
    },
    shortName: {
      ru: "Ара",
      uz: "Ara",
      en: "Macaw",
    },
    latinName: "Ara ararauna / Ara chloropterus",
    originRegion: {
      ru: "Тропические дождевые леса бассейна Амазонки и Южной Америки",
      uz: "Janubiy Amerika va Amazonka tropik yomg‘irli o‘rmonlari",
      en: "Amazonian basin & tropical rainforests of South America",
    },
    tagline: {
      ru: "Величественный король тропиков с метровым силуэтом, мощным интеллектом и преданным, игривым сердцем",
      uz: "Ulug‘vor qomat, kuchli aql va sadoqatli, o‘ynoqi yurakka ega tropik o‘rmonlar qiroli",
      en: "The breathtaking monarch of the rainforest—monumental wingspan, theatrical charisma, and fierce devotion",
    },
    characterSummary: {
      ru: "Харизматичный, игривый гигант-экстраверт; требует простора и дерева для клюва",
      uz: "Xarizmatik, o‘ynoqi va ulug‘vor hamroh; keng joy hamda yog‘och o‘yinchoqlar talab etadi",
      en: "Charismatic, theatrical gentle giant; needs generous wingspan room & timber toys",
    },
    editorialIntro: {
      ru: "Крупный Ара — это пернатая личность масштаба всей гостиной. За внушительным клювом, способным расколоть бразильский орех, у ручного выкормыша скрывается удивительно деликатный, преданный и артистичный друг, обожающий совместные игры, трюки и простор.",
      uz: "Yirik Ara — butun xonadonga ko‘rk va hayot bag‘ishlaydigan ulug‘vor qush. Yong‘oqni oson chaqadigan kuchli tumshug‘i ortida qo‘lda boqilgan Araning nihoyatda muloyim, sadoqatli va o‘yinqaroq xarakteri yashiringan.",
      en: "A large Macaw transforms a home with living sculpture and personality. Behind a beak built to crack palm nuts beats an affectionate, playful soul that loves trick training, wing stretches, and close companionship.",
    },
    heroImage: {
      src: "/images/guides/ara-hero.jpg",
      alt: {
        ru: "Южноамериканский Ара с раскрытыми крыльями — гид ParroVibe",
        uz: "Qanot yozgan Janubiy Amerika Arasi — ParroVibe qo‘llanmasi",
        en: "South American Macaw spreading iridescent wings — ParroVibe Guide",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 широкий кадр Ара в цветах коралл / бирюза / изумруд (1920×1080 px)",
    },
    lifespan: {
      ru: "50–75 лет",
      uz: "50–75 yil",
      en: "50–75 years",
    },
    lifespanYearsNumeric: 65,
    wingspan: {
      ru: "105–125 см",
      uz: "105–125 sm",
      en: "105–125 cm",
    },
    weight: {
      ru: "950–1 450 г",
      uz: "950–1 450 g",
      en: "950–1,450 g",
    },
    noiseLevel: 5,
    talkingAbility: 3,
    socialityLevel: 5,
    careDifficulty: 5,
    cageRequirements: {
      minDimensions: {
        ru: "От 120 × 90 × 185 см (или выделенная вольерная комната / просторный уличный-зимний авиарий)",
        uz: "Kamida 120 × 90 × 185 sm (yoki alohida jihozlangan keng volyer xonasi)",
        en: "Minimum 120 × 90 × 185 cm walk-in style aviary so long tail feathers never fray",
      },
      barSpacing: {
        ru: "25–32 мм, усиленный сварной прут толщиной 5 мм с надежными замками-головоломками",
        uz: "25–32 mm, qalinligi 5 mm bo‘lgan mustahkam po‘lat panjara va ishonchli qulflar",
        en: "25–32 mm spacing, heavy-duty 5 mm welded steel bars with Macaw-proof latches",
      },
      materialNotes: {
        ru: "Мощные толстые ветви (диаметр 4–7 см) твердых пород дерева и большой запас сменных деревянных блоков для ежедневного стачивания клюва.",
        uz: "Diametri 4–7 sm bo‘lgan yo‘g‘on tabiiy daraxt shoxlari va tumshuq charxlash uchun ko‘p miqdorda yog‘och o‘yinchoqlar.",
        en: "Thick hardwood branches (4–7 cm diameter) plus an abundant supply of destructible timber blocks.",
      },
      placementTips: {
        ru: "Ара необходимо пространство, чтобы полностью расправить крылья (более 1.1 м), не задевая решетку и стены. Идеален частный дом или просторные апартаменты с хорошей звукоизоляцией.",
        uz: "Ara qanotlarini to‘liq yozganda (1.1 metrdan ortiq) panjara va devorga tegmasligi kerak. Xususiy hovli yoki keng xonadon uchun juda mos.",
        en: "Ensure unobstructed clearance for full 1.2-meter wing flaps. Best suited for private villas or spacious sound-insulated residences.",
      },
    },
    nutrition: [
      {
        category: {
          ru: "Зерновой рацион, орехи и энергетический купаж",
          uz: "Donli ozuqa, tabiiy yong‘oqlar va quvvat aralashmasi",
          en: "Energy-Rich Grains & Raw Botanical Nuts",
        },
        sharePercent: 45,
        details: {
          ru: "Обмен веществ у Ара требует больше полезных растительных масел (грецкий орех, макадамия, кедровый орех, кокос), чем у Жако и Какаду.",
          uz: "Ara moddalar almashinuvi Jako va Kakaduga nisbatan ko‘proq foydali o‘simlik yog‘larini (yong‘oq, makadamiya, bodom) talab qiladi.",
          en: "Macaws metabolize higher healthy plant lipids (macadamia, walnut, Brazil nut, coconut) than African or Australian species.",
        },
        examples: [
          {
            ru: "ParroVibe Daily Balance + ParroVibe Rainforest Nut & Fruit",
            uz: "ParroVibe Daily Balance + ParroVibe Rainforest Nut & Fruit",
            en: "ParroVibe Daily Balance paired with Rainforest Nut & Fruit Reserve",
          },
          {
            ru: "Грецкий орех, макадамия и миндаль в скорлупе для работы клюва",
            uz: "Po‘choqli yong‘oq, makadamiya va bodom",
            en: "Whole shell-on macadamia, walnuts, and raw almonds",
          },
        ],
      },
      {
        category: {
          ru: "Овощи, оранжевые плоды и проростки",
          uz: "Sabzavotlar, sariq-to‘q sariq mevalar va kurtaklar",
          en: "Beta-Carotene Produce & Living Sprouts",
        },
        sharePercent: 35,
        details: {
          ru: "Поддерживают здоровье дыхательной системы и насыщенность алого, золотистого и бирюзового пигмента пера.",
          uz: "Nafas tizimi salomatligi hamda qizil, sariq va firuza patlar yorqinligini ta’minlaydi.",
          en: "Fuels respiratory resilience and vibrant scarlet, saffron, and turquoise plumage.",
        },
        examples: [
          {
            ru: "Мускатная тыква, батат (отварной/запеченный без соли), морковь, перец чили, проростки Sprout Vitality",
            uz: "Qovoq, tuzsiz pishirilgan batat, sabzi, qalampir va Sprout Vitality kurtaklari",
            en: "Butternut squash, steamed sweet potato, chili peppers & Sprout Vitality",
          },
        ],
      },
      {
        category: {
          ru: "Тропические фрукты и ягоды",
          uz: "Tropik mevalar va rezavorlar",
          en: "Tropical Fruits & Antioxidant Berries",
        },
        sharePercent: 20,
        details: {
          ru: "Свежие сезонные фрукты без косточек (убирать остатки из кормушки через 3–4 часа в жаркую погоду Ташкента).",
          uz: "Danaksiz yangi mavsumiy mevalar (issiq havoda 3–4 soatdan keyin qoldiqlarini olib tashlash lozim).",
          en: "Serve fresh morning fruit portions and clear bowls within 3–4 hours during warm Tashkent summers.",
        },
        examples: [
          {
            ru: "Папайя, манго, гранат, банан, инжир, яблоко, голубика",
            uz: "Papayya, mango, anor, banan, anjir, olma",
            en: "Papaya, mango, pomegranate, fig, banana, orchard berries",
          },
        ],
      },
    ],
    safeFoods: [
      {
        ru: "Сырой грецкий орех, макадамия, миндаль в скорлупе, кедровый орех и чипсы кокоса",
        uz: "Xom yong‘oq, makadamiya, po‘choqli bodom, kedr yong‘og‘i va tabiiy kokos",
        en: "Raw walnuts, shell-on macadamia, almonds, pine nuts & unsweetened coconut",
      },
      {
        ru: "Тыква, запеченный без соли батат, морковь, стручки чили и живые проростки",
        uz: "Qovoq, tuzsiz pishirilgan batat, sabzi, qizil chili va undirilgan donlar",
        en: "Butternut squash, steamed sweet potato, carrots, chili pods & living sprouts",
      },
      {
        ru: "Свежая папайя, манго, гранат, инжир, ягоды рябины и ветки яблони с корой",
        uz: "Papayya, mango, anor, anjir, chetan rezavorlari va po‘stloqli olma shoxlari",
        en: "Fresh papaya, mango, pomegranate, figs, rowan berries & barked apple branches",
      },
    ],
    toxicFoods: [
      {
        ru: "Авокадо, шоколад, какао, кофеин, алкоголь и любые продукты с солью/специями",
        uz: "Avokado, shokolad, kakao, qahva, spirtli ichimliklar va tuzli/ziravorli taomlar",
        en: "Avocado, chocolate, cocoa, caffeine, alcohol & any salted human snacks",
      },
      {
        ru: "Арахис сомнительного хранения в скорлупе (риск спор грибка Aspergillus)",
        uz: "Nam joyda saqlangan po‘choqli yeryong‘oq (Aspergillus zamburug‘i xavfi)",
        en: "Poorly stored shell-on peanuts (high Aspergillus fungal spore risk)",
      },
      {
        ru: "Лук, чеснок в больших дозах, косточки плодов и испарения антипригарного тефлона",
        uz: "Xom piyoz, meva danaklari hamda oshxonadagi teflon (PTFE) bug‘lari",
        en: "Raw onion, fruit pits/seeds, and kitchen non-stick PTFE/Teflon fumes",
      },
    ],
    dailyRoutine: [
      {
        timeOfDay: {
          ru: "08:00 — 10:30",
          uz: "08:00 — 10:30",
          en: "08:00 — 10:30",
        },
        title: {
          ru: "Утренняя разминка крыльев, фруктово-пророщенный завтрак",
          uz: "Ertalabki qanot mashqi va meva-kurtakli nonushta",
          en: "Morning Wing Stretch & Fresh Canopy Breakfast",
        },
        description: {
          ru: "Активные взмахи на присаде для вентиляции воздушных мешков, свежий влажный корм и короткая тренировка трюков за орех.",
          uz: "O‘pka havo xaltalarini shamollatish uchun qanot qoqish mashqi, yangi mevalar va mukofotli mashg‘ulot.",
          en: "Vigorous perch flapping to aerate air sacs, fresh produce bowl, and 15-minute positive-reinforcement trick training.",
        },
      },
      {
        timeOfDay: {
          ru: "11:30 — 16:30",
          uz: "11:30 — 16:30",
          en: "11:30 — 16:30",
        },
        title: {
          ru: "Работа с древесиной, купание и дневная сиеста",
          uz: "Yog‘och kemirish, suv purkash va kunduzgi hordiq",
          en: "Hardwood Destruction, Misting & Midday Siesta",
        },
        description: {
          ru: "Разгрызание деревянных гирлянд и орехов в скорлупе, водные процедуры в теплые дни и спокойный дневной отдых.",
          uz: "Yog‘och o‘yinchoqlar va po‘choqli yong‘oqlarni chaqish, iliq kunlarda cho‘milish hamda tushlik dam olish.",
          en: "Chewing thick timber toys, warm misting showers twice weekly, and a quiet afternoon nap.",
        },
      },
      {
        timeOfDay: {
          ru: "17:30 — 20:30",
          uz: "17:30 — 20:30",
          en: "17:30 — 20:30",
        },
        title: {
          ru: "Семейный вечер на стенде, ужин и ночной покой",
          uz: "Oila davrasida kechki muloqot va 11–12 soatlik uyqu",
          en: "Evening Social Bonding, Seed Dinner & Sleep",
        },
        description: {
          ru: "Совместный вечер на крупном стенде из кофейного дерева, ужин зерново-ореховым купажом и отбой в темном помещении.",
          uz: "Yirik yog‘och stendda birgalikda dam olish, kechki don-yong‘oqli ozuqa va tinch uyqu.",
          en: "Relaxed family interaction on a Java-wood stand, evening seed/nut blend, and 11–12 hours of dark rest.",
        },
      },
    ],
    careTips: [
      {
        title: {
          ru: "Воспитание мягкого контроля клюва с детства",
          uz: "Yoshligidan tumshuq kuchini boshqarishga o‘rgatish",
          en: "Consistent Beak-Pressure Etiquette",
        },
        description: {
          ru: "Ара часто используют клюв как «третью лапу» для опоры при шаге на руку. Спокойная уверенность владельца и поощрение за бережное касание формируют идеальные манеры.",
          uz: "Ara qo‘lga chiqishda tumshug‘idan tayanch sifatida foydalanadi. Xotirjam ishonch va muloyim harakatni rag‘batlantirish mukammal tarbiya shakllantiradi.",
          en: "Macaws naturally use their beak as a stabilizing 'third foot'. Calm, confident hand posture and rewarding gentle touch ensure lifelong polite manners.",
        },
      },
      {
        title: {
          ru: "Берегите длинный рулевой хвост",
          uz: "Uzun dum patlarini shikastlanishdan asrang",
          en: "Protect Monumental Tail Plumage",
        },
        description: {
          ru: "Размещайте жердочки на достаточном расстоянии от стенок вольера (45–50 см), чтобы роскошный полуметровый хвост Ара не заламывался о прутья.",
          uz: "Qo‘noqlarni panjaradan 45–50 sm masofada o‘rnating — shunda Araning yarim metrlik go‘zal dumi sinib qolmaydi.",
          en: "Mount perches 45–50 cm clear of cage walls so their half-meter tail streamers stay sleek and unbroken.",
        },
      },
      {
        title: {
          ru: "Ежедневный запас древесины для грызения",
          uz: "Kemirish uchun har kuni yangi tabiiy yog‘och",
          en: "Channel Chewing Instincts Productively",
        },
        description: {
          ru: "Для Ара разгрызание дерева — физиологическая потребность. Постоянный запас безопасных брусков из яблони, ивы или сосны защитит клюв от перерастания, а мебель — от внимания птицы.",
          uz: "Yog‘och kemirish Ara uchun tabiiy ehtiyojdir. Olma yoki tol yog‘ochidan tayyorlangan o‘yinchoqlar tumshuqni sog‘lom, mebellarni esa butun saqlaydi.",
          en: "Destroying wood is biological therapy for a Macaw. Supply untreated fruitwood blocks daily to keep beaks sculpted and household furniture untouched.",
        },
      },
    ],
    essentialChecklist: [
      {
        item: {
          ru: "Усиленный вольер для крупных Ара (прут 5 мм, от 120×90×185 см)",
          uz: "Yirik Aralar uchun mustahkam po‘lat volyer (5 mm sim, 120×90×185 sm+)",
          en: "Heavy-duty 5 mm-gauge Macaw aviary (min 120×90×185 cm)",
        },
        note: {
          ru: "Тонкие клетки для средних попугаев Ара легко разгибает клювом за пару минут",
          uz: "O‘rta to‘tilar uchun mo‘ljallangan yupqa panjaralarni Ara oson egib qo‘yadi",
          en: "Lighter cages meant for medium parrots will bend effortlessly under a Macaw beak",
        },
        priority: "essential",
      },
      {
        item: {
          ru: "Крупный напольный стенд из твердой древесины (кофейное дерево / яблоня)",
          uz: "Qattiq daraxtdan yasalgan yirik pol o‘yin stendi",
          en: "Full-size hardwood Java or orchard-tree floor stand",
        },
        note: {
          ru: "Необходим для ежедневных прогулок и тренировки взмахов крыльев вне вольера",
          uz: "Volyerdan tashqarida kunlik mashq va qanot yozish uchun zarur",
          en: "Essential station for daily wing exercise and social hangout",
        },
        priority: "essential",
      },
      {
        item: {
          ru: "Купажи ParroVibe Daily Balance + Rainforest Nut & Fruit и набор деревянных погрызушек",
          uz: "ParroVibe Daily Balance + Rainforest Nut & Fruit va yog‘och o‘yinchoqlar zaxirasi",
          en: "ParroVibe Daily Balance + Rainforest Nut & Fruit & hardwood chew blocks",
        },
        note: {
          ru: "Полноценная энергия орехов без сахара и ежедневная работа для клюва",
          uz: "Shakarsiz tabiiy quvvat va tumshuq salomatligi uchun",
          en: "Clean lipid nutrition plus daily mandible exercise",
        },
        priority: "essential",
      },
      {
        item: {
          ru: "Просторная жесткая переноска для крупных птиц (для поездок на спа-груминг)",
          uz: "Gruming va ko‘rikka olib borish uchun mustahkam yirik ko‘chma qafas",
          en: "Reinforced travel carrier sized for tail clearance",
        },
        note: {
          ru: "Позволяет безопасно доставлять птицу в студию ParroVibe в автомобиле",
          uz: "Avtomobilda ParroVibe studiyasiga xavfsiz olib kelish imkonini beradi",
          en: "Makes car trips to ParroVibe grooming & boarding stress-free",
        },
        priority: "recommended",
      },
    ],
    faq: [
      {
        question: {
          ru: "Какой Ара спокойнее по характеру: Сине-желтый или Зеленокрылый?",
          uz: "Qaysi Ara vazminroq: Ko‘k-sariqmi yoki Yashil qanotli?",
          en: "How do Blue-and-Gold and Green-Winged Macaws differ in temperament?",
        },
        answer: {
          ru: "Сине-желтый Ара — более заводной, комедийный и активный экстраверт. Зеленокрылый Ара обычно крупнее и славится репутацией «нежного гиганта» с более размеренным, вдумчивым нравом.",
          uz: "Ko‘k-sariq Ara quvnoqroq, serharakat va artistona bo‘ladi. Yashil qanotli Ara esa yirikroq bo‘lib, vazmin va muloyim tabiati bilan mashhur.",
          en: "Blue-and-Golds are exuberant, comedic extroverts; Green-Winged Macaws are slightly larger 'gentle giants' prized for a calmer, unhurried poise.",
        },
      },
      {
        question: {
          ru: "Умеют ли Ара разговаривать?",
          uz: "Ara to‘tilari gapira oladimi?",
          en: "Can Macaws learn to talk?",
        },
        answer: {
          ru: "Да! Хотя их дикция не такая микрофонно-четкая, как у Жако, Ара отлично выучивают 20–50 любимых слов и фраз, эмоционально смеются и часто выкрикивают слова ровно к месту.",
          uz: "Ha! Talaffuzi Jakodek tiniq bo‘lmasa-da, Aralar 20–50 ta sevimli so‘z va iborani o‘rganib, kulgini taqlid qiladi va vaziyatga mos ishlatadi.",
          en: "Yes! While deeper and huskier than an African Grey, Macaws readily learn 20–50 expressive phrases, contagious laughter, and enthusiastic greetings.",
        },
      },
      {
        question: {
          ru: "Опасен ли большой клюв Ара для владельца?",
          uz: "Araning katta tumshug‘i egasi uchun xavfli emasmi?",
          en: "Is a hand-reared Macaw's large beak dangerous to handle?",
        },
        answer: {
          ru: "Ручной выкормыш из питомника растет в любви человека и прекрасно дозирует касание клювом. Главное — читать язык тела птицы (сужение зрачков, поднятие перьев затылка) и не провоцировать страх.",
          uz: "Pitomnikda qo‘lda mehr bilan o‘stirilgan Ara tumshuq kuchini juda yaxshi nazorat qiladi. Muhimi — qush tana tilini tushunish va uni qo‘rqitmaslik.",
          en: "A properly socialized hand-reared Macaw exercises remarkable touch sensitivity. Reading clear body cues (eye pinning, feather posture) keeps interactions joyful and safe.",
        },
      },
    ],
  },
  {
    id: "guide-cockatoo",
    slug: "cockatoo",
    species: "cockatoo",
    themeAccent: "botanical",
    name: {
      ru: "Какаду (Семейство Cacatuidae)",
      uz: "Kakadu (Cacatuidae oilasi)",
      en: "Cockatoos (Family Cacatuidae)",
    },
    shortName: {
      ru: "Какаду",
      uz: "Kakadu",
      en: "Cockatoo",
    },
    latinName: "Cacatuidae",
    originRegion: {
      ru: "Австралия, Тасмания, Новая Гвинея, Индонезия (Молуккские и Зондские о-ва) и Соломоновы острова",
      uz: "Avstraliya, Tasmaniya, Yangi Gvineya, Indoneziya (Molukk va Zond orollari) hamda Solomon orollari",
      en: "Australia, Tasmania, New Guinea, Indonesia (Maluku & Lesser Sundas) & the Solomon Islands",
    },
    tagline: {
      ru: "От стограммовой кореллы-нимфы и розового какаду Гала до белоснежных Cacatua и величественного чёрного пальмового какаду — всё семейство хохлатых попугаев Австралазии",
      uz: "Ixcham korella-nimfa va pushti Galadan tortib oppoq Cacatua hamda ulug‘vor qora palma kakadusigacha — tojli to‘tilarning butun oilasi",
      en: "From 90-gram Cockatiels and rose-breasted Galahs to snow-white Cacatua and drumming Black Palm Cockatoos—the complete Australasian crested parrot family",
    },
    characterSummary: {
      ru: "Подвижный хохол-корона, высокий тактильный и инженерный интеллект; 5 групп от квартирных нимф до экспертных гигантов",
      uz: "Harakatchan toj va yuqori hissiy intellekt; kvartira uchun qulay nimfalardan tortib ekspert gigantlargacha 5 ta guruh",
      en: "Expressive mobile crests & tool-using cognition across 5 distinct groups—from gentle Cockatiels to giant Moluccans",
    },
    editorialIntro: {
      ru: "Семейство Какаду (Cacatuidae) объединяет 21 современный вид, который в орнитологии и практике содержания делится на 5 чётких групп: классических белых хохлатых Cacatua (желтохохлые, Альба, Молукк, Инка), изобретательных корелловых какаду подрода Licmetis (Гоффин, гологлазый, соломонский, носатый), розовых и шлемоносных (Гала и Ганг-ганг), малых какаду-нимф (корелла) и монументальных чёрных какаду (пальмовый и краснохвостый траурный). Общие для всех какаду черты — подвижный хохол-индикатор эмоций, отсутствие зелёного структурного пигмента Дика в оперении и глубокая потребность в осмысленном социальном контакте.",
      uz: "Kakadular oilasi (Cacatuidae) 5 ta mantiqiy guruhga bo‘linadi: oq va tojli Cacatua turlari, topqir Licmetis korellalari (Goffin, ko‘z xalqali, Dyukorps), pushti Gala va dubulg‘ali Gang-gang, kichik kakadu — korella-nimfa hamda ulug‘vor qora palma va motamsaro kakadular. Ularning barchasini kayfiyatni bildiruvchi harakatchan toj va inson bilan yaqin muloqotga ehtiyoj birlashtiradi.",
      en: "Family Cacatuidae spans 5 distinct biological lineages: iconic white & salmon-crested Cacatua, tool-clever Licmetis corellas (Goffin's, Bare-eyed, Ducorps's, Long-billed), rose Galahs & forest Gang-gangs, miniature Cockatiels (Nymphicinae), and monumental Black & Palm Cockatoos—united by mobile emotional crests, lack of structural green feathering, and deep social intelligence.",
    },
    heroImage: {
      src: "/images/guides/cockatoo-hero.jpg",
      alt: {
        ru: "Желтохохлый Какаду с раскрытым хохолком — гид ParroVibe",
        uz: "Tojini yozgan Sariq tojli Kakadu — ParroVibe qo‘llanmasi",
        en: "Sulphur-Crested Cockatoo flaring yellow crest — ParroVibe Guide",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 выразительный портрет белого Какаду с поднятым хохолком на фоне Dark Jungle (1920×1080 px)",
    },
    lifespan: {
      ru: "50–70 лет",
      uz: "50–70 yil",
      en: "50–70 years",
    },
    lifespanYearsNumeric: 60,
    wingspan: {
      ru: "85–100 см",
      uz: "85–100 sm",
      en: "85–100 cm",
    },
    weight: {
      ru: "700–950 г",
      uz: "700–950 g",
      en: "700–950 g",
    },
    noiseLevel: 5,
    talkingAbility: 3,
    socialityLevel: 5,
    careDifficulty: 5,
    cageRequirements: {
      minDimensions: {
        ru: "От 100 × 80 × 175 см с усиленными механическими защелками (Какаду — гении открывания замков!)",
        uz: "Kamida 100 × 80 × 175 sm, murakkab qulfli volyer (Kakadular oddiy qulfni oson ochib yuboradi!)",
        en: "Minimum 100 × 80 × 175 cm with screw-lock latches (Cockatoos are notorious escape engineers!)",
      },
      barSpacing: {
        ru: "22–28 мм, прочный прут 4–5 мм без окрашенных свинцом/цинком деталей",
        uz: "22–28 mm, qalinligi 4–5 mm bo‘lgan zaharsiz qoplamali mustahkam panjara",
        en: "22–28 mm bar spacing, 4–5 mm heavy-gauge stainless or non-toxic powder-coated steel",
      },
      materialNotes: {
        ru: "Свежие ветки с корой, игрушки из мягкой и средней древесины, пеньковые канаты без распущенных петель.",
        uz: "Po‘stloqli shoxlar, yog‘och boshqotirmalar va xavfsiz tabiiy arqonlar.",
        en: "Natural bark branches, shreddable soft-to-medium wood blocks, and tightly wound sisal perches.",
      },
      placementTips: {
        ru: "Желательна отдельная спокойная зона для ночного 12-часового сна: полноценный сон — главный ключ к ровному и тихому поведению Какаду без капризов.",
        uz: "Tungi to‘liq 12 soatlik uyqu uchun alohida tinch va qorong‘i burchak bo‘lgani ma’qul — to‘yib uxlagan Kakadu muloyim va vazmin bo‘ladi.",
        en: "A dedicated quiet sleep zone for a full 12-hour dark night prevents hormonal crankiness and vocal overstimulation.",
      },
    },
    nutrition: [
      {
        category: {
          ru: "Низкожировой зерновой купаж и проростки",
          uz: "Kam yog‘li don aralashmasi va undirilgan urug‘lar",
          en: "Lean Seed Reserve & Living Sprouts",
        },
        sharePercent: 45,
        details: {
          ru: "Какаду склонны к набору лишнего веса (липомам) при избытке семечек и орехов, поэтому основа рациона должна быть легкой и богатой клетчаткой.",
          uz: "Kakadular ortiqcha yog‘li pista va yong‘oqdan tez vazn yig‘ishga moyil, shuningdek asosiy ozuqa yengil va kletchatkaga boy bo‘lishi zarur.",
          en: "Cockatoos are prone to lipid buildup if overfed fatty sunflower seeds; prioritize lean grains and living sprouts.",
        },
        examples: [
          {
            ru: "ParroVibe Sprout Vitality + ParroVibe Daily Balance (строго по дневной мерке)",
            uz: "ParroVibe Sprout Vitality + ParroVibe Daily Balance (kunlik me’yorda)",
            en: "ParroVibe Sprout Vitality & portioned Daily Balance",
          },
        ],
      },
      {
        category: {
          ru: "Овощи, зелень, съедобные цветы и ветки",
          uz: "Sabzavotlar, ko‘katlar va mevali daraxt kurtaklari",
          en: "Crunchy Vegetables, Greens & Buds",
        },
        sharePercent: 45,
        details: {
          ru: "Разнообразие текстур и цветов превращает обед в увлекательную игру.",
          uz: "Turli shakl va rangdagi sabzavotlar ovqatlanishni qiziqarli mashg‘ulotga aylantiradi.",
          en: "Varied textures satisfy foraging curiosity while keeping calories balanced.",
        },
        examples: [
          {
            ru: "Стручковая фасоль, морковь, кабачок, брокколи, тыква, зелень одуванчика, молодые ветки яблони",
            uz: "Yashil loviya, sabzi, qovoqcha, brokkoli, qovoq va yosh olma shoxlari",
            en: "Snap peas, carrot, zucchini, broccoli, squash, applewood twigs with buds",
          },
        ],
      },
      {
        category: {
          ru: "Ягоды, фрукты и редкие ореховые бонусы",
          uz: "Rezavorlar, mevalar va mashg‘ulot uchun ozgina yong‘oq",
          en: "Low-Sugar Berries & Training Treats",
        },
        sharePercent: 10,
        details: {
          ru: "Небольшая доля ягод и кусочки миндаля/кедрового ореха исключительно за выполнение трюков или внутри сложных фуражиловок.",
          uz: "Rezavorlar va kichik bodom bo‘laklari faqat mashg‘ulot mukofoti yoki o‘yinchoq ichiga yashirilgan holda.",
          en: "Small portions of antioxidant berries and slivered almonds reserved strictly for puzzle toys and training.",
        },
        examples: [
          {
            ru: "Гранат, малина, киви, яблоко, 1–2 миндальных или кедровых орешка в день",
            uz: "Anor, malina, kivi, olma, kuniga 1–2 dona bodom yoki kedr yong‘og‘i",
            en: "Pomegranate, raspberries, kiwi, apple, 1–2 almonds or pine nuts daily",
          },
        ],
      },
    ],
    safeFoods: [
      {
        ru: "Пророщенные бобовые и зерно (Sprout Vitality), спельта, овес голозерный и сафлор",
        uz: "Undirilgan don va dukkaklilar (Sprout Vitality), po‘stsiz suli hamda maxsar",
        en: "Sprouted legumes & grains (Sprout Vitality), hulless oats, spelt & safflower",
      },
      {
        ru: "Стручковая фасоль, брокколи, кабачок, морковь, тыква и молодые ветки фруктовых деревьев",
        uz: "Yashil loviya, brokkoli, qovoqcha, sabzi va mevali daraxtlarning yosh shoxlari",
        en: "Snap peas, broccoli, zucchini, carrot, pumpkin & fresh orchard twigs",
      },
      {
        ru: "Низкосахаристые ягоды (гранат, малина, голубика) и 1–2 миндаля внутри фуражиловки",
        uz: "Kam shakarli rezavorlar (anor, malina) va o‘yinchoq ichida 1–2 dona bodom",
        en: "Low-sugar berries (pomegranate, raspberry) & 1–2 almonds hidden in foraging toys",
      },
    ],
    toxicFoods: [
      {
        ru: "Избыток жирной черной семечки и жареных орехов (ведет к ожирению и липомам у Какаду!)",
        uz: "Haddan tashqari ko‘p qora kungaboqar va yog‘li yong‘oqlar (Kakaduda lipoma xavfi!)",
        en: "Excessive black sunflower seeds or fatty nuts (causes obesity & lipomas in Cockatoos)",
      },
      {
        ru: "Авокадо, шоколад, сахарные цукаты, хлебобулочные изделия, соль и кофеин",
        uz: "Avokado, shokolad, shakarli sukatlar, non mahsulotlari, tuz va qahva",
        en: "Avocado, chocolate, sugared dried fruit, bread/pastries, salt & caffeine",
      },
      {
        ru: "Аэрозоли, ароматические свечи, озонаторы и нагретая посуда с тефлоновым покрытием",
        uz: "Aerozollar, xushbo‘y shamlar, ozonatorlar va qizigan teflon idishlar",
        en: "Aerosol sprays, scented candles, ozone ionizers & heated PTFE/Teflon cookware",
      },
    ],
    dailyRoutine: [
      {
        timeOfDay: {
          ru: "08:00 — 09:30",
          uz: "08:00 — 09:30",
          en: "08:00 — 09:30",
        },
        title: {
          ru: "Бодрое утро, проростки и 20 минут активных танцев",
          uz: "Tetik tong, undirilgan don va 20 daqiqalik quvnoq muloqot",
          en: "Morning Greeting, Sprout Bowl & Musical Play",
        },
        description: {
          ru: "Приветствие, свежий завтрак и веселая разминка под музыку. Важно не приучать птицу к многочасовым объятиям прямо с утра, если днем вы уходите на работу.",
          uz: "Salomlashish, yangi nonushta va musiqa ostida mashq. Ishga ketadigan kunlaringizda qushni faqat qo‘lda o‘tirishga o‘rgatib qo‘ymang — me’yorni saqlang.",
          en: "Joyful greeting and active dance session—while keeping morning cuddle time consistent with workdays so expectations stay predictable.",
        },
      },
      {
        timeOfDay: {
          ru: "10:00 — 17:00",
          uz: "10:00 — 17:00",
          en: "10:00 — 17:00",
        },
        title: {
          ru: "Самостоятельная фуражировка и «работа инженера»",
          uz: "Mustaqil o‘yin va yog‘och boshqotirmalar",
          en: "Independent Foraging & Puzzle Engineering",
        },
        description: {
          ru: "Какаду обожают раскручивать деревянные гайки, разбирать плетеные корзинки из лозы и добывать кусочки овощей из подвесных шаров.",
          uz: "Kakadular yog‘och murvatlarni burab ochish, novda savatchalarni bo‘laklash va o‘yinchoq ichidan sabzavot topishni yaxshi ko‘radi.",
          en: "Cockatoos love unscrewing wooden bolts, shredding willow baskets, and working for every dry pellet inside puzzle wheels.",
        },
      },
      {
        timeOfDay: {
          ru: "18:00 — 20:00",
          uz: "18:00 — 20:00",
          en: "18:00 — 20:00",
        },
        title: {
          ru: "Вечерние почесывания хохолка и строгий 12-часовой сон",
          uz: "Kechki erkalash va qat’iy 12 soatlik tungi uyqu",
          en: "Head-Scratch Bonding & Strict 12-Hour Bedtime",
        },
        description: {
          ru: "Нежное тактильное общение (почесывания только головы и шеи, чтобы не провоцировать гормональное поведение!) и отбой ровно в 20:00.",
          uz: "Faqat bosh va bo‘yin qismini silab erkalash (gormonal bezovtalik bo‘lmasligi uchun orqa va qanot ostini silamang) hamda soat 20:00 da uyqu.",
          en: "Affectionate head and crest scratches (petting strictly limited to head/neck to maintain healthy hormonal balance) followed by 20:00 lights-out.",
        },
      },
    ],
    careTips: [
      {
        title: {
          ru: "Гладить только голову, щечки и хохолок",
          uz: "Faqat bosh, yonoq va tojni silab erkalang",
          en: "Pet Head & Crest Only—Never Back or Under Wings",
        },
        description: {
          ru: "Золотое правило владельца Какаду: поглаживания спины и под крыльями птица воспринимает как брачный сигнал, что ведет к фрустрации. Почесывания головы и шеи — язык чистой дружбы.",
          uz: "Kakadu parvarishining oltin qoidasi: yelka va qanot ostini silash qushda gormonal bezovtalik uyg‘otadi. Bosh va bo‘yinni qashlash esa sof do‘stona mehr belgisidir.",
          en: "Golden rule of Cockatoo care: stroking the back or underwings triggers mate-bonding hormones; stick to head, cheek, and crest scratches for lifelong emotional stability.",
        },
      },
      {
        title: {
          ru: "Поощряйте тихие звуки, игнорируйте требовательный крик",
          uz: "Sokin tovushlarni rag‘batlantiring, injiq qichqiriqqa yugurmang",
          en: "Reward Soft Contact Calls, Never Reinforce Screaming",
        },
        description: {
          ru: "Подходите к вольеру и хвалите птицу тогда, когда она тихо воркует, свистит или занята игрушкой. Так Какаду быстро понимает, что вежливость работает лучше громкости.",
          uz: "Qush sokin hushtak chalib yoki o‘yinchoq bilan band bo‘lganda yoniga borib maqtang. Shunda Kakadu e’tiborni qichqiriq bilan emas, yoqimli ovoz bilan olishga o‘rganadi.",
          en: "Enter the room and praise your Cockatoo when they whistle softly or play quietly—teaching quickly that gentle communication earns instant attention.",
        },
      },
      {
        title: {
          ru: "Уход за белоснежным пером и перьевой пудрой",
          uz: "Oppoq patlar va tabiiy kukun parvarishi",
          en: "Managing Snow-White Plumage & Powder Down",
        },
        description: {
          ru: "Бархатная белизна пера Какаду создается микроскопической тальковой пудрой. Регулярные спа-купания в ParroVibe и очиститель воздуха сохраняют перо сияющим, а воздух в доме — свежим.",
          uz: "Kakadu patlarining oppoq jilosi maxsus tabiiy kukun tufayli saqlanadi. ParroVibe studiyasida muntazam spa-cho‘milish va havo tozalagich uyingiz havosini musaffo tutadi.",
          en: "Cockatoos coat their feathers in fine talc-like powder down. Regular ParroVibe rainforest misting baths plus a room HEPA purifier keep feathers dazzling and indoor air clean.",
        },
      },
    ],
    essentialChecklist: [
      {
        item: {
          ru: "Просторный вольер с винтовыми фиксаторами дверок и кормушек (от 100×80×175 см)",
          uz: "Vintli himoya qulflariga ega keng volyer (100×80×175 sm+)",
          en: "Escape-proof steel aviary with threaded feeder locks (min 100×80×175 cm)",
        },
        note: {
          ru: "Обычный карабин Какаду раскручивает за несколько минут — выбирайте карабины с муфтой",
          uz: "Oddiy ilgaklarni Kakadu bir necha daqiqada yechib oladi",
          en: "Use quick-links with threaded sleeves for all toys and doors",
        },
        priority: "essential",
      },
      {
        item: {
          ru: "Набор разбираемых игрушек-фуражиловок и мягкой древесины (бальза, ива, лоза)",
          uz: "Bo‘laklanadigan tabiiy yog‘och va novdali boshqotirma o‘yinchoqlar",
          en: "Rotating stash of shreddable wood, willow & acrylic foraging puzzles",
        },
        note: {
          ru: "Поддерживает здоровую самостоятельную занятость птицы в течение дня",
          uz: "Kun davomida qushni foydali va qiziqarli mashg‘ulot bilan band qiladi",
          en: "Builds healthy self-soothing play skills while family members work",
        },
        priority: "essential",
      },
      {
        item: {
          ru: "Очиститель воздуха с HEPA-фильтром + увлажнитель",
          uz: "HEPA-filtrli havo tozalagich va namlagich",
          en: "True-HEPA air purifier & cool-mist/evaporative humidifier",
        },
        note: {
          ru: "Обязателен при содержании пудровых видов (Какаду и Жако) в жилых комнатах",
          uz: "Kukun ajratuvchi turlar (Kakadu va Jako) uchun xonadonda juda muhim",
          en: "Essential for powder-down species in modern living spaces",
        },
        priority: "essential",
      },
      {
        item: {
          ru: "Плотная дышащая накидка на вольер (или отдельная спальная клетка в тихой комнате)",
          uz: "Tungi uyqu uchun havo o‘tkazuvchi qorong‘i yopinchiq yoki alohida uyqu qafasi",
          en: "Breathable blackout cage cover (or dedicated quiet sleep cage)",
        },
        note: {
          ru: "Гарантирует стабильные 12 часов темноты и тишины независимо от вечернего света в гостиной",
          uz: "Mehmonxonada chiroq yoniq bo‘lsa ham qushning 12 soat tinch uxlashini ta’minlaydi",
          en: "Guarantees 12 uninterrupted hours of dark rest every night",
        },
        priority: "recommended",
      },
    ],
    faq: [
      {
        question: {
          ru: "Правда ли, что Какаду страдают без постоянного присутствия человека 24/7?",
          uz: "Kakadu egasi doim yonida bo‘lmasa qiynalib qolishi rostmi?",
          en: "Do Cockatoos require someone home 24/7 to stay happy?",
        },
        answer: {
          ru: "Нет, если изначально выстроить здоровый режим! Ошибка многих владельцев — носить птенца на руках по 8 часов первые две недели отпуска, а затем резко уйти в офис. Выделяйте 2–3 качественных часа общения утром и вечером, а днем давайте интересные фуражиловки.",
          uz: "To‘g‘ri tartib o‘rnatilsa — yo‘q! Dastlabki kunlardanoq ertalab va kechqurun 2–3 soat sifatli muloqot ajratib, kunduzi boshqotirma o‘yinchoqlar bilan mustaqil qolishga o‘rgatish eng sog‘lom yondashuvdir.",
          en: "Not when raised with healthy structure! Avoid the 'honeymoon trap' of 8-hour lap sessions followed by sudden absence; 2–3 dedicated interactive hours daily paired with rich daytime foraging creates a confident, balanced bird.",
        },
      },
      {
        question: {
          ru: "Что означает, когда Какаду резко поднимает желтый хохолок?",
          uz: "Kakadu sariq tojini ko‘tarishi nimani anglatadi?",
          en: "What does it mean when a Cockatoo flares its yellow crest?",
        },
        answer: {
          ru: "Раскрытый веером хохолок — знак яркой эмоции: восторга, любопытства при виде вас, начала танца или удивления. Слегка приподнятый расслабленный хохолок говорит о спокойном удовольствии.",
          uz: "Yelpug‘ichdek yozilgan toj — kuchli ijobiy hayajon, qiziqish, sizni ko‘rib quvonish yoki raqsga tayyorgarlik belgisi. Ozgina ko‘tarilgan bo‘shashgan toj esa xotirjamlikni bildiradi.",
          en: "A fully flared crest signals peak emotion—excitement upon seeing you, curiosity, or playful dance energy—while a softly relaxed crest with fluffed cheek feathers means pure contentment.",
        },
      },
      {
        question: {
          ru: "Подходит ли Какаду в семью с маленькими детьми и аллергиками?",
          uz: "Yosh bolali yoki allergiyaga moyil oilaga Kakadu to‘g‘ri keladimi?",
          en: "Is a Cockatoo suitable for homes with allergies or very young children?",
        },
        answer: {
          ru: "Перед покупкой Какаду или Жако людям с астмой/аллергией на пыль рекомендуется лично провести 30–40 минут рядом с птицами в нашем питомнике из-за их естественной перьевой пудры (у Ара такой пудры почти нет!). Общение с детьми младше 7 лет должно проходить под контролем взрослых.",
          uz: "Kakadu va Jakoda tabiiy pat kukuni ko‘p bo‘lgani sababli (Arada esa deyarli yo‘q!), allergiyaga moyil insonlarga oldindan pitomnigimizga kelib qushlar bilan 30–40 daqiqa muloqot qilib sinab ko‘rishni tavsiya etamiz.",
          en: "Because Cockatoos (and Greys) produce fine powder down—unlike low-dander Macaws—anyone with respiratory allergies should visit our sanctuary for a 30-minute in-person session first.",
        },
      },
    ],
  },
  {
    id: "guide-caique",
    slug: "caique",
    species: "caique",
    themeAccent: "coral",
    name: {
      ru: "Каик (Белобрюхий и Черноголовый)",
      uz: "Kaik (Oq qorinli va Qora boshli)",
      en: "Caique (Black-headed & White-bellied)",
    },
    shortName: {
      ru: "Каик",
      uz: "Kaik",
      en: "Caique",
    },
    latinName: "Pionites",
    originRegion: {
      ru: "Тропические дождевые леса бассейна Амазонки и Гвианского нагорья",
      uz: "Amazonka havzasi va Gviana yomg‘irli tropik o‘rmonlari",
      en: "Tropical rainforests of the Amazon Basin & Guiana Shield",
    },
    tagline: {
      ru: "Бесстрашные акробаты Амазонии в белоснежных «жилетах» — играют лежа на спине, прыгают как кенгуру и заряжают дом живой радостью",
      uz: "Oppoq «nimchali» Amazoniya akrobatlari — chalqancha yotib o‘ynaydi, prujinadek sakraydi va xonadonga quvonch olib kiradi",
      en: "Fearless Amazonian acrobats in snowy-white waistcoats—wrestling on their backs, hopping like tiny kangaroos, and radiating pure joy",
    },
    characterSummary: {
      ru: "Компактный беспудровый «щенок в перьях»: максимум игр и трюков без стадионного крика крупных видов",
      uz: "Pat kukunisiz ixcham «patli kuchukcha»: yirik turlarning kuchli shovqinisiz tinimsiz o‘yin va tryuklar",
      en: "Compact, powder-free 'puppy in feathers': maximum comedy and tricks without large-parrot decibels",
    },
    editorialIntro: {
      ru: "Попугаи рода Каик (Pionites) занимают особое место среди экзотических птиц: при компактном весе около 160 граммов они обладают харизмой, смелостью и интеллектом большого попугая. Они редко стремятся летать под потолком — вместо этого каики комично маршируют по столу, подпрыгивают вертикально вверх, приветственно тянут лапку, кувыркаются на спине с игрушками и устраивают знаменитый «серфинг» грудкой по мокрым листьям и мягким полотенцам.",
      uz: "Kaiklar (Pionites urug‘i) ekzotik to‘tilar orasida alohida o‘rin tutadi: vazni atigi 160 gramm atrofida bo‘lsa-da, ularda yirik to‘tilarga xos jasorat, aql va xarizma mujassam. Ular shift ostida uchishdan ko‘ra stol ustida kulgili marsh qadamlar bilan yurishni, prujinadek sakrashni, panjasini ko‘tarib salomlashishni, chalqancha yotib o‘yinchoq o‘ynashni hamda nam barglar ustida «serfing» qilishni yaxshi ko‘radi.",
      en: "Parrots of genus Pionites hold a singular reputation in aviculture: packing big-parrot confidence and comedic intelligence into a compact 160-gram frame. Preferring energetic table marches and springy vertical hops over ceiling flights, Caiques wave with a lifted foot, wrestle wooden toys on their backs, and famously 'surf' their snowy chests across misted leaves and soft towels.",
    },
    heroImage: {
      src: "/images/guides/caique-hero.jpg",
      alt: {
        ru: "Пара попугаев Каик — черноголовый и рыжеголовый белобрюхий каик в сумерках тропического леса",
        uz: "Qora boshli va olovrang boshli kaik to‘tilari juftligi tropik shoxda",
        en: "Pair of Black-headed and Apricot-headed White-bellied Caiques perched in dark rainforest foliage",
      },
      aspectRatio: "16:9",
      formatHint:
        "16:9 парный портрет черноголового и рыжеголового каиков на темном фоне джунглей (1920×1080 px)",
    },
    lifespan: {
      ru: "25–35 лет",
      uz: "25–35 yil",
      en: "25–35 years",
    },
    lifespanYearsNumeric: 32,
    wingspan: {
      ru: "38–43 см",
      uz: "38–43 sm",
      en: "38–43 cm",
    },
    weight: {
      ru: "150–175 г",
      uz: "150–175 g",
      en: "150–175 g",
    },
    noiseLevel: 3,
    talkingAbility: 2,
    socialityLevel: 5,
    careDifficulty: 3,
    cageRequirements: {
      minDimensions: {
        ru: "Минимум 80 × 55 × 100 см (каики обожают лазать, висеть вниз головой и исследовать весь объем клетки от пола до потолка)",
        uz: "Kamida 80 × 55 × 100 sm (kaiklar qafasning poldan shiftigacha bo‘lgan butun hajmi bo‘ylab tirmashib o‘ynashni yaxshi ko‘radi)",
        en: "Minimum 80 × 55 × 100 cm (Caiques use every cubic centimeter—climbing, swinging upside down, and wrestling on the floor grate)",
      },
      barSpacing: {
        ru: "15–18 мм, прочный прут 2.5–3 мм с горизонтальными секциями для активного лазания",
        uz: "15–18 mm, tirmashib chiqish uchun gorizontal panjarali 2.5–3 mm mustahkam sim",
        en: "15–18 mm bar spacing, 2.5–3 mm gauge with horizontal bars for athletic climbing",
      },
      materialNotes: {
        ru: "Жердочки из яблони, ивы или тутовника диаметром 1.8–2.8 см, плюс широкая деревянная полочка-платформа и хлопковый/травяной гамак-коврик, на котором каику удобно кувыркаться на спине.",
        uz: "Diametri 1.8–2.8 sm bo‘lgan olma, tol yoki tut shoxlari hamda kaik chalqancha yotib o‘ynashi uchun keng yog‘och supacha.",
        en: "Natural apple, willow, or mulberry perches (1.8–2.8 cm diameter) plus a flat hardwood platform shelf where your Caique can safely roll onto its back with foot-toys.",
      },
      placementTips: {
        ru: "Светлая гостиная у глухой стены без сквозняков от кондиционера; многие каики обожают спать в специальном деревянном домике-укрытии или под дышащей темной накидкой.",
        uz: "Konditsioner shamolidan xoli yorug‘ xona devori yonida; tungi 12 soatlik sokin uyqu uchun havo o‘tkazuvchi yopinchiq tavsiya etiladi.",
        en: "Bright family room against a solid draft-free wall away from direct AC vents, paired with a breathable night cover for 11–12 hours of deep sleep.",
      },
    },
    nutrition: [
      {
        category: {
          ru: "Гранулы, замоченная и пророщенная многозерновая база",
          uz: "Granulalar hamda ivitilgan va undirilgan ko‘p donli asos",
          en: "Formulated pellets & sprouted multi-grain base",
        },
        sharePercent: 50,
        details: {
          ru: "Поддерживает высокий уровень энергии без избытка тяжелых жиров — идеальна чистая беспыльная зерносмесь и проростки ParroVibe.",
          uz: "Ortiqcha yog‘larsiz yuqori quvvat beradi — ParroVibe changsiz don aralashmasi va tirik maysalari ayni muddao.",
          en: "Fuels nonstop acrobatic play without excess fat—anchored by dust-free ParroVibe grain blends and living sprouts.",
        },
        examples: [
          {
            ru: "Проростки маша, нута, пшеницы и зеленой гречки",
            uz: "Mosh, no‘xat, bug‘doy va yashil grechka maysalari",
            en: "Sprouted mung beans, chickpeas, wheat & green buckwheat",
          },
          {
            ru: "Органические гранулы для средних южноамериканских попугаев",
            uz: "Janubiy Amerika o‘rta to‘tilari uchun organik granulalar",
            en: "Organic pellets formulated for medium South American parrots",
          },
        ],
      },
      {
        category: {
          ru: "Хрустящие овощи, листовая зелень и съедобные цветы",
          uz: "Barra sabzavotlar, ko‘katlar va iste’molbop gullar",
          en: "Crisp vegetables, dark greens & edible blossoms",
        },
        sharePercent: 35,
        details: {
          ru: "Богатый источник бета-каротина для яркости абрикосово-желтых перьев и природной клетчатки.",
          uz: "O‘rik va limon rangli patlar yorqinligi uchun beta-karotin hamda tabiiy kletchatka manbai.",
          en: "Rich in beta-carotene and phytonutrients that keep apricot, yellow, and emerald plumage luminous.",
        },
        examples: [
          {
            ru: "Сладкий и острый чили-перец (семена перца каики обожают!), брокколи, морковь, тыква",
            uz: "Shirin va achchiq qalampir, brokkoli, sabzi, qovoq",
            en: "Bell & chili peppers (Caiques love pepper seeds!), broccoli, carrot, pumpkin",
          },
          {
            ru: "Листья ромэна, одуванчика, ботва моркови и цветки гибискуса",
            uz: "Romen salati, qoqio‘t bargi va gibiskus gullari",
            en: "Romaine lettuce, dandelion greens & fresh hibiscus flowers",
          },
        ],
      },
      {
        category: {
          ru: "Ягоды, тропические фрукты и орехи для трюков",
          uz: "Rezavorlar, tropik mevalar va mashg‘ulot uchun yong‘oqlar",
          en: "Berries, tropical fruits & training nut morsels",
        },
        sharePercent: 15,
        details: {
          ru: "В Амазонии каики обожают мякоть и мелкие семена плодов: подавайте порционно как лакомство и награду за команды.",
          uz: "Amazoniyada kaiklar meva mag‘zi va mayda urug‘larni yaxshi ko‘radi — mashg‘ulot mukofoti sifatida me’yorida bering.",
          en: "Mirrors wild canopy fruit-seed browsing—served in small portions and inside foraging puzzles.",
        },
        examples: [
          {
            ru: "Зерна граната, инжир, голубика, папайя, киви, долька яблока",
            uz: "Anor donalari, anjir, golubika, papayya, kivi, olma bo‘lagi",
            en: "Pomegranate arils, fig, blueberries, papaya, kiwi & crisp apple",
          },
          {
            ru: "Кедровый орешек или четвертинка миндаля за выполнение трюка",
            uz: "Tryuk bajargani uchun kedr yong‘og‘i yoki bodom bo‘lagi",
            en: "Single pine nut or almond sliver for trick reinforcement",
          },
        ],
      },
    ],
    safeFoods: [
      {
        ru: "Зерна граната, свежий инжир, голубика, малина, папайя и сладкий/острый перец вместе с семенами",
        uz: "Anor donalari, yangi anjir, golubika, malina, papayya va urug‘li qalampir",
        en: "Pomegranate seeds, fresh fig, berries, papaya, and bell or chili peppers with seeds",
      },
      {
        ru: "Брокколи, запеченная мускатная тыква, батат, морковь, кабачок и початки молодой кукурузы",
        uz: "Brokkoli, pishirilgan qovoq, batat, sabzi, kabachok va yosh makkajo‘xori",
        en: "Broccoli florets, steamed butternut squash, sweet potato, carrot & baby corn cobwheels",
      },
      {
        ru: "Свежие ветки яблони, ивы, смородины и тутовника с корой (обязательны для ежедневного грызения)",
        uz: "Olma, tol, smorodina va tutning po‘stloqli toza novdalari (har kuni kemirish uchun)",
        en: "Fresh bark-on apple, willow, and mulberry twigs for daily beak conditioning",
      },
    ],
    toxicFoods: [
      {
        ru: "Авокадо, шоколад, кофе, алкоголь и любые продукты с ксилитом, солью или жареным маслом",
        uz: "Avokado, shokolad, qahva, spirtli ichimliklar hamda tuzli va qovurilgan ovqatlar",
        en: "Avocado, chocolate, caffeine, alcohol, xylitol, and any salted or fried human snacks",
      },
      {
        ru: "Косточки яблок, груш, вишни и абрикоса (мякоть абрикоса можно, косточку — строго удалить)",
        uz: "Olma, nok, olcha va o‘rik danaklari (meva eti mumkin, danagi zaharli)",
        en: "Apple pips and cherry, peach, or apricot pits (cyanogenic glycosides)",
      },
      {
        ru: "Избыток жирных черных семечек и арахиса в скорлупе (нагрузка на печень компактной птицы)",
        uz: "Ko‘p miqdordagi yog‘li qora pista va po‘choqli yeryong‘oq (jigarga og‘irlik qiladi)",
        en: "Heavy black-sunflower diets or in-shell peanuts (hepatic lipid and Aspergillus risk)",
      },
    ],
    dailyRoutine: [
      {
        timeOfDay: {
          ru: "07:30 – 09:30",
          uz: "07:30 – 09:30",
          en: "07:30 – 09:30",
        },
        title: {
          ru: "Утренний свист, душ-роса и «серфинг»",
          uz: "Tonggi hushtak, iliq suv purkash va «serfing»",
          en: "Morning whistles, warm mist & towel surfing",
        },
        description: {
          ru: "Бодрое приветствие лапкой, завтрак из проростков и овощей, легкое опрыскивание теплой водой и любимое скольжение грудкой по чистому полотенцу или листьям салата.",
          uz: "Panjani ko‘tarib salomlashish, sabzavot va maysalardan nonushta, iliq suv purkash va yumshoq sochiq ustida zavqli sirpanish.",
          en: "Cheerful foot waves, fresh sprout-and-veggie breakfast, a warm mist spritz, and enthusiastic chest-surfing across a clean cotton towel.",
        },
      },
      {
        timeOfDay: {
          ru: "10:00 – 17:30",
          uz: "10:00 – 17:30",
          en: "10:00 – 17:30",
        },
        title: {
          ru: "Акробатика с «ножными» игрушками и фуражировка",
          uz: "Oyoq o‘yinchoqlari bilan akrobatika va ozuqa izlash",
          en: "Foot-toy acrobatics & foraging circuits",
        },
        description: {
          ru: "Днем в вольере каик разбирает бумажные свертки с гранулами, висит на канатах и играет на деревянной полке с легкими кубиками из бальзы и сосновыми шишками.",
          uz: "Kunduzi kaik qog‘oz o‘ramlardagi granulalarni ochadi, arqonlarda osilib o‘ynaydi va yog‘och supachada yengil kubiklar bilan mashg‘ul bo‘ladi.",
          en: "Midday solo play tearing paper foraging packets, swinging from sisal ropes, and juggling lightweight balsa cubes on its platform perch.",
        },
      },
      {
        timeOfDay: {
          ru: "18:00 – 20:30",
          uz: "18:00 – 20:30",
          en: "18:00 – 20:30",
        },
        title: {
          ru: "Вечерние трюки на столе и 12 часов тихого сна",
          uz: "Kechki o‘yinlar, erkalash va 12 soatlik sokin uyqu",
          en: "Tabletop trick session, cuddles & 12h dark rest",
        },
        description: {
          ru: "Марш и прыжки вместе с семьей, 10 минут изучения новых трюков, спокойное почесывание щечек (когда птица уже выплеснула энергию) и отбой в затемненной клетке.",
          uz: "Oila davrasida quvnoq o‘yinlar, yangi tryuklar o‘rganish, charchagach yonoqlarini qashlatib erkalash va qorong‘i qafasda tinch uyqu.",
          en: "Interactive tabletop play and trick training with the family, calm cheek scratches once energy winds down, then lights-out by 20:30.",
        },
      },
    ],
    careTips: [
      {
        title: {
          ru: "Корзинка легких «игрушек для лапок» (Foot Toys)",
          uz: "Panjada ushlab o‘ynaladigan yengil o‘yinchoqlar savatchasi",
          en: "Keep a dedicated basket of lightweight foot-toys",
        },
        description: {
          ru: "Поставьте на полку в клетке неглубокую кормушку-корзинку с деревянными бусинами, пробками из бальзы, кусочками лозы и шишками — каики обожают брать предметы в лапу и играть с ними лежа на спине.",
          uz: "Qafasdagi yog‘och supachaga yengil yog‘och kubiklar, novda bo‘laklari va qubbalar solingan savatcha qo‘ying — kaiklar ularni panjasida ushlab chalqancha o‘ynashni yaxshi ko‘radi.",
          en: "Place a shallow basket of balsa blocks, vine balls, and pine cones next to a flat perch—Caiques love picking items up to wrestle on their backs.",
        },
      },
      {
        title: {
          ru: "Управляйте азартом («перевозбуждением» в игре)",
          uz: "O‘yin paytidagi kuchli hayajonni yumshoq boshqaring",
          en: "Read play-excitement cues and pace roughhousing",
        },
        description: {
          ru: "Как и разыгравшийся щенок, увлеченный каик может прихватить палец клювом сильнее, чем хотел. Если зрачки быстро сужаются, а движения стали резкими — переключите клюв на деревянную игрушку и сделайте 2-минутную паузу.",
          uz: "Xuddi qizishib ketgan kuchukcha kabi, o‘yinga berilgan kaik barmoqni qattiqroq tishlab olishi mumkin. Bunday paytda unga darhol yog‘och o‘yinchoq tutqazib, 2 daqiqa sokin tanaffus bering.",
          en: "Like an exuberant puppy, a wrestling Caique can get over-amped; when eye-pinning intensifies, redirect the beak onto a wooden foot-toy for a calm two-minute breather.",
        },
      },
      {
        title: {
          ru: "Отдельные прогулки от птиц других видов",
          uz: "Boshqa turdagi to‘tilardan alohida sayr qildiring",
          en: "Supervise strictly—never mix unsupervised with other species",
        },
        description: {
          ru: "Каики великолепно живут в паре с другим каиком, но совершенно не осознают свой компактный размер и могут бесстрашно задирать даже крупного Жако или Какаду. Выгуливайте разные виды раздельно.",
          uz: "Kaiklar boshqa kaik bilan ajoyib juft bo‘ladi, ammo o‘z kichik o‘lchamini his qilmay yirik Jako yoki Kakaduga ham dadil tashlanishi mumkin — turli turlarni alohida uchiring.",
          en: "Caiques thrive solo or in Caique pairs, yet carry zero size-awareness around other genera and may boldly challenge a Grey or Cockatoo—always separate out-of-cage time.",
        },
      },
    ],
    essentialChecklist: [
      {
        item: {
          ru: "Просторный прямоугольный вольер с горизонтальными прутьями (шаг 15–18 мм)",
          uz: "Gorizontal panjarali keng to‘rtburchak qafas (sim oralig‘i 15–18 mm)",
          en: "Rectangular climbing cage with horizontal bars (15–18 mm spacing)",
        },
        note: {
          ru: "С надежными замками-карабинами: каики быстро учатся поднимать простые дверцы",
          uz: "Mustahkam qulfli eshiklar bilan — kaiklar oddiy ilgaklarni tez ochishni o‘rganadi",
          en: "Equipped with positive-latch doors—clever Caiques lift simple slide gates easily",
        },
        priority: "essential",
      },
      {
        item: {
          ru: "Широкая деревянная полочка-лежанка внутри вольера",
          uz: "Qafas ichiga o‘rnatiladigan keng tekis yog‘och supacha",
          en: "Flat natural hardwood platform perch inside the cage",
        },
        note: {
          ru: "Любимая площадка каика для борьбы с игрушками лежа на спине и дневного отдыха",
          uz: "Chalqancha yotib o‘yinchoq o‘ynash va dam olish uchun sevimli joy",
          en: "Essential stage for safe back-rolling acrobatics and afternoon naps",
        },
        priority: "essential",
      },
      {
        item: {
          ru: "Набор легких разгрызаемых игрушек для лапок (бальза, лоза, сосновые шишки)",
          uz: "Panjada o‘ynaladigan tabiiy yog‘och kubiklar, novda sharlar va qubbalar to‘plami",
          en: "Assortment of shreddable balsa, vine & pine-cone foot toys",
        },
        note: {
          ru: "Меняйте 2–3 предмета каждые несколько дней для поддержания интереса",
          uz: "Qiziqish so‘nmasligi uchun har 3–4 kunda almashtirib turing",
          en: "Rotate 2–3 pieces every few days to satisfy high foraging drive",
        },
        priority: "essential",
      },
      {
        item: {
          ru: "Мелкодисперсный пульверизатор + отдельное мягкое хлопковое полотенце для «серфинга»",
          uz: "Mayda suv purkagich va cho‘milgandan so‘ng «serfing» uchun yumshoq paxtali sochiq",
          en: "Fine-mist spray bottle + dedicated loop-free cotton surfing towel",
        },
        note: {
          ru: "Выбирайте плотную ткань без длинных вытянутых петель, чтобы коготки не цеплялись",
          uz: "Tirnoqlar ilinib qolmasligi uchun uzun ilmoqsiz zich mato tanlang",
          en: "Use tight-weave or microfiber-free flat cotton so claws glide smoothly without snagging",
        },
        priority: "essential",
      },
      {
        item: {
          ru: "Стартовый запас зерновой базы для замачивания и фруктово-орехового микса ParroVibe",
          uz: "ParroVibe ivitiladigan don asosi va tropik meva-yong‘oqli aralashmasi",
          en: "Starter pack of ParroVibe sprouting grain base & tropical fruit-nut blend",
        },
        note: {
          ru: "Сбалансированная энергия без пыли и жирных черных семечек",
          uz: "Changsiz va ortiqcha yog‘siz muvozanatli ozuqa",
          en: "Clean, dust-free nutrition tailored for active South American parrots",
        },
        priority: "recommended",
      },
    ],
    faq: [
      {
        question: {
          ru: "Сильно ли шумят каики в обычной городской квартире?",
          uz: "Kaiklar shahar kvartirasida qattiq shovqin qiladimi?",
          en: "Are Caiques loud in a standard city apartment?",
        },
        answer: {
          ru: "По громкости каики значительно тише Ара и Какаду. Большую часть дня они издают мелодичные свисты, смешные «мультяшные» звуки, бульканье и имитируют бытовые сигналы. Звонкий контактный клич возможен утром и вечером по 5–10 минут, но в закрытой комнате он не беспокоит соседей за стеной.",
          uz: "Ovoz balandligi bo‘yicha kaiklar Ara va Kakadudan ancha sokinroq. Kun davomida ular asosan yoqimli hushtaklar va kulgili tovushlar chiqaradi; ertalab va kechqurun qisqa chaqiriq ovozi bo‘lishi mumkin, biroq qo‘shnilarga xalaqit bermaydi.",
          en: "Caiques are dramatically quieter than Macaws or Cockatoos. Most of their repertoire consists of cheerful whistles, comical squeaks, and household sound effects, with brief morning/evening contact calls rarely carrying past apartment walls.",
        },
      },
      {
        question: {
          ru: "Умеют ли каики разговаривать человеческими словами?",
          uz: "Kaiklar odamdek so‘zlashni o‘rganadimi?",
          en: "Do Caiques learn to speak human words?",
        },
        answer: {
          ru: "Каиков заводят не ради длинных диалогов (в этом непревзойденны Жако), а ради невероятной цирковой пластики и игр. Каик может выучить 5–15 коротких задорных слов («Привет!», свое имя, смех хозяина), но его главный талант — безупречно насвистывать мелодии и выполнять десятки физических трюков.",
          uz: "Kaiklar uzun suhbatlardan ko‘ra (bu borada Jako yetakchi) o‘zining akrobatik o‘yinlari bilan mashhur. Ular 5–15 ta qisqa so‘z va kulgini yodlab olishi mumkin, asosiy iste’dodi esa kuylarni hushtakda chalish va o‘nlab jismoniy tryuklardir.",
          en: "Rather than long spoken sentences (the domain of African Greys), Caiques shine at physical comedy—mastering 5–15 punchy words and laughs alongside intricate whistled melodies and dozens of acrobatic tricks.",
        },
      },
      {
        question: {
          ru: "В чем разница по характеру между Черноголовым и Рыжеголовым (Белобрюхим) каиком?",
          uz: "Qora boshli va Olovrang boshli (Oq qorinli) kaikning xarakterida farq bormi?",
          en: "Do Black-headed and Apricot-headed White-bellied Caiques differ in personality?",
        },
        answer: {
          ru: "Оба вида на 95% схожи по игривости, размеру, рациону и любви к кувыркам на спине! Рыжеголовые каики часто считаются чуть более нежными в руках, а черноголовые — чуть более комично-дерзкими исследователями и виртуозными свистунами. Более того, выросшие вместе черноголовый и рыжеголовый каики становятся лучшими друзьями.",
          uz: "Har ikkala tur o‘ynoqiligi, o‘lchami va oziqlanishi bo‘yicha 95% o‘xshash! Olovrang boshli kaiklar qo‘lda biroz muloyimroq, qora boshlilari esa hushtak chalishga va kashfiyotlarga biroz usta sanaladi. Birga o‘sgan ikki tur vakili ajoyib qadrdon do‘st bo‘lib yashaydi.",
          en: "Both share 95% of the same playful, back-rolling DNA and identical care! Keepers often describe Apricot-headed Caiques as slightly extra cuddly and Black-headed Caiques as slightly bolder whistle-virtuosos—and raised together, the two form inseparable best-friend pairs.",
        },
      },
      {
        question: {
          ru: "Есть ли у каиков перьевая пудра (аллергенная пыль)?",
          uz: "Kaiklarda allergiya chaqiruvchi pat kukuni bo‘ladimi?",
          en: "Do Caiques produce allergenic feather powder down?",
        },
        answer: {
          ru: "Нет! В отличие от Какаду и Жако, у южноамериканских каиков отсутствуют пудровые пуховые перья — вместо них работает копчиковая железа, а чистоту белой грудки птица поддерживает купанием и «серфингом» по влажным листьям.",
          uz: "Yo‘q! Kakadu va Jakodan farqli o‘laroq, Janubiy Amerika kaiklarida pat kukuni umuman bo‘lmaydi — ular oppoq ko‘krak patlarini cho‘milish va nam barglarga ishqalanish orqali toza saqlaydi.",
          en: "None at all! Unlike Old World Cockatoos and African Greys, South American Caiques produce zero powder down, keeping their plumage sleek through preen-gland oils, mist showers, and leaf-surfing.",
        },
      },
    ],
  },
];

/**
 * Получить подробный гид по виду попугая (`/guide/[species]`).
 */
export function getSpeciesGuideBySlug(
  speciesSlug: string
): SpeciesGuide | undefined {
  return SPECIES_GUIDES.find((guide) => guide.slug === speciesSlug);
}

/**
 * Проверяет, опубликован ли подробный раздел в Энциклопедии для указанного вида.
 */
export function hasSpeciesGuide(speciesSlug: string): boolean {
  return SPECIES_GUIDES.some((guide) => guide.slug === speciesSlug);
}
