import { ADDRESS, HOURS, PHONES, SOCIALS } from './data'

// Adres produkcyjny bez końcowego „/”. Przy przejściu na własną domenę zmień go
// tutaj, a `base` w vite.config.js ustaw na '/'.
export const SITE_URL = 'https://czesuaww.github.io/strefa-wlosow'

export const PAGES = {
  '/': {
    title: 'Fryzjer Brzostek — salon fryzjerski Strefa Włosów',
    description:
      'Salon fryzjerski w centrum Brzostku. Strzyżenie damskie, męskie i dziecięce, koloryzacja, balayage i upięcia. Zadzwoń do Agi lub Gosi i umów wizytę.',
  },
  '/oferta': {
    title: 'Cennik fryzjera, Brzostek — salon Strefa Włosów',
    description:
      'Pełny cennik salonu w Brzostku: strzyżenie od 30 zł, kolor od 90 zł, balayage od 160 zł, nanoplastia, keratynowe prostowanie, trwała i upięcia.',
  },
  '/galeria/aga': {
    title: 'Galeria Agi: koloryzacje i strzyżenia — Strefa Włosów Brzostek',
    description:
      'Prace Agi Olszówki z salonu Strefa Włosów w Brzostku: blondy, balayage, koloryzacje, strzyżenia i fryzury okolicznościowe.',
  },
  '/galeria/gosia': {
    title: 'Galeria Gosi: metamorfozy i kolor — Strefa Włosów Brzostek',
    description:
      'Prace Małgorzaty Borowskiej z salonu Strefa Włosów w Brzostku: metamorfozy, dekoloryzacje, refleksy, strzyżenia i modelowanie.',
  },
  '/o-nas': {
    title: 'O nas: Aga i Gosia — salon Strefa Włosów w Brzostku',
    description:
      'Poznaj Strefę Włosów, salon fryzjerski w sercu Brzostku, i jego współzałożycielki: Agę Olszówkę i Małgorzatę Borowską.',
  },
  '/kontakt': {
    title: 'Kontakt i godziny otwarcia — fryzjer Strefa Włosów, Brzostek',
    description:
      `Strefa Włosów, ${ADDRESS.street}, ${ADDRESS.postalCode} ${ADDRESS.city}. Czynne pn–pt 8:00–18:00, sob. 8:00–14:00. Telefony do Agi i Gosi, dojazd, parking.`,
  },
}

const NOT_FOUND = {
  title: 'Nie ma takiej strony — Strefa Włosów Brzostek',
  description: 'Strona nie istnieje albo została przeniesiona.',
}

const salon = {
  '@context': 'https://schema.org',
  '@type': 'HairSalon',
  '@id': `${SITE_URL}/#salon`,
  name: 'Strefa Włosów',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og.jpg`,
  telephone: PHONES.aga.tel,
  contactPoint: Object.values(PHONES).map(({ name, tel }) => ({
    '@type': 'ContactPoint',
    contactType: 'reservations',
    name,
    telephone: tel,
  })),
  founder: Object.values(PHONES).map(({ name }) => ({ '@type': 'Person', name })),
  address: {
    '@type': 'PostalAddress',
    streetAddress: ADDRESS.street,
    postalCode: ADDRESS.postalCode,
    addressLocality: ADDRESS.city,
    addressRegion: 'podkarpackie',
    addressCountry: 'PL',
  },
  openingHoursSpecification: HOURS.filter(({ days }) => days).map(({ days, opens, closes }) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: days,
    opens,
    closes,
  })),
  currenciesAccepted: 'PLN',
  priceRange: '30–750 zł',
  ...(SOCIALS.length > 0 && { sameAs: SOCIALS.map(({ url }) => url) }),
}

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// <head> podstrony w momencie budowania (scripts/prerender.mjs).
export function renderHead(path) {
  const page = PAGES[path]
  const { title, description } = page ?? NOT_FOUND
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  ]
  if (!page) return [...tags, '<meta name="robots" content="noindex" />'].join('\n    ')

  return [
    ...tags,
    `<link rel="canonical" href="${SITE_URL}${path}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="pl_PL" />',
    '<meta property="og:site_name" content="Strefa Włosów" />',
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${SITE_URL}${path}" />`,
    `<meta property="og:image" content="${SITE_URL}/og.jpg" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${JSON.stringify(salon).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}

// To samo przy przejściach wewnątrz SPA. Znaczników może nie być w trybie deweloperskim.
export function applyHead(path) {
  const { title, description } = PAGES[path] ?? NOT_FOUND
  document.title = title
  document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + path)
}
