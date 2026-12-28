export const PHONES = {
  aga: { tel: '+48514441942', display: '514 441 942', name: 'Aga Olszówka', short: 'Aga', dative: 'Agi' },
  gosia: { tel: '+48695011549', display: '695 011 549', name: 'Małgorzata Borowska', short: 'Gosia', dative: 'Gosi' },
}

export const ADDRESS = {
  // Zapis taki sam jak w wizytówce Google — zgodność pomaga w lokalnym SEO.
  street: '11-go Listopada 76',
  postalCode: '39-230',
  city: 'Brzostek',
}

// days/opens/closes trafiają do danych dla Google (src/seo.js), reszta na stronę.
export const HOURS = [
  {
    label: 'Poniedziałek – piątek',
    short: 'Pn–pt',
    hours: '8:00–18:00',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '18:00',
  },
  { label: 'Sobota', short: 'Sobota', hours: '8:00–14:00', days: ['Saturday'], opens: '08:00', closes: '14:00' },
  { label: 'Niedziela', short: 'Niedziela', hours: 'zamknięte' },
]

// Linki pojawiają się w stopce, na stronie Kontakt i w danych dla Google.
// Facebook to profil, do którego prowadzi wizytówka Google salonu.
export const SOCIALS = [
  { name: 'Facebook', url: 'https://www.facebook.com/fryzjer.mobilny.aga.olszowka' },
]

export const RATINGS = [
  { value: '5,0', count: '56 opinii', place: 'Strefa Włosów' },
  { value: '4,6', count: '29 opinii', place: 'MB Salon Fryzur' },
]

export const REVIEWS = [
  {
    text: 'Polecam z całego serca Panią Agnieszkę — przemiła osoba i świetnie wykonuje usługi. Mając włosy blond byłam u mnóstwa fryzjerów i nikt nigdy nie zrobił mi tak dobrego koloru.',
    name: 'Natalia Kaliniecka',
    source: 'Google',
  },
  {
    text: 'Przesympatyczna Pani, niska cena i wysoka jakość obsługi oraz warsztatu! Serdecznie polecam i chętnie umówię następny termin, jeśli tylko będę w pobliżu.',
    name: 'Ignacy',
    source: 'Google',
  },
  {
    text: 'Bardzo polecam Agę — świetny fryzjer, pełen pasji i zaangażowania, cierpliwy i dbający o każdy detal. Zawsze wychodzę bardzo zadowolona.',
    name: 'Agnieszka Dziedzic',
    source: 'Google',
  },
  {
    text: 'Salon fryzur MB to miejsce, w którym profesjonalizm łączy się z prawdziwą pasją do fryzjerstwa. Miałam przyjemność skorzystać z usług Pani Gosi już kilkukrotnie.',
    name: 'Mariola',
    source: 'Google, MB Salon Fryzur',
  },
  {
    text: 'Wspaniałe miejsce, w którym można się odprężyć. Łatwy dojazd, parking pod salonem. Właścicielka to jednym słowem Czarodziejka! Kolor, który mi zrobiła — rewelacja.',
    name: 'Amanda J',
    source: 'Google',
  },
  {
    text: 'Super podejście do klienta. Na start dostałam pyszną kawkę. Do tego świetna fryzura — na pewno wrócę.',
    name: 'Anita Pokrzywa',
    source: 'Google',
  },
]

// Cennik 1:1 z oficjalnego cennika salonu (Cennik.pdf).
// lengthItems: ceny wg długości włosów 1–4 (1 = krótkie, 4 = bardzo długie).
export const OFFER = [
  {
    title: 'Strzyżenie damskie',
    desc: 'Zawsze z konsultacją i doborem formy do rysów twarzy.',
    items: [
      ['Krótkie — z myciem', '50 zł'],
      ['Krótkie — bez mycia', '40 zł'],
      ['Długie — z myciem', '60 zł'],
      ['Długie — bez mycia', '50 zł'],
    ],
  },
  {
    title: 'Strzyżenie męskie',
    desc: 'Klasyczne i nowoczesne cięcia męskie.',
    items: [
      ['Z myciem', '40 zł'],
      ['Bez mycia', '30 zł'],
    ],
  },
  {
    title: 'Koloryzacja',
    desc: 'Balayage (balejaż), kolor i refleksy — od odświeżenia po pełną metamorfozę.',
    lengthItems: [
      ['Balayage', [160, 190, 220, 250]],
      ['Globalne', [180, 200, 230, 260]],
      ['Kolor', [90, 110, 120, 160]],
      ['Kolor + Reflex', [100, 130, 140, 180]],
    ],
  },
  {
    title: 'Stylizacja',
    desc: 'Na co dzień i na wielkie okazje.',
    items: [
      ['Upięcia', '150 zł'],
      ['Fale Hollywood / Loki objętościowe', '180 zł'],
    ],
    note: 'Oferujemy pakiety dojazdowe',
  },
  {
    title: 'Zabiegi',
    desc: 'Regeneracja i wygładzenie — nanoplastia i keratynowe prostowanie.',
    lengthItems: [
      ['Nanoplastia', [180, 350, 600, 750]],
      ['Keratynowe prostowanie', [180, 350, 600, 750]],
    ],
  },
  {
    title: 'Trwała organiczna',
    desc: 'Trwała ondulacja na bazie organicznej — fale i loki.',
    lengthItems: [
      ['Damska', [180, 220, 250, 300]],
    ],
    items: [
      ['Męska', '80 zł'],
    ],
  },
]

export const FAQ = [
  {
    q: 'Jak umówić wizytę?',
    a: 'Zadzwoń do wybranej stylistki, Agi albo Gosi, lub wpadnij do salonu i ustal termin na miejscu.',
  },
  {
    q: 'Od czego zależy cena koloryzacji?',
    a: 'Od długości włosów, w skali od 1 (krótkie) do 4 (bardzo długie). Sam kolor kosztuje od 90 do 160 zł, balayage od 160 do 250 zł. Wszystkie ceny są w zakładce Oferta.',
  },
  {
    q: 'Czy można przejść z ciemnych włosów na blond?',
    a: 'Tak, robimy dekoloryzacje i większe metamorfozy. Zaczynamy od rozmowy i obejrzenia włosów, dlatego powiedz przez telefon, czym i kiedy były ostatnio farbowane.',
  },
  {
    q: 'Czy strzyżecie mężczyzn i dzieci?',
    a: 'Tak. Strzyżemy kobiety, mężczyzn i dzieci.',
  },
  {
    q: 'Czy dojeżdżacie z fryzurą na ślub lub inną okazję?',
    a: 'Tak, mamy pakiety dojazdowe. Zadzwoń, podaj datę i miejscowość, a ustalimy szczegóły.',
  },
  {
    q: 'Gdzie zaparkować?',
    a: 'Parking jest przy salonie. Znajdziesz nas na parterze budynku, w którym są Żabka i kebab Desperados.',
  },
]

export const GALLERIES = {
  aga: {
    name: 'Aga',
    heading: 'Prace Agi',
    lead: 'Koloryzacje, blondy i strzyżenia — efekty prosto z fotela Agi Olszówki.',
    cta: 'Podoba Ci się? Umów wizytę u Agi',
    phone: PHONES.aga,
    tiles: [
      { label: 'Metamorfoza — przed / po', tall: true },
      { label: 'Blond — balayage' },
      { label: 'Strzyżenie damskie' },
      { label: 'Koloryzacja' },
      { label: 'Fale / stylizacja', tall: true },
      { label: 'Refleksy' },
      { label: 'Upięcie okolicznościowe' },
      { label: 'Strzyżenie męskie' },
      { label: 'Efekt po pielęgnacji', wide: true },
    ],
  },
  gosia: {
    name: 'Gosia',
    heading: 'Prace Gosi',
    lead: 'Koloryzacje, dekoloryzacje i metamorfozy — efekty prosto z fotela Małgorzaty Borowskiej.',
    cta: 'Podoba Ci się? Umów wizytę u Gosi',
    phone: PHONES.gosia,
    tiles: [
      { label: 'Koloryzacja' },
      { label: 'Metamorfoza — z ciemnego do blondu', tall: true },
      { label: 'Refleksy' },
      { label: 'Fryzura okolicznościowa', tall: true },
      { label: 'Modelowanie' },
      { label: 'Odświeżenie koloru' },
      { label: 'Strzyżenie damskie' },
      { label: 'Dekoloryzacja' },
      { label: 'Efekt po pielęgnacji', wide: true },
    ],
  },
}
