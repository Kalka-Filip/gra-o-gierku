# Gra o Gierku

GierkoClicker to przeglądarkowa gra idle/clicker o gospodarce planowej, budowie regionów, decyzjach Centrali i balansowaniu między produkcją, społeczeństwem oraz polityką zagraniczną.

## Aktualna wersja

Aktualna wersja to **1.5 - Wielki Plan**.

Uruchamiana gra znajduje się w głównym `index.html`, a jej kod źródłowy w `src/`.

## Uruchomienie lokalne

Najprościej uruchomić prosty serwer HTTP:

```powershell
python -m http.server 5500
```

Potem otwórz `http://127.0.0.1:5500/`.

Gra nie wymaga Node.js, bundlera ani zewnętrznych bibliotek.

## Co jest w wersji 1.5

- mapa sześciu regionów z wsiami, miastami, PGR-ami, fabrykami, sklepami i Pewexami;
- gospodarka idle/clicker, podatki, danina dla ZSRR i strajki;
- Kronika dnia oraz kolejki z decyzjami na czas;
- smog przemysłowy i stabilność społeczna;
- plan pięcioletni z celami i premiami;
- dyplomacja z blokiem zachodnim, relacje handlowe, technologia i kredyt;
- importowane maszyny, filtry przemysłowe, mieszkania pracownicze i racjonalizacja dostaw;
- zapis postępu w `localStorage`.

## Układ repozytorium

```text
index.html                 główny punkt wejścia GitHub Pages
src/style.css              aktualny wygląd gry
src/script.js              aktualna logika gry
assets/screenshots/        zrzuty ekranu i materiały projektu
1.0/                       pierwsza wersja
1.1betatest/               wersja testowa od Gemini
1.5/                       snapshot wydania Wielki Plan
.github/workflows/         automatyczne publikowanie GitHub Pages
```

## Historia

- `1.0` - pierwotny clicker;
- `1.1betatest` - mapa, regiony, reprezentanci, PGR-y i import z Zachodu;
- `1.5` - smog, kolejki, stabilność, plan pięcioletni i dyplomacja.

## GitHub Pages

Po wypchnięciu repozytorium na GitHub workflow z `.github/workflows/pages.yml` opublikuje grę jako stronę GitHub Pages z głównego `index.html`.
