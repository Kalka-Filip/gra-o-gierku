# GierkoClicker 1.5

Wielki plan gospodarki PRL w przeglądarce. Wersja `1.1betatest` jest zachowana osobno jako punkt porównania; `1.5` rozwija ją bez naruszania bety.

## Uruchomienie

Otwórz `index.html` w przeglądarce albo uruchom prosty serwer w tym folderze:

```powershell
python -m http.server 5500
```

Następnie wejdź na `http://127.0.0.1:5500/`.

## Najważniejsze systemy

- mapa sześciu regionów z wsiami, miastami, fabrykami, PGR-ami, magazynami, sklepami i Pewexami;
- gospodarka idle/clicker z budżetem krajowym, zatrudnieniem i prestiżem;
- podatki, danina dla ZSRR, strajki i Kronika dnia;
- smog zależny od przemysłu, który obniża produkcję i podnosi ryzyko konfliktów;
- stabilność społeczna oraz losowe kolejki z decyzjami na czas;
- plan pięcioletni z celami i premiami;
- dyplomacja z blokiem zachodnim, relacje handlowe, układ technologiczny i linia kredytowa;
- importowane maszyny, licencja technologiczna, filtry przemysłowe, mieszkania pracownicze i racjonalizacja dostaw;
- zapis postępu w `localStorage`.

## Pliki

- `index.html` - układ interfejsu i paneli;
- `style.css` - retro-biurokratyczny wygląd desktopowy;
- `script.js` - logika gospodarki, mapy, wydarzeń i zapisu.

## Historia wersji

- `1.0` - pierwotny clicker;
- `1.1betatest` - mapa, regiony, reprezentanci, PGR-y i import z Zachodu;
- `1.5` - smog, kolejki, stabilność, plan pięcioletni i dyplomacja.
