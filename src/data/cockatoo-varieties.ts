import type { RatingScale } from "./species-guide";
import type { LocalizedString, MediaAsset } from "./types";

/**
 * Атлас семейства Какаду — Cacatuidae (`/guide/cockatoo` и `/guide/cockatoo/[variety]`).
 *
 * СТРУКТУРА ПО 5 ЛОГИЧЕСКИМ ТАКСОНОМИЧЕСКИМ ГРУППАМ («ПОДКЛАССАМ»):
 * 1. `white_crested` — Белые и хохлатые какаду (подсемейство Cacatuinae, род Cacatua):
 *    - Большой желтохохлый какаду (`greater-sulphur-crested`, Cacatua galerita: подвиды triton, eleonora, galerita, fitzroyi)
 *    - Малый желтохохлый какаду (`lesser-sulphur-crested`, Cacatua sulphurea: подвиды sulphurea, parvula, abbotti + примечание о C. citrinocristata)
 *    - Оранжевохохлый какаду (`citron-crested`, Cacatua citrinocristata — выделен из C. sulphurea в самостоятельный вид)
 *    - Большой белохохлый какаду / Альба (`umbrella`, Cacatua alba — монотипичный вид)
 *    - Молуккский какаду (`moluccan`, Cacatua moluccensis — монотипичный вид)
 *    - Какаду-инка (`major-mitchell`, Cacatua leadbeateri: подвиды leadbeateri, mollis)
 * 2. `corellas_licmetis` — Корелловые и гологлазые какаду (подрод Licmetis):
 *    - Какаду Гоффина (`goffins`, Cacatua goffiniana — монотипичный вид)
 *    - Гологлазый какаду (`little-corella`, Cacatua sanguinea: подвиды sanguinea, gymnopis и др.)
 *    - Соломонский какаду / Дюкорпса (`ducorps`, Cacatua ducorpsii — монотипичный вид)
 *    - Носатый / тонкоклювый какаду (`long-billed-corella`, Cacatua tenuirostris — монотипичный вид)
 * 3. `pink_helmeted` — Розовые и шлемоносные какаду (роды Eolophus и Callocephalon):
 *    - Розовый какаду / Гала (`galah`, Eolophus roseicapilla: подвиды albiceps, roseicapilla, kuhli)
 *    - Шлемоносный какаду / Ганг-ганг (`gang-gang`, Callocephalon fimbriatum — монотипичный вид, половой диморфизм)
 * 4. `nymphicinae` — Малые какаду / Нимфы (подсемейство Nymphicinae):
 *    - Корелла / Нимфа (`cockatiel`, Nymphicus hollandicus — монотипичный вид; вместо подвидов указаны популярные цветовые мутации)
 * 5. `black_cockatoos` — Чёрные и траурные какаду (подсемейство Calyptorhynchinae и род Probosciger):
 *    - Чёрный пальмовый какаду (`palm-cockatoo`, Probosciger aterrimus: подвиды goliath, aterrimus, stenolophus)
 *    - Краснохвостый траурный какаду (`red-tailed-black`, Calyptorhynchus banksii: подвиды banksii, macrorhynchus, samueli)
 */
export type CockatooGroupId =
  | "white_crested"
  | "corellas_licmetis"
  | "pink_helmeted"
  | "nymphicinae"
  | "black_cockatoos";

export interface CockatooGroupMeta {
  id: CockatooGroupId;
  romanIndex: string;
  taxonomyLabel: string;
  title: LocalizedString;
  shortTabLabel: LocalizedString;
  description: LocalizedString;
}

export interface CockatooSubspeciesItem {
  /** Латинское триномиальное название подвида или название цветовой мутации */
  taxonOrMutation: string;
  /** Русское / узбекское / английское название формы */
  commonTitle: LocalizedString;
  /** Ключевые морфологические отличия, ареал и популярность в содержании */
  notes: LocalizedString;
}

export interface CockatooVarietyGuide {
  id: string;
  /** URL-слаг маршрута `/guide/cockatoo/[variety]` */
  slug: string;
  /** Порядковый индекс в атласе семейства (`01`..`15`) */
  indexNumber: string;
  /** Логическая группа (подсемейство / родовая группа) */
  groupId: CockatooGroupId;
  /** Фоновое слово для полноэкранного Header */
  displayWord: string;
  /** 3 природных оттенка оперения для концентрического ореола и шкал */
  chromaticColors: readonly [string, string, string];
  themeAccent: "coral" | "turquoise" | "botanical";
  name: LocalizedString;
  shortName: LocalizedString;
  /** Двухстрочный журнальный заголовок в Header */
  heroHeadline: LocalizedString;
  /** Латинское биномиальное название вида */
  latinName: string;
  /** Обиходные названия, синонимы и поисковые теги (тритон, альба, молукк, гоффин, гала, нимфа, ганг-ганг и др.) */
  synonyms: LocalizedString;
  /** Массив ключевых слов для SEO metadata и тегов */
  searchTags: Record<"ru" | "uz" | "en", string[]>;
  /** Природный ареал обитания */
  originRegion: LocalizedString;
  /** Статус охраны МСОП (IUCN Red List) и приложение CITES */
  conservationStatus: LocalizedString;
  /** Энциклопедическая цитата в Header */
  heroQuote: LocalizedString;
  /** Полноэкранное фото `16:9` (или Dark Jungle плейсхолдер `<MediaFrame />` до загрузки снимка) */
  heroImage: MediaAsset;
  bodyLength: LocalizedString;
  wingspan: LocalizedString;
  weight: LocalizedString;
  lifespan: LocalizedString;
  /** Признак монотипичности: true, если природных географических подвидов нет */
  isMonotypic: boolean;
  /** Режим блока внутривидовых форм: природные подвиды или селекционные цветовые мутации (для кореллы) */
  subspeciesMode: "subspecies" | "monotypic" | "mutations";
  /** Вводная таксономическая ремарка (например, о выделении C. citrinocristata или отличии мутации от подвида) */
  subspeciesOverview: LocalizedString;
  /** Список подвидов или популярных цветовых мутаций */
  subspeciesList: CockatooSubspeciesItem[];
  /** Громкость голоса от 1 до 5 (честная экспертная оценка) */
  noiseLevel: RatingScale;
  /** Сложность содержания и психологическая требовательность от 1 до 5 */
  careDifficulty: RatingScale;
  /** Потребность в социальном и тактильном контакте от 1 до 5 */
  socialityScore: RatingScale;
  /** Способность к речи, свисту и звукоподражанию от 1 до 5 */
  talkingAbility: RatingScale;
  /** Визуальный паспорт вида (3 ключевых морфологических признака) */
  plumageSignature: LocalizedString[];
  /** Экспертный разбор характера, громкости и поведения без мифов */
  temperamentDeepDive: LocalizedString;
  /** Кому подходит (и кому НЕ подходит) данный вид */
  idealOwnerProfile: LocalizedString;
  /** Специфика рациона, профилактики липом/самоощипа, вольера и перьевой пудры */
  dietAndCareSpecifics: LocalizedString;
}

export const COCKATOO_FAMILY_HERO_MEDIA: MediaAsset = {
  src: "/images/guides/cockatoo-hero.jpg",
  alt: {
    ru: "Представитель семейства Какаду (Cacatuidae) с раскрытым хохлом — Энциклопедия ParroVibe",
    uz: "Tojini yozgan Kakadu (Cacatuidae oilasi) — ParroVibe Ensiklopediyasi",
    en: "Crested Cockatoo of family Cacatuidae — ParroVibe Care Encyclopedia",
  },
  aspectRatio: "16:9",
  formatHint:
    "16:9 полноэкранный темный портрет Какаду справа на фоне #06110D (1920×1080 px)",
};

export const COCKATOO_GROUPS: CockatooGroupMeta[] = [
  {
    id: "white_crested",
    romanIndex: "I",
    taxonomyLabel: "Cacatuinae • Cacatua",
    title: {
      ru: "Группа 1. Белые и хохлатые какаду",
      uz: "1-guruh. Oq va tojli kakadular",
      en: "Group 1. White & Crested Cockatoos",
    },
    shortTabLabel: {
      ru: "I. Белые Cacatua (6)",
      uz: "I. Oq Cacatua (6)",
      en: "I. White Cacatua (6)",
    },
    description: {
      ru: "Подсемейство Cacatuinae, номинативный подрод Cacatua: классические белоснежные и нежно-лососевые какаду Австралии, Новой Гвинеи и Индонезии с эффектными подвижными хохлами, мощным клювом и высокой потребностью в общении.",
      uz: "Cacatuinae kenja oilasi, Cacatua urug‘i: Avstraliya, Yangi Gvineya va Indoneziyaning harakatchan tojli, kuchli tumshuqli va inson mehriga juda talabchan klassik oq va pushti-losos kakadulari.",
      en: "Subfamily Cacatuinae, nominate genus Cacatua: iconic white and salmon-tinted cockatoos of Australasia and Indonesia bearing dramatic erectile crests, powerful bills, and intense social needs.",
    },
  },
  {
    id: "corellas_licmetis",
    romanIndex: "II",
    taxonomyLabel: "Cacatuinae • Licmetis",
    title: {
      ru: "Группа 2. Корелловые и гологлазые какаду",
      uz: "2-guruh. Korellasimon va ko‘z xalqali kakadular",
      en: "Group 2. Corellas & Bare-eyed Cockatoos",
    },
    shortTabLabel: {
      ru: "II. Подрод Licmetis (4)",
      uz: "II. Licmetis (4)",
      en: "II. Corellas / Licmetis (4)",
    },
    description: {
      ru: "Подрод Licmetis внутри рода Cacatua: более компактные, подвижные и интеллектуально изобретательные какаду со светлым клювом, укороченным хохлом и выразительным неоперённым окологлазным кольцом.",
      uz: "Cacatua urug‘ining Licmetis kenja urug‘i: och rangli tumshug‘i, ixcham toji, ko‘z atrofidagi patsiz xalqasi va favqulodda topqir intellekti bilan ajralib turuvchi harakatchan kakadular.",
      en: "Subgenus Licmetis within Cacatua: agile, tool-clever, pale-billed cockatoos and corellas featuring shorter recumbent crests and expressive bare periorbital skin rings.",
    },
  },
  {
    id: "pink_helmeted",
    romanIndex: "III",
    taxonomyLabel: "Eolophus • Callocephalon",
    title: {
      ru: "Группа 3. Розовые и шлемоносные какаду",
      uz: "3-guruh. Pushti va dubulg‘ali kakadular",
      en: "Group 3. Pink & Helmeted Cockatoos",
    },
    shortTabLabel: {
      ru: "III. Гала и Ганг-ганг (2)",
      uz: "III. Gala va Gang-gang (2)",
      en: "III. Pink & Gang-gang (2)",
    },
    description: {
      ru: "Самостоятельные австралийские роды Eolophus и Callocephalon: контрастные розово-пепельные какаду Гала открытых равнин и редкие лесные шлемоносные какаду Ганг-ганг с ярким половым диморфизмом.",
      uz: "Avstraliyaning mustaqil Eolophus va Callocephalon urug‘lari: pushti-kulrang Gala kakadusi hamda jinsiy dimorfizmi yaqqol namoyon bo‘luvchi noyob o‘rmon Gang-gang kakadusi.",
      en: "Distinct Australian genera Eolophus and Callocephalon: rose-and-grey open-country Galahs alongside cool-temperate forest Gang-gangs with striking sexual dimorphism.",
    },
  },
  {
    id: "nymphicinae",
    romanIndex: "IV",
    taxonomyLabel: "Nymphicinae • Nymphicus",
    title: {
      ru: "Группа 4. Малые какаду / Нимфы",
      uz: "4-guruh. Kichik kakadular / Nimfalar",
      en: "Group 4. Small Cockatoos / Nymphicinae",
    },
    shortTabLabel: {
      ru: "IV. Корелла / Нимфа (1)",
      uz: "IV. Korella / Nimfa (1)",
      en: "IV. Cockatiel (1)",
    },
    description: {
      ru: "Подсемейство Nymphicinae: единственным представителем является корелла (нимфа) — самый миниатюрный, мелодичный и доступный для городских квартир биологический представитель семейства какаду.",
      uz: "Nymphicinae kenja oilasi: yagona vakili korella (nimfa) bo‘lib, biologik jihatdan kakadular oilasining eng mitti, xushovoz va xonadon uchun eng qulay turidir.",
      en: "Subfamily Nymphicinae: represented solely by the Cockatiel—biologically the smallest, gentlest, and most apartment-friendly member of the cockatoo family.",
    },
  },
  {
    id: "black_cockatoos",
    romanIndex: "V",
    taxonomyLabel: "Calyptorhynchinae • Probosciger",
    title: {
      ru: "Группа 5. Чёрные и траурные какаду",
      uz: "5-guruh. Qora va motamsaro kakadular",
      en: "Group 5. Black & Palm Cockatoos",
    },
    shortTabLabel: {
      ru: "V. Чёрные какаду (2)",
      uz: "V. Qora kakadular (2)",
      en: "V. Black & Palm (2)",
    },
    description: {
      ru: "Подсемейство Calyptorhynchinae и триба Microglossini (род Probosciger): монументальные тёмноокрашенные какаду Австралии и Новой Гвинеи с уникальной экологией, минимальной перьевой пудрой и высшей категорией сложности содержания.",
      uz: "Calyptorhynchinae kenja oilasi va Probosciger urug‘i: Avstraliya hamda Yangi Gvineyaning ulug‘vor qora kakadulari — o‘ziga xos biologiyaga ega va parvarishi eng murakkab elita turlar.",
      en: "Subfamily Calyptorhynchinae and genus Probosciger: monumental dark-plumaged Australasian cockatoos distinguished by specialized seed-cracking bills, low powder down, and expert-only husbandry.",
    },
  },
];

export const COCKATOO_VARIETIES: CockatooVarietyGuide[] = [
  // ==========================================================================
  // ГРУППА 1. БЕЛЫЕ И ХОХЛАТЫЕ КАКАДУ (Cacatuinae, род Cacatua)
  // ==========================================================================
  {
    id: "cockatoo-greater-sulphur-crested",
    slug: "greater-sulphur-crested",
    indexNumber: "01",
    groupId: "white_crested",
    displayWord: "GALERITA",
    chromaticColors: ["#FACC15", "#F4F7F5", "#38BDF8"],
    themeAccent: "botanical",
    name: {
      ru: "Большой желтохохлый какаду",
      uz: "Katta sariq tojli kakadu",
      en: "Greater Sulphur-crested Cockatoo",
    },
    shortName: {
      ru: "Большой желтохохлый",
      uz: "Katta sariq tojli",
      en: "Greater Sulphur-crested",
    },
    heroHeadline: {
      ru: "ЗОЛОТАЯ КОРОНА\nАВСТРАЛИИ И ПАПУА",
      uz: "AVSTRALIYA VA PAPUA\nOLTIN TOJLI TIMSOLI",
      en: "SULPHUR CROWN OF\nAUSTRALIA & NEW GUINEA",
    },
    latinName: "Cacatua galerita",
    synonyms: {
      ru: "Какаду-тритон, какаду Элеоноры, средний желтохохлый какаду, какаду Фицроя, какаду Мэтьюса, галерита",
      uz: "Triton kakadusi, Eleonora kakadusi, Fitsroy kakadusi, katta sariq tojli kakadu, galerita",
      en: "Triton cockatoo, Eleonora cockatoo, Fitzroy cockatoo, Mathews' cockatoo, sulphur-crested cockatoo",
    },
    searchTags: {
      ru: ["большой желтохохлый какаду", "тритон", "элеонора", "фицроя", "мэтьюса", "cacatua galerita", "triton", "eleonora"],
      uz: ["katta sariq tojli kakadu", "triton", "eleonora", "fitsroy", "cacatua galerita"],
      en: ["greater sulphur-crested cockatoo", "triton", "eleonora", "fitzroyi", "cacatua galerita"],
    },
    originRegion: {
      ru: "Восточная, северная и юго-восточная Австралия, Тасмания, Новая Гвинея, острова Ару и прибрежные архипелаги Индонезии",
      uz: "Sharqiy va shimoliy Avstraliya, Tasmaniya, Yangi Gvineya hamda Indoneziyaning Aru orollari",
      en: "Eastern & northern Australia, Tasmania, New Guinea, Aru Islands & adjacent Indonesian archipelagos",
    },
    conservationStatus: {
      ru: "МСОП (IUCN): LC (Вызывает наименьшие опасения) • CITES: Приложение II",
      uz: "IUCN: LC (Kam xavf ostida) • CITES: II ilova",
      en: "IUCN: LC (Least Concern) • CITES: Appendix II",
    },
    heroQuote: {
      ru: "Эталонный белый какаду с серно-жёлтым саблевидным хохлом и феноменальным чувством музыкального ритма — в домашнем содержании чаще всего представлен подвидами тритон и Элеоноры.",
      uz: "Oltingugurt-sariq egik tojli va musiqa ritmini his etuvchi mashhur oq kakadu — uy sharoitida eng ko‘p Triton va Eleonora kenja turlari uchraydi.",
      en: "The archetypal white cockatoo crowned with an upward-curving sulphur crest—most widely kept in aviculture through its expressive Triton and compact Eleonora subspecies.",
    },
    heroImage: {
      src: "/images/guides/cockatoo/greater-sulphur-crested-hero.jpg",
      alt: {
        ru: "Большой желтохохлый какаду (Cacatua galerita) с раскрытым желтым хохлом на ветке",
        uz: "Katta sariq tojli kakadu (Cacatua galerita) sariq tojini yozgan holda",
        en: "Greater Sulphur-crested Cockatoo (Cacatua galerita) flaring its yellow crest",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Большого желтохохлого какаду справа на темном фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "44–52 см (по подвидам)",
      uz: "44–52 sm (kenja turiga ko‘ra)",
      en: "44–52 cm (subspecies dependent)",
    },
    wingspan: {
      ru: "90–105 см",
      uz: "90–105 sm",
      en: "90–105 cm",
    },
    weight: {
      ru: "500–970 г",
      uz: "500–970 g",
      en: "500–970 g",
    },
    lifespan: {
      ru: "55–75+ лет",
      uz: "55–75+ yil",
      en: "55–75+ years",
    },
    isMonotypic: false,
    subspeciesMode: "subspecies",
    subspeciesOverview: {
      ru: "Полиморфный вид с 4 общепризнанными географическими подвидами, заметно различающимися массой тела, формой перьев хохла и оттенком окологлазного кольца:",
      uz: "Tana vazni, toj patlarining shakli va ko‘z atrofidagi xalqa rangi bilan farqlanuvchi 4 ta tabiiy kenja turga bo‘linadi:",
      en: "A polytypic species comprising 4 recognized geographic subspecies distinguished by body mass, crest feather width, bill bulk, and periorbital skin tint:",
    },
    subspeciesList: [
      {
        taxonOrMutation: "Cacatua galerita triton",
        commonTitle: {
          ru: "Какаду-тритон (Новогвинейский)",
          uz: "Triton kakadusi (Yangi Gvineya)",
          en: "Triton Cockatoo (New Guinea)",
        },
        notes: {
          ru: "Самый популярный подвид в мировых питомниках (45–47 см, 550–750 г). Отличается ярким небесно-голубым окологлазным кольцом и широкими, плавно закруглёнными на концах перьями жёлтого хохла.",
          uz: "Pitomniklarda eng ko‘p boqiladigan kenja tur (45–47 sm, 550–750 g). Ko‘z atrofidagi moviy-havorang xalqasi hamda uchi keng va yumaloq sariq toj patlari bilan ajralib turadi.",
          en: "Most prevalent subspecies in aviculture (45–47 cm, 550–750 g), identified by a vivid powder-blue eye-ring and broad, rounded crest feathers.",
        },
      },
      {
        taxonOrMutation: "Cacatua galerita eleonora",
        commonTitle: {
          ru: "Какаду Элеоноры (Средний желтохохлый)",
          uz: "Eleonora kakadusi (Aru orollari)",
          en: "Eleonora Cockatoo (Aru Islands)",
        },
        notes: {
          ru: "Обитает на островах Ару. Самый компактный подвид вида (43–45 см, 500–650 г) с аккуратным некрупным клювом и бледно-голубоватым кольцом вокруг глаз; высоко ценится в семьях за более управляемый нрав.",
          uz: "Aru orollari endemigi. Eng ixcham kenja tur (43–45 sm, 500–650 g), kichikroq tumshug‘i va vazminroq tabiati tufayli uy sharoitida juda mashhur.",
          en: "Native to the Aru Islands; smallest subspecies (43–45 cm, 500–650 g) with a neat smaller bill and calmer demeanor prized by home keepers.",
        },
      },
      {
        taxonOrMutation: "Cacatua galerita galerita",
        commonTitle: {
          ru: "Австралийский номинативный",
          uz: "Avstraliya nominativ kenja turi",
          en: "Australian Nominate Sulphur-crested",
        },
        notes: {
          ru: "Самый крупный и тяжёлый подвид (48–52 см, 800–970 г) с востока Австралии и Тасмании. Окологлазное кольцо чисто-белое, перья хохла узкие и остро загнуты вверх; за пределами Австралии редок из-за строгого запрета на экспорт.",
          uz: "Eng yirik kenja tur (48–52 sm, 800–970 g). Ko‘z xalqasi oq, toj patlari ingichka; Avstraliya eksport taqiqi sababli boshqa qit’alarda kam uchraydi.",
          en: "Largest subspecies (48–52 cm, 800–970 g) with narrow pointed crest plumes and a white eye-ring; rare outside Australia due to strict export bans.",
        },
      },
      {
        taxonOrMutation: "Cacatua galerita fitzroyi",
        commonTitle: {
          ru: "Какаду Фицроя / Мэтьюса",
          uz: "Fitsroy / Metyus kakadusi",
          en: "Fitzroy / Mathews' Cockatoo",
        },
        notes: {
          ru: "Североавстралийский подвид. По размеру близок к номинативному, но имеет более широкий массивный клюв, светло-голубоватое окологлазное кольцо и почти лишён жёлтого налёта на кроющих ушей.",
          uz: "Shimoliy Avstraliya shakli: kengroq va yirik tumshug‘i, och havorang ko‘z xalqasi hamda quloq qoplamasida sariq tus deyarli yo‘qligi bilan farqlanadi.",
          en: "Northern Australian race featuring a noticeably broader bill, pale bluish periorbital skin, and minimal yellow wash on the ear coverts.",
        },
      },
    ],
    noiseLevel: 5,
    careDifficulty: 5,
    socialityScore: 5,
    talkingAbility: 3,
    plumageSignature: [
      {
        ru: "Белоснежное контурное оперение с лимонно-жёлтым подбоем нижней стороны маховых и рулевых перьев, вспыхивающим при раскрытии крыльев",
        uz: "Oppoq tana patlari, qanot va dum ostida esa parvoz paytida ko‘rinadigan limon-sariq tus",
        en: "Snow-white body plumage concealing a bright lemon-yellow wash beneath the flight and tail feathers",
      },
      {
        ru: "Высокий серно-жёлтый хохол (до 14 см), изогнутый вперёд на вершине — чуткий барометр возбуждения, любопытства и готовности к танцу",
        uz: "Uchi oldinga qayrilgan 14 sm gacha yetuvchi yorqin sariq toj — qush kayfiyatining aniq ko‘rsatkichi",
        en: "Forward-curving 14 cm sulphur-yellow crest acting as an instant visual barometer of arousal and curiosity",
      },
      {
        ru: "Выраженный половой диморфизм радужки у взрослых птиц (старше 3–4 лет): у самцов глаза почти чёрно-карие, у самок — красновато-бордовые",
        uz: "Voyaga yetgan qushlarda jinsiy belgi: narlarning ko‘zi to‘q qora-jigarrang, modalarniki esa qizg‘ish-bordo rangda bo‘ladi",
        en: "Adult iris dimorphism after age 3–4: dark brown-black in males versus warm reddish-maroon in mature females",
      },
    ],
    temperamentDeepDive: {
      ru: "Большой желтохохлый какаду стал мировой сенсацией нейробиологии (исследования какаду Снежка / Snowball), доказав редчайшую в животном мире способность синхронизировать движения с меняющимся музыкальным битом. Это харизматичный, артистичный и предельно привязчивый компаньон, но будущему владельцу необходима полная честность: утренние и вечерние контактные крики достигают 115–120 дБ (уровень рок-концерта), клюв легко перекусывает сухую сосновую рейку и раскручивает простые замки, а дефицит режима и избыток навязчивых объятий провоцируют требовательный крик и самоощип.",
      uz: "Katta sariq tojli kakadu musiqa ritmini haqiqiy his qilib raqsga tusha oladigan noyob intellekt sohibidir. Biroq bo‘lajak egasi reallikni bilishi shart: uning ovozi 115–120 dB gacha yetadi, kuchli tumshug‘i oddiy qulflarni oson yechadi va kun tartibi buzilsa yoki yolg‘iz qolishga o‘rgatilmasa, injiqlik hamda pat yulishga moyil bo‘lib qoladi.",
      en: "Famed in neuroscience (the dancing cockatoo Snowball) for true beat entrainment, this charismatic showman bonds deeply—yet demands total realism: contact calls reach 115–120 dB, the powerful mandible dismantles simple latches and woodwork, and unstructured coddling without solo-play boundaries risks separation screaming or feather-destructive behavior.",
    },
    idealOwnerProfile: {
      ru: "Опытные владельцы в просторном доме или квартире с хорошей звукоизоляцией, без респираторной аллергии на перьевую пудру, готовые обеспечить строгий 12-часовой сон и ежедневную инженерную фуражировку.",
      uz: "Yaxshi shovqin izolyatsiyasiga ega keng uy egalari, pat kukuniga allergiyasi yo‘q va har kuni boshqotirma o‘yinlar hamda aniq rejim yarata oladigan tajribali insonlar uchun.",
      en: "Experienced guardians in spacious, well-insulated homes without feather-dust allergies who commit to strict 12-hour sleep schedules and daily wood/foraging enrichment.",
    },
    dietAndCareSpecifics: {
      ru: "Склонны к образованию жировых липом при кормлении подсолнечником и арахисом. Рацион должен строиться на низкожировых гранулах, пророщенной зерносмеси (40–45%), свежих овощах, зелени и ветках с корой (45%), с минимальной долей орехов строго внутри фуражиловок. Обязателен очиститель воздуха с HEPA-фильтром и регулярные тёплые купания.",
      uz: "Yog‘li kungaboqar pistasidan lipoma yig‘ishga moyil. Ratsion asosini kam yog‘li granulalar, undirilgan donlar, barra sabzavotlar va mevali daraxt shoxlari tashkil etishi, xonada esa HEPA-filtrli havo tozalagich bo‘lishi zarur.",
      en: "Prone to fatty lipomas on sunflower-heavy seed mixes: feed lean formulated pellets, sprouted multi-grains, 45% dark vegetables and bark-on branches, reserving nuts strictly for puzzle toys alongside a room HEPA purifier.",
    },
  },
  {
    id: "cockatoo-lesser-sulphur-crested",
    slug: "lesser-sulphur-crested",
    indexNumber: "02",
    groupId: "white_crested",
    displayWord: "SULPHUREA",
    chromaticColors: ["#FDE047", "#F4F7F5", "#9AB0A4"],
    themeAccent: "botanical",
    name: {
      ru: "Малый желтохохлый какаду",
      uz: "Kichik sariq tojli kakadu",
      en: "Lesser Sulphur-crested Cockatoo",
    },
    shortName: {
      ru: "Малый желтохохлый",
      uz: "Kichik sariq tojli",
      en: "Lesser Sulphur-crested",
    },
    heroHeadline: {
      ru: "МИНИАТЮРНЫЙ СИЛУЭТ\nАРХИПЕЛАГА СУЛАВЕСИ",
      uz: "SULAVESI OROLLARINING\nIXCHAM OQ DURDONASI",
      en: "YELLOW-CHEEKED JEWEL\nOF SULAWESI",
    },
    latinName: "Cacatua sulphurea",
    synonyms: {
      ru: "Желтощёкий какаду, сулавесийский какаду, тиморский какаду, какаду Абботта, сульфурея",
      uz: "Sariq yonoqli kakadu, Sulavesi kakadusi, Timor kakadusi, Abbott kakadusi",
      en: "Yellow-crested cockatoo, Sulawesi cockatoo, Timor cockatoo, Abbott's cockatoo",
    },
    searchTags: {
      ru: ["малый желтохохлый какаду", "желтощекий какаду", "тиморский какаду", "какаду абботта", "cacatua sulphurea", "parvula", "abbotti"],
      uz: ["kichik sariq tojli kakadu", "timor kakadusi", "abbott kakadusi", "cacatua sulphurea"],
      en: ["lesser sulphur-crested cockatoo", "yellow-crested cockatoo", "cacatua sulphurea", "parvula", "abbotti"],
    },
    originRegion: {
      ru: "Индонезия: остров Сулавеси, Малые Зондские острова (Тимор, Флорес, Сумбава) и остров Масалембу",
      uz: "Indoneziya: Sulavesi oroli, Kichik Zond orollari (Timor, Flores) va Masalembu oroli",
      en: "Indonesia: Sulawesi, Lesser Sunda Islands (Timor, Flores, Sumbawa) & Masalembu Island",
    },
    conservationStatus: {
      ru: "МСОП (IUCN): CR (На грани полного исчезновения) • CITES: Приложение I (строго разведение в питомниках)",
      uz: "IUCN: CR (Butunlay yo‘qolish xavfi ostida) • CITES: I ilova",
      en: "IUCN: CR (Critically Endangered) • CITES: Appendix I (captive-bred CITES docs mandatory)",
    },
    heroQuote: {
      ru: "Изящный двойник большого желтохохлого какаду весом всего около 330 граммов, легко узнаваемый по тёплым лимонно-жёлтым «румянцам» на щеках и чрезвычайно редкому природоохранному статусу.",
      uz: "Atigi 330 gramm vaznga ega nafis oq kakadu — yonoqlaridagi limon-sariq belgisi va tabiatda o‘ta noyob maqomi bilan ajralib turadi.",
      en: "A 330-gram miniature counterpart to the Greater Sulphur-crested, distinguished by soft lemon-yellow ear-covert patches and Critically Endangered conservation status.",
    },
    heroImage: {
      src: "/images/guides/cockatoo/lesser-sulphur-crested-hero.jpg",
      alt: {
        ru: "Малый желтохохлый какаду (Cacatua sulphurea) с желтыми пятнами на щеках",
        uz: "Kichik sariq tojli kakadu (Cacatua sulphurea) sariq yonoqlari va toji bilan",
        en: "Lesser Sulphur-crested Cockatoo (Cacatua sulphurea) showing yellow cheek patches",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Малого желтохохлого какаду справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "32–35 см (до 40 см у C. s. abbotti)",
      uz: "32–35 sm (abbotti shaklida 40 sm)",
      en: "32–35 cm (up to 40 cm in C. s. abbotti)",
    },
    wingspan: {
      ru: "65–75 см",
      uz: "65–75 sm",
      en: "65–75 cm",
    },
    weight: {
      ru: "300–390 г",
      uz: "300–390 g",
      en: "300–390 g",
    },
    lifespan: {
      ru: "40–55 лет",
      uz: "40–55 yil",
      en: "40–55 years",
    },
    isMonotypic: false,
    subspeciesMode: "subspecies",
    subspeciesOverview: {
      ru: "В современной систематике включает 3 подвида (популяции с западных Малых Зондских о-вов иногда выделяют в C. s. occidentalis). ВАЖНО: Оранжевохохлый какаду (Cacatua citrinocristata) с острова Сумба, ранее считавшийся подвидом C. sulphurea, выделен в самостоятельный вид и представлен в отдельной карточке.",
      uz: "Zamonaviy tasnifda 3 ta asosiy kenja turni o‘z ichiga oladi. Eslatma: ilgari C. sulphurea kenja turi hisoblangan Sumba orolidagi To‘q sariq tojli kakadu (Cacatua citrinocristata) bugungi kunda alohida mustaqil tur sifatida ajratilgan.",
      en: "Comprises 3 core subspecies in modern taxonomy. Taxonomic note: the Citron-crested Cockatoo (Cacatua citrinocristata) of Sumba—formerly treated as a subspecies of C. sulphurea—is now recognized as a separate species (featured in its own monograph).",
    },
    subspeciesList: [
      {
        taxonOrMutation: "Cacatua sulphurea sulphurea",
        commonTitle: {
          ru: "Номинативный сулавесийский",
          uz: "Sulavesi nominativ kenja turi",
          en: "Nominate Sulawesi Yellow-crested",
        },
        notes: {
          ru: "Классический малый желтохохлый какаду с острова Сулавеси (33–35 см): насыщенно-жёлтый изогнутый хохол и отчётливые лимонно-жёлтые пятна на кроющих перьях ушей.",
          uz: "Sulavesi orolidagi klassik shakl (33–35 sm): to‘q sariq toj va yonoqlarida yaqqol ko‘rinuvchi limon-sariq dog‘lari bor.",
          en: "Classic Sulawesi form (33–35 cm) bearing a bright sulphur crest and well-defined yellow ear-covert patches.",
        },
      },
      {
        taxonOrMutation: "Cacatua sulphurea parvula",
        commonTitle: {
          ru: "Тиморский малый желтохохлый",
          uz: "Timor kichik sariq tojli kakadusi",
          en: "Timor Cockatoo",
        },
        notes: {
          ru: "Обитает на Тиморе; самый миниатюрный подвид (31–33 см) с более коротким клювом и заметно более бледным, едва намеченным жёлтым оттенком на щеках.",
          uz: "Timor orolida tarqalgan; yanada ixcham (31–33 sm) va yonoqlaridagi sariq rangi ancha ochroq.",
          en: "Native to Timor; slightly smaller (31–33 cm) with paler, muted yellow cheek tinting.",
        },
      },
      {
        taxonOrMutation: "Cacatua sulphurea abbotti",
        commonTitle: {
          ru: "Какаду Абботта",
          uz: "Abbott kakadusi",
          en: "Abbott's Cockatoo",
        },
        notes: {
          ru: "Узкий эндемик острова Масалембу-Бесар; самый крупный среди малых желтохохлых (~40 см). Один из редчайших попугаев Земли (в природе сохранились считанные десятки птиц, строго под охраной).",
          uz: "Masalembu-Besar oroli endemigi; kichik sariq tojlilar ichida eng yirigi (~40 sm) va Yer yuzidagi eng noyob qushlardan biri.",
          en: "Restricted to Masalembu Besar; largest race (~40 cm) and one of the rarest birds on Earth, virtually absent from private aviculture.",
        },
      },
    ],
    noiseLevel: 4,
    careDifficulty: 4,
    socialityScore: 5,
    talkingAbility: 2,
    plumageSignature: [
      {
        ru: "Компактный корпус (вдвое легче большого желтохохлого какаду!) с отчётливыми лимонно-жёлтыми пятнами на щеках («ушках»), которых почти нет у Cacatua galerita",
        uz: "Katta sariq tojlidan ikki barobar yengil tana va yonoqlarida yaqqol ko‘rinadigan limon-sariq belgilar",
        en: "Half the body weight of C. galerita, marked by distinct lemon-yellow ear-covert patches on each cheek",
      },
      {
        ru: "Беловато-кремовое неоперённое окологлазное кольцо и пропорционально крупный чёрно-серый клюв",
        uz: "Ko‘z atrofida oqish-qaymoqrang patsiz xalqa va qoramtir-kulrang tumshuq",
        en: "Creamy-white bare periorbital ring paired with a dark slate-black bill",
      },
      {
        ru: "Как и у больших какаду, цвет радужки помогает определить пол взрослых особей: тёмно-коричневая у самцов и красновато-рубиновая у самок",
        uz: "Voyaga yetgan narlarda ko‘z qorachig‘i atrofi to‘q jigarrang, modalarda esa qizg‘ish-yoqut rangda",
        en: "Mature males display dark brown-black irises while adult females show warm reddish-burgundy eyes",
      },
    ],
    temperamentDeepDive: {
      ru: "Не позволяйте компактным 33 сантиметрам ввести вас в заблуждение: по характеру малый желтохохлый какаду — полноценный крупный Cacatua с чувствительной психикой, пронзительным высоким криком при испуге или скуке и сильной привязанностью к человеку. В спокойном доме без резкого шума они необычайно ласковы, изобретательны в акробатических трюках и менее разрушительны для мебели, чем килограммовый молуккский какаду. Из-за статуса CITES I приобретать можно исключительно окольцованных птиц легального питомникового разведения с полным пакетом документов.",
      uz: "Bo‘yi 33 sm bo‘lsa-da, fe’l-atvori va hissiy sezgirligi yirik kakadularnikidek kuchli: u egasiga juda bog‘lanib qoladi va zeriksa baland ovoz chiqarishi mumkin. CITES I maqomi sababli faqat rasmiy pitomnikda ko‘paytirilgan, hujjatli va uzukli qushlarnigina xarid qilish lozim.",
      en: "Despite its 33 cm stature, C. sulphurea carries full big-cockatoo emotional intensity and piercing high-pitched alarm calls if bored, alongside reduced furniture destruction compared to 900-gram giants. As a CITES Appendix I species, acquire strictly closed-ringed captive-bred birds with full legal documentation.",
    },
    idealOwnerProfile: {
      ru: "Ценители классических белых какаду, которым важен более компактный размер вольера и птицы, но которые располагают опытом мягкого воспитания, временем для ежедневных занятий и понимают ответственность содержания вида CITES I.",
      uz: "Yirik kakaduga nisbatan ixchamroq, ammo xuddi shunday mehribon oq kakadu izlayotgan va har kuni vaqt ajrata oladigan mas’uliyatli egalar uchun.",
      en: "Dedicated keepers seeking classic white-cockatoo affection in a smaller footprint, backed by daily enrichment discipline and CITES I stewardship.",
    },
    dietAndCareSpecifics: {
      ru: "Вольер от 85 × 60 × 150 см с шагом прутьев 18–22 мм и защищёнными защёлками. В рационе обязателен контроль жиров: 45% гранулы и замоченное/пророщенное зерно, 45% овощи (морковь, тыква, перец, брокколи, стручковая фасоль) и зелень, не более 10% ягод и мелких кусочков ореха за тренировку. Еженедельные спа-опрыскивания снижают разлёт перьевой пудры.",
      uz: "Qafas o‘lchami kamida 85 × 60 × 150 sm. Yog‘li pistani cheklab, granulalar, undirilgan donlar, sabzavotlar va po‘stloqli novdalar bering; pat kukunini kamaytirish uchun muntazam iliq suv purkab cho‘miltiring.",
      en: "House in an 85 × 60 × 150 cm+ lock-secured aviary (18–22 mm bar spacing). Maintain a lean pellet, sprout, and dark-vegetable diet with plentiful softwood chewing branches and weekly warm mist showers.",
    },
  },
  {
    id: "cockatoo-citron-crested",
    slug: "citron-crested",
    indexNumber: "03",
    groupId: "white_crested",
    displayWord: "CITRINOCRISTATA",
    chromaticColors: ["#FB923C", "#F4F7F5", "#FDE047"],
    themeAccent: "coral",
    name: {
      ru: "Оранжевохохлый какаду",
      uz: "To‘q sariq tojli kakadu",
      en: "Citron-crested Cockatoo",
    },
    shortName: {
      ru: "Оранжевохохлый",
      uz: "To‘q sariq tojli",
      en: "Citron-crested",
    },
    heroHeadline: {
      ru: "МАНДАРИНОВЫЙ ХОХОЛ\nОСТРОВА СУМБА",
      uz: "SUMBA OROLINING\nMANDARIN TOJLI NOYOBI",
      en: "TANGERINE CREST OF\nSUMBA ISLAND",
    },
    latinName: "Cacatua citrinocristata",
    synonyms: {
      ru: "Цитроновый какаду, сумбанский какаду, малый оранжевохохлый какаду (ранее Cacatua sulphurea citrinocristata)",
      uz: "Sitron kakadusi, Sumba kakadusi, apelsin tojli kakadu (avvalgi C. s. citrinocristata)",
      en: "Sumba cockatoo, orange-crested cockatoo (formerly Cacatua sulphurea citrinocristata)",
    },
    searchTags: {
      ru: ["оранжевохохлый какаду", "цитроновый какаду", "сумбанский какаду", "cacatua citrinocristata", "citron-crested"],
      uz: ["to‘q sariq tojli kakadu", "sitron kakadusi", "sumba kakadusi", "cacatua citrinocristata"],
      en: ["citron-crested cockatoo", "sumba cockatoo", "cacatua citrinocristata"],
    },
    originRegion: {
      ru: "Индонезия: узкий эндемик острова Сумба (Малые Зондские острова)",
      uz: "Indoneziya: Sumba oroli endemigi (Kichik Zond orollari)",
      en: "Indonesia: endemic strictly to Sumba Island (Lesser Sundas)",
    },
    conservationStatus: {
      ru: "МСОП (IUCN): CR (На грани полного исчезновения) • CITES: Приложение I",
      uz: "IUCN: CR (Butunlay yo‘qolish xavfi ostida) • CITES: I ilova",
      en: "IUCN: CR (Critically Endangered) • CITES: Appendix I",
    },
    heroQuote: {
      ru: "Уникальный эндемик острова Сумба с ярко-мандариновым хохлом: десятилетиями считался подвидом малого желтохохлого какаду, а сегодня признан самостоятельным видом мировой фауны.",
      uz: "Sumba orolining yorqin mandarin tojli noyob qushi: uzoq yillar kichik sariq tojli kakaduning kenja turi sanalgan, bugun esa alohida mustaqil tur deb tan olingan.",
      en: "Sumba Island's tangerine-crested jewel—formerly classified as a subspecies of C. sulphurea and now elevated to full species rank by international ornithology.",
    },
    heroImage: {
      src: "/images/guides/cockatoo/citron-crested-hero.jpg",
      alt: {
        ru: "Оранжевохохлый какаду (Cacatua citrinocristata) с ярко-оранжевым хохлом",
        uz: "To‘q sariq tojli kakadu (Cacatua citrinocristata) yorqin apelsin toji bilan",
        en: "Citron-crested Cockatoo (Cacatua citrinocristata) displaying its bright apricot-orange crest",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Оранжевохохлого какаду справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "34–36 см",
      uz: "34–36 sm",
      en: "34–36 cm",
    },
    wingspan: {
      ru: "68–76 см",
      uz: "68–76 sm",
      en: "68–76 cm",
    },
    weight: {
      ru: "340–410 г",
      uz: "340–410 g",
      en: "340–410 g",
    },
    lifespan: {
      ru: "45–60 лет",
      uz: "45–60 yil",
      en: "45–60 years",
    },
    isMonotypic: true,
    subspeciesMode: "monotypic",
    subspeciesOverview: {
      ru: "Монотипичный вид — подвидов не имеет. Таксономическая история: длительное время описывался как подвид малого желтохохлого какаду (Cacatua sulphurea citrinocristata), однако в 2021–2023 гг. BirdLife International, МСОП и Международный орнитологический конгресс (IOC) выделили его в самостоятельный вид на основании морфологии, вокализации и генетики.",
      uz: "Monotipik tur — kenja turlarga ega emas. Ilgari kichik sariq tojli kakaduning kenja turi (Cacatua sulphurea citrinocristata) hisoblangan, 2021–2023-yillarda IUCN va IOC tomonidan alohida biologik tur sifatida tasdiqlangan.",
      en: "Monotypic species — no subspecies. Taxonomic note: historically treated as Cacatua sulphurea citrinocristata, it was formally split into a full independent species by IUCN, BirdLife, and IOC based on distinct crest pigmentation, vocalizations, and genetics.",
    },
    subspeciesList: [],
    noiseLevel: 4,
    careDifficulty: 4,
    socialityScore: 5,
    talkingAbility: 3,
    plumageSignature: [
      {
        ru: "Главное отличие от всех желтохохлых какаду — насыщенный абрикосово-мандариновый (оранжевый, а не лимонно-жёлтый!) цвет хохла",
        uz: "Barcha sariq tojli kakadulardan asosiy farqi — toji limon-sariq emas, balki to‘q mandarin-apelsin rangda bo‘ladi",
        en: "Unmistakable deep tangerine-apricot crest contrasting sharply with the lemon-yellow crests of all C. sulphurea and C. galerita forms",
      },
      {
        ru: "Мягкий персиково-жёлтый румянец на щеках и лимонно-жёлтый оттенок нижней стороны крыльев и хвоста",
        uz: "Yonoqlarida mayin shaftolirang-sariq tus, qanot va dum ostida esa limon-sariq jilo",
        en: "Soft peach-orange wash across the ear coverts paired with pale yellow underwings",
      },
      {
        ru: "Несколько крупнее и плотнее номинативного малого желтохохлого какаду, с более хрипловатым тембром контактного голоса",
        uz: "Kichik sariq tojli kakadudan biroz yirikroq va ovoz tembri nisbatan pastroq",
        en: "Slightly heavier-bodied than nominate C. sulphurea with a distinct, lower-pitched contact call",
      },
    ],
    temperamentDeepDive: {
      ru: "Заводчики и владельцы ценят оранжевохохлого какаду за удивительный баланс: он считается чуть более уравновешенным, внимательным и мягким по голосу, чем сулавесийский малый желтохохлый, при этом обожает разучивать цирковые трюки, раскладывать предметы по цветам и нежно перебирать волосы хозяина. Как и все белые какаду, требует чётких границ тактильного общения (почесывания только головы!) и обилия натурального дерева для грызения.",
      uz: "Tajribali parvarishchilar to‘q sariq tojli kakaduni nisbatan bosiqroq ovozi, yuqori zehni va tryuklarni tez o‘zlashtirishi uchun qadrlashadi. Barcha kakadular kabi u ham aniq kun tartibi va kemirish uchun tabiiy yog‘och o‘yinchoqlarni talab etadi.",
      en: "Celebrated in aviculture as one of the most poised and trainable smaller Cacatua species—slightly mellower in voice than nominate C. sulphurea yet intensely affectionate and puzzle-driven, requiring consistent boundaries and daily wood chewing.",
    },
    idealOwnerProfile: {
      ru: "Коллекционеры и вдумчивые любители какаду, ищущие редкий легально выведенный вид компактного формата с эффектным мандариновым хохлом и высокой способностью к обучению.",
      uz: "Ixcham o‘lchamli, betakror apelsin tojli va o‘rganishga qobiliyatli noyob pitomnik qushini izlayotgan tajribali ishqibozlar uchun.",
      en: "Thoughtful guardians seeking a rare, captive-bred compact cockatoo combining striking apricot crest aesthetics with calm trainability.",
    },
    dietAndCareSpecifics: {
      ru: "Содержится в просторном вольере от 90 × 65 × 155 см с безопасными винтовыми замками. В питании важен акцент на овощи, богатые бета-каротином (морковь, батат, тыква, красный перец — поддерживают яркость оранжевого пигмента хохла и здоровье слизистых), пророщенные зерновые смеси и низкожировые гранулы.",
      uz: "Kamida 90 × 65 × 155 sm volyer, beta-karotinga boy sabzavotlar (qovoq, sabzi, shirin qalampir), undirilgan donlar va kam yog‘li granulalar tavsiya etiladi.",
      en: "Provide a 90 × 65 × 155 cm+ secure aviary and emphasize beta-carotene-rich produce (squash, carrot, sweet pepper, dark greens) alongside sprouted grains and low-fat pellets.",
    },
  },
  {
    id: "cockatoo-umbrella",
    slug: "umbrella",
    indexNumber: "04",
    groupId: "white_crested",
    displayWord: "ALBA",
    chromaticColors: ["#F4F7F5", "#E2E8F0", "#94A3B8"],
    themeAccent: "botanical",
    name: {
      ru: "Большой белохохлый какаду (Альба)",
      uz: "Katta oq tojli kakadu (Alba)",
      en: "Umbrella Cockatoo (White Cockatoo)",
    },
    shortName: {
      ru: "Белохохлый (Альба)",
      uz: "Oq tojli (Alba)",
      en: "Umbrella (Alba)",
    },
    heroHeadline: {
      ru: "БЕЛОСНЕЖНЫЙ ЗОНТ\nСЕВЕРНЫХ МОЛУКК",
      uz: "SHIMOLIY MOLUKKNING\nOPPOQ SOYABON TOJI",
      en: "SNOW-WHITE UMBRELLA\nOF HALMAHERA",
    },
    latinName: "Cacatua alba",
    synonyms: {
      ru: "Какаду альба, зонтичный какаду, белохохлый какаду, белый какаду",
      uz: "Alba kakadusi, soyabon tojli kakadu, katta oq kakadu",
      en: "Alba cockatoo, white cockatoo, umbrella-crested cockatoo",
    },
    searchTags: {
      ru: ["альба", "какаду альба", "большой белохохлый какаду", "зонтичный какаду", "cacatua alba", "umbrella cockatoo"],
      uz: ["alba", "alba kakadusi", "oq tojli kakadu", "soyabon kakadu", "cacatua alba"],
      en: ["umbrella cockatoo", "white cockatoo", "alba", "cacatua alba"],
    },
    originRegion: {
      ru: "Индонезия: влажные тропические леса Северных Молуккских островов (Хальмахера, Бачан, Тернате, Тидоре, Оби)",
      uz: "Indoneziya: Shimoliy Molukk orollari tropik o‘rmonlari (Xalmaxera, Bachan, Ternate, Obi)",
      en: "Indonesia: lowland rainforests of the North Maluku Islands (Halmahera, Bacan, Ternate, Tidore, Obi)",
    },
    conservationStatus: {
      ru: "МСОП (IUCN): EN (Вымирающий вид в дикой природе) • CITES: Приложение II",
      uz: "IUCN: EN (Yo‘qolib borayotgan tur) • CITES: II ilova",
      en: "IUCN: EN (Endangered in the wild) • CITES: Appendix II",
    },
    heroQuote: {
      ru: "Абсолютный чемпион мира попугаев по тактильной нежности («птица-липучка»): при восторге его широкие белоснежные перья на темени раскрываются веером, словно купол кружевного зонта.",
      uz: "Inson mehriga eng tashna va erka kakadu: quvonganida boshidagi keng oppoq patlari xuddi soyabon gumbazidek yarim doira bo‘lib ochiladi.",
      en: "The ultimate 'velcro bird' of aviculture—unfurling its broad snow-white crown feathers into a dramatic semicircular umbrella fan whenever excited.",
    },
    heroImage: {
      src: "/images/guides/cockatoo/umbrella-hero.jpg",
      alt: {
        ru: "Большой белохохлый какаду Альба (Cacatua alba) с раскрытым веером-зонтом белого хохла",
        uz: "Katta oq tojli Alba kakadusi (Cacatua alba) soyabonsimon oq tojini yozgan holda",
        en: "Umbrella Cockatoo (Cacatua alba) flaring its broad semicircular white crest",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Белохохлого какаду Альба справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "45–48 см",
      uz: "45–48 sm",
      en: "45–48 cm",
    },
    wingspan: {
      ru: "88–100 см",
      uz: "88–100 sm",
      en: "88–100 cm",
    },
    weight: {
      ru: "550–800 г",
      uz: "550–800 g",
      en: "550–800 g",
    },
    lifespan: {
      ru: "50–70 лет",
      uz: "50–70 yil",
      en: "50–70 years",
    },
    isMonotypic: true,
    subspeciesMode: "monotypic",
    subspeciesOverview: {
      ru: "Монотипичный вид — подвидов не имеет. Обитает исключительно на островах провинции Северное Малуку и легко отличается от всех остальных крупных какаду отсутствием жёлтого или розового пигмента в самом хохле.",
      uz: "Monotipik tur — kenja turlarga ega emas. Tojida sariq yoki pushti pigment umuman bo‘lmasligi (to‘liq oppoq soyabon shakli) bilan boshqa yirik kakadulardan oson ajraladi.",
      en: "Monotypic species — no subspecies recognized. Unmistakable among large Cacatua for its purely snow-white, backward-lying semicircular umbrella crest devoid of yellow or salmon pigment.",
    },
    subspeciesList: [],
    noiseLevel: 5,
    careDifficulty: 5,
    socialityScore: 5,
    talkingAbility: 3,
    plumageSignature: [
      {
        ru: "В сложенном состоянии широкий белый хохол полностью лежит вдоль затылка (голова кажется гладкой и круглой), а при эмоции мгновенно встаёт высоким полукруглым куполом-зонтом",
        uz: "Tinch holatda oq toji boshiga yopishib turadi, hayajonlanganda esa bir lahzada baland yarim doira soyabon bo‘lib ko‘tariladi",
        en: "Smoothly recumbent when calm, the broad white crest snaps upright into a full 180-degree umbrella fan at a moment's excitement",
      },
      {
        ru: "Чисто-белое бархатное оперение корпуса с бледно-лимонным оттенком только на внутренней стороне крыльев и хвоста",
        uz: "Tana va toji butunlay oppoq, faqat qanot hamda dumning ichki qismida och limon tus bor",
        en: "Pure snow-white body and crest complemented by a pale lemon wash hidden beneath the wings and tail",
      },
      {
        ru: "Мощный угольно-чёрный клюв, тёмно-серые лапы и выраженный диморфизм глаз у взрослых особей (чёрно-карие у самцов, красно-карие у самок)",
        uz: "Qop-qora tumshuq, to‘q kulrang panjalar; voyaga yetgan narlarda ko‘z qora-jigarrang, modalarda qizg‘ish-jigarrang",
        en: "Heavy jet-black bill and slate feet, with dark brown-black male irises versus reddish-brown female eyes in adults",
      },
    ],
    temperamentDeepDive: {
      ru: "Альба — один из самых популярных и эмоционально открытых крупных какаду в мире: ручной выкормыш готов часами прижиматься щекой к плечу владельца, танцевать, смеяться человеческим голосом и придумывать игры. Однако именно эта безграничная эмпатия создаёт главную ловушку для новичков: если первые месяцы носить Альбу на руках всё свободное время и гладить по спине, у птицы формируется болезненная зависимость, гормональная агрессия к другим членам семьи и оглушительный крик (до 120 дБ) при уходе человека в другую комнату. Воспитание самостоятельной игры в вольере с первого дня и строгий 12-часовой сон делают Альбу гармоничным другом на полвека.",
      uz: "Alba — dunyodagi eng mehribon va qo‘lga o‘rganuvchan kakadulardan biri. Ammo haddan ortiq erkalatib, orqa va qanot ostini silash qushda gormonal bog‘liqlik va yolg‘iz qolganda kuchli qichqiriq (120 dB gacha) keltirib chiqaradi. Ilk kunlardanoq volyerda mustaqil o‘ynashga o‘rgatish va 12 soatlik uyqu uning ruhiy barqarorligi garovidir.",
      en: "Renowned for unmatched cuddle devotion, an Umbrella Cockatoo can easily fall into the 'honeymoon trap' if over-handled or stroked on the back—leading to hormonal mate-guarding and 120 dB separation screaming. Structured daily solo foraging, head-only petting, and 12 hours of dark sleep keep an Alba joyful for 60 years.",
    },
    idealOwnerProfile: {
      ru: "Спокойные, последовательные владельцы с опытом содержания средних или крупных попугаев, без аллергии на обильную перьевую пудру, готовые сочетать нежность с чёткой дисциплиной режима.",
      uz: "Pat kukuniga allergiyasi bo‘lmagan, mehr bilan birga qat’iy kun tartibini ushlab tura oladigan tajribali egalar uchun.",
      en: "Consistent, experienced parrot guardians without dust allergies who balance warm affection with structured daily independence.",
    },
    dietAndCareSpecifics: {
      ru: "Альба производит очень много тальковой перьевой пудры — очиститель воздуха с HEPA-фильтром в комнате и купание 2–3 раза в неделю обязательны. Вольер из толстого стального прута (от 100 × 80 × 175 см) с винтовыми карабинами и ежедневный запас брусков мягкой древесины для стачивания постоянно растущего клюва.",
      uz: "Alba juda ko‘p pat kukuni ajratadi — HEPA havo tozalagich va haftada 2–3 marta iliq cho‘milish shart. Volyer kamida 100 × 80 × 175 sm, mustahkam qulfli va har kuni kemirish uchun tabiiy yog‘och bo‘laklari bilan ta’minlanishi kerak.",
      en: "Produces heavy powder down—run a room True-HEPA purifier and mist-bathe 2–3 times weekly. House in a 100 × 80 × 175 cm+ heavy-gauge steel aviary with screw locks and abundant untreated wood blocks.",
    },
  },
  {
    id: "cockatoo-moluccan",
    slug: "moluccan",
    indexNumber: "05",
    groupId: "white_crested",
    displayWord: "MOLUCCENSIS",
    chromaticColors: ["#FB7185", "#FFF1F2", "#FDA4AF"],
    themeAccent: "coral",
    name: {
      ru: "Молуккский какаду",
      uz: "Molukk kakadusi",
      en: "Moluccan Cockatoo (Salmon-crested)",
    },
    shortName: {
      ru: "Молуккский",
      uz: "Molukk",
      en: "Moluccan",
    },
    heroHeadline: {
      ru: "ЛОСОСЕВЫЙ ИСПОЛИН\nОСТРОВА СЕРАМ",
      uz: "SERAM OROLINING\nLOSOS TOJLI GIGANTI",
      en: "SALMON-CRESTED GIANT\nOF SERAM ISLAND",
    },
    latinName: "Cacatua moluccensis",
    synonyms: {
      ru: "Молукк, лососевохохлый какаду, краснохохлый какаду, серамский какаду",
      uz: "Molukk, losos tojli kakadu, qizil tojli kakadu, Seram kakadusi",
      en: "Salmon-crested cockatoo, Seram cockatoo, pink-crested cockatoo",
    },
    searchTags: {
      ru: ["молукк", "молуккский какаду", "лососевохохлый какаду", "краснохохлый какаду", "cacatua moluccensis", "salmon-crested"],
      uz: ["molukk", "molukk kakadusi", "losos tojli kakadu", "cacatua moluccensis"],
      en: ["moluccan cockatoo", "salmon-crested cockatoo", "cacatua moluccensis"],
    },
    originRegion: {
      ru: "Индонезия: Южные Молуккские острова — эндемик острова Серам и соседних островов (Амбон, Сапаруа, Харуку)",
      uz: "Indoneziya: Janubiy Molukk arxipelagi (Seram va Ambon orollari)",
      en: "Indonesia: South Maluku archipelago—endemic to Seram, Ambon, Saparua & Haruku",
    },
    conservationStatus: {
      ru: "МСОП (IUCN): VU (Уязвимый вид) • CITES: Приложение I (строжайшая международная охрана)",
      uz: "IUCN: VU (Zaif tur) • CITES: I ilova (qat’iy xalqaro muhofazada)",
      en: "IUCN: VU (Vulnerable) • CITES: Appendix I (strictly protected; captive-bred docs mandatory)",
    },
    heroQuote: {
      ru: "Король белых какаду: самый крупный представитель рода Cacatua с нежно-персиковым отливом оперения, пламенным лососевым хохлом и самым мощным голосом в мире попугаев.",
      uz: "Oq kakadular qiroli: Cacatua urug‘ining eng yirik vakili — mayin shaftolirang patlar, alangadek losos-pushti toj va to‘tilar olamidagi eng qudratli ovoz sohibi.",
      en: "The monarch of genus Cacatua—largest of the white cockatoos, draped in soft peach-washed plumage with a blazing salmon-flamingo crest and record-breaking vocal power.",
    },
    heroImage: {
      src: "/images/guides/cockatoo/moluccan-hero.jpg",
      alt: {
        ru: "Крупный Молуккский какаду (Cacatua moluccensis) с раскрытым ярко-лососевым хохлом",
        uz: "Yirik Molukk kakadusi (Cacatua moluccensis) losos-pushti tojini yozgan holda",
        en: "Moluccan Cockatoo (Cacatua moluccensis) flaring its brilliant salmon-pink crest",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Молуккского какаду справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "48–52 см",
      uz: "48–52 sm",
      en: "48–52 cm",
    },
    wingspan: {
      ru: "95–110 см",
      uz: "95–110 sm",
      en: "95–110 cm",
    },
    weight: {
      ru: "780–1050 г",
      uz: "780–1050 g",
      en: "780–1050 g",
    },
    lifespan: {
      ru: "60–80 лет",
      uz: "60–80 yil",
      en: "60–80 years",
    },
    isMonotypic: true,
    subspeciesMode: "monotypic",
    subspeciesOverview: {
      ru: "Монотипичный вид — подвидов не имеет. Самый крупный и массивный представитель рода Cacatua; включён в Приложение I CITES с 1989 года, поэтому в культуре представлены исключительно птицы многопоколенного питомникового разведения.",
      uz: "Monotipik tur — kenja turlarga ega emas. Cacatua urug‘idagi eng yirik tur; 1989-yildan CITES I ilovasiga kiritilgan.",
      en: "Monotypic species — no subspecies. Largest member of genus Cacatua; protected on CITES Appendix I since 1989, available solely from documented captive breeding.",
    },
    subspeciesList: [],
    noiseLevel: 5,
    careDifficulty: 5,
    socialityScore: 5,
    talkingAbility: 3,
    plumageSignature: [
      {
        ru: "Всё оперение тела окрашено не в чисто-белый, а в благородный кремово-персиковый (бледно-лососевый) тон",
        uz: "Tana patlari sof oq emas, balki nafis qaymoq-shaftolirang (och losos) jiloga ega",
        en: "Entire body plumage carries a soft, warm salmon-peach blush rather than pure chalk white",
      },
      {
        ru: "Огромный широкий хохол скрывает внутри ярко-лососевые и кораллово-розовые перья, эффектно вспыхивающие при поднятии короны",
        uz: "Katta tojining ichki patlari yorqin losos-marjon rangda bo‘lib, ko‘tarilganda olovdek ochiladi",
        en: "Massive backward-lying crest conceals vivid flamingo-salmon inner plumes that blaze open when flared",
      },
      {
        ru: "Оранжево-розовый подбой крыльев, голубовато-белое окологлазное кольцо и массивный чёрный клюв, способный раскалывать молодой кокос",
        uz: "Qanot osti pushti-to‘q sariq, tumshug‘i esa yosh kokos po‘stini ham chaqa oladigan darajada qudratli",
        en: "Deep salmon underwings and a colossal black bill built in nature to crack green coconuts on Seram",
      },
    ],
    temperamentDeepDive: {
      ru: "Молуккский какаду обладает душой добродушного великана, глубочайшим эмоциональным интеллектом и театральным обаянием, но эксперты единодушны: это НЕ птица для импульсивной покупки или стандартной многоквартирной панельной застройки. Клич молуккского какаду занесён в рекорды среди птиц мира (до 125–130 дБ — сопоставимо с взлётом реактивного лайнера вблизи). Ему жизненно необходимы огромный вольер или птичья комната, килограммы крупных деревянных брусков для еженедельного разгрызания и опытный, спокойный владелец, умеющий выстраивать здоровый распорядок дня.",
      uz: "Molukk kakadusi — bag‘rikeng va nihoyatda aqlli gigant, biroq mutaxassislar ochiq ogohlantiradi: uning ovozi qushlar dunyosida rekord darajaga (125–130 dB gacha) yetadi, shuning uchun oddiy ko‘p qavatli uy kvartiralari uchun tavsiya etilmaydi. Unga juda keng volyer, har hafta kemirish uchun qalin yog‘och bloklar va tajribali egasi kerak.",
      en: "Possessing gentle giant warmth and theatrical intelligence, the Moluccan demands uncompromising honesty: its contact call hits 125–130 dB (among the loudest birds on Earth), making thin-walled apartments unsuitable. It requires room-scale aviary space, heavy timber to demolish weekly, and seasoned behavioral stewardship.",
    },
    idealOwnerProfile: {
      ru: "Исключительно опытные владельцы крупных попугаев, проживающие в частном доме (или помещении с профессиональной звукоизоляцией), готовые к многолетнему партнёрству на 60+ лет и соблюдению требований CITES I.",
      uz: "Faqat yirik to‘tilar bo‘yicha katta tajribaga ega va xususiy hovlili uyda yashovchi mas’uliyatli insonlar uchun.",
      en: "Strictly experienced large-parrot guardians in detached homes with dedicated aviary space and lifelong commitment.",
    },
    dietAndCareSpecifics: {
      ru: "Вольер только из нержавеющей или особо толстой кованой стали (прут 5–6 мм, габариты от 130 × 100 × 190 см) — тонкие клетки молукк разгибает клювом. В природе острова Серам питается мякотью плодов, молодыми кокосами, семенами и насекомыми: дома основу составляют крупные органические гранулы, пророщенное зерно, тыква, батат, гранат, зелень и строго дозированные грецкие/миндальные орехи внутри деревянных головоломок.",
      uz: "Oddiy qafas simlarini tumshug‘i bilan qayirib tashlaydi — faqat 5–6 mm qalin po‘latli (130 × 100 × 190 sm+) volyer kerak. Ratsioni yirik granulalar, undirilgan donlar, qovoq, anor, sabzavotlar va yog‘och boshqotirmalarga yashirilgan me’yoriy yong‘oqlardan iborat bo‘ladi.",
      en: "Requires 5–6 mm heavy-gauge stainless steel housing (130 × 100 × 190 cm+ minimum; standard cages are bent apart). Feed large organic pellets, sprouted grains, squash, pomegranate, greens, and measured walnuts locked inside hardwood foraging blocks.",
    },
  },
  {
    id: "cockatoo-major-mitchell",
    slug: "major-mitchell",
    indexNumber: "06",
    groupId: "white_crested",
    displayWord: "LEADBEATERI",
    chromaticColors: ["#F43F5E", "#FACC15", "#FFF1F2"],
    themeAccent: "coral",
    name: {
      ru: "Какаду-инка (Какаду Майора Митчелла)",
      uz: "Inka kakadusi (Mayor Mitchell kakadusi)",
      en: "Major Mitchell's Cockatoo (Leadbeater's)",
    },
    shortName: {
      ru: "Какаду-инка",
      uz: "Inka kakadusi",
      en: "Major Mitchell's",
    },
    heroHeadline: {
      ru: "КОРОЛЕВСКИЙ ТРИКОЛОР\nАВСТРАЛИЙСКОЙ ПУСТЫНИ",
      uz: "AVSTRALIYA SAHROSINING\nUCH RANGLI TOJDORI",
      en: "TRICOLOR CROWN OF\nTHE AUSTRALIAN OUTBACK",
    },
    latinName: "Cacatua leadbeateri",
    synonyms: {
      ru: "Инка, розовый какаду-инка, какаду Лидбитера, какаду Майора Митчелла (иногда выделяют в род Lophochroa leadbeateri)",
      uz: "Inka, pushti inka kakadusi, Lidbiter kakadusi, Mayor Mitchell kakadusi",
      en: "Leadbeater's cockatoo, pink cockatoo, desert cockatoo (also placed in Lophochroa leadbeateri)",
    },
    searchTags: {
      ru: ["инка", "какаду инка", "какаду-инка", "майора митчелла", "лидбитера", "cacatua leadbeateri", "lophochroa leadbeateri", "major mitchell"],
      uz: ["inka", "inka kakadusi", "mayor mitchell", "lidbiter", "cacatua leadbeateri"],
      en: ["major mitchell's cockatoo", "leadbeater's cockatoo", "pink cockatoo", "cacatua leadbeateri"],
    },
    originRegion: {
      ru: "Засушливые и полупустынные внутренние регионы центральной, западной и юго-восточной Австралии",
      uz: "Markaziy, g‘arbiy va janubi-sharqiy Avstraliyaning yarim cho‘l hududlari",
      en: "Arid and semi-arid interior woodlands of central, western & southeastern Australia",
    },
    conservationStatus: {
      ru: "МСОП (IUCN): LC (Вызывает наименьшие опасения; с 2023 г. пересмотрен с NT) • CITES: Приложение II",
      uz: "IUCN: LC (Kam xavf ostida) • CITES: II ilova",
      en: "IUCN: LC (Least Concern) • CITES: Appendix II",
    },
    heroQuote: {
      ru: "Признанный эталон красоты всего семейства Cacatuidae: нежно-розовая с белым мантия и величественный ало-золото-белый хохол в сочетании с независимым, аристократичным характером.",
      uz: "Cacatuidae oilasining eng go‘zal vakili: oq-pushti patlar va alvon-oltin-oq rangli muhtasham toj, shu bilan birga mustaqil zodagon xarakter.",
      en: "Widely hailed as the most visually breathtaking cockatoo on Earth—flaunting a scarlet, gold, and white fan crest paired with dignified, independent poise.",
    },
    heroImage: {
      src: "/images/guides/cockatoo/major-mitchell-hero.jpg",
      alt: {
        ru: "Какаду-инка (Cacatua leadbeateri) с раскрытым трехцветным ало-желто-белым хохлом",
        uz: "Inka kakadusi (Cacatua leadbeateri) uch rangli qizil-sariq-oq tojini yozgan holda",
        en: "Major Mitchell's Cockatoo (Cacatua leadbeateri) displaying its tricolor scarlet-gold-white crest",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Какаду-инка справа на темном фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "35–39 см",
      uz: "35–39 sm",
      en: "35–39 cm",
    },
    wingspan: {
      ru: "75–85 см",
      uz: "75–85 sm",
      en: "75–85 cm",
    },
    weight: {
      ru: "360–480 г",
      uz: "360–480 g",
      en: "360–480 g",
    },
    lifespan: {
      ru: "55–80+ лет (зафиксированный рекорд долголетия — 83 года)",
      uz: "55–80+ yil (83 yil umr ko‘rishi rasman qayd etilgan)",
      en: "55–80+ years (verified longevity record of 83 years — Cookie)",
    },
    isMonotypic: false,
    subspeciesMode: "subspecies",
    subspeciesOverview: {
      ru: "Выделяют 2 географических подвида, которые различаются шириной золотисто-жёлтой ленты внутри раскрытого алого хохла:",
      uz: "Yozilgan alvon toj ichidagi oltin-sariq chiziq kengligi bilan farqlanadigan 2 ta kenja turga bo‘linadi:",
      en: "Divided into 2 geographic subspecies distinguished by the width of the golden-yellow band running through the scarlet crest:",
    },
    subspeciesList: [
      {
        taxonOrMutation: "Cacatua leadbeateri leadbeateri",
        commonTitle: {
          ru: "Восточный какаду-инка (Номинативный)",
          uz: "Sharqiy inka kakadusi (Nominativ)",
          en: "Eastern Major Mitchell's (Nominate)",
        },
        notes: {
          ru: "Обитает на востоке и юго-востоке внутренней Австралии. Отличается широкой, ярко выраженной золотисто-жёлтой центральной полосой на алом хохле с белоснежной вершиной.",
          uz: "Sharqiy Avstraliyada tarqalgan: alvon toji markazida aniq va keng oltin-sariq yo‘l hamda oppoq uchi bor.",
          en: "Eastern interior race displaying a broad, vivid golden-yellow central band framed by scarlet and tipped in pure white.",
        },
      },
      {
        taxonOrMutation: "Cacatua leadbeateri mollis",
        commonTitle: {
          ru: "Западный какаду-инка",
          uz: "G‘arbiy inka kakadusi",
          en: "Western Major Mitchell's",
        },
        notes: {
          ru: "Западная и центральная Австралия. Красная зона хохла темнее и насыщеннее, а жёлтая полоса заметно сужена или практически прерывается.",
          uz: "G‘arbiy va markaziy Avstraliya shakli: tojidagi qizil rang to‘qroq, sariq chizig‘i esa ingichka yoki deyarli sezilmaydi.",
          en: "Western & central Australian race with deeper crimson crest feathers and a narrow or nearly absent yellow central band.",
        },
      },
    ],
    noiseLevel: 4,
    careDifficulty: 4,
    socialityScore: 4,
    talkingAbility: 2,
    plumageSignature: [
      {
        ru: "Веерообразный трёхцветный хохол, напоминающий головной убор вождя инков: карминно-алое основание, солнечная жёлтая дуга и белоснежные кончики",
        uz: "Inklar tojini eslatuvchi uch rangli yelpug‘ich: qirmizi-alvon asos, oltin-sariq chiziq va oppoq uchlar",
        en: "Spectacular forward-sweeping fan crest banded in deep scarlet, golden yellow, and snow-white tips",
      },
      {
        ru: "Шея, щёки и вся грудь окрашены в нежный лососево-розовый цвет, спина и верх крыльев — ослепительно белые",
        uz: "Bo‘yni, yonoqlari va ko‘kragi mayin pushti-losos rangda, yelkasi va qanot usti esa oppoq",
        en: "Soft salmon-pink face, neck, and breast contrasting with gleaming white back and upperwings",
      },
      {
        ru: "Светлый рогово-бежевый клюв (в отличие от чёрного клюва Альбы и Молукка) и рубиновая радужка у взрослых самок при тёмно-карих глазах самцов",
        uz: "Och qaymoq-shox rangli tumshuq (Alba va Molukkning qora tumshug‘idan farqli) hamda modalarda yoqutrang ko‘z",
        en: "Pale horn-colored bill and clear adult sexual dimorphism (ruby-red iris in females, dark brown in males)",
      },
    ],
    temperamentDeepDive: {
      ru: "Главная ошибка новичков — ожидать от какаду-инка такой же «плюшевой» навязчивой ласковости, как от Альбы или Гоффина, просто из-за его сказочной внешности. Инка — аристократ с чувством собственного достоинства: даже ручной выкормыш с возрастом становится более самодостаточным, выбирает одного-двух близких людей, не любит бесцеремонных тисканий чужаками и нуждается в просторе для полноценного полёта. При уважительном обращении это спокойный (заметно менее шумный, чем молуккский какаду!), исключительно долгоживущий и интеллигентный компаньон.",
      uz: "Ko‘pchilik Inka kakadusining ertaknamo go‘zalligiga qarab uni Albadek tinimsiz quchoqlash mumkin deb o‘ylaydi. Aslida Inka — o‘z qadrini biladigan mustaqil zodagon: u begonalarning ortiqcha teginishini yoqtirmaydi, ammo egasiga sodiq, Molukkdan ancha sokinroq va 70–80 yil yashaydigan uzoq umrli do‘stdir.",
      en: "Never choose a Major Mitchell's purely for its beauty expecting Umbrella-style lap-dog cuddliness: Leadbeater's cockatoos mature into dignified, self-possessed thinkers that dislike forced handling by strangers, reward respectful trust, call less relentlessly than Moluccans, and require generous flight room.",
    },
    idealOwnerProfile: {
      ru: "Владельцы, которые ценят эстетическое совершенство и спокойное партнёрство без «липучей» зависимости птицы, располагающие длинным пролётным вольером и уважением к личному пространству попугая.",
      uz: "Qushning shaxsiy chegarasini hurmat qiladigan va keng uchish volyeriga ega estetik didli tajribali egalar uchun.",
      en: "Respectful, experienced keepers with spacious flight aviaries who prefer an independent, regal companion over a clingy lap bird.",
    },
    dietAndCareSpecifics: {
      ru: "Житель засушливого буша Австралии: в природе питается семенами трав, дынь, акаций, корнями и личинками. Дома критически важно избегать жирных семечек (высокий риск липом) и обеспечивать полётную активность (вольер в длину от 120–150 см или ежедневные полёты в комнате), свежие ветки, проростки, овощи, тыквенные и дынные семечки в умеренном количестве.",
      uz: "Avstraliya qurg‘oqchil o‘лкаlari qushi bo‘lgani uchun yog‘li ozuqadan tez semiradi: uchish uchun uzunroq volyer (120–150 sm+), kam yog‘li don va maysalar, sabzavotlar hamda yangi shoxlar zarur.",
      en: "Adapted to lean arid-zone seeds and roots: prevent lipomas with a low-fat pellet, sprout, and vegetable diet plus daily horizontal flight exercise in a long aviary (120–150 cm+ width).",
    },
  },

  // ==========================================================================
  // ГРУППА 2. КОРЕЛЛОВЫЕ И ГОЛОГЛАЗЫЕ КАКАДУ (подрод Licmetis)
  // ==========================================================================
  {
    id: "cockatoo-goffins",
    slug: "goffins",
    indexNumber: "07",
    groupId: "corellas_licmetis",
    displayWord: "GOFFINIANA",
    chromaticColors: ["#4ADE80", "#FDA4AF", "#F4F7F5"],
    themeAccent: "turquoise",
    name: {
      ru: "Какаду Гоффина",
      uz: "Goffin kakadusi",
      en: "Goffin's Cockatoo (Tanimbar Corella)",
    },
    shortName: {
      ru: "Какаду Гоффина",
      uz: "Goffin",
      en: "Goffin's",
    },
    heroHeadline: {
      ru: "ГЕНИЙ ИНЖЕНЕРНОЙ МЫСЛИ\nОСТРОВОВ ТАНИМБАР",
      uz: "TANIMBAR OROLLARINING\nMUHANDIS DAHOSI",
      en: "TOOL-MAKING GENIUS\nOF TANIMBAR",
    },
    latinName: "Cacatua goffiniana",
    synonyms: {
      ru: "Гоффин, танимбарский какаду, танимбарская корелла",
      uz: "Goffin, Tanimbar kakadusi, Tanimbar korellasi",
      en: "Tanimbar corella, Tanimbar cockatoo, Goffin's corella",
    },
    searchTags: {
      ru: ["гоффин", "какаду гоффина", "танимбарский какаду", "cacatua goffiniana", "goffin's cockatoo", "tanimbar corella"],
      uz: ["goffin", "goffin kakadusi", "tanimbar kakadusi", "cacatua goffiniana"],
      en: ["goffin's cockatoo", "tanimbar corella", "cacatua goffiniana", "goffin"],
    },
    originRegion: {
      ru: "Индонезия: архипелаг Танимбар (острова Ямдена, Ларат и Селару в море Банда)",
      uz: "Indoneziya: Banda dengizidagi Tanimbar arxipelagi (Yamdena va Larat orollari)",
      en: "Indonesia: Tanimbar Islands archipelago (Yamdena, Larat & Selaru in the Banda Sea)",
    },
    conservationStatus: {
      ru: "МСОП (IUCN): NT (Близок к уязвимому положению) • CITES: Приложение I",
      uz: "IUCN: NT (Zaif holatga yaqin) • CITES: I ilova",
      en: "IUCN: NT (Near Threatened) • CITES: Appendix I (captive-bred CITES docs required)",
    },
    heroQuote: {
      ru: "Самый популярный компактный белый какаду в мире: весит всего 280 граммов, но в экспериментах Венского университета доказал способность изготавливать наборы из трёх инструментов для вскрытия сложных замков.",
      uz: "Dunyodagi eng mashhur ixcham oq kakadu: vazni atigi 280 gramm bo‘lsa-da, ilmiy tajribalarda murakkab qulflarni ochish uchun uch xil mehnat qurolini yasay olishini isbotlagan.",
      en: "The world's favorite compact white cockatoo—packing 280 grams of athletic comedy with Vienna-lab-proven multi-tool manufacturing intelligence.",
    },
    heroImage: {
      src: "/images/guides/cockatoo/goffins-hero.jpg",
      alt: {
        ru: "Компактный белый Какаду Гоффина (Cacatua goffiniana) со светлым клювом и лососевой уздечкой",
        uz: "Ixcham oq Goffin kakadusi (Cacatua goffiniana) och tumshug‘i bilan",
        en: "Compact Goffin's Cockatoo (Cacatua goffiniana) with pale bone bill and salmon lores",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Какаду Гоффина справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "30–32 см",
      uz: "30–32 sm",
      en: "30–32 cm",
    },
    wingspan: {
      ru: "58–66 см",
      uz: "58–66 sm",
      en: "58–66 cm",
    },
    weight: {
      ru: "250–350 г",
      uz: "250–350 g",
      en: "250–350 g",
    },
    lifespan: {
      ru: "35–50 лет",
      uz: "35–50 yil",
      en: "35–50 years",
    },
    isMonotypic: true,
    subspeciesMode: "monotypic",
    subspeciesOverview: {
      ru: "Монотипичный вид — подвидов не имеет (официально получил научное описание под именем Cacatua goffiniana только в 2004 году после ревизии музейных образцов архипелага Танимбар).",
      uz: "Monotipik tur — kenja turlarga ega emas (Tanimbar arxipelagi endemigi sifatida 2004-yilda Cacatua goffiniana nomi bilan ilmiy tasdiqlangan).",
      en: "Monotypic species — no subspecies (formally redescribed as Cacatua goffiniana in 2004 as an endemic of the Tanimbar Islands).",
    },
    subspeciesList: [],
    noiseLevel: 4,
    careDifficulty: 4,
    socialityScore: 5,
    talkingAbility: 3,
    plumageSignature: [
      {
        ru: "Компактное снежно-белое тело с нежными лососево-розовыми перышками на уздечке (между глазом и восковицей) и у основания перьев головы",
        uz: "Ixcham oppoq gavda, ko‘z bilan tumshuq oralig‘ida va bosh patlari tubida nozik losos-pushti tus",
        en: "Petite snow-white body accented by soft salmon-pink lore feathers between eye and cere",
      },
      {
        ru: "Светлый костяной (серовато-белый) клюв и аккуратный короткий округлый шлем-хохол, типичные для подрода Licmetis",
        uz: "Licmetis guruhiga xos och suyak rangli tumshuq va ixcham yumaloq toj",
        en: "Pale bone-colored bill and neat rounded recumbent crest characteristic of subgenus Licmetis",
      },
      {
        ru: "Широкое гладкое беловато-голубое окологлазное кольцо и бледно-жёлтый подбой крыльев",
        uz: "Ko‘z atrofida oqish-havorang silliq xalqa va qanot ostida och sariq jilo",
        en: "Smooth pale bluish-white bare eye-ring and soft yellow underwing lining",
      },
    ],
    temperamentDeepDive: {
      ru: "Гоффин — вечный двигатель и «Гудини в перьях». В лаборатории когнитивной биологии Гоффины прославились тем, что без предварительного обучения в природе вытачивают из щепок инструменты разной толщины, чтобы достать орех из лабиринта. Дома это невероятно игривый, ласковый, смешливый акробат, который обожает танцевать и разбирать любые механизмы (от клавиатуры ноутбука до защёлок вольера!). Голос у него заметно тише, чем у Альбы и Молукка, но более частый и резковатый в моменты азарта — ему жизненно нужна ежедневная интеллектуальная загрузка.",
      uz: "Goffin — haqiqiy kashfiyotchi va akrobat: u murakkab mexanizmlarni yechishni, o‘ynashni va raqsga tushishni juda yaxshi ko‘radi. Ovozi Alba va Molukkdan pastroq bo‘lsa-da, zerikmasligi uchun har kuni yangi aqliy boshqotirmalar bilan band qilish shart.",
      en: "An inexhaustible 'feathered Houdini': Vienna cognition studies proved Goffin's craft multi-piece toolkits from wood splinters to solve mechanical locks. Quieter than Moluccans or Umbrellas yet higher-energy, they dismantle keyboards and cage latches alike unless challenged daily with foraging puzzles.",
    },
    idealOwnerProfile: {
      ru: "Активные городские семьи, мечтающие о ласковом белом какаду компактного размера, готовые превратить досуг птицы в увлекательный конструктор из фуражиловок и строго соблюдать требования CITES I.",
      uz: "Kvartira uchun mosroq o‘lchamdagi o‘ta aqlli va sho‘x oq kakadu izlayotgan faol oilalar uchun.",
      en: "Energetic households wanting big-cockatoo personality in a 300-gram frame and loving daily puzzle-making.",
    },
    dietAndCareSpecifics: {
      ru: "На дверцах и кормушках вольера (от 85 × 60 × 145 см) используйте только винтовые карабины или навесные мини-замки — любые пружинные защёлки Гоффин открывает за 30 секунд. Высокий расход энергии поддерживается гранулами, проростками, овощами и целыми шишками/орехами в скорлупе (миндаль, фундук) внутри акриловых и деревянных головоломок.",
      uz: "Oddiy ilgaklarni 30 soniyada ochib yuboradi — faqat burama vintli qulflardan foydalaning! Ratsioni granulalar, undirilgan donlar, sabzavotlar va boshqotirma ichidagi me’yoriy yong‘oqlardan tuziladi.",
      en: "Secure every cage door (85 × 60 × 145 cm+) with threaded quick-links or padlocks—spring latches fail in seconds. Channel their high metabolism into pellets, sprouts, vegetables, and multi-stage acrylic/wood foraging boxes.",
    },
  },
  {
    id: "cockatoo-little-corella",
    slug: "little-corella",
    indexNumber: "08",
    groupId: "corellas_licmetis",
    displayWord: "SANGUINEA",
    chromaticColors: ["#38BDF8", "#F4F7F5", "#FB7185"],
    themeAccent: "turquoise",
    name: {
      ru: "Гологлазый какаду",
      uz: "Ko‘z xalqali kakadu (Kichik korella)",
      en: "Little Corella (Bare-eyed Cockatoo)",
    },
    shortName: {
      ru: "Гологлазый",
      uz: "Ko‘z xalqali",
      en: "Little Corella",
    },
    heroHeadline: {
      ru: "ГОЛУБАЯ МАСКА И ЮМОР\nАВСТРАЛИЙСКИХ РАВНИН",
      uz: "AVSTRALIYA TEKISLIKLARINING\nMOVIY MASKALI AKROBATI",
      en: "BLUE-RINGED COMEDIAN\nOF THE OUTBACK",
    },
    latinName: "Cacatua sanguinea",
    synonyms: {
      ru: "Гологлазый какаду, малая корелла, короткоклювая корелла, какаду сангвинея",
      uz: "Ko‘z xalqali kakadu, kichik korella, qisqa tumshuqli korella",
      en: "Bare-eyed cockatoo, short-billed corella, blood-stained cockatoo",
    },
    searchTags: {
      ru: ["гологлазый какаду", "малая корелла", "короткоклювая корелла", "cacatua sanguinea", "gymnopis", "bare-eyed cockatoo", "little corella"],
      uz: ["ko‘z xalqali kakadu", "kichik korella", "cacatua sanguinea", "gymnopis"],
      en: ["little corella", "bare-eyed cockatoo", "short-billed corella", "cacatua sanguinea", "gymnopis"],
    },
    originRegion: {
      ru: "Почти вся континентальная Австралия, Тасмания и южное побережье Новой Гвинеи",
      uz: "Deyarli butun Avstraliya qit’asi va Yangi Gvineyaning janubiy sohillari",
      en: "Widespread across mainland Australia, Tasmania & southern New Guinea",
    },
    conservationStatus: {
      ru: "МСОП (IUCN): LC (Вызывает наименьшие опасения) • CITES: Приложение II",
      uz: "IUCN: LC (Kam xavf ostida) • CITES: II ilova",
      en: "IUCN: LC (Least Concern) • CITES: Appendix II",
    },
    heroQuote: {
      ru: "Непревзойдённый комик и один из самых талантливых говорунов среди всех какаду: в природе Австралии целые стаи этих птиц раскачиваются вниз головой на проводах и ветвях ради чистой игры.",
      uz: "Kakadular orasidagi eng quvnoq qiziqchi va eng yaxshi so‘zlashuvchilardan biri: tabiatda ham daraxt shoxlarida boshini pastga osiltirib o‘ynashi bilan mashhur.",
      en: "An athletic clown and premier talker among cockatoos—famous in the wild for hanging upside down from branches and tumbling purely for the joy of play.",
    },
    heroImage: {
      src: "/images/guides/cockatoo/little-corella-hero.jpg",
      alt: {
        ru: "Гологлазый какаду (Cacatua sanguinea) с широким серо-голубым кольцом кожи вокруг глаз",
        uz: "Ko‘z xalqali kakadu (Cacatua sanguinea) ko‘z atrofidagi keng moviy-kulrang halqasi bilan",
        en: "Little Corella / Bare-eyed Cockatoo (Cacatua sanguinea) showing its asymmetric blue-grey periorbital skin",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Гологлазого какаду справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "35–39 см",
      uz: "35–39 sm",
      en: "35–39 cm",
    },
    wingspan: {
      ru: "75–85 см",
      uz: "75–85 sm",
      en: "75–85 cm",
    },
    weight: {
      ru: "430–580 г",
      uz: "430–580 g",
      en: "430–580 g",
    },
    lifespan: {
      ru: "40–55 лет",
      uz: "40–55 yil",
      en: "40–55 years",
    },
    isMonotypic: false,
    subspeciesMode: "subspecies",
    subspeciesOverview: {
      ru: "В орнитологии описано 4 подвида; наиболее известны и значимы следующие формы:",
      uz: "Ornitologiyada 4 ta kenja turi qayd etilgan bo‘lib, quyidagi ikki shakli eng mashhur sanaladi:",
      en: "Four subspecies are described, led by the two primary forms below:",
    },
    subspeciesList: [
      {
        taxonOrMutation: "Cacatua sanguinea sanguinea",
        commonTitle: {
          ru: "Северный гологлазый какаду (Номинативный)",
          uz: "Shimoliy nominativ kenja turi",
          en: "Northern Little Corella (Nominate)",
        },
        notes: {
          ru: "Северная Австралия; наиболее крупный подвид с обширным сине-серым окологлазным кольцом и минимальным розоватым налётом у основания клюва.",
          uz: "Shimoliy Avstraliyada tarqalgan eng yirik shakl; ko‘z atrofidagi ko‘kish-kulrang xalqasi keng.",
          en: "Northern Australian race; largest form with broad slate-blue bare eye skin and minimal lore pink.",
        },
      },
      {
        taxonOrMutation: "Cacatua sanguinea gymnopis",
        commonTitle: {
          ru: "Центральноавстралийский гологлазый какаду",
          uz: "Markaziy Avstraliya kenja turi",
          en: "Central Australian Little Corella",
        },
        notes: {
          ru: "Самый распространённый внутренний подвид (и чаще всего содержащийся в питомниках): чуть компактнее номинативного, с заметными кораллово-розовыми перьями на уздечке и вытянутым вниз голубым окологлазным кольцом. (Локально также выделяют мелкие формы C. s. normantoni и новогвинейскую C. s. transfreta).",
          uz: "Ichki Avstraliya va pitomniklarda eng ko‘p uchraydigan shakl: tumshuq yonida pushti-marjon patlari va pastga cho‘zilgan moviy ko‘z xalqasi bor.",
          en: "Most widespread inland & avicultural form, showing distinct coral-salmon lores and a teardrop-extended blue eye patch (alongside local C. s. normantoni and New Guinean C. s. transfreta).",
        },
      },
    ],
    noiseLevel: 4,
    careDifficulty: 4,
    socialityScore: 5,
    talkingAbility: 4,
    plumageSignature: [
      {
        ru: "Характерное широкое неоперённое кольцо серо-голубой кожи вокруг глаза, вытянутое каплевидно вниз по щеке (отсюда название «гологлазый»)",
        uz: "Ko‘z atrofida pastga tomchisimon cho‘zilgan keng moviy-kulrang patsiz teri xalqasi",
        en: "Signature teardrop-shaped bare slate-blue periorbital skin extending wider below the eye than above",
      },
      {
        ru: "Короткий светлый костяной клюв (в отличие от длинного надклювья носатого какаду) и кораллово-розовая уздечка",
        uz: "Qisqa va mustahkam suyak rangli tumshuq hamda tumshuq asosidagi pushti-marjon patlar",
        en: "Compact pale bone-colored bill (contrasting with the Long-billed Corella) framed by coral-stained lores",
      },
      {
        ru: "Белое оперение с серно-жёлтым исподом крыла и коротким шлемовидным хохлом; радужка тёмно-коричневая у обоих полов (пол определяют по ДНК)",
        uz: "Oppoq patlar va qanot osti sariq; ikkala jinsda ham ko‘zi to‘q jigarrang (jinsi DNK orqali aniqlanadi)",
        en: "Snow-white body with yellow underwings; both sexes share dark brown irises (DNA sexing required)",
      },
    ],
    temperamentDeepDive: {
      ru: "Если крупные белые какаду — лирические танцоры, то гологлазый какаду — неутомимый стендап-комик и акробат. Он кувыркается на спине не хуже каиков, играет с мячиками и, наряду с носатым какаду и гала, входит в тройку лучших имитаторов человеческой речи во всём семействе Cacatuidae. При этом уровень энергии у него колоссальный: без просторного вольера, полётов и ежедневной корзинки веток и фуражиловок птица быстро заскучает и начнёт громко требовать участия в делах семьи.",
      uz: "Ko‘z xalqali kakadu — tug‘ma akrobat va kakadular orasidagi eng iqtidorli so‘zlashuvchilardan biri: chalqancha yotib koptok o‘ynaydi, o‘nlab so‘zlarni yodlaydi. Energiyasi juda yuqori bo‘lgani sababli keng joy va tinimsiz o‘yinchoqlar talab etadi.",
      en: "Playful to the point of slapstick comedy—tumbling on its back with balls and ranking among the clearest talkers in Cacatuidae—this high-octane corella thrives only when given generous flight and daily foraging challenges.",
    },
    idealOwnerProfile: {
      ru: "Динамичные семьи, которым нравятся весёлые, говорящие, спортивные попугаи без чрезмерной ранимости, готовые уделять птице активные игровые тренировки каждый день.",
      uz: "Quvnoq, gapiradigan va serharakat qush bilan har kuni faol shug‘ullanishga tayyor oilalar uchun.",
      en: "Active, playful families excited by trick training, clear speech potential, and high athletic energy.",
    },
    dietAndCareSpecifics: {
      ru: "В природе кормится на земле семенами трав и кореньями — дома обожает копаться в подносе-фуражиловке (коробка с безопасной бумажной стружкой, шишками, деревянными бусинами и сухими гранулами). Контролируйте калорийность рациона (45% гранулы/проростки, 45% овощи и зелень), так как все кореллы склонны к лишнему весу при перекорме семечками.",
      uz: "Tabiatda yerda ozuqa izlagani uchun uyda maxsus qog‘oz va qubbali ozuqa qutisida titkilab o‘ynashni yaxshi ko‘radi. Ortiqcha vazn yig‘masligi uchun yog‘li pistani cheklang.",
      en: "Natural ground foragers: provide a shallow foraging tray filled with paper strips, pine cones, and pellets while keeping dietary fat low to prevent obesity.",
    },
  },
  {
    id: "cockatoo-ducorps",
    slug: "ducorps",
    indexNumber: "09",
    groupId: "corellas_licmetis",
    displayWord: "DUCORPSII",
    chromaticColors: ["#93C5FD", "#F4F7F5", "#4ADE80"],
    themeAccent: "turquoise",
    name: {
      ru: "Соломонский какаду (Какаду Дюкорпса)",
      uz: "Solomon kakadusi (Dyukorps kakadusi)",
      en: "Ducorps's Cockatoo (Solomons Corella)",
    },
    shortName: {
      ru: "Соломонский (Дюкорпса)",
      uz: "Solomon (Dyukorps)",
      en: "Ducorps's",
    },
    heroHeadline: {
      ru: "БЕЛЫЙ ПАРУС\nСОЛОМОНОВЫХ ОСТРОВОВ",
      uz: "SOLOMON OROLLARINING\nSOKIN OQ YELKANI",
      en: "SAIL-CRESTED SERENITY\nOF THE SOLOMONS",
    },
    latinName: "Cacatua ducorpsii",
    synonyms: {
      ru: "Соломонский какаду, какаду Дюкорпса, соломонская корелла, белохохлая корелла",
      uz: "Solomon kakadusi, Dyukorps kakadusi, Solomon korellasi",
      en: "Solomons cockatoo, Solomons corella, broad-crested corella",
    },
    searchTags: {
      ru: ["соломонский какаду", "дюкорпс", "какаду дюкорпса", "cacatua ducorpsii", "ducorps cockatoo", "solomons corella"],
      uz: ["solomon kakadusi", "dyukorps kakadusi", "cacatua ducorpsii"],
      en: ["ducorps's cockatoo", "solomons cockatoo", "solomons corella", "cacatua ducorpsii"],
    },
    originRegion: {
      ru: "Тропические дождевые леса Соломоновых островов (от Бугенвиля до Малаиты, за исключением группы Сан-Кристобаль)",
      uz: "Solomon orollari tropik yomg‘irli o‘rmonlari (Bugenvildan Malaitagacha)",
      en: "Tropical rainforests across the Solomon Islands archipelago (Bougainville to Malaita)",
    },
    conservationStatus: {
      ru: "МСОП (IUCN): LC (Вызывает наименьшие опасения) • CITES: Приложение II",
      uz: "IUCN: LC (Kam xavf ostida) • CITES: II ilova",
      en: "IUCN: LC (Least Concern) • CITES: Appendix II",
    },
    heroQuote: {
      ru: "Самый интеллигентный и негромкий белый какаду островной Меланезии: миниатюрный, как Гоффин, с широким парусовидным белым хохлом и удивительно мягким характером.",
      uz: "Oq kakadular ichida eng bosiq va nisbatan sokin ovozli tur: Goffindek ixcham, ammo keng yelkan shaklidagi oppoq toji bilan ajralib turadi.",
      en: "Perhaps the gentlest and most apartment-manageable white cockatoo—combining Goffin-sized compactness with a broad sail-shaped crest and calmer poise.",
    },
    heroImage: {
      src: "/images/guides/cockatoo/ducorps-hero.jpg",
      alt: {
        ru: "Соломонский какаду Дюкорпса (Cacatua ducorpsii) с округлым белым хохлом и голубым кольцом вокруг глаз",
        uz: "Solomon Dyukorps kakadusi (Cacatua ducorpsii) oq toji va moviy ko‘z xalqasi bilan",
        en: "Ducorps's Cockatoo (Cacatua ducorpsii) showing its rounded white sail crest and pale blue eye-ring",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Соломонского какаду Дюкорпса справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "31–34 см",
      uz: "31–34 sm",
      en: "31–34 cm",
    },
    wingspan: {
      ru: "62–70 см",
      uz: "62–70 sm",
      en: "62–70 cm",
    },
    weight: {
      ru: "300–390 г",
      uz: "300–390 g",
      en: "300–390 g",
    },
    lifespan: {
      ru: "35–50 лет",
      uz: "35–50 yil",
      en: "35–50 years",
    },
    isMonotypic: true,
    subspeciesMode: "monotypic",
    subspeciesOverview: {
      ru: "Монотипичный вид — подвидов не имеет. Занимает промежуточное внешнее положение между классическими белыми Cacatua (благодаря широкому парусовидному хохлу, похожему на мини-Альбу) и кореллами подрода Licmetis (светлый клюв и голубое окологлазное кольцо).",
      uz: "Monotipik tur — kenja turlarga ega emas. Keng oq toji bilan kichik Albani, och rangli tumshug‘i va moviy ko‘z xalqasi bilan esa Licmetis guruhini eslatadi.",
      en: "Monotypic species — no subspecies. Visually bridges white Cacatua (broad umbrella-like sail crest) and Licmetis corellas (pale bone bill and soft periorbital blue skin).",
    },
    subspeciesList: [],
    noiseLevel: 3,
    careDifficulty: 3,
    socialityScore: 4,
    talkingAbility: 3,
    plumageSignature: [
      {
        ru: "Широкий округлый чисто-белый хохол в форме паруса (заметно крупнее, чем у Гоффина, но со светлым костяным клювом в отличие от чёрноклювой Альбы)",
        uz: "Yelkan shaklidagi keng yumaloq oq toj va och suyak rangli tumshuq (qora tumshuqli Albadan shu bilan farq qiladi)",
        en: "Broad, rounded snow-white sail crest paired with a pale bone-grey bill—distinguishing it instantly from the black-billed Umbrella",
      },
      {
        ru: "Абсолютно аккуратное симметричное бледно-голубое окологлазное кольцо без нижнего «подтёка», характерного для гологлазого какаду",
        uz: "Ko‘z atrofida tekis va nafis och havorang xalqa",
        en: "Neat, circular powder-blue bare eye-ring without the downward teardrop extension of C. sanguinea",
      },
      {
        ru: "Взрослые самцы имеют тёмно-коричневую радужку, взрослые самки — выразительную красновато-карую",
        uz: "Voyaga yetgan narlarning ko‘zi to‘q jigarrang, modalarniki esa qizg‘ish-jigarrang",
        en: "Clear adult iris dimorphism: dark brown-black in males, warm reddish-brown in females",
      },
    ],
    temperamentDeepDive: {
      ru: "Среди опытных заводчиков соломонский какаду считается «скрытым сокровищем» семейства: он значительно уравновешеннее и тише крупных белых какаду, реже склонен к гиперактивной суете Гоффина и легче обучается самостоятельному отдыху с игрушками. Конечно, это по-прежнему настоящий какаду — утром и вечером он может подать звонкий голос на 5–10 минут, нуждается в ежедневном внимании, полётах и деревянных игрушках, но для продуманного квартирного содержания подходит заметно лучше килограммовых видов.",
      uz: "Tajribali parvarishchilar Dyukorps kakadusini oilaning eng vazmin vakillaridan biri deb bilishadi: u yirik oq kakadulardan ancha sokinroq va mustaqil o‘ynashga tezroq ko‘nikadi.",
      en: "Regarded by breeders as an underrated gem—noticeably calmer than Goffin's and far less thunderous than Umbrellas or Moluccans, though still needing daily out-of-cage bonding and wood-chewing outlets.",
    },
    idealOwnerProfile: {
      ru: "Любители эстетики белоснежных какаду, живущие в просторной квартире и ищущие более мягкий, управляемый по громкости и размерам вид.",
      uz: "Oppoq kakadular go‘zalligini yoqtiradigan, ammo kvartirada bosiqroq va ixchamroq tur saqlamoqchi bo‘lgan oilalar uchun.",
      en: "Apartment or townhome keepers admiring classic white-cockatoo grace in a gentler, mid-sized companion.",
    },
    dietAndCareSpecifics: {
      ru: "В тропических лесах Соломоновых островов питается плодами, почками, цветами, семенами и мелкими беспозвоночными в кронах деревьев. Дома обеспечьте вольер от 85 × 60 × 150 см, органические гранулы, пророщенную зерносмесь, сезонные овощи, инжир, гранат, папайю, свежие ветки фруктовых деревьев и регулярные тёплые опрыскивания.",
      uz: "Kamida 85 × 60 × 150 sm volyer, sifatli granulalar, undirilgan donlar, barra sabzavotlar, anor, anjir va mevali daraxt shoxlari tavsiya etiladi.",
      en: "Canopy browser diet: pair formulated pellets and sprouted grains with dark greens, vegetables, figs, pomegranate, fresh fruitwood twigs, and mist showers.",
    },
  },
  {
    id: "cockatoo-long-billed-corella",
    slug: "long-billed-corella",
    indexNumber: "10",
    groupId: "corellas_licmetis",
    displayWord: "TENUIROSTRIS",
    chromaticColors: ["#FF4D2E", "#F4F7F5", "#38BDF8"],
    themeAccent: "coral",
    name: {
      ru: "Носатый (тонкоклювый) какаду",
      uz: "Uzun tumshuqli (ingichka tumshuqli) kakadu",
      en: "Long-billed Corella (Slender-billed)",
    },
    shortName: {
      ru: "Носатый (тонкоклювый)",
      uz: "Uzun tumshuqli",
      en: "Long-billed Corella",
    },
    heroHeadline: {
      ru: "АЛОЕ ОЖЕРЕЛЬЕ И ДАР\nЧЕЛОВЕЧЕСКОЙ РЕЧИ",
      uz: "ALVON YOQALI ENG\nSO‘ZAMOL KAKADU",
      en: "SCARLET GORGET &\nVIRTUOSO MIMICRY",
    },
    latinName: "Cacatua tenuirostris",
    synonyms: {
      ru: "Носатый какаду, тонкоклювый какаду, длинноклювая корелла, длинноклювый какаду",
      uz: "Uzun tumshuqli kakadu, ingichka tumshuqli korella, qizil tomoqli korella",
      en: "Slender-billed corella, long-billed cockatoo",
    },
    searchTags: {
      ru: ["носатый какаду", "тонкоклювый какаду", "длинноклювая корелла", "cacatua tenuirostris", "long-billed corella", "slender-billed"],
      uz: ["uzun tumshuqli kakadu", "ingichka tumshuqli kakadu", "cacatua tenuirostris"],
      en: ["long-billed corella", "slender-billed corella", "cacatua tenuirostris"],
    },
    originRegion: {
      ru: "Юго-восточная Австралия (речные долины и эвкалиптовые редколесья Виктории и юга Нового Южного Уэльса)",
      uz: "Janubi-sharqiy Avstraliya (Viktoriya va Yangi Janubiy Uels evkalipt vodiylari)",
      en: "Southeastern Australia (riverine eucalyptus woodlands of Victoria & southern New South Wales)",
    },
    conservationStatus: {
      ru: "МСОП (IUCN): LC (Вызывает наименьшие опасения) • CITES: Приложение II",
      uz: "IUCN: LC (Kam xavf ostida) • CITES: II ilova",
      en: "IUCN: LC (Least Concern) • CITES: Appendix II",
    },
    heroQuote: {
      ru: "Уникальный какаду с удлинённым светлым надклювьем и алым «галстуком» на груди — признанный рекордсмен всего семейства Cacatuidae по чистоте и богатству человеческой речи.",
      uz: "Cho‘zinchoq och tumshug‘i va ko‘kragidagi alvon yoqasi bilan tanilgan hamda butun kakadular oilasida eng ravon gapiruvchi tur.",
      en: "Instantly recognized by its elongated digging maxilla and crimson throat crescent—widely celebrated as the clearest human-speech mimic in all of Cacatuidae.",
    },
    heroImage: {
      src: "/images/guides/cockatoo/long-billed-corella-hero.jpg",
      alt: {
        ru: "Носатый тонкоклювый какаду (Cacatua tenuirostris) с удлиненным надклювьем и алым полумесяцем на горле",
        uz: "Uzun tumshuqli kakadu (Cacatua tenuirostris) qizil tomoq belgisi bilan",
        en: "Long-billed Corella (Cacatua tenuirostris) displaying its elongated upper bill and scarlet throat band",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Носатого тонкоклювого какаду справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "38–41 см",
      uz: "38–41 sm",
      en: "38–41 cm",
    },
    wingspan: {
      ru: "80–90 см",
      uz: "80–90 sm",
      en: "80–90 cm",
    },
    weight: {
      ru: "520–650 г",
      uz: "520–650 g",
      en: "520–650 g",
    },
    lifespan: {
      ru: "45–60 лет",
      uz: "45–60 yil",
      en: "45–60 years",
    },
    isMonotypic: true,
    subspeciesMode: "monotypic",
    subspeciesOverview: {
      ru: "Монотипичный вид — подвидов не имеет. (Близкородственный западный носатый какаду с юго-запада Австралии в современной систематике выделен в отдельный вид Cacatua pastinator).",
      uz: "Monotipik tur — kenja turlarga ega emas (g‘arbiy Avstraliyadagi yaqin shakli alohida Cacatua pastinator turi sifatida tasniflanadi).",
      en: "Monotypic species — no subspecies (its southwestern Australian relative is classified separately as Western Corella, Cacatua pastinator).",
    },
    subspeciesList: [],
    noiseLevel: 4,
    careDifficulty: 4,
    socialityScore: 5,
    talkingAbility: 5,
    plumageSignature: [
      {
        ru: "Природно удлинённое, изящно изогнутое светло-костяное надклювье (это здоровая анатомическая норма вида для выкапывания луковиц, а не переросший клюв!)",
        uz: "Tabiatan uzun va ingichka egilgan ustki tumshuq — bu kasallik emas, balki ildiz qazib olishga moslashgan tabiiy anatomiya!",
        en: "Naturally elongated, slender bone-colored upper mandible evolved for excavating roots and bulbs—never mistake this healthy anatomy for beak overgrowth!",
      },
      {
        ru: "Яркая ало-оранжевая маска на лбу и уздечке плюс выразительный алый полумесяц («ожерелье») поперёк горла и верхней груди",
        uz: "Peshona va ko‘z oldidagi qizil-olovrang maska hamda tomoqdagi yorqin alvon yarim oy shaklidagi yoqa",
        en: "Vivid scarlet-orange splash across forehead and lores paired with a bold crimson crescent across the throat",
      },
      {
        ru: "Голубовато-серое неоперённое кольцо вокруг глаз, короткий белый хохол и серно-жёлтый испод крыльев",
        uz: "Ko‘z atrofida moviy-kulrang xalqa, kalta oq toj va qanot ostida sariq patlar",
        en: "Slate-blue bare periorbital skin, short white crest, and pale yellow underwings",
      },
    ],
    temperamentDeepDive: {
      ru: "Носатый какаду сочетает ласковость белого какаду с поразительным вокальным талантом: он способен запоминать целые фразы, диалоги, интонационный смех и песенки с чёткостью, близкой к амазонам и жако. Это чрезвычайно умная, земная, игривая птица, обожающая «копать» и исследовать коробки с игрушками на полу или столе. Важный нюанс ухода: ветеринарный специалист или грумер обязательно должен знать видовую норму Cacatua tenuirostris — его длинный тонкий верхний клюв ни в коем случае нельзя укорачивать под стандарт обычного какаду!",
      uz: "Uzun tumshuqli kakadu oiladagi eng gapdon va quvnoq turlardan biridir — u butun jumlalarni aniq ohang bilan ayta oladi. Muhim qoida: uning ustki tumshug‘i tabiatan uzun bo‘ladi, uni oddiy kakadular me’yoriga moslab kaltalatish qat’iyan mumkin emas!",
      en: "Blending intense cuddliness with extraordinary phrase-and-voice mimicry, this energetic terrestrial explorer loves digging through floor toy boxes. Crucial veterinary note: its long upper maxilla is normal evolutionary anatomy and must never be trimmed short like a blunt-billed Cacatua!",
    },
    idealOwnerProfile: {
      ru: "Опытные любители говорящих и интеллектуальных попугаев, готовые предоставить птице богатую среду для «раскопок» и ежедневного игрового общения.",
      uz: "Ravon gapiradigan va intellektual o‘yinlarni sevuvchi noyob kakadu bilan shug‘ullanishga tayyor egalar uchun.",
      en: "Enthusiasts seeking rare talking ability combined with playful corella affection and daily foraging enrichment.",
    },
    dietAndCareSpecifics: {
      ru: "Обязательны ежедневные материалы для стачивания быстрорастущего клюва (мягкая и средняя древесина, пробка, минеральные блоки, ветки ивы и яблони) и напольные подносы-фуражиловки. Диета низкожировая (гранулы, замоченное зерно, корнеплоды — морковь, батат, свёкла, зелень), чтобы исключить ожирение печени и липомы.",
      uz: "Tumshug‘i tabiiy charxlanib turishi uchun har kuni yumshoq va o‘rtacha qattiqlikdagi shoxlar, ildizmevali sabzavotlar (sabzi, batat), undirilgan don va kam yog‘li granulalar bering.",
      en: "Supply softwood blocks, cork, and fresh branches daily to keep the fast-growing digging maxilla naturally conditioned, alongside a lean pellet, sprout, and root-vegetable diet.",
    },
  },

  // ==========================================================================
  // ГРУППА 3. РОЗОВЫЕ И ШЛЕМОНОСНЫЕ КАКАДУ (роды Eolophus и Callocephalon)
  // ==========================================================================
  {
    id: "cockatoo-galah",
    slug: "galah",
    indexNumber: "11",
    groupId: "pink_helmeted",
    displayWord: "ROSEICAPILLA",
    chromaticColors: ["#F43F5E", "#94A3B8", "#FBCFE8"],
    themeAccent: "coral",
    name: {
      ru: "Розовый какаду (Гала)",
      uz: "Pushti kakadu (Gala)",
      en: "Galah (Rose-breasted Cockatoo)",
    },
    shortName: {
      ru: "Розовый (Гала)",
      uz: "Pushti (Gala)",
      en: "Galah",
    },
    heroHeadline: {
      ru: "РОЗОВЫЙ ЗАКАТ И ПЕПЕЛ\nАВСТРАЛИЙСКОГО НЕБА",
      uz: "AVSTRALIYA OSMONINING\nPUSHTI-KULRANG SHAFAG‘I",
      en: "ROSE & SILVER SPIRIT\nOF AUSTRALIA",
    },
    latinName: "Eolophus roseicapilla",
    synonyms: {
      ru: "Гала, какаду гала, розовогрудый какаду (ранее также Cacatua roseicapilla)",
      uz: "Gala, gala kakadusi, pushti ko‘krakli kakadu (Eolophus roseicapilla)",
      en: "Rose-breasted cockatoo, roseate cockatoo, galah cockatoo (formerly Cacatua roseicapilla)",
    },
    searchTags: {
      ru: ["гала", "розовый какаду", "какаду гала", "розовогрудый какаду", "eolophus roseicapilla", "cacatua roseicapilla", "galah"],
      uz: ["gala", "pushti kakadu", "gala kakadusi", "eolophus roseicapilla"],
      en: ["galah", "rose-breasted cockatoo", "roseate cockatoo", "eolophus roseicapilla"],
    },
    originRegion: {
      ru: "Открытые саванны, луга и редколесья практически всей материковой Австралии и Тасмании",
      uz: "Deyarli butun Avstraliya qit’asi va Tasmaniyaning ochiq o‘tloq hamda siyrak o‘rmonlari",
      en: "Open grasslands, savannas & woodlands across almost all of mainland Australia and Tasmania",
    },
    conservationStatus: {
      ru: "МСОП (IUCN): LC (Вызывает наименьшие опасения) • CITES: Приложение II",
      uz: "IUCN: LC (Kam xavf ostida) • CITES: II ilova",
      en: "IUCN: LC (Least Concern) • CITES: Appendix II",
    },
    heroQuote: {
      ru: "Один из самых сбалансированных какаду для современной семьи: густая розовая грудь, серебристо-пепельные крылья, жизнерадостный нрав и существенно меньшая громкость, чем у крупных белых Cacatua.",
      uz: "Zamonaviy oila uchun eng muvozanatli kakadulardan biri: to‘q pushti ko‘krak, kumush-kulrang qanotlar, quvnoq fe’l-atvor va yirik oq kakadularga nisbatan ancha pastroq ovoz.",
      en: "One of the best-balanced companion cockatoos—combining rose-crimson breast plumage and ash-silver wings with playful independence and far gentler volume than large white Cacatua.",
    },
    heroImage: {
      src: "/images/guides/cockatoo/galah-hero.jpg",
      alt: {
        ru: "Розовый какаду Гала (Eolophus roseicapilla) с ярко-розовой грудью, светлым хохлом и пепельно-серыми крыльями",
        uz: "Pushti Gala kakadusi (Eolophus roseicapilla) pushti ko‘kragi va kulrang qanotlari bilan",
        en: "Galah / Rose-breasted Cockatoo (Eolophus roseicapilla) showing deep rose chest and silver-grey wings",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Розового какаду Гала справа на темном фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "34–36 см",
      uz: "34–36 sm",
      en: "34–36 cm",
    },
    wingspan: {
      ru: "70–78 см",
      uz: "70–78 sm",
      en: "70–78 cm",
    },
    weight: {
      ru: "280–380 г",
      uz: "280–380 g",
      en: "280–380 g",
    },
    lifespan: {
      ru: "40–60 лет",
      uz: "40–60 yil",
      en: "40–60 years",
    },
    isMonotypic: false,
    subspeciesMode: "subspecies",
    subspeciesOverview: {
      ru: "Выделяют 3 географических подвида, которые различаются оттенком шапочки-хохла и цветом бородавчатого окологлазного кольца:",
      uz: "Toj patlari va ko‘z atrofidagi teri xalqasining rangi bilan farqlanadigan 3 ta kenja turga bo‘linadi:",
      en: "Comprises 3 geographic subspecies differentiated by crown paleness, body size, and bare eye-ring color:",
    },
    subspeciesList: [
      {
        taxonOrMutation: "Eolophus roseicapilla albiceps",
        commonTitle: {
          ru: "Восточный розовый какаду",
          uz: "Sharqiy pushti kakadu",
          en: "Eastern Galah",
        },
        notes: {
          ru: "Восточная, центральная Австралия и Тасмания — самый популярный подвид в содержании. Имеет снежно-белый с нежно-розовым основанием хохол и светлое серовато-белое бородавчатое окологлазное кольцо.",
          uz: "Pitomniklarda eng ko‘p uchraydigan kenja tur: toji deyarli oppoq-och pushti, ko‘z atrofidagi xalqasi esa oqish-kulrang.",
          en: "Most common form in aviculture; features a pale whitish-pink crown crest and greyish-white carunculated eye-ring.",
        },
      },
      {
        taxonOrMutation: "Eolophus roseicapilla roseicapilla",
        commonTitle: {
          ru: "Западный розовый какаду (Номинативный)",
          uz: "G‘arbiy nominativ pushti kakadu",
          en: "Western Galah (Nominate)",
        },
        notes: {
          ru: "Западная Австралия. Спина и крылья окрашены в более тёмный пепельно-серый тон, хохол насыщеннее розовый, а широкое голое окологлазное кольцо имеет выраженный малиново-розовый цвет.",
          uz: "G‘arbiy Avstraliya shakli: qanotlari to‘qroq kulrang, ko‘z atrofidagi keng xalqasi esa qizg‘ish-pushti rangda.",
          en: "Western Australian race showing darker slate-grey upperparts, a pinker crown, and a broad fleshy rose-red periorbital ring.",
        },
      },
      {
        taxonOrMutation: "Eolophus roseicapilla kuhli",
        commonTitle: {
          ru: "Северный розовый какаду",
          uz: "Shimoliy pushti kakadu",
          en: "Northern Galah",
        },
        notes: {
          ru: "Тропический север Австралии. Заметно мельче двух других подвидов, с укороченным хвостом, очень светлой шапочкой и яркой розовой грудью.",
          uz: "Shimoliy Avstraliyaning eng ixcham kenja turi: dumi biroz kaltaroq, boshi och va ko‘kragi to‘q pushti.",
          en: "Smaller tropical northern race with a paler crown, shorter tail, and vibrant rose underparts.",
        },
      },
    ],
    noiseLevel: 3,
    careDifficulty: 3,
    socialityScore: 4,
    talkingAbility: 4,
    plumageSignature: [
      {
        ru: "Изысканный двухцветный контраст: насыщенно-розовая грудь, шея и щёки в сочетании с серебристо-пепельной спиной, крыльями и хвостом",
        uz: "To‘q pushti ko‘krak va bo‘yinning kumush-kulrang qanotlar bilan uyg‘un kontrasti",
        en: "Striking two-tone contrast pairing deep rose-pink underparts with ash-silver wings and back",
      },
      {
        ru: "Округлый светло-розовый или почти белый подвижный хохол и светлый костяной клюв",
        uz: "Och pushti-oq yumaloq harakatchan toj va och suyak rangli tumshuq",
        en: "Rounded pale pink-white mobile crown crest and compact horn-white bill",
      },
      {
        ru: "У взрослых самок (старше 2–3 лет) радужка становится ярко-розовой / рубиновой, тогда как у самцов остаётся тёмно-коричневой",
        uz: "Voyaga yetgan modalarning ko‘zi pushti-yoqut rangda, narlarniki esa to‘q jigarrang bo‘ladi",
        en: "Adult females develop unmistakable pinkish-ruby irises while males retain dark brown eyes",
      },
    ],
    temperamentDeepDive: {
      ru: "На австралийском сленге слово «galah» означает весёлого чудака — и это точный портрет птицы: розовые какаду обожают бегать по полу, кружиться на ветках во время дождя и разучивать забавные слова и мелодии (самцы Гала говорят особенно чисто). При этом Гала гораздо менее склонны к болезненной психологической зависимости и оглушительным истерикам, чем Альба или Молукк: их звонкий чирикающий клич значительно тише, а психика устойчивее. Главное условие долголетия Гала — ежедневные полёты и строгая диета!",
      uz: "Gala — sho‘x, aqlli va so‘zamol (ayniqsa narlari yaxshi gapiradi) hamroh bo‘lib, yirik oq kakadularga qaraganda ruhiy jihatdan ancha mustaqil va ovozi sezilarli pastroq. Uzoq umr ko‘rishi uchun har kuni uchib turishi va parhez ozuqa muhim.",
      en: "Cheerful, comedic, and talented talkers (especially males), Galahs carry far less separation-anxiety and lower vocal decibels than large white Cacatua—making their #1 husbandry requirement daily free flight and strict fat control.",
    },
    idealOwnerProfile: {
      ru: "Один из лучших видов средних какаду для опытных и ответственных владельцев в городской квартире, готовых обеспечить птице ежедневные полёты вне клетки и безжировой рацион.",
      uz: "Shahar kvartirasi uchun eng qulay o‘rta kakadulardan biri — har kuni uchish imkoniyati va to‘g‘ri parhez ta’minlay oladigan oilalar uchun.",
      en: "An outstanding mid-sized cockatoo for dedicated apartment or home keepers committed to daily flight exercise and low-fat nutrition.",
    },
    dietAndCareSpecifics: {
      ru: "КРИТИЧЕСКИ ВАЖНО: Розовый какаду — абсолютный лидер среди всех попугаев по склонности к подкожным жировым опухолям (липомам) и жировому гепатозу при кормлении магазинными смесями с подсолнечником и орехами! Никаких жирных семечек в кормушке: основу составляют низкокалорийные гранулы, пророщенные мелкие злаки (канареечник, просо, зелёная гречка, маш), много зелени одуванчика, брокколи и длинный вольер для перепархивания (шириной от 100–120 см).",
      uz: "MUHIM OGOHLANTIRISH: Gala yog‘li pista va yong‘oqdan lipoma (yog‘ o‘smasi) yig‘ishga eng moyil to‘ti! Ratsiondan qora kungaboqar pistasini butunlay chiqarib, kam yog‘li granulalar, undirilgan mayda donlar, ko‘katlar va har kuni faol parvozni ta’minlang.",
      en: "CRITICAL HEALTH RULE: Galahs are extremely predisposed to fatty lipomas and hepatic lipidosis if fed sunflower seeds or heavy nuts. Feed strictly lean pellets, sprouted small grains/millet, leafy greens, and ensure vigorous daily flight.",
    },
  },
  {
    id: "cockatoo-gang-gang",
    slug: "gang-gang",
    indexNumber: "12",
    groupId: "pink_helmeted",
    displayWord: "CALLOCEPHALON",
    chromaticColors: ["#EF4444", "#64748B", "#F59E0B"],
    themeAccent: "coral",
    name: {
      ru: "Шлемоносный какаду (Ганг-ганг)",
      uz: "Dubulg‘ali kakadu (Gang-gang)",
      en: "Gang-gang Cockatoo (Helmeted)",
    },
    shortName: {
      ru: "Шлемоносный (Ганг-ганг)",
      uz: "Dubulg‘ali (Gang-gang)",
      en: "Gang-gang",
    },
    heroHeadline: {
      ru: "АЛЫЙ ШЛЕМ ЭВКАЛИПТОВЫХ\nГОР АВСТРАЛИИ",
      uz: "TOG‘LI EVKALIPT O‘RMONINING\nQIZIL DUBULG‘ALI NOYOBI",
      en: "SCARLET-HELMETED JEWEL\nOF ALPINE EUCALYPTUS",
    },
    latinName: "Callocephalon fimbriatum",
    synonyms: {
      ru: "Ганг-ганг, шлемоносный какаду, красноголовый какаду",
      uz: "Gang-gang, dubulg‘ali kakadu, qizil boshli kakadu",
      en: "Helmeted cockatoo, red-crowned cockatoo, red-headed cockatoo",
    },
    searchTags: {
      ru: ["ганг-ганг", "шлемоносный какаду", "красноголовый какаду", "callocephalon fimbriatum", "gang-gang cockatoo"],
      uz: ["gang-gang", "dubulg‘ali kakadu", "qizil boshli kakadu", "callocephalon fimbriatum"],
      en: ["gang-gang cockatoo", "helmeted cockatoo", "callocephalon fimbriatum", "gang-gang"],
    },
    originRegion: {
      ru: "Прохладные горные и прибрежные эвкалиптовые леса юго-востока Австралии (Виктория, Новый Южный Уэльс, округ Канберры — официальная эмблема столицы Австралии)",
      uz: "Janubi-sharqiy Avstraliyaning salqin tog‘li evkalipt o‘rmonlari (Kanberra rasmiy ramzi)",
      en: "Cool montane & coastal eucalyptus forests of southeastern Australia (faunal emblem of the Australian Capital Territory)",
    },
    conservationStatus: {
      ru: "МСОП (IUCN): EN (Вымирающий вид — статус повышен в 2022 г. после масштабных лесных пожаров) • CITES: Приложение II",
      uz: "IUCN: EN (Yo‘qolib borayotgan tur) • CITES: II ilova",
      en: "IUCN: EN (Endangered — uplisted following severe Australian bushfires) • CITES: Appendix II",
    },
    heroQuote: {
      ru: "Самый необычный лесной какаду с пушистым завитым вперёд хохлом-шлемом и ярчайшим половым диморфизмом, чей негромкий голос напоминает уютный скрип открывающейся деревянной двери.",
      uz: "Oldinga jingalak bo‘lib egilgan paxmoq tojli va erkak-urg‘ochisi rangida keskin farq bo‘lgan noyob o‘rmon kakadusi.",
      en: "An extraordinary cool-forest cockatoo sporting awispy forward-curled filament crest, bold sexual dimorphism, and a soft creaking-gate call.",
    },
    heroImage: {
      src: "/images/guides/cockatoo/gang-gang-hero.jpg",
      alt: {
        ru: "Самец Шлемоносного какаду Ганг-ганг (Callocephalon fimbriatum) с огненно-красной головой и нитевидным хохлом",
        uz: "Qizil boshli va paxmoq tojli erkak Gang-gang kakadusi (Callocephalon fimbriatum)",
        en: "Male Gang-gang Cockatoo (Callocephalon fimbriatum) displaying scarlet head and filamentous crest",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Шлемоносного какаду Ганг-ганг справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "32–35 см",
      uz: "32–35 sm",
      en: "32–35 cm",
    },
    wingspan: {
      ru: "62–72 см",
      uz: "62–72 sm",
      en: "62–72 cm",
    },
    weight: {
      ru: "240–330 г",
      uz: "240–330 g",
      en: "240–330 g",
    },
    lifespan: {
      ru: "40–60 лет",
      uz: "40–60 yil",
      en: "40–60 years",
    },
    isMonotypic: true,
    subspeciesMode: "monotypic",
    subspeciesOverview: {
      ru: "Монотипичный вид и единственный представитель рода Callocephalon — подвидов не имеет. За пределами Австралии относится к числу редчайших коллекционных какаду мира.",
      uz: "Monotipik tur va Callocephalon urug‘ining yagona vakili — kenja turlarga ega emas. Avstraliyadan tashqarida juda noyob kolleksion tur hisoblanadi.",
      en: "Monotypic species and sole member of genus Callocephalon — no subspecies. Exceedingly rare in aviculture outside Australia.",
    },
    subspeciesList: [],
    noiseLevel: 2,
    careDifficulty: 5,
    socialityScore: 4,
    talkingAbility: 2,
    plumageSignature: [
      {
        ru: "Резкий половой диморфизм: у самца вся голова и пушистый нитевидный хохол-шлем окрашены в ярко-алый цвет; у самки голова и хохол тёмно-серые, а на груди выражена лососево-оранжевая и зеленоватая поперечная рябь",
        uz: "Aniq jinsiy dimorfizm: narlarning boshi va jingalak toji olovdek qizil, modalarning boshi esa kulrang bo‘lib, ko‘kragida losos-to‘q sariq yo‘l-yo‘l hoshiyalar bor",
        en: "Striking sexual dimorphism: males boast a fiery scarlet head and wispy forward-curled crest; females have a slate-grey head with salmon-and-buff barred breast scalloping",
      },
      {
        ru: "Тёмно-сланцевое оперение корпуса, где каждое контурное перо окаймлено тонкой светло-пепельной бахромой (видовой эпитет fimbriatum — «бахромчатый»)",
        uz: "To‘q kulrang tana patlarining har biri ingichka och hoshiya bilan o‘ralgan (fimbriatum — «popukli»)",
        en: "Slate-grey body feathers delicately edged with pale greyish-white fringes (fimbriatum meaning 'fringed')",
      },
      {
        ru: "Коренастый силуэт с широкими округлыми крыльями (в полёте напоминает сову) и светлый роговой клюв",
        uz: "Keng yumaloq qanotli pishiq gavda va och shox rangli kuchli tumshuq",
        en: "Stocky woodland build with broad owl-like wings and a stout horn-colored seed-husking bill",
      },
    ],
    temperamentDeepDive: {
      ru: "Ганг-ганг разительно отличается от шумных равнинных какаду: у него нет оглушительного пронзительного крика — его голос напоминает характерный хрипловатый скрип дверной петли или мягкое урчание во время еды. По натуре это спокойный, наблюдательный и очень нежный птичий интроверт. Однако сложность его содержания оценивается в максимальные 5 из 5 баллов: Ганг-ганг крайне чувствителен к жаре (в природе он даже зимой кормится под снегом в Австралийских Альпах!), к стрессу тесных клеток и дефициту свежих веток и семян деревьев, из-за чего в неопытных руках склонен к самоощипу.",
      uz: "Gang-gang shovqinli kakadulardan keskin farq qiladi: uning ovozi qichqiriq emas, balki eshik g‘ichirlashiga o‘xshash past va sokin tovushdir. Biroq parvarishi o‘ta murakkab (5/5): u issiq haroratga chidamsiz (tabiatda salqin tog‘larda yashaydi) va tor qafas yoki noto‘g‘ri ratsionda pat yulishga moyil.",
      en: "Uniquely quiet—communicating in soft raspy 'creaking-gate' trills rather than loud screams—yet rated 5/5 in husbandry difficulty: adapted to snowy Australian Alps forests, Gang-gangs suffer in high heat, cramped cages, or monotonous diets, requiring expert aviary conditions.",
    },
    idealOwnerProfile: {
      ru: "Профессиональные заводчики и опытные коллекционеры с просторными прохладными, кондиционируемыми в летнюю жару вольерами и глубоким пониманием биологии лесных австралийских видов.",
      uz: "Yozgi jaziramada salqin mikroiqlimli keng volyer yarata oladigan yuqori tajribali kolleksionerlar uchun.",
      en: "Expert aviculturists able to provide cool climate-controlled flight aviaries (strictly protected from summer heat) and specialized botanical browsing.",
    },
    dietAndCareSpecifics: {
      ru: "Не переносит температуру выше +26…+28 °C — в условиях лета Ташкента содержание возможно только в помещении со стабильным мягким климат-контролем без прямого сквозняка. В рационе требует мелких семян, проростков, кедровых орешков, ягод боярышника и рябины, свежих шишек, почек и веток (эвкалипт, ива, яблоня), зелёного горошка и качественных гранул.",
      uz: "Issiq iqlimda konditsionerli salqin xona (+18…+24 °C) shart. Ratsioniga mayda urug‘lar, maysalar, rezavorlar (do‘lana, anor), qubbalar, barra kurtakli novdalar va granulalar kiritiladi.",
      en: "Keep ambient temperatures cool (18–24 °C; protect strictly from summer heatwaves) and offer daily fresh seedpods, pine cones, hawthorn/berries, sprouted seeds, green peas, and formulated pellets.",
    },
  },

  // ==========================================================================
  // ГРУППА 4. МАЛЫЕ КАКАДУ / НИМФЫ (подсемейство Nymphicinae)
  // ==========================================================================
  {
    id: "cockatoo-cockatiel",
    slug: "cockatiel",
    indexNumber: "13",
    groupId: "nymphicinae",
    displayWord: "NYMPHICUS",
    chromaticColors: ["#FACC15", "#FB923C", "#94A3B8"],
    themeAccent: "botanical",
    name: {
      ru: "Корелла (Нимфа)",
      uz: "Korella (Nimfa)",
      en: "Cockatiel (Quarrion / Weiro)",
    },
    shortName: {
      ru: "Корелла (Нимфа)",
      uz: "Korella (Nimfa)",
      en: "Cockatiel",
    },
    heroHeadline: {
      ru: "МИНИАТЮРНЫЙ КАКАДУ\nДЛЯ ГАРМОНИЧНОГО ДОМА",
      uz: "XONADON UCHUN ENG\nXUSHOVOZ MITTI KAKADU",
      en: "THE BELOVED MINIATURE\nCOCKATOO OF AUSTRALIA",
    },
    latinName: "Nymphicus hollandicus",
    synonyms: {
      ru: "Корелла, нимфа, корелла-нимфа, австралийская нимфа",
      uz: "Korella, nimfa, korella-nimfa",
      en: "Cockatiel, quarrion, weiro, crested parakeet (biologically a true cockatoo)",
    },
    searchTags: {
      ru: ["корелла", "нимфа", "корелла-нимфа", "лютино", "перловая корелла", "белолицая корелла", "nymphicus hollandicus", "cockatiel"],
      uz: ["korella", "nimfa", "lyutino korella", "oq yuzli korella", "nymphicus hollandicus"],
      en: ["cockatiel", "nymphicus hollandicus", "quarrion", "lutino cockatiel", "whiteface cockatiel", "pearl cockatiel"],
    },
    originRegion: {
      ru: "Внутренние засушливые степи, саванны и берега пересыхающих рек по всей материковой Австралии",
      uz: "Avstraliya qit’asining ichki qurg‘oqchil dashtlari va daryo bo‘ylari",
      en: "Arid and semi-arid inland plains and scrublands across mainland Australia",
    },
    conservationStatus: {
      ru: "МСОП (IUCN): LC (Вызывает наименьшие опасения) • CITES: Не включён в приложения CITES (свободное домашнее разведение)",
      uz: "IUCN: LC (Kam xavf ostida) • CITES: ilovalarga kiritilmagan (erkin uy parvarishi)",
      en: "IUCN: LC (Least Concern) • CITES: Not listed (freely bred worldwide in domestic aviculture)",
    },
    heroQuote: {
      ru: "Не «длиннохвостый попугайчик», а полноправный малый представитель семейства Какаду: с выразительным хохолком, перьевой пудрой, виртуозным музыкальным свистом и самым миролюбивым нравом в семействе.",
      uz: "Biologik jihatdan haqiqiy kakadular oilasining eng kichik vakili: harakatchan toji, muloyim tabiati va kuylarni hushtakda mahorat bilan chalishi tufayli millionlab oilalarning sevimlisi.",
      en: "Biologically a true miniature cockatoo—sharing an expressive mobile crest, powder-down feathers, gentle affection, and virtuoso whistled melodies without destructive bite power.",
    },
    heroImage: {
      src: "/images/guides/cockatoo/cockatiel-hero.jpg",
      alt: {
        ru: "Корелла Нимфа (Nymphicus hollandicus) с поднятым золотистым хохолком и оранжевыми щечками",
        uz: "Sariq tojli va olovrang yonoqli Korella Nimfa (Nymphicus hollandicus)",
        en: "Cockatiel (Nymphicus hollandicus) displaying its golden crest and orange cheek patches",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Кореллы (Нимфы) справа на темном фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "30–33 см (половина длины — длинный ступенчатый хвост)",
      uz: "30–33 sm (yarmini uzun pog‘onali dum tashkil etadi)",
      en: "30–33 cm (half of which is the long graduated tail)",
    },
    wingspan: {
      ru: "45–50 см",
      uz: "45–50 sm",
      en: "45–50 cm",
    },
    weight: {
      ru: "85–115 г",
      uz: "85–115 g",
      en: "85–115 g",
    },
    lifespan: {
      ru: "18–25 лет (при грамотном рационе нередко до 28–30 лет)",
      uz: "18–25 yil (to‘g‘ri parvarishda 28–30 yilgacha)",
      en: "18–25 years (up to 28–30 years with optimal pellet-and-sprout nutrition)",
    },
    isMonotypic: true,
    subspeciesMode: "mutations",
    subspeciesOverview: {
      ru: "Монотипичный вид — природных географических подвидов не имеет (кочующие стаи свободно перемешиваются по всей Австралии). ЧЕМ ЦВЕТОВАЯ МУТАЦИЯ ОТЛИЧАЕТСЯ ОТ ПОДВИДА: подвид — это изолированная в природе географическая популяция со своими эволюционными чертами, тогда как цветовая мутация — это закреплённое заводчиками наследственное изменение пигментов (меланина и пситтакофульвина) внутри одного и того же вида Nymphicus hollandicus:",
      uz: "Monotipik tur — tabiatda kenja turlari yo‘q. MUTATSIYA VA KENJA TUR FARQI: kenja tur yovvoyi tabiatning alohida hududida evolyutsiya davomida shakllanadi, rang mutatsiyasi esa uy sharoitida seleksionerlar mustahkamlagan pat pigmentlari (melanin va psittakofulvin) o‘zgarishidir:",
      en: "Monotypic species — no wild geographic subspecies exist. MUTATION VS. SUBSPECIES: a subspecies evolves naturally across isolated wild regions, whereas a color mutation is a heritable pigment variation (melanin or psittacofulvin) selectively bred within the single species Nymphicus hollandicus:",
    },
    subspeciesList: [
      {
        taxonOrMutation: "Wild-type Grey",
        commonTitle: {
          ru: "Природный серый окрас",
          uz: "Tabiiy kulrang",
          en: "Natural Wild-type Grey",
        },
        notes: {
          ru: "Дымчато-серый корпус с белым продольным зеркальцем на крыле. Выражен половой диморфизм: у взрослых самцов ярко-жёлтая лицевая маска и апельсиновые щёки, у самок — сероватое лицо и поперечная рябь под хвостом.",
          uz: "Kulrang tana va qanotda oq yo‘l. Voyaga yetgan narlarning yuzi yorqin sariq, modalarniki esa kulrangroq bo‘lib, dum ostida yo‘l-yo‘l chiziqlar saqlanadi.",
          en: "Slate-grey plumage with bold white wing flashes; adult males molt into bright yellow faces while females keep greyer faces and barred undertails.",
        },
      },
      {
        taxonOrMutation: "Lutino",
        commonTitle: {
          ru: "Лютино (Бело-жёлтая)",
          uz: "Lyutino (Oq-sariq)",
          en: "Lutino",
        },
        notes: {
          ru: "Полная редукция тёмного пигмента меланина при сохранении жёлто-оранжевых пситтакофульвинов: сливочно-белое оперение, солнечно-жёлтая голова с хохолком и яркие оранжевые щёчки.",
          uz: "Qora melanin pigmenti yo‘qolib, qaymoqrang-oq tana, sariq toj va yorqin to‘q sariq yonoqlar qoladi.",
          en: "Suppresses dark eumelanin while preserving carotenoids—yielding creamy-white plumage, golden crown, and vivid orange cheeks.",
        },
      },
      {
        taxonOrMutation: "Pearl / Opaline",
        commonTitle: {
          ru: "Перловый (Жемчужный)",
          uz: "Marvarid (Perloviy)",
          en: "Pearl (Opaline)",
        },
        notes: {
          ru: "Кружевной белый или золотистый «жемчужный» узор на спине и кроющих перьях крыльев. Интересный факт: у взрослых самцов после линьки перлушки постепенно исчезают, а у самок сохраняются всю жизнь.",
          uz: "Qanot va yelkada marvaridsimon naqshlar; voyaga yetgan narlarda tullashdan so‘ng bu naqsh tekis kulrangga o‘tadi, modalarda esa bir umr qoladi.",
          en: "Lacy white or yellow scalloping across the mantle and wings—retained lifelong by females while fading into solid grey in mature males.",
        },
      },
      {
        taxonOrMutation: "Whiteface",
        commonTitle: {
          ru: "Белолицый (Безщёкий)",
          uz: "Oq yuzli (Whiteface)",
          en: "Whiteface",
        },
        notes: {
          ru: "Полное отсутствие жёлтого и оранжевого пигментов: благородная монохромная гамма из графита, серебра и чисто-белой маски самца (при сочетании с лютино даёт полностью снежно-белую кореллу Альбино).",
          uz: "Sariq va olovrang pigment butunlay bo‘lmaydi — nafis kulrang-oq monoxrom ko‘rinish.",
          en: "Eliminates all yellow and orange pigment, creating a crisp charcoal-and-snow monochrome palette without orange cheek spots.",
        },
      },
      {
        taxonOrMutation: "Cinnamon",
        commonTitle: {
          ru: "Корица (Циннамон)",
          uz: "Dolchinrang (Koritsa)",
          en: "Cinnamon",
        },
        notes: {
          ru: "Сцепленная с полом мутация, при которой чёрно-серые гранулы меланина заменяются тёплым кофейно-бежевым оттенком корицы.",
          uz: "To‘q kulrang patlar o‘rnini iliq qahva-dolchin tus egallaydigan nafis mutatsiya.",
          en: "Sex-linked mutation softening dark grey melanin into a warm mocha-cinnamon brown.",
        },
      },
      {
        taxonOrMutation: "Pied",
        commonTitle: {
          ru: "Пёстрый (Арлекин)",
          uz: "Chipor (Arlekin)",
          en: "Pied (Harlequin)",
        },
        notes: {
          ru: "Первая исторически закреплённая в США (1949 г.) мутация корелл: живописное чередование светлых белых/жёлтых и тёмных серых участков пера с уникальным рисунком у каждой птицы.",
          uz: "Oq-sariq va to‘q kulrang patlarning har bir qushda betakror joylashgan mozaik uyg‘unligi.",
          en: "The earliest established domestic cockatiel mutation (1949), producing unique symmetrical or mosaic patches of light and dark plumage.",
        },
      },
    ],
    noiseLevel: 2,
    careDifficulty: 2,
    socialityScore: 4,
    talkingAbility: 3,
    plumageSignature: [
      {
        ru: "Молекулярная генетика однозначно подтверждает принадлежность кореллы к семейству Какаду (Cacatuidae): подвижный хохол, пудровые пуховые перья, характерное строение черепа и то, что оба родителя по очереди насиживают кладку",
        uz: "DNK tadqiqotlari korella to‘liq Cacatuidae (kakadular) oilasiga mansubligini tasdiqlaydi: harakatchan toj, pat kukuni va bosh suyagi tuzilishi aynan kakadularga xos",
        en: "Molecular phylogenetics confirms Cockatiels as true Cacatuidae—sharing an erectile crest, powder down, gall bladder, and shared male-female incubation",
      },
      {
        ru: "Самый быстрый по полёту представитель семейства какаду с заострёнными соколиными крыльями и длинным ступенчатым хвостом",
        uz: "Uchqur o‘tkir qanotlar va tana uzunligining yarmini tashkil etuvchi nafis uzun dum",
        en: "Streamlined nomadic flyer with pointed falcon-like wings and a long graduated tail",
      },
      {
        ru: "Маленький аккуратный клюв не способен нанести серьёзную травму или разрушить деревянную мебель, что делает вид самым безопасным для семей",
        uz: "Mitti va ehtiyotkor tumshug‘i mebelga zarar yetkazmaydi hamda qattiq tishlay olmaydi",
        en: "Gentle petite bill cannot splinter furniture or inflict severe bites, making it ideal for gentle households",
      },
    ],
    temperamentDeepDive: {
      ru: "Корелла — идеальная точка входа в мир какаду для городских квартир и семей с детьми школьного возраста. Она обладает всей нежностью большого какаду (обожает подставлять затылок и щёчки под почесывания), не издаёт оглушительных стадионных криков, прекрасно уживается в паре или небольшой стайке, а самцы кореллы знамениты виртуозным насвистыванием сложных мелодий из фильмов и игр. Важная особенность вида — склонность к ночным испугам («night frights») от резких теней или фар за окном, поэтому ночью рекомендуется оставлять мягкий тусклый ночник.",
      uz: "Korella — shahar kvartiralari va maktab yoshidagi farzandli oilalar uchun eng maqbul, muloyim va sokin kakadudir. Narlari murakkab kuylarni hushtakda ajoyib ijro etadi. Kechasi keskin soyadan cho‘chib ketmasligi («night frights») uchun xonada xira tungi chiroq qoldirish tavsiya etiladi.",
      en: "Offering authentic cockatoo head-scratch affection and charming whistled serenades (especially in males) at apartment-friendly volume, Cockatiels have one key quirk: occasional 'night frights' triggered by passing shadows, easily prevented with a dim nightlight.",
    },
    idealOwnerProfile: {
      ru: "Семьи, начинающие и опытные любители птиц в квартирах любого размера (за исключением людей с острой аллергией на перьевую пудру — кореллы, как и крупные какаду, производят мелкую пудру).",
      uz: "Har qanday kvartira uchun mos, tinch va mehribon hamroh izlayotgan oilalar (pat kukuniga kuchli allergiyasi bor insonlar bundan mustasno).",
      en: "First-time or seasoned keepers in apartments and family homes (noting that, like large cockatoos, Cockatiels do produce fine powder dander).",
    },
    dietAndCareSpecifics: {
      ru: "Клетка должна быть вытянута горизонтально (от 75 × 45 × 80 см, шаг прутьев 12–15 мм), чтобы птица не задевала длинным хвостом решётку. Не кормите кореллу одним сухим просом из пачки: здоровый рацион — это мелкие гранулы, пророщенное зерно (чумиза, канареечник, овёс, маш), тёмно-зелёная ботва, морковь, брокколи, запаренные злаки и сепия/минеральный камень (особенно важен кальций для самок).",
      uz: "Uzun dumi sinmasligi uchun kengroq qafas (kamida 75 × 45 × 80 sm, sim oralig‘i 12–15 mm), mayda granulalar, undirilgan donlar, ko‘katlar, sabzavotlar va mineral kalsiy toshi zarur.",
      en: "Choose a wide horizontal flight cage (75 × 45 × 80 cm+, 12–15 mm bar spacing) to protect long tail feathers, and feed fine pellets, sprouted millets/grains, leafy greens, and cuttlebone calcium rather than all-seed mixes.",
    },
  },

  // ==========================================================================
  // ГРУППА 5. ЧЁРНЫЕ И ТРАУРНЫЕ КАКАДУ (Calyptorhynchinae и род Probosciger)
  // ==========================================================================
  {
    id: "cockatoo-palm",
    slug: "palm-cockatoo",
    indexNumber: "14",
    groupId: "black_cockatoos",
    displayWord: "PROBOSCIGER",
    chromaticColors: ["#EF4444", "#475569", "#94A3B8"],
    themeAccent: "coral",
    name: {
      ru: "Чёрный пальмовый какаду",
      uz: "Qora palma kakadusi",
      en: "Palm Cockatoo (Goliath Cockatoo)",
    },
    shortName: {
      ru: "Чёрный пальмовый",
      uz: "Qora palma",
      en: "Palm Cockatoo",
    },
    heroHeadline: {
      ru: "ЧЁРНЫЙ ГОЛИАФ\nТРОПИЧЕСКОЙ ПАПУА",
      uz: "YANGI GVINEYANING\nQORA GOLIAT QIROLl",
      en: "DRUMMING TITAN OF\nNEW GUINEA & CAPE YORK",
    },
    latinName: "Probosciger aterrimus",
    synonyms: {
      ru: "Пальмовый какаду, какаду-голиаф, аратинговый (аровидный) какаду, большой чёрный какаду",
      uz: "Palma kakadusi, Goliat kakadusi, katta qora kakadu",
      en: "Goliath cockatoo, great black palm cockatoo, black macaw (historical)",
    },
    searchTags: {
      ru: ["черный пальмовый какаду", "пальмовый какаду", "голиаф", "аратинговый какаду", "probosciger aterrimus", "goliath", "palm cockatoo"],
      uz: ["qora palma kakadusi", "palma kakadusi", "goliat kakadusi", "probosciger aterrimus"],
      en: ["palm cockatoo", "black palm cockatoo", "goliath cockatoo", "probosciger aterrimus"],
    },
    originRegion: {
      ru: "Влажные тропические леса Новой Гвинеи, островов Ару и крайней северной оконечности Австралии (полуостров Кейп-Йорк)",
      uz: "Yangi Gvineya, Aru orollari va Avstraliya shimolidagi Keyp-York yarim oroli yomg‘irli o‘rmonlari",
      en: "Lowland rainforests of New Guinea, Aru Islands & Australia's northern Cape York Peninsula",
    },
    conservationStatus: {
      ru: "МСОП (IUCN): NT (Близок к уязвимому положению; с 2023 г. повышен с LC) • CITES: Приложение I",
      uz: "IUCN: NT (Zaif holatga yaqin) • CITES: I ilova (eng qat’iy muhofaza)",
      en: "IUCN: NT (Near Threatened) • CITES: Appendix I (strictest international protection)",
    },
    heroQuote: {
      ru: "Абсолютный аристократ и уникум мировой орнитологии: дымчато-чёрный гигант с алыми щеками, способный вытачивать из ветки барабанную палочку и отбивать ритмичную музыку по стволу дерева.",
      uz: "Jahon ornitologiyasining eng noyob mo‘jizasi: yonoqlari hayajondan qizaruvchi qora gigant bo‘lib, shoxdan baraban tayoqchasi yasab daraxt tanasida ritm chala oladigan yagona qushdir.",
      en: "A marvel of evolutionary biology—smoke-black plumage, blushing crimson cheeks, a nut-shearing bill rivaling the Hyacinth Macaw, and the only wild bird that crafts wooden drumsticks to play rhythmic percussion.",
    },
    heroImage: {
      src: "/images/guides/cockatoo/palm-cockatoo-hero.jpg",
      alt: {
        ru: "Чёрный пальмовый какаду (Probosciger aterrimus) с длинным саблевидным хохлом и ярко-алыми щеками",
        uz: "Qora palma kakadusi (Probosciger aterrimus) baland qora toji va qizil yonoqlari bilan",
        en: "Black Palm Cockatoo (Probosciger aterrimus) showing its sweeping crest, colossal bill, and crimson cheeks",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Чёрного пальмового какаду справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "51–64 см (по подвидам)",
      uz: "51–64 sm (kenja turiga ko‘ra)",
      en: "51–64 cm (subspecies dependent)",
    },
    wingspan: {
      ru: "95–115 см",
      uz: "95–115 sm",
      en: "95–115 cm",
    },
    weight: {
      ru: "650–1200 г",
      uz: "650–1200 g",
      en: "650–1200 g",
    },
    lifespan: {
      ru: "60–90 лет",
      uz: "60–90 yil",
      en: "60–90 years",
    },
    isMonotypic: false,
    subspeciesMode: "subspecies",
    subspeciesOverview: {
      ru: "Единственный вид подсемейства/трибы Microglossini. Выделяют 3 основных географических подвида (иногда дополнительно обособляют P. a. macgillivrayi):",
      uz: "Probosciger urug‘ining yagona vakili bo‘lib, o‘lchami va toj patlari kengligi bilan farqlanuvchi 3 ta asosiy kenja turga bo‘linadi:",
      en: "Sole member of genus Probosciger, structured across 3 primary recognized subspecies (with Cape York/southern New Guinea birds sometimes separated as P. a. macgillivrayi):",
    },
    subspeciesList: [
      {
        taxonOrMutation: "Probosciger aterrimus goliath",
        commonTitle: {
          ru: "Какаду-голиаф",
          uz: "Goliat palma kakadusi",
          en: "Goliath Palm Cockatoo",
        },
        notes: {
          ru: "Западные острова Папуа и центральная Новая Гвинея. Самый крупный представитель всего семейства какаду (до 60–64 см, вес свыше 1–1.1 кг) с исполинским серповидным клювом и огромным хохлом.",
          uz: "G‘arbiy va markaziy Yangi Gvineya shakli — butun kakadular oilasining eng yirik vakili (60–64 sm, 1.1 kg gacha).",
          en: "Western Papuan islands & central New Guinea; largest of all cockatoos (60–64 cm, up to 1.2 kg) with the most massive bill.",
        },
      },
      {
        taxonOrMutation: "Probosciger aterrimus aterrimus",
        commonTitle: {
          ru: "Австралийский номинативный (Мыса Йорк и Ару)",
          uz: "Avstraliya / Keyp-York nominativ kenja turi",
          en: "Australian / Cape York Nominate",
        },
        notes: {
          ru: "Острова Ару и полуостров Кейп-Йорк на севере Австралии; заметно компактнее и изящнее голиафа (51–56 см, 650–850 г).",
          uz: "Aru orollari va Shimoliy Avstraliyaning Keyp-York yarim orolida tarqalgan; Goliatdan sezilarli ixchamroq (51–56 sm).",
          en: "Aru Islands and northern Australia's Cape York; noticeably more compact (51–56 cm) than Goliath.",
        },
      },
      {
        taxonOrMutation: "Probosciger aterrimus stenolophus",
        commonTitle: {
          ru: "Северный новогвинейский",
          uz: "Shimoliy Yangi Gvineya kenja turi",
          en: "Northern New Guinea Palm Cockatoo",
        },
        notes: {
          ru: "Северное побережье Новой Гвинеи (от залива Гелвинк до востока Папуа). По внушительным размерам равен подвиду goliath, но отличается значительно более узкими лентовидными перьями хохла.",
          uz: "Shimoliy Yangi Gvineya shakli: o‘lchami Goliatdek yirik, ammo boshidagi toj patlari sezilarli ingichkaroq.",
          en: "Northern New Guinea coast; matches P. a. goliath in impressive stature while sporting distinctly narrower ribbon-like crest plumes.",
        },
      },
    ],
    noiseLevel: 4,
    careDifficulty: 5,
    socialityScore: 4,
    talkingAbility: 2,
    plumageSignature: [
      {
        ru: "Угольно-чёрное оперение, которое за счёт тончайшего налёта пудры приобретает благородный дымчато-сланцевый («припудренный графит») оттенок",
        uz: "Yupqa tabiiy kukun tufayli nafis tutun-grafit jilo oladigan ko‘mirdek qora patlar",
        en: "Jet-black plumage softened to a velvety smoky-slate sheen by a fine dusting of powder down",
      },
      {
        ru: "Неоперённые ярко-алые щёки, меняющие цвет от бледно-розового до густо-малинового в зависимости от волнения, температуры и здоровья птицы",
        uz: "Qushning hayajoni va salomatligiga qarab och pushtidan to‘q qirmizi ranggacha o‘zgaruvchi patsiz yonoqlar",
        en: "Bare crimson cheek patches that flush deeper scarlet with excitement or pale visibly if stressed or unwell",
      },
      {
        ru: "Второй по величине клюв в отряде попугаеобразных (после гиацинтового ара): верхняя и нижняя челюсти не смыкаются полностью, позволяя языку с роговым кончиком извлекать ядра твердейших орехов канариума",
        uz: "Giatsint aradan keyingi eng ulkan tumshuq: yuqori va pastki jag‘lar orasidagi ochiq tirqish qattiq yong‘oq mag‘zini til yordamida olishga xizmat qiladi",
        en: "Second largest bill of any parrot (after the Hyacinth Macaw)—mandibles meet only at a shearing point so the red-and-black tipped tongue can extract rock-hard canarium kernels",
      },
    ],
    temperamentDeepDive: {
      ru: "Чёрный пальмовый какаду — редчайший и один из самых дорогих попугаев планеты (в природе пара выращивает всего одного птенца раз в 2 года!). В отличие от «плюшевых» белых какаду, это величественный, спокойный индивидуалист: он не навязывается для бесконечных объятий, перемещается медленно и грациозно, общается глубокими гортанными свистами и слогом «Хеллоу!», а самцы обладают уникальным в животном мире инстинктом — отламывают крепкую ветку, обтачивают её до формы барабанной палочки и выстукивают индивидуальный авторский ритм. Требует экспертного уровня содержания.",
      uz: "Qora palma kakadusi — sayyoramizdagi eng noyob va qimmatbaho qushlardan biri (tabiatda 2 yilda bittagina polapon ochadi). U oq kakadulardek yopishqoq emas, balki vazmin, ulug‘vor va faqat juda tajribali mutaxassislar qo‘lida saqlanadigan murakkab turdir.",
      en: "Among the rarest birds in private aviculture (laying just one egg every two years), Palm Cockatoos are dignified, unhurried thinkers rather than lap-cuddling Umbrellas—communicating with resonant whistles, rhythmic foot/stick drumming, and requiring master-level husbandry.",
    },
    idealOwnerProfile: {
      ru: "Только эксперты мирового уровня, специализированные питомники и частные резиденции с просторными вольерами из нержавеющей стали и доступом к специализированному высокоэнергетическому рациону (строго с полным пакетом CITES I).",
      uz: "Faqat CITES I hujjatlari, zanglamas po‘latdan qurilgan ulkan volyer va maxsus yong‘oqli ratsion ta’minlay oladigan yuqori malakali mutaxassislar uchun.",
      en: "Exclusively master aviculturists with room-sized heavy stainless-steel aviaries, specialized high-lipid nut diets, and verified CITES Appendix I documentation.",
    },
    dietAndCareSpecifics: {
      ru: "ВАЖНОЕ ОТЛИЧИЕ ОТ БЕЛЫХ КАКАДУ: рацион пальмового какаду ближе к гиацинтовому ара, чем к Cacatua! В природе он питается высокожирными семенами пандануса и орехами канариума, поэтому на обезжиренной диете теряет массу. Основа в неволе — специализированные высокоэнергетические гранулы (для пальмовых какаду / гиацинтовых ара), орехи в твёрдой скорлупе (грецкий, макадамия, миндаль, бразильский, кедровый), гранат, инжир, папайя, овощи и толстые ветки для стачивания клюва.",
      uz: "OQ KAKADULARDAN TUBDAN FARQ QILADI: palma kakadusining ratsioni Giatsint araga yaqin! Unga yuqori quvvatli maxsus granulalar, qattiq po‘choqli yong‘oqlar (makadamiya, yong‘oq, bodom, kedr), anor, anjir va qalin daraxt shoxlari zarur.",
      en: "OPPOSITE OF WHITE COCKATOOS: Palm Cockatoos share nutritional needs with Hyacinth Macaws rather than lean-diet corellas—requiring specialized high-energy pellets, hard-shelled nuts (macadamia, walnut, almond, pine nuts) for mandible exercise, tropical fruits, and dark vegetables.",
    },
  },
  {
    id: "cockatoo-red-tailed-black",
    slug: "red-tailed-black",
    indexNumber: "15",
    groupId: "black_cockatoos",
    displayWord: "CALYPTORHYNCHUS",
    chromaticColors: ["#EF4444", "#FACC15", "#334155"],
    themeAccent: "coral",
    name: {
      ru: "Краснохвостый траурный какаду",
      uz: "Qizil dumli qora (motamsaro) kakadu",
      en: "Red-tailed Black Cockatoo (Banksian)",
    },
    shortName: {
      ru: "Краснохвостый траурный",
      uz: "Qizil dumli qora",
      en: "Red-tailed Black",
    },
    heroHeadline: {
      ru: "ЗВЁЗДНАЯ НОЧЬ И АЛЫЙ ШЛЕЙФ\nАВСТРАЛИИ",
      uz: "YULDUZLI TUN VA ALVON\nDUMLI AVSTRALIYA AFSONASI",
      en: "STARLIT PLUMAGE &\nCRIMSON TAIL PANELS",
    },
    latinName: "Calyptorhynchus banksii",
    synonyms: {
      ru: "Чёрный какаду Бэнкса, краснохвостый чёрный какаду, траурный какаду Бэнкса",
      uz: "Benks qora kakadusi, qizil dumli motamsaro kakadu",
      en: "Banksian cockatoo, Banks' black cockatoo",
    },
    searchTags: {
      ru: ["краснохвостый траурный какаду", "траурный какаду", "черный какаду бэнкса", "calyptorhynchus banksii", "macrorhynchus", "samueli", "red-tailed black cockatoo"],
      uz: ["qizil dumli qora kakadu", "benks kakadusi", "motamsaro kakadu", "calyptorhynchus banksii"],
      en: ["red-tailed black cockatoo", "banksian cockatoo", "calyptorhynchus banksii", "macrorhynchus", "samueli"],
    },
    originRegion: {
      ru: "Эвкалиптовые леса, саванны и речные долины северной, западной, центральной и восточной Австралии",
      uz: "Avstraliyaning evkalipt o‘rmonlari, savannalari va daryo vodiylari",
      en: "Eucalyptus forests, tropical woodlands & inland river courses across mainland Australia",
    },
    conservationStatus: {
      ru: "МСОП (IUCN): LC в целом по виду (юго-восточный подвид C. b. graptogyne — под угрозой исчезновения в Австралии) • CITES: Приложение II",
      uz: "IUCN: LC (ayrim mahalliy kenja turlari Avstraliyada qat’iy himoyada) • CITES: II ilova",
      en: "IUCN: LC overall (southeastern race C. b. graptogyne nationally Endangered in Australia) • CITES: Appendix II",
    },
    heroQuote: {
      ru: "Величественный чёрный какаду без перьевой пыли: у самца при раскрытии хвоста вспыхивают два алых полотна, а оперение самки усыпано сотнями золотистых «звёзд».",
      uz: "Pat kukunisiz muhtasham qora kakadu: nari dumini yozganda yorqin alvon chiziqlar chaqnaydi, modasining qora patlari esa oltinrang «yulduzchalar» bilan bezalgan.",
      en: "Australia's iconic low-dander black cockatoo—males flash solid crimson tail panels in flight while females wear a constellation of golden-yellow stars across midnight feathers.",
    },
    heroImage: {
      src: "/images/guides/cockatoo/red-tailed-black-hero.jpg",
      alt: {
        ru: "Краснохвостый траурный какаду (Calyptorhynchus banksii) с черным шлемовидным хохлом и алыми панелями на хвосте",
        uz: "Qizil dumli qora Benks kakadusi (Calyptorhynchus banksii) qora toji va alvon dumi bilan",
        en: "Red-tailed Black Cockatoo (Calyptorhynchus banksii) showcasing glossy black crest and bright red tail panels",
      },
      aspectRatio: "16:9",
      formatHint: "16:9 портрет Краснохвостого траурного какаду справа на фоне #06110D (1920×1080 px)",
    },
    bodyLength: {
      ru: "50–62 см (по подвидам)",
      uz: "50–62 sm (kenja turiga ko‘ra)",
      en: "50–62 cm (subspecies dependent)",
    },
    wingspan: {
      ru: "100–115 см",
      uz: "100–115 sm",
      en: "100–115 cm",
    },
    weight: {
      ru: "570–900 г",
      uz: "570–900 g",
      en: "570–900 g",
    },
    lifespan: {
      ru: "50–70+ лет",
      uz: "50–70+ yil",
      en: "50–70+ years",
    },
    isMonotypic: false,
    subspeciesMode: "subspecies",
    subspeciesOverview: {
      ru: "Описано 5 географических подвидов Австралии; ключевые формы, различающиеся общими габаритами и массивностью клюва:",
      uz: "Avstraliyada 5 ta kenja turi tavsiflangan bo‘lib, o‘lchami va tumshuq tuzilishi bilan farqlanadigan asosiy shakllari quyidagilar:",
      en: "Five Australian subspecies are recognized; the primary forms distinguished by body scale and bill morphology include:",
    },
    subspeciesList: [
      {
        taxonOrMutation: "Calyptorhynchus banksii banksii",
        commonTitle: {
          ru: "Восточноавстралийский номинативный",
          uz: "Sharqiy Avstraliya nominativ kenja turi",
          en: "Eastern Red-tailed Black (Nominate)",
        },
        notes: {
          ru: "Крупная лесная форма Квинсленда и крайнего севера Нового Южного Уэльса (58–62 см, до 850–900 г) с высоким округлым шлемовидным хохлом.",
          uz: "Kvinslend o‘rmonlarida tarqalgan yirik shakl (58–62 sm, 850–900 g gacha).",
          en: "Large forest subspecies of Queensland and northernmost New South Wales (58–62 cm, up to 900 g).",
        },
      },
      {
        taxonOrMutation: "Calyptorhynchus banksii macrorhynchus",
        commonTitle: {
          ru: "Северный большеклювый",
          uz: "Shimoliy yirik tumshuqli kenja turi",
          en: "Great-billed / Northern Red-tailed Black",
        },
        notes: {
          ru: "Тропический север Австралии (Арнем-Ленд, Кимберли). Сопоставим по крупному размеру с номинативным, отличается особенно широким, тяжёлым клювом; у самок на хвосте меньше красного оттенка.",
          uz: "Shimoliy Avstraliyaning yirik va juda keng, og‘ir tumshuqli shakli.",
          en: "Tropical northern Australia; large-bodied with a notably broad, heavy seed-cracking bill and paler yellow tail barring in females.",
        },
      },
      {
        taxonOrMutation: "Calyptorhynchus banksii samueli",
        commonTitle: {
          ru: "Центральноавстралийский малый",
          uz: "Markaziy Avstraliya kichik kenja turi",
          en: "Inland / Samuel's Red-tailed Black",
        },
        notes: {
          ru: "Речные долины засушливого центра и запада Австралии — самый компактный подвид (50–55 см, 570–730 г) с аккуратным пропорциональным клювом; наиболее распространён в зарубежных питомниках. (В самой Австралии также строго охраняются локальные лесные подвиды C. b. naso и C. b. graptogyne).",
          uz: "Ichki Avstraliya daryo vodiylarining eng ixcham kenja turi (50–55 sm, 570–730 g); Yevropa va xususiy pitomniklarda eng ko‘p uchraydigan shakl.",
          en: "Smallest, finer-billed inland riverine subspecies (50–55 cm, 570–730 g) and most frequent form in international aviculture (alongside conservation-protected Australian races C. b. naso and C. b. graptogyne).",
        },
      },
    ],
    noiseLevel: 4,
    careDifficulty: 5,
    socialityScore: 4,
    talkingAbility: 2,
    plumageSignature: [
      {
        ru: "Ярчайший половой диморфизм: взрослый самец полностью глянцево-чёрный с тёмно-серым клювом и двумя сплошными ярко-алыми панелями на хвосте",
        uz: "Erkak qush butunlay yaltiroq qop-qora bo‘lib, qoramtir tumshug‘i va dumida ikkita yaxlit yorqin alvon tasmalari bor",
        en: "Dramatic sexual dimorphism: adult males are glossy raven-black with a dark slate bill and solid crimson tail panels",
      },
      {
        ru: "Взрослая самка украшена сотнями золотисто-жёлтых точек-«звёзд» на голове, щеках и сгибе крыла, тонкой жёлто-оранжевой рябью на груди, полосатым жёлто-оранжевым хвостом и светлым костяным клювом",
        uz: "Urg‘ochisining bosh va qanotlarida oltin-sariq nuqtachalar («yulduzlar»), ko‘kragida yo‘l-yo‘l hoshiya, olovrang-sariq yo‘lli dum va och rangli tumshuq bo‘ladi",
        en: "Females feature starry golden-yellow spotting across head and wing coverts, fine orange-buff breast barring, barred orange-yellow tail panels, and a pale horn bill",
      },
      {
        ru: "В отличие от белых какаду, чёрные какаду рода Calyptorhynchus практически НЕ выделяют аллергенной перьевой пудры — их перо обладает естественным угольным глянцем",
        uz: "Oq kakadulardan farqli o‘laroq, qora kakadularda allergik pat kukuni deyarli ajralmaydi",
        en: "Unlike white Cacatua, Calyptorhynchus black cockatoos produce minimal powder down, maintaining a sleek metallic sheen",
      },
    ],
    temperamentDeepDive: {
      ru: "Из всех чёрных какаду краснохвостый траурный какаду Бэнкса наиболее успешно адаптируется к содержанию у опытных частных владельцев. Ручной выкормыш формирует невероятно нежную, спокойную и глубокую привязанность к человеку без нервной возбудимости и деструктивных истерик белых какаду. Его голос — мелодичный раскатистый металлический клич («крр-рри!»), напоминающий звук далёких просторов буша. Однако этой крупной длиннокрылой птице с размахом крыльев свыше метра категорически противопоказано тесное клеточное заточение: для здоровья крыльев и психики ей необходим полноценный пролётный вольер.",
      uz: "Qora kakadular ichida inson bilan eng muloyim va barqaror do‘stlashadigan tur: u oq kakadulardek asabiy emas, ammo qanot yozuvi 1 metrdan oshgani sababli tor qafasda emas, balki erkin uchish mumkin bo‘lgan keng volyerda saqlanishi shart.",
      en: "The gentlest and most adaptable of the black cockatoos when hand-reared—bonding with calm, soulful dignity free of white-cockatoo hyperactivity, yet strictly requiring true flight-aviary space for its meter-wide wingspan.",
    },
    idealOwnerProfile: {
      ru: "Опытные коллекционеры и владельцы загородных домов с просторными пролётными вольерами (от 3–4 метров в длину или выделенной птичьей комнатой), ценящие редкую аристократичную красоту и минимальное количество перьевой пыли.",
      uz: "Erkin parvoz uchun uzun volyer yoki alohida qush xonasi ajrata oladigan yuqori tajribali kolleksionerlar uchun.",
      en: "Seasoned aviculturists with multi-meter flight aviaries or dedicated bird rooms seeking rare, low-dander Australasian majesty.",
    },
    dietAndCareSpecifics: {
      ru: "Рацион с умеренно повышенным содержанием полезных растительных масел по сравнению с белыми какаду: качественные органические гранулы, миндаль, кедровые и грецкие орехи, семена тыквы, пророщенное зерно, гранат, зелёные шишки, стручковые овощи, брокколи и толстые свежие ветки с корой для ежедневной работы мощного клюва.",
      uz: "Oq kakadularga qaraganda foydali o‘simlik yog‘lariga biroz boyroq ratsion: sifatli granulalar, bodom, kedr va grek yong‘oqlari, qubbalar, undirilgan donlar, anor, sabzavotlar hamda qalin po‘stloqli shoxlar.",
      en: "Requires slightly higher healthy nut lipids than white Cacatua: combine formulated pellets and sprouted grains with almonds, pine nuts, walnuts, fresh seed cones, dark vegetables, and thick bark-on branches.",
    },
  },
];

export function getCockatooVarietyBySlug(
  slug: string
): CockatooVarietyGuide | undefined {
  return COCKATOO_VARIETIES.find((item) => item.slug === slug);
}

export function getCockatoosByGroup(
  groupId: CockatooGroupId
): CockatooVarietyGuide[] {
  return COCKATOO_VARIETIES.filter((item) => item.groupId === groupId);
}

export function getCockatooGroupMeta(
  groupId: CockatooGroupId
): CockatooGroupMeta | undefined {
  return COCKATOO_GROUPS.find((group) => group.id === groupId);
}
