export const PHONES = {
  aga: { tel: '+48514441942', display: '514 441 942', name: 'Aga Olszówka' },
  gosia: { tel: '+48695011549', display: '695 011 549', name: 'Małgorzata Borowska' },
}

export const ADDRESS = {
  short: '11-go Listopada 76, Brzostek',
  full: '11-go Listopada 76, 39-230 Brzostek',
}

export const REVIEWS = [
  {
    text: 'Polecam z całego serca Panią Agnieszkę — przemiła osoba i świetnie wykonuje usługi. Mając włosy blond byłam u mnóstwa fryzjerów i nikt nigdy nie zrobił mi tak dobrego koloru.',
    name: 'Natalia Kaliniecka',
    meta: ' · Google · 3 mies. temu',
  },
  {
    text: 'Przesympatyczna Pani, niska cena i wysoka jakość obsługi oraz warsztatu! Serdecznie polecam i chętnie umówię następny termin, jeśli tylko będę w pobliżu.',
    name: 'Ignacy',
    meta: ' · Google · 2 mies. temu',
  },
  {
    text: 'Bardzo polecam Agę — świetny fryzjer, pełen pasji i zaangażowania, cierpliwy i dbający o każdy detal. Zawsze wychodzę bardzo zadowolona.',
    name: 'Agnieszka Dziedzic',
    meta: ' · Google · 2 mies. temu',
  },
  {
    text: 'Salon fryzur MB to miejsce, w którym profesjonalizm łączy się z prawdziwą pasją do fryzjerstwa. Miałam przyjemność skorzystać z usług Pani Gosi już kilkukrotnie.',
    name: 'Mariola',
    meta: ' · Google',
  },
  {
    text: 'Wspaniałe miejsce, w którym można się odprężyć. Łatwy dojazd, parking pod salonem. Właścicielka to jednym słowem Czarodziejka! Kolor, który mi zrobiła — rewelacja.',
    name: 'Amanda J',
    meta: ' · Google',
  },
  {
    text: 'Super podejście do klienta. Na start dostałam pyszną kawkę. Do tego świetna fryzura — na pewno wrócę.',
    name: 'Anita Pokrzywa',
    meta: ' · Google',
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
    desc: 'Nowoczesne techniki — od odświeżenia koloru po pełną metamorfozę.',
    lengthItems: [
      ['Baleyage', [160, 190, 220, 250]],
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
    note: '* Oferujemy pakiety dojazdowe',
  },
  {
    title: 'Zabiegi',
    desc: 'Regeneracja i wygładzenie — nanoplastia i keratynowe prostowanie.',
    lengthItems: [
      ['Nanoplastia', [180, 350, 600, 750]],
      ['Keratyna', [180, 350, 600, 750]],
    ],
  },
  {
    title: 'Trwała organiczna',
    desc: 'Trwałe fale i loki na bazie organicznej.',
    lengthItems: [
      ['Damska', [180, 220, 250, 300]],
    ],
    items: [
      ['Męska', '80 zł'],
    ],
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
