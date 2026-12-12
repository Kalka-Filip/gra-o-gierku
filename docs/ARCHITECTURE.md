# Architektura projektu

## Główna wersja

Repozytorium uruchamia `index.html` z katalogu głównego. Plik korzysta z:

- `src/style.css` - warstwa wizualna;
- `src/script.js` - stan gry, mechaniki, interakcje i zapis.

## Archiwum

Katalogi `1.0`, `1.1betatest` i `1.5` są zachowanymi snapshotami rozwoju projektu. Bieżące poprawki trafiają do głównego `index.html` i `src/`.

## Zapis gry

Postęp jest przechowywany lokalnie w przeglądarce pod kluczem `gierkoclickerSave`. Zmiany stanu powinny mieć wartości domyślne, aby starsze zapisy nadal się ładowały.

## Zasada rozwoju

Nowa mechanika powinna mieć:

1. widoczny stan w interfejsie;
2. wpływ na gospodarkę albo decyzje gracza;
3. obsługę zapisu i resetu;
4. sensowny stan zablokowany, aktywny i ukończony.
