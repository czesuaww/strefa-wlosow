import logoAga from './assets/logo-aga.webp'
import logoGosia from './assets/logo-gosia.webp'

export const PHONES = {
  aga: { tel: '+48514441942', display: '514 441 942', name: 'Aga Olszówka', short: 'Aga', dative: 'Agi', logo: logoAga },
  gosia: { tel: '+48695011549', display: '695 011 549', name: 'Małgorzata Borowska', short: 'Gosia', dative: 'Gosi', logo: logoGosia },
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

// Oceny przepisane ręcznie z wizytówek Google (stan na 28.12.2026) — same się nie
// aktualizują. Link prowadzi do opinii w Google, gdzie zawsze widać aktualny stan.
export const RATINGS = [
  {
    person: 'Aga',
    place: 'Strefa Włosów',
    value: '5,0',
    count: '56 opinii',
    url: 'https://www.google.com/maps/place//data=!4m4!3m3!1s0x473daf0d7247774b:0x6518261bdc729aac!9m1!1b1?hl=pl',
  },
  {
    person: 'Gosia',
    place: 'MB Salon Fryzur',
    value: '4,6',
    count: '29 opinii',
    url: 'https://www.google.com/maps/place//data=!4m4!3m3!1s0x472367df00451419:0x58b28a1968b92f93!9m1!1b1?hl=pl',
  },
]

// Prawdziwe opinie z wizytówek Google, wszystkie z oceną 5. Słowa klientów zostają bez
// zmian: poprawiamy tylko pisownię i interpunkcję, a skrót oznaczamy „…”.
// person mówi, o kim jest opinia: 'Aga' albo 'Gosia' (nazwa salonu bierze się z RATINGS).
// Strona główna losuje z tej listy 6 opinii; nową wystarczy dopisać na końcu.
export const REVIEWS = [
  {
    name: 'Natalia Kaliniecka',
    person: 'Aga',
    text: 'Polecam z całego serca Panią Agnieszkę, przemiła osoba i świetnie wykonuje usługi. Ja mając włosy blond byłam u mnóstwa fryzjerów i nikt nie zrobił mi nigdy tak dobrego rozjaśnienia.',
  },
  {
    name: 'Ignacy',
    person: 'Aga',
    text: 'Przesympatyczna Pani, niska cena i wysoka jakość obsługi oraz warsztatu! Serdecznie polecam i chętnie umówię następny termin, jeśli tylko będę w pobliżu.',
  },
  {
    name: 'Agnieszka Dziedzic',
    person: 'Aga',
    text: 'Bardzo polecam Agę, świetny fryzjer, pełen pasji i zaangażowania, cierpliwy i dbający o każdy detal, zawsze wychodzę bardzo zadowolona i nawet bez patrzenia w lustro wiem, że efekt będzie wow…',
  },
  {
    name: 'Mariola',
    person: 'Gosia',
    text: 'Miałam przyjemność skorzystać z usług Pani Gosi już kilkukrotnie i za każdym razem byłam zachwycona. Jej precyzja, kreatywność i umiejętności techniczne są na najwyższym poziomie.',
  },
  {
    name: 'Amanda J',
    person: 'Gosia',
    text: 'Wspaniałe miejsce, w którym można się odprężyć… Właścicielka to jednym słowem Czarodziejka! Kolor, który mi wyczarowała, PETARDA!',
  },
  {
    name: 'Klaudia Lis',
    person: 'Aga',
    text: 'Byłam już dwa razy i za każdym razem wychodziłam z salonu bardzo zadowolona! Fryzjerka świetnie słucha, doradza i naprawdę zna się na rzeczy – zarówno cięcie, jak i koloryzacja były dokładnie takie, jak chciałam (a nawet lepsze!).',
  },
  {
    name: 'Karolina',
    person: 'Aga',
    text: 'Dawno nie byłam tak zadowolona z upięcia. Wyglądało suuuper, a trzymało się jeszcze lepiej, bez tony lakieru i sztywnych włosów. Polecam!',
  },
  {
    name: 'Kasia Skocz',
    person: 'Aga',
    text: 'Wspaniała, luźna atmosfera sprawia, że można się w pełni zrelaksować, a efekt usługi przerósł moje oczekiwania. Włosy wyglądają obłędnie, a cała wizyta była po prostu miłym doświadczeniem.',
  },
  {
    name: 'Justyna Przetacznik',
    person: 'Aga',
    text: 'Polecam z całego serca, dziewczyny tworzą cuda, fryzura trzymała się całą noc, była piękna i trwała.',
  },
  {
    name: 'Weronika',
    person: 'Aga',
    text: 'Serdecznie polecam! Piękne wykonanie, profesjonalne podejście i przemiła atmosfera.',
  },
  {
    name: 'Kasia Jarosz',
    person: 'Aga',
    text: 'Z całego serca polecam ten zakład fryzjerski. Pełen profesjonalizm.',
  },
  {
    name: 'Kinga Rakowska',
    person: 'Aga',
    text: 'Super atmosfera, przytulny salon i, co najważniejsze, piękne włoski!',
  },
  {
    name: 'Basia Bbk',
    person: 'Aga',
    text: 'Super fryzjerka. Super dobrany kolor. W końcu kolor się trzyma długo na włosach. Fryzjer słucha klienta, potrafi dobrze doradzić. W końcu nie boję się efektu po farbowaniu.',
  },
  {
    name: 'Marta Palar',
    person: 'Aga',
    text: 'Polecam Agę, bardzo miła, super podejście do klienta.',
  },
  {
    name: 'Ewelina Maziarz',
    person: 'Aga',
    text: 'Bardzo miła dziewczyna, super podejście do klienta, jestem bardzo zadowolona z koloryzacji.',
  },
  {
    name: 'Imxpatrycjaa',
    person: 'Aga',
    text: 'Aga jest stworzona do bycia fryzjerem! Byłam raz i od razu wiedziałam, że wrócę na kolejną wizytę! Włosy zrobione dokładnie takie, jak chciałam, potrafi doradzić, dobrać kolor.',
  },
  {
    name: 'Karolina Gazda',
    person: 'Gosia',
    text: 'Jestem bardzo zadowolona z koloryzacji wykonanej w tym salonie. Gosia sprawiła, że zwykła dotąd koloryzacja włosów okazała się super metamorfozą.',
  },
  {
    name: 'Aleksandra Dzirba',
    person: 'Gosia',
    text: 'Pani Małgorzata robi świetną robotę, doradza oraz wysłuchuje klientek i ich oczekiwań. Po wizycie w salonie włosy są odmienione na nowo, a Pani Małgorzata potrafi zdziałać cuda.',
  },
  {
    name: 'Milena Derdziuk',
    person: 'Gosia',
    text: 'Bardzo polecam! Gosia jest przesympatyczną osobą… efekt jest WOW i, co najważniejsze, Gosia znajdzie zawsze odpowiedni termin i godzinę!',
  },
  {
    name: 'Aleksandra Gałka',
    person: 'Gosia',
    text: 'Pełen profesjonalizm i cudowna atmosfera. Kiedy są jakieś wątpliwości, Gosia na pewno doradzi, a efekt końcowy jest WOW.',
  },
  {
    name: 'Agnieszka Bondyra',
    person: 'Gosia',
    text: 'Pani Gosia to profesjonalistka. Efekt koloryzacji przerósł moje oczekiwania. Wyszło genialnie! Jakość obsługi na najwyższym poziomie i przemiła atmosfera.',
  },
  {
    name: 'Anita Pokrzywa',
    person: 'Gosia',
    text: 'Super podejście do klienta. Na start dostałam pyszną kawkę. Dobrze oceniono stan moich włosów. Idealne cięcie i super dobrany kolor, wszystko na plus.',
  },
  {
    name: 'Katarzyna Helman',
    person: 'Gosia',
    text: 'Miła atmosfera w salonie, usługa wykonana profesjonalnie. Jestem zadowolona, a Gosia jest miła i potrafi dużo doradzić.',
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
    a: 'Na parkingu przy salonie. Jadąc od rynku w stronę Pilzna, szukaj budynku, w którym są Żabka i Kebab Desperado.',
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
