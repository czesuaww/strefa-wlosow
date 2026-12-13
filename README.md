# Strefa Włosów Brzostek

Strona internetowa salonu fryzjerskiego — React + Vite + React Router.
Odtworzona 1:1 z projektów `design_handoff_strefa_wlosow`.

## Uruchomienie

```bash
npm install
npm run dev      # serwer deweloperski (http://localhost:5173)
npm run build    # build produkcyjny do dist/
npm run preview  # podgląd builda
```

## Struktura

- `src/pages/` — podstrony: Home, Oferta, Galeria (Aga/Gosia), ONas, Kontakt
- `src/components/` — Nav, Footer (3 warianty), Photo (placeholder zdjęć)
- `src/data.js` — treści: telefony, adres, cennik, opinie, kafelki galerii
- `src/index.css` — wszystkie style (tokeny kolorów i typografii w `:root`)

## Podmiana treści

- **Zdjęcia**: komponent `<Photo />` pokazuje szary placeholder, dopóki nie
  dostanie `src` — np. `<Photo src="/img/salon.jpg" alt="Wnętrze salonu" />`.
  Pliki najlepiej wrzucić do `public/img/`.
- **Ceny**: `src/data.js` → `OFFER` (ceny są przykładowe).
- **Linki social**: `src/components/Footer.jsx` i `src/pages/Kontakt.jsx`
  (obecnie wskazują na facebook.com / instagram.com — podmienić na profile salonu).

## Routing

`/` · `/oferta` · `/galeria/aga` · `/galeria/gosia` · `/o-nas` · `/kontakt`

Breakpoint mobilny: 840px (przeniesiony 1:1 z prototypów).
