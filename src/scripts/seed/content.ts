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
  { slug: 'adaptacja', title: 'Adaptacja' },
  { slug: 'cennik', title: 'Cennik' },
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
