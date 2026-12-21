// Starting content taken from the mockups in design/.
// Draft texts still need the client's approval (see design/HANDOFF.md).

export const images = {
  logo: { file: 'logo.png', alt: 'Logo Żłobka Stacja Marzeń' },
  hero: { file: 'hero.jpg', alt: 'Chłopiec bawi się drewnianą kolejką', focalX: 35 },
  about: { file: 'g1.jpg', alt: 'Zabawki w sali żłobka' },
  hall: { file: 'p07.jpg', alt: 'Sala zabaw z muralem Stacja Marzeń' },
  corridor: { file: 'p08.jpg', alt: 'Korytarz z malowidłem lasu i pociągu' },
  train: { file: 'p11.jpg', alt: 'Drewniana kolejka na zielonym dywanie' },
} as const

export const comingSoonPages = [
  { slug: 'zajecia', title: 'Zajęcia' },
  { slug: 'oferta-dodatkowa', title: 'Oferta dodatkowa' },
  { slug: 'zdjecia', title: 'Z życia żłobka' },
  { slug: 'zdjecia-placowki', title: 'Zdjęcia placówki' },
  { slug: 'plan-dnia', title: 'Plan dnia' },
  { slug: 'do-pobrania', title: 'Do pobrania' },
] as const

export type PageSlug = (typeof comingSoonPages)[number]['slug']

export const siteSettings = {
  siteName: 'Żłobek\nStacja Marzeń',
  phone: '735 66 41 41',
  address: 'ul. Różana 4/6, Wrocław',
  email: 'zlobek.stacjamarzen@gmail.com',
  facebookName: 'ZlobekStacjaMarzen',
  facebookUrl: 'https://www.facebook.com/ZlobekStacjaMarzen',
  instagramName: 'zlobek.stacjamarzen',
  instagramUrl: 'https://www.instagram.com/zlobek.stacjamarzen',
}

export const aboutParagraphs = [
  'Żłobek Stacja Marzeń to nowa, niepubliczna placówka, lecz doświadczona, zgrana i kreatywna kadra pedagogiczna. Sprawujemy opiekę nad dziećmi w wieku od 1 roku życia do lat 3. Stawiamy na bezpieczeństwo i wszechstronny rozwój.',
  'Naszym zdaniem dzieci najlepiej poznają świat poprzez doświadczanie oraz zabawę. W działaniu kładziemy dużą uwagę na codzienne, różnorodne zajęcia, które obejmują wszelkie strefy rozwoju.',
  'Stacja Marzeń to nie tylko żłobek. Poza godzinami pracy organizujemy zajęcia dodatkowe, a także imprezy urodzinowe dla dzieci spoza placówki.',
]

export const features = [
  { icon: 'people', title: 'Małe grupy', description: 'Więcej uwagi dla każdego malucha.' },
  {
    icon: 'star',
    title: 'Doświadczona kadra',
    description: 'Zgrana i kreatywna kadra pedagogiczna.',
  },
  {
    icon: 'shield',
    title: 'Bezpieczeństwo',
    description: 'Stawiamy na bezpieczeństwo i wszechstronny rozwój.',
  },
  {
    icon: 'leaf',
    title: 'Spacery i zielona okolica',
    description: 'Wyjścia poza teren placówki dostarczają wielu wrażeń.',
  },
  {
    icon: 'gift',
    title: 'Święta i bale tematyczne',
    description: 'Świętujemy ważne chwile i urodzinki.',
  },
  {
    icon: 'pin',
    title: 'Zajęcia dodatkowe',
    description: 'Różnorodne zajęcia także poza godzinami pracy żłobka.',
  },
] as const

// Content taken from design/adaptacja.html. `linkTo` on a step is a page slug from
// comingSoonPages/AllPageSlug, resolved to a real page reference when seeding.
export const adaptationGuide = {
  heading: 'Adaptacja',
  intro:
    'Drogi Rodzicu, wiemy że bardzo troszczysz się o swoje dziecko i chcesz, aby adaptacja przebiegła jak najbardziej łagodnie i sprawnie. Przygotowałyśmy dla Ciebie mały przewodnik po procesie adaptacji.',
  introNote:
    'Treść do potwierdzenia przez klienta — zdjęcia z obecnej strony jeszcze nie zostały dobrane do tej wersji.',
  sections: [
    {
      heading: 'Czym jest adaptacja?',
      body: 'Adaptacja to proces wzajemnego poznawania się dziecka, rodziców oraz opiekunów, nawiązywania relacji i budowania zaufania.',
    },
    {
      heading: 'Ile trwa i od czego zależy?',
      body: [
        'Nie ma złotej reguły określającej czas i formę idealnej, łagodnej adaptacji. Dla jednych dzieci jest krótka, dla innych dłuższa — czas nie ma tu zasadniczego znaczenia.',
        'Warto zaplanować start adaptacji tak, aby nie pokrywał się z powrotem rodzica do pracy — pomoże to uniknąć natłoku nowości w życiu malucha.',
        'Na początku dziecko może częściej chorować, ponieważ proces nabywania odporności zachodzi długofalowo.',
        'Przebieg adaptacji zależy przede wszystkim od charakterów wszystkich zaangażowanych osób, dlatego dostosowujemy ją do aktualnych potrzeb dziecka.',
      ].join('\n'),
    },
  ],
  tipsHeading: 'Rady na czas adaptacji',
  tips: [
    'Przede wszystkim pozytywne nastawienie 🙂 — dzieci wyczuwają nastroje dorosłych. Wytłumacz dziecku, że idzie do żłobka, aby poznać inne dzieci i ciocie.',
    'Przy pożegnaniu uśmiechnij się szczerze i nie przedłużaj rozstania. Wprowadźcie swój rytuał pożegnania, np. „przytulas, buziak w czoło, kocham Cię” albo narysowanie serduszka na dłoni.',
    'Dziecko, które już chodzi, powinno wejść do sali o własnych siłach, a nie być wnoszone na rękach — rozstanie będzie wtedy łagodniejsze.',
    'Unikaj zwrotów typu „zaraz wrócę” czy „zostajesz tylko na chwilę”. Zamiast tego używaj konkretnych ram czasowych, np. „przyjdę po zupie”, „odbiorę Cię po drzemce”.',
    'Start w żłobku to nie najlepszy moment na inne duże zmiany. Jeśli dziecko jest karmione piersią lub korzysta ze smoczka, poczekaj z odstawieniem do czasu zakończenia adaptacji, aby nie narażać malucha na niepotrzebne przeżycia.',
  ],
  scheduleHeading: 'Jak wygląda adaptacja u nas?',
  scheduleDays: [
    { label: 'Pierwszy dzień', text: 'Dziecko zostaje na sali około 30 minut wraz z rodzicem.' },
    {
      label: 'Drugi dzień',
      text: 'W zależności od tego, jak przebiegał pierwszy dzień oraz wejście na salę, dziecko zostaje na około 60 minut.',
    },
    {
      label: 'Trzeci dzień',
      text: 'Dziecko zostaje na około 2 godziny, aby mieć czas na poznawanie przestrzeni oraz rówieśników.',
    },
    {
      label: 'Kolejne dni',
      text: 'Wydłużanie czasu dostosowane jest indywidualnie, w zależności od gotowości dziecka — dziecko zostaje na zupę, drzemkę, śniadanie i drugie danie, aby poznać rytm dnia, rówieśników i ciocie.',
    },
  ],
  scheduleNote:
    'Drogi Rodzicu, pamiętaj, że proces adaptacji w każdym przypadku jest inny i dostosowywany do gotowości i potrzeb dziecka.',
  stepsHeading: '3 kroki poprzedzające adaptację',
  steps: [
    {
      title: 'Wyprawka',
      description: 'Przygotuj wyprawkę dla swojego dziecka.',
      linkLabel: 'Wyprawka znajduje się tutaj.',
      linkTo: 'do-pobrania',
    },
    {
      title: 'Ankieta',
      description: 'Wypełnij ankietę informacyjną o dziecku.',
      linkLabel: 'Ankieta znajduje się tutaj.',
      linkTo: 'do-pobrania',
    },
    {
      title: 'Pytania',
      description:
        'W ferworze emocji podczas adaptacji łatwo zapomnieć o poruszeniu niektórych kwestii, dlatego najlepiej zapisz sobie wszelkie pytania.',
    },
  ] as { title: string; description: string; linkLabel?: string; linkTo?: PageSlug }[],
}

// Content taken from design/cennik.html. `linkTo`/`ctaLabel` are resolved to a real
// page reference and link label when seeding, same convention as adaptationGuide's steps.
export const pricing = {
  heading: 'Cennik',
  intro:
    'Przejrzyste opłaty za pobyt dziecka w żłobku. Rodzice mogą skorzystać z dwóch form dofinansowania, dzięki którym czesne jest znacznie niższe.',
  priceItems: [
    {
      title: 'Czesne miesięczne',
      description: 'Pełna stawka, bez dofinansowania',
      price: '2200 zł',
    },
    {
      title: 'Czesne z dofinansowaniem',
      description: 'Z programem „Aktywnie w żłobku” (ZUS) i dotacją Gminy Wrocław',
      price: '300 zł/miesięcznie',
      highlighted: true,
    },
    {
      title: 'Opłata roczna (jednorazowa)',
      description:
        'Na poczet kosztów zakupu pomocy dydaktycznych oraz artykułów edukacyjno-plastycznych na cały rok szkolny',
      price: '600 zł',
    },
    {
      title: 'Godziny adaptacyjne',
      description: 'Dodatkowy czas na oswojenie się dziecka z żłobkiem przed zapisem',
      price: '30 zł/h',
    },
    {
      title: 'Spóźniony odbiór dziecka',
      description: 'Za każdą rozpoczętą godzinę po godzinach pracy placówki',
      price: '50 zł/h',
    },
  ],
  dietsHeading: 'Wyżywienie',
  dietsIntro:
    'Wyżywienie dzienne obejmuje śniadanie, zupę, drugie danie i podwieczorek. Ceny według cennika dostawcy cateringu.',
  diets: [
    { name: 'Podstawowa', price: '21,5' },
    { name: 'Bezmleczna', price: '23,5' },
    { name: 'Wegetariańska', price: '23,5' },
    { name: 'Bezjajeczna', price: '23,5' },
    { name: 'Bezglutenowa', price: '24,5' },
  ],
  subsidiesHeading: 'Dofinansowania',
  subsidiesIntro:
    'Rodzice mogą skorzystać z dwóch form dofinansowania opłaty za pobyt dziecka w żłobku:',
  subsidies: [
    { amount: '1500 zł/mies.', label: 'Świadczenie „Aktywnie w żłobku” z ZUS' },
    { amount: '400 zł/mies.', label: 'Dofinansowanie z Gminy Wrocław' },
  ],
  subsidiesNote:
    'Dotacja z Gminy Wrocław dotyczy sprawowania opieki nad dziećmi w żłobku Stacja Marzeń, ul. Różana 4/6, Wrocław.',
  footnote:
    'Nadzór nad placówkami opieki nad dziećmi do lat 3 sprawuje Wydział Zdrowia i Spraw Społecznych Urzędu Miejskiego Wrocławia, tel. 71 777 77 60, e-mail: wzd@um.wroc.pl.',
  ctaLabel: 'Zapisz dziecko',
  linkTo: 'rekrutacja' as const,
}

export const recruitmentForm = {
  title: 'Formularz rekrutacyjny',
  heading: 'Zapisz dziecko do żłobka',
  description:
    'Wypełnij krótki formularz, a oddzwonimy, żeby umówić się na wizytę. Możesz też zadzwonić od razu.',
  // Placeholder wording: the client still needs to confirm the exact RODO consent text.
  consentLabel:
    'Wyrażam zgodę na przetwarzanie danych osobowych podanych w formularzu w celu rozpatrzenia zgłoszenia rekrutacyjnego (treść zgody do potwierdzenia przez klienta).',
  confirmationParagraphs: [
    'Dziękujemy za zgłoszenie!',
    'Skontaktujemy się wkrótce, aby umówić się na wizytę w żłobku.',
  ],
  notificationSubject: 'Nowe zgłoszenie rekrutacyjne – {{childName}}',
  notificationParagraph:
    'Nowe zgłoszenie rekrutacyjne: {{parentName}}, tel. {{phone}}, e-mail {{email}}. Dziecko: {{childName}}, data urodzenia: {{childBirthDate}}. Przewidywany termin rozpoczęcia opieki: {{startDate}}.',
}

// Real Google reviews. The first three are shown on the home page.
export const reviews = [
  {
    name: 'Katarzyna',
    text: 'Polecam z całego serca! Panie wychowawczynie to profesjonalne i ciepłe osoby, dzieci je uwielbiają. Placówka zarządzana w przemyślany sposób, jest czysto i bezpiecznie.',
  },
  {
    name: 'Donata',
    text: 'Dzieci zaklimatyzują się w żłobku bardzo szybko, a to dzięki tym wspaniałym ciociom, ich troskliwej opiece, zaangażowaniu i wsparciu.',
  },
  {
    name: 'Monika',
    text: 'Cudowne Ciocie, profesjonalna opieka i przyjazna atmosfera. Jestem bardzo zadowolona z opieki nad moim dzieckiem.',
  },
  {
    name: 'Monika O.',
    text: 'Ciocie to cudowne osoby, pełne zaangażowania i pasji, twórczych pomysłów i troski o maluszki. Dzieci są tutaj w najlepszych rękach, a rodzice otrzymują pełne wsparcie.',
  },
  {
    name: 'Piotr',
    text: 'Wszystko profesjonalnie, pełne zaangażowanie kadry w opiekę nad dziećmi. Przemyślane zajęcia, które zainteresują nawet najbardziej rozbrykane smyki.',
  },
  {
    name: 'Aleksandra',
    text: 'Są to cudowne, ciepłe, profesjonalne kobiety o wielkim sercu i wspaniałym usposobieniu. Ich praca to ich powołanie i największa pasja.',
  },
  {
    name: 'Joanna',
    text: 'Piękne wyremontowane wnętrza cieszą oczy. Polecam zaufać ciociom i samemu przekonać się, w jak cudownym miejscu jest ta placówka.',
  },
  {
    name: 'Olga',
    text: 'Serdecznie polecam! Pełen profesjonalizm i wspaniała przygoda dla dzieci każdego dnia.',
  },
  {
    name: 'Marta',
    text: 'Polecam z całego serca, super Ciocie z profesjonalnym podejściem i zaangażowaniem.',
  },
  { name: 'Magdalena', text: 'Cudowne miejsce dla maluszków! Polecam gorąco.' },
]
