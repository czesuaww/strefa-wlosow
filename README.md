# Strefa Włosów Brzostek

Strona internetowa salonu fryzjerskiego — React + Vite + React Router.
Odtworzona 1:1 z projektów `design_handoff_strefa_wlosow`.

## Uruchomienie

```bash
npm install
npm run dev      # serwer deweloperski (http://localhost:5173)
npm run build    # build do dist/ + gotowy HTML każdej podstrony
npm run preview  # podgląd builda
```

## Struktura

- `src/pages/` — podstrony: Home, Oferta, Galeria (Aga/Gosia), ONas, Kontakt, NotFound
- `src/components/` — Nav, Footer, Photo, Cta, CallButtons (numery z logo), CallPlates (złote tabliczki: strona główna i Kontakt), CallBar (pasek na telefonie), Directions (mapa)
- `src/data.js` — treści: telefony, adres, godziny, cennik, opinie, częste pytania, galeria
- `src/assets/` — loga Agi i Gosi, podpięte w `src/data.js` → `PHONES`
- `src/seo.js` — tytuły i opisy podstron, dane o salonie dla Google
- `src/index.css` — wszystkie style (tokeny w `:root`), `src/fonts/` — fonty
- `scripts/prerender.mjs` — zamienia build na osobny plik HTML dla każdej podstrony

## Podmiana treści

- **Zdjęcia**: `<Photo />` pokazuje ramkę z monogramem, dopóki nie dostanie `src`,
  np. `<Photo src={`${import.meta.env.BASE_URL}img/salon.webp`} alt="Wnętrze salonu" />`.
  Pliki wrzucaj do `public/img/`, najlepiej jako `.webp` do 1200 px szerokości.
- **Ceny, godziny, pytania**: `src/data.js`.
- **Facebook i Instagram**: `src/data.js` → `SOCIALS`. Linki pojawią się po wpisaniu adresów.
- **Nowa podstrona**: trasa w `src/App.jsx` oraz tytuł i opis w `src/seo.js` → `PAGES`.
- **Własna domena**: `SITE_URL` w `src/seo.js` i `base` w `vite.config.js`.

## Routing

`/` · `/oferta` · `/galeria/aga` · `/galeria/gosia` · `/o-nas` · `/kontakt`
