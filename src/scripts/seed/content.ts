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

// All three comingSoon placeholders have real content now. adaptationGuide's steps
// below still link to the documents page by this slug, so the type stays for that.
export type PageSlug = 'do-pobrania'

// The gallery page's own wording. The events below it come from the `events` collection,
// filled in by `pnpm import:wp` or by hand in the admin panel.
export const galleryPage = {
  title: 'Z życia żłobka',
  heading: 'Z życia żłobka',
  intro: 'Kolaże z zajęć, świąt i spotkań. Kliknij, aby zobaczyć wydarzenie.',
}

// Taken from design/zdjecia-placowka.html. `large` there was a grid-row span of 2.
// The three photos already used elsewhere on the site (hall/corridor/train in `images`
// above) keep their existing alt text, so the seed script reuses those Media records
// instead of uploading the same file again under a second description.
export const facilityGalleryPage = {
  title: 'Zdjęcia placówki',
  heading: 'Nasza placówka',
  intro: 'Wybierz miejsce, a potem kliknij zdjęcie, aby je powiększyć.',
  photos: [
    { file: images.hall.file, alt: images.hall.alt, category: 'sale', large: true },
    { file: images.corridor.file, alt: images.corridor.alt, category: 'korytarz', large: false },
    { file: 'p14.jpg', alt: 'Pluszowy miś przy drewnianym płotku', category: 'sale', large: true },
    { file: images.train.file, alt: images.train.alt, category: 'sale', large: false },
    { file: 'p13.jpg', alt: 'Sala zabaw z namiotem', category: 'sale', large: true },
    {
      file: 'p10.jpg',
      alt: 'Korytarz z malowidłem lokomotywy',
      category: 'korytarz',
      large: false,
    },
    { file: 'p04.jpg', alt: 'Zielona sala zabaw', category: 'sale', large: false },
    {
      file: 'p06.jpg',
      alt: 'Napis „Stacja Marzeń” na ścianie korytarza',
      category: 'korytarz',
      large: false,
    },
    {
      file: 'p09.jpg',
      alt: 'Sala zabaw z regałami i stolikami',
      category: 'sale',
      large: false,
    },
    { file: 'p12.jpg', alt: 'Korytarz udekorowany balonami', category: 'korytarz', large: true },
    {
      file: 'p03.jpg',
      alt: 'Szatnia z kolorowymi szafkami dla dzieci',
      category: 'zaplecze',
      large: false,
    },
    { file: 'p05.jpg', alt: 'Duża sala zabaw ze stolikami', category: 'sale', large: false },
  ],
} as const

// Matches the live stacjamarzen.com/do-pobrania/ page and design/do-pobrania.html: the
// same 10 documents, same order. No files are uploaded by the seed script — the client
// adds the actual PDFs from the admin panel, so every row starts without a `file`.
export const documentsPage = {
  title: 'Do pobrania',
  heading: 'Do pobrania',
  intro: 'Dokumenty i formularze dla rodziców w jednym miejscu.',
  titles: [
    'Statut żłobka',
    'Regulamin żłobka',
    'RODO',
    'Regulamin monitoringu',
    'Zgoda na wykorzystanie wizerunku',
    'Kwestionariusz osobowy',
    'Ankieta',
    'Wyprawka',
    'Upoważnienie do odbioru dziecka',
    'Standardy Ochrony Małoletnich',
  ],
} as const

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

// Content taken from design/adaptacja.html. `linkTo` on a step is a page slug,
// resolved to a real page reference when seeding.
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

// Content taken from design/zajecia.html.
export const activities = {
  heading: 'Zajęcia',
  intro:
    'Codzienne zajęcia edukacyjne uzupełniamy o zajęcia dodatkowe, które wspierają rozwój dziecka na wielu płaszczyznach — od mowy i ruchu, po kontakt ze zwierzętami.',
  introNote:
    'Treść do potwierdzenia przez klienta — terminy, częstotliwość zajęć i nazwiska prowadzących nie są jeszcze podane na obecnej stronie.',
  items: [
    {
      title: 'Teatrzyk',
      text: 'Wprowadzenie dzieci w świat sztuki poprzez zabawy „na niby” przynosi im wiele korzyści — rozwija wyobraźnię, usprawnia mowę, uczy obserwacji i daje upust emocjom, a także pomaga odróżniać dobro od zła.',
    },
    {
      title: 'Alpakoterapia',
      text: 'Celem zajęć jest poprawa funkcjonowania dziecka w sferze społecznej, emocjonalnej, poznawczej i fizycznej. Dzieci, pod czujnym okiem terapeuty, karmią, przytulają i głaskają alpaki. Kontakt ze zwierzętami buduje pewność siebie i pomaga otworzyć się nieśmiałym dzieciom.',
    },
    {
      title: 'Dogoterapia',
      text: 'Zajęcia prowadzone są przez wykwalifikowanych instruktorów dogoterapii z udziałem odpowiednio przeszkolonych psów. Obecność psa poprawia nastrój, oswaja z dotykiem, daje poczucie bezpieczeństwa, wspiera słuch, wzrok i koncentrację, a także pomaga przełamać lęk przed psami.',
    },
    {
      title: 'Zajęcia logopedyczne',
      text: 'Terapia logopedyczna to zajęcia, które mają na celu skorygowanie nieprawidłowości w porozumiewaniu się. Obejmują ćwiczenia artykulacyjne i oddechowe oraz zabawy i ćwiczenia stymulujące rozwój mowy.',
    },
    {
      title: 'Zajęcia muzyczne',
      text: 'Zajęcia muzyczne wspierają rozwój słuchu, koordynacji ruchowej i poczucia rytmu, a także pobudzają wyobraźnię i kreatywność. Śpiew, zabawy rytmiczne i gra na prostych instrumentach pomagają w rozwoju mowy, koncentracji i współpracy z rówieśnikami.',
    },
    {
      title: 'Zajęcia muzyczno-taneczne',
      text: 'Zabawy muzyczno-taneczne wspierają rozwój na każdym etapie, budując sprawność ruchową, koordynację i orientację przestrzenną. Taniec rozwija też kreatywność, ekspresję i pewność siebie, a także niweluje skutki fizycznego zmęczenia, zmniejszając stres i napięcie.',
    },
    {
      title: 'Zajęcia sensoryczne',
      text: 'Zabawy sensoryczne bywają niecodzienne, ale dają dzieciom unikalne doświadczenia, których nie dają gotowe zabawki. Stymulują rozwój zmysłów, wpływają na umiejętności motoryczne oraz zdolności poznawcze, takie jak uwaga, pamięć i myślenie.',
    },
    {
      title: 'Język angielski',
      text: 'Nauka mówienia w języku angielskim ma bardzo dobry wpływ na pracę mózgu naszego dziecka, wspiera pamięć słownictwa i wyobraźnię, a także jest inwestycją w przyszłość malucha.',
    },
  ],
}

// Content taken from design/oferta-dodatkowa.html. The CTA keeps the mockup's target:
// the footer's #kontakt anchor on the home page, not the separate Kontakt page.
export const birthdayOffer = {
  heading: 'Oferta dodatkowa',
  tagline: 'Urodziny w Stacji Marzeń',
  intro:
    'Urodziny dziecka to dzień niezwykły zarówno dla solenizanta, jak i dla jego rodziców. W Stacji Marzeń sprawimy, że będzie to niezapomniany czas pełen uśmiechu i radości. Gwarantujemy świetną zabawę!',
  introExtra:
    'Imprezy urodzinowe organizujemy dla dzieci uczęszczających do Stacji Marzeń, w trakcie dnia żłobkowego. Ten sam pakiet można też zamówić na pożegnalne zakończenie żłobka.',
  introNote:
    'Treść do potwierdzenia przez klienta — cena pakietu nie jest jeszcze podana na obecnej stronie.',
  includesHeading: 'Pakiet urodzinowy obejmuje',
  includes: [
    'Impreza dla dzieci z grupy solenizanta',
    '2 godziny tematycznych zajęć: ruchowych, manualnych i edukacyjnych',
    'Tematyczny wystrój sali, stołu oraz balony',
    'Poczęstunek: woda, sok, owoce, suche przekąski',
    'Tymczasowe tatuaże',
    'Fotorelacja i filmik z imprezy',
    'Fotobudka (2 pamiątkowe zdjęcia na papierze fotograficznym)',
    'Balon helowy dla solenizanta',
    'Kartka urodzinowa handmade',
    'Dyplom pamiątkowy',
  ],
  stepsHeading: 'Jak zarezerwować urodziny?',
  steps: [
    'Wybierz swój pakiet urodzinowy z dostępnych na naszej stronie.',
    'Skontaktuj się z nami w celu rezerwacji urodzin.',
    'Zapoznaj się z zasadami organizacji imprezy urodzinowej.',
    'Baw się na najlepszej imprezie urodzinowej w okolicy!',
  ],
  ctaLabel: 'Skontaktuj się, aby zarezerwować',
  ctaUrl: '/#kontakt',
}

// Content taken from design/plan-dnia.html.
export const dailySchedule = {
  heading: 'Plan dnia',
  intro:
    'Każdy dzień w żłobku ma swój stały rytm, dający dzieciom poczucie bezpieczeństwa, z czasem na zabawę, naukę, posiłki i odpoczynek.',
  introNote:
    'Treść do potwierdzenia przez klienta — opisy zajęć są roboczym przybliżeniem obecnej strony, nie dosłownym cytatem.',
  schedule: [
    {
      time: '7:00 – 8:20',
      text: 'Przyjście dzieci do żłobka, powitania, swobodna zabawa w kącikach tematycznych.',
    },
    { time: '8:20 – 8:30', text: 'Czynności higieniczne, przygotowanie do śniadania.' },
    { time: '8:30 – 8:50', text: 'Śniadanie.' },
    {
      time: '8:50 – 9:00',
      text: 'Czynności higieniczne, zaspokajanie indywidualnych potrzeb dzieci.',
    },
    {
      time: '9:00 – 10:45',
      text: 'Powitalne koło, zajęcia edukacyjne rozwijające różne sfery (ruchową, muzyczną, sensoryczną, językową, poznawczą), zajęcia dodatkowe wg harmonogramu miesięcznego, pobyt na świeżym powietrzu w zależności od warunków atmosferycznych.',
    },
    { time: '10:45 – 11:00', text: 'Przygotowanie do obiadu, czynności higieniczne.' },
    { time: '11:00 – 11:30', text: 'Obiad.' },
    {
      time: '11:30 – 13:50',
      text: 'Odpoczynek dostosowany do wieku i potrzeb dzieci: drzemka, czas wyciszenia lub indywidualny odpoczynek.',
    },
    { time: '13:50 – 14:05', text: 'Czynności higieniczne, przygotowanie do drugiego dania.' },
    { time: '14:10 – 14:30', text: 'Drugie danie, podwieczorek.' },
    { time: '14:30 – 15:30', text: 'Zajęcia edukacyjne rozwijające różne sfery rozwoju dziecka.' },
    { time: '15:30 – 15:45', text: 'Podwieczorek, czynności higieniczne.' },
    {
      time: '15:45 – 17:00',
      text: 'Swobodna zabawa w sali, zakończenie dnia, pożegnania i indywidualny odbiór dzieci przez rodziców.',
    },
  ],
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
