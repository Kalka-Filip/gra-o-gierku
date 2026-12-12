const GAME_VERSION = "1.5";
const SAVE_KEY = "gierkoclickerSave";
const SAVE_SCHEMA_VERSION = 2;
const LANGUAGE_KEY = "gierkoclickerLanguage";
let currentLanguage = localStorage.getItem(LANGUAGE_KEY) === "en" ? "en" : "pl";

// Polish is the canonical game language; English is applied at the UI boundary.
const TRANSLATIONS = {
    "WERSJA 1.5 · WIELKI PLAN": "VERSION 1.5 · GRAND PLAN",
    "Zarządzaj gospodarką planową, negocjuj z Moskwą i rozwijaj regiony.": "Manage the planned economy, negotiate with Moscow, and develop the regions.",
    "SMOG · KOLEJKI · DYPLOMACJA · PLAN PIĘCIOLETNI": "SMOG · QUEUES · DIPLOMACY · FIVE-YEAR PLAN",
    "Sprawdzanie archiwum...": "Checking the archive...",
    "Rozpocznij plan": "Start the plan",
    "Zacznij od nowa (Usuń zapis)": "Start over (delete save)",
    "Język": "Language",
    "zł": "PLN",
    "zł)": "PLN)",
    "sek": "sec",
    "Centrala Gospodarcza": "Central Economic Office",
    "Budżet krajowy:": "National budget:",
    "Wskaźnik BPS (na sek):": "BPS (per sec):",
    "Rezerwy dewizowe:": "Foreign currency reserves:",
    "Punkty Prezydenta:": "President points:",
    "Pomożecie? (+1 zł)": "Will you help? (+1 PLN)",
    "⚠️ WYBUCHŁ STRAJK ROBOTNICZY!": "⚠️ WORKERS' STRIKE!",
    "Dochody spadły o 50%. Ludzie żądają ustępstw finansowych.": "Income has fallen by 50%. People demand financial concessions.",
    "Koszt wygaszenia protestu:": "Cost to end the protest:",
    "Spełnij postulaty płacowe": "Meet the wage demands",
    "Polityka Fiskalna": "Fiscal policy",
    "Strategia:": "Policy:",
    "Podatki na równo": "Balanced taxes",
    "Wysokie podatki": "High taxes",
    "Ryzyko buntu:": "Strike risk:",
    "Zrównoważona": "Balanced",
    "Zobowiązania Kominformu": "Kominform obligations",
    "Moskwa czeka na przelew.": "Moscow is waiting for the transfer.",
    "Następna kontrola za:": "Next inspection in:",
    "Wymagana danina:": "Tribute due:",
    "Wyślij wagon z węglem przed terminem": "Send a coal train early",
    "Stan państwa": "State of the country",
    "Smog przemysłowy": "Industrial smog",
    "Im więcej kopalń i fabryk, tym większy smog. Filtry przemysłowe pomagają, ale kosztują.": "More mines and factories mean more smog. Industrial filters help, but they cost money.",
    "Stabilność społeczna": "Social stability",
    "Centrala ocenia sytuację jako stabilną.": "The Central Office considers the situation stable.",
    "Mapa Rozwoju Kraju (": "National development map (",
    "/6 regionów)": "/6 regions)",
    "Wybrzeże (": "Coast (",
    "Mazowsze (": "Masovia (",
    "Śląsk (": "Silesia (",
    "Małopolska (": "Lesser Poland (",
    "Podkarpacie (": "Subcarpathia (",
    "Wielkopolska (": "Greater Poland (",
    "Wybrzeże": "Coast",
    "Mazowsze": "Masovia",
    "Śląsk": "Silesia",
    "Małopolska": "Lesser Poland",
    "Podkarpacie": "Subcarpathia",
    "Wielkopolska": "Greater Poland",
    "Porty i stocznie czekają na decyzję.": "Ports and shipyards are waiting for a decision.",
    "Wybrzeże pracuje i karmi region.": "The Coast is working and feeding the region.",
    "Mazowsze czeka na plan centralny.": "Masovia is waiting for the central plan.",
    "Mazowsze (Warszawa) napędza centralne inwestycje.": "Masovia (Warsaw) drives central investment.",
    "Śląsk ma ogromny potencjał.": "Silesia has enormous potential.",
    "Śląsk dokłada ciężki przemysł i stabilne wpływy.": "Silesia adds heavy industry and stable income.",
    "Małopolska czeka na rozruch miast.": "Lesser Poland is waiting for its cities to start up.",
    "Małopolska łączy produkcję z handlem lokalnym.": "Lesser Poland combines production with local trade.",
    "Na południu są wolne grunty pod PGR-y.": "The south has open land for state farms.",
    "Podkarpacie rozwija wsie, miasta i produkcję rolną.": "Subcarpathia is developing villages, cities, and agriculture.",
    "Wielkopolska czeka na handel z Zachodem.": "Greater Poland is waiting for trade with the West.",
    "Wielkopolska szybko obraca towarem Pewexu.": "Greater Poland moves Pewex goods quickly.",
    "Wybierz region, aby rozpocząć inwestycje lokalne.": "Choose a region to begin local investment.",
    "Wsie:": "Villages:",
    "Miasta:": "Cities:",
    "PGR-y:": "State farms:",
    "Fabryki:": "Factories:",
    "Magazyny:": "Warehouses:",
    "Sklepy:": "Shops:",
    "Pewexy:": "Pewex stores:",
    "Inwestycje strukturalne w regionie:": "Structural investment in the region:",
    "Załóż Wioskę (": "Found a village (",
    "Rozwiń w Miasto (": "Develop into a city (",
    "Utwórz PGR (": "Create a state farm (",
    "Postaw Fabrykę (": "Build a factory (",
    "Magazyn Spółdzielczy (": "Cooperative warehouse (",
    "Sklep PSS Społem (": "PSS Społem shop (",
    "Ekskluzywny Pewex (": "Exclusive Pewex store (",
    "Wymaga Wioski": "Requires a village",
    "Wymaga Miasta": "Requires a city",
    "Przedstawiciele i Zarząd Regionu:": "Regional representatives and management:",
    "Zatrudniaj specjalistów w tym konkretnym regionie, aby zmienić globalne i lokalne mnożniki.": "Hire specialists in this region to change local and global multipliers.",
    "Towarzysz Kierownik": "Party Manager",
    "+25% zysków regionu, +0.50% do ryzyka strajków.": "+25% regional income, +0.50% strike risk.",
    "Powołaj (500 zł)": "Appoint (500 PLN)",
    "Działacz Związkowy": "Union Organizer",
    "-0.40% do ryzyka strajków kraju, -10% produkcji regionu.": "-0.40% national strike risk, -10% regional production.",
    "Zatrudnij (1000 zł)": "Hire (1,000 PLN)",
    "Lokalny Prywaciarz": "Local Entrepreneur",
    "+0.1 $ / sek pasywnie. Wymaga przynajmniej 1 Miasta.": "+0.1 $ / sec passively. Requires at least 1 city.",
    "Dopuść do głosu (2500 zł)": "Give a voice (2,500 PLN)",
    "Poziom:": "Level:",
    "Spokojny dzień w kraju": "A quiet day in the country",
    "Centrala obserwuje sytuację. Następny meldunek już w drodze.": "The Central Office is monitoring the situation. The next report is on its way.",
    "Do następnego meldunku:": "Next report in:",
    "Brak aktywnego efektu.": "No active effect.",
    "Kolejki pod kontrolą": "Queues under control",
    "Centrala nie odnotowała nadzwyczajnych braków.": "The Central Office has reported no exceptional shortages.",
    "Następny raport za:": "Next report in:",
    "Wybierz reakcję": "Choose a response",
    "Przeczekaj": "Wait it out",
    "Szybkie decyzje utrzymują stabilność i odblokowują premie.": "Fast decisions preserve stability and unlock bonuses.",
    "Plan pięcioletni 1.5": "Five-Year Plan 1.5",
    "Centrala wyznaczyła cztery cele. Każdy wykonany cel daje premię.": "The Central Office has set four goals. Each completed goal grants a bonus.",
    "Industrializacja": "Industrialisation",
    "fabryki": "factories",
    "Premia: 2 000 zł": "Bonus: 2,000 PLN",
    "Urbanizacja": "Urbanisation",
    "miasta": "cities",
    "Premia: 3 000 zł": "Bonus: 3,000 PLN",
    "Rolnictwo": "Agriculture",
    "PGR-y": "state farms",
    "Premia: 2 500 zł": "Bonus: 2,500 PLN",
    "Handel z Zachodem": "Trade with the West",
    "Pewex": "Pewex store",
    "Premia: 5 $": "Bonus: $5",
    "Plan Zatrudnienia i Inwestycji": "Employment and Investment Plan",
    "Robotnik Fabryczny": "Factory Worker",
    "Podstawa socjalizmu. Daje +1 zł/sek.": "The foundation of socialism. Generates +1 PLN/sec.",
    "Zatrudnij (": "Hire (",
    "Robotnik Rolny (PGR)": "Farm Worker (state farm)",
    "Praca na roli. Daje +25 zł/sek.": "Works the land. Generates +25 PLN/sec.",
    "⚠️ Wymaga PGR w wybranym regionie!": "⚠️ Requires a state farm in the selected region!",
    "Wyślij na pole (": "Send to the fields (",
    "Ciągnik Ursus": "Ursus Tractor",
    "Mechanizacja wsi. Daje +10 zł/sek.": "Mechanises the countryside. Generates +10 PLN/sec.",
    "⚠️ Wymaga Fabryki w wybranym regionie!": "⚠️ Requires a factory in the selected region!",
    "Kup Ursusa (": "Buy an Ursus (",
    "Kopalnia Węgla": "Coal Mine",
    "Czarne złoto narodu. Daje +100 zł/sek.": "The nation's black gold. Generates +100 PLN/sec.",
    "Otwórz szyb (": "Open a shaft (",
    "Huta Katowice": "Katowice Steelworks",
    "Ciężka gałąź przemysłu. Daje +400 zł/sek.": "Heavy industry. Generates +400 PLN/sec.",
    "Odpal wielki piec (": "Fire up the blast furnace (",
    "Fabryka Samochodów FSO": "FSO Car Factory",
    "Motoryzacja dla mas. Daje +1000 zł/sek.": "Cars for the masses. Generates +1,000 PLN/sec.",
    "Produkuj Fiata 125p (": "Produce a Fiat 125p (",
    "Osiedle z Wielkiej Płyty": "Prefabricated Housing Estate",
    "Klucz do zadowolenia ludzi. Daje +10000 zł/sek.": "The key to public satisfaction. Generates +10,000 PLN/sec.",
    "Wznieś blokowisko (": "Build a housing estate (",
    "Podziemna Opozycja Demokratyczna": "Underground Democratic Opposition",
    "Zwiększa globalne przychody o +50%, ale permanentnie podnosi ryzyko strajku.": "Increases global income by +50%, but permanently raises strike risk.",
    "Status:": "Status:",
    "Nielegalna": "Illegal",
    "Zalegalizuj (": "Legalise (",
    "Nowe inwestycje państwowe": "New state investments",
    "Jednorazowe decyzje, które zmieniają sposób działania całej gospodarki.": "One-time decisions that change how the entire economy operates.",
    "Biuro planowania": "Planning office",
    "Elektryfikacja kolei": "Railway electrification",
    "Filtry przemysłowe": "Industrial filters",
    "Mieszkania pracownicze": "Workers' housing",
    "Racjonalizacja dostaw": "Supply rationalisation",
    "produkcji": "production",
    "smogu": "smog",
    "pkt ryzyka": "risk points",
    "rzadsze kolejki": "fewer queues",
    "Dyplomacja z blokiem zachodnim": "Diplomacy with the Western bloc",
    "Relacje handlowe": "Trade relations",
    "Zachód obserwuje sytuację. Pierwszy krok należy do Centrali.": "The West is watching. The Central Office must make the first move.",
    "Misja handlowa (2 000 zł)": "Trade mission (2,000 PLN)",
    "Układ technologiczny (25 relacji, 10 $)": "Technology treaty (25 relations, $10)",
    "Linia kredytowa (50 relacji)": "Credit line (50 relations)",
    "Import i Technologie z Zachodu": "Imports and Western technology",
    "Zablokowana. Otwórz pierwszy Pewex, żeby zdobywać dolary.": "Locked. Open your first Pewex store to earn dollars.",
    "Pasywny dochód dewiz:": "Passive foreign-currency income:",
    "Importowane maszyny (5 $)": "Imported machinery ($5)",
    "Licencja technologiczna (12 $)": "Technology licence ($12)",
    "Zachodni kredyt (25 $)": "Western credit ($25)",
    "Komitet Centralny (Prestiż)": "Central Committee (Prestige)",
    "Obecne punkty:": "Current points:",
    "czekających przy restarcie.": "waiting on restart.",
    "Wymaga przynajmniej 200 000 zł": "Requires at least 200,000 PLN",
    "Mianuj Dygnitarzy PRL:": "Appoint Polish People's Republic officials:",
    "Koszt:": "Cost:",
    "Mianuj (": "Appoint (",
    "Odblokuj Wybory Wolne (5 👑)": "Unlock free elections (5 👑)",
    "Prezydenci Nowej Eras (III RP):": "Presidents of the new era (Third Republic):",
    "Wybierz (": "Choose (",
    "Zapisz Plan": "Save plan",
    "Reset Całkowity": "Full reset",
    "Kominform": "Kominform",
    "Danina wysłana przed czasem.": "Tribute sent early.",
    "Danina zapłacona w terminie.": "Tribute paid on time.",
    "Brak funduszy na daninę! Wybuchły strajki.": "Not enough funds for the tribute! Strikes have begun.",
    "Raport przyjęty. Centrala czeka na decyzję.": "Report received. The Central Office is waiting for a decision.",
    "Kolejka rozładowana. Stabilność +": "Queue cleared. Stability +",
    " pkt.": " pts.",
    "Termin minął. Kolejka przerodziła się w gniew społeczny.": "The deadline passed. The queue turned into public anger.",
    "Centrala przeczekała problem. Magazyny zapamiętają tę decyzję.": "The Central Office waited out the problem. The warehouses will remember this decision.",
    "Plan wykonany. Centrala wypłaca premię:": "Plan completed. The Central Office pays a bonus:",
    " zatwierdzone przez Centralę.": " approved by the Central Office.",
    "Misja handlowa zakończona. Zachód odpowiada ostrożnym uściskiem dłoni.": "Trade mission complete. The West answers with a cautious handshake.",
    "Układ technologiczny podpisany. Maszyny z Zachodu wchodzą do planu.": "Technology treaty signed. Western machinery enters the plan.",
    "Uruchomiono linię kredytową. Kasa rośnie, ale kontrakt będzie pamiętał.": "Credit line activated. The treasury grows, but the contract will remember.",
    "Pewexy generują twardą walutę.": "Pewex stores generate hard currency.",
    "Zablokowana. Postaw Pewex w mieście.": "Locked. Build a Pewex store in a city.",
    "Prywaciarz potrzebuje Miasta!": "The entrepreneur needs a city!",
    "Meldunek archiwalny zamknięty.": "The archive report is closed.",
    "Smog przekroczył normy. Robotnicy zaczynają kaszleć, a Centrala traci spokój.": "Smog is above the limit. Workers are coughing and the Central Office is losing its calm.",
    "Stabilność krytyczna. Jedna kolejka może uruchomić cały protest.": "Stability is critical. One queue could trigger a full protest.",
    "Sytuacja napięta. Dostawy i mieszkania wymagają uwagi.": "The situation is tense. Supplies and housing need attention.",
    "klik": "click",
    "zarobki": "income",
    "strajk": "strike",
    "Brak wpływu.": "No effect.",
    "Efekty:": "Effects:",
    "Gra zapisana pomyślnie w czynie społecznym!": "Game saved successfully as a voluntary labour project!",
    "Czy zresetować postęp?": "Reset all progress?",
    "Czy na pewno skasować archiwum?": "Are you sure you want to delete the archive?",
    "Ogłosić wymianę pokoleniową? Zyskasz:": "Announce a generational change? You will gain:",
    " Punktów Prezydenta.": " President points.",
    "Biuro planowania zatwierdzone": "Planning office approved",
    "Biuro planowania<br><small>+10% produkcji · 2 500 zł</small>": "Planning office<br><small>+10% production · 2,500 PLN</small>",
    "Elektryfikacja kolei zatwierdzona": "Railway electrification approved",
    "Elektryfikacja kolei<br><small>+15% produkcji · 8 000 zł</small>": "Railway electrification<br><small>+15% production · 8,000 PLN</small>",
    "Filtry przemysłowe zamontowane": "Industrial filters installed",
    "Filtry przemysłowe<br><small>-30 smogu · 15 000 zł</small>": "Industrial filters<br><small>-30 smog · 15,000 PLN</small>",
    "Mieszkania pracownicze oddane": "Workers' housing delivered",
    "Mieszkania pracownicze<br><small>-1.2 pkt ryzyka · 20 000 zł</small>": "Workers' housing<br><small>-1.2 risk points · 20,000 PLN</small>",
    "Racjonalizacja dostaw działa": "Supply rationalisation active",
    "Racjonalizacja dostaw<br><small>rzadsze kolejki · 5 000 zł</small>": "Supply rationalisation<br><small>fewer queues · 5,000 PLN</small>",
    "Kontynuuj plan pięcioletni": "Continue the five-year plan",
    "Zapis odnaleziony w Centralnym Archiwum.": "Save found in the Central Archive.",
    "Rozpocznij Nowy Plan": "Start a new plan",
    "Nowa karta historii czeka na zapisanie.": "A new page of history is waiting to be written.",
    "Na decyzję zostało:": "Time to decide:",
    "Kolejka po chleb": "Queue for bread",
    "Piekarnia nie dowiozła mąki. Tłum rośnie przed sklepem Społem.": "The bakery failed to deliver flour. The crowd grows outside the Społem shop.",
    "Uruchom rezerwę (300 zł)": "Release reserves (300 PLN)",
    "Kolejka po benzynę": "Queue for petrol",
    "Transport stoi. Jeden zły rozkaz i fabryki zaczną czekać na paliwo.": "Transport has stopped. One bad order and the factories will run out of fuel.",
    "Daj priorytet transportowi (500 zł)": "Prioritise transport (500 PLN)",
    "Kolejka po buty": "Queue for shoes",
    "Magazyny mają towar, ale nie ma go w sklepach. Centrala musi zareagować.": "The warehouses have stock, but the shops do not. The Central Office must act.",
    "Przerzuć dostawę (700 zł)": "Redirect the delivery (700 PLN)",
    "Kolejka po paszporty": "Queue for passports",
    "Obywatele chcą zobaczyć Zachód. Biuro paszportowe nie nadąża.": "Citizens want to see the West. The passport office cannot keep up.",
    "Otwórz dodatkowe okienko (2 $)": "Open another counter ($2)",
    "✓ PGR aktywny w tym regionie.": "✓ State farm active in this region.",
    "✓ Fabryka aktywna w tym regionie.": "✓ Factory active in this region.",
    "Dostawa pomarańczy": "Orange delivery",
    "Na półkach pojawił się towar luksusowy. Ludzie klikają z nową energią.": "Luxury goods have appeared on the shelves. People click with renewed energy.",
    "Propaganda sukcesu": "Propaganda of success",
    "Dziennik pokazuje same sukcesy. Nastroje chwilowo się poprawiają.": "The newspaper shows nothing but successes. Morale improves for a moment.",
    "Czyn społeczny": "Voluntary labour",
    "Załoga przyszła po godzinach i produkcja dostała krótkiego kopa.": "The crew stayed after hours and production got a short boost.",
    "Awaria taśmy": "Assembly line failure",
    "Maszyny stanęły, magazyn narzeka, a plan pięcioletni patrzy surowo.": "The machines stopped, the warehouse complains, and the five-year plan is watching closely.",
    "Kontrola z Moskwy": "Inspection from Moscow",
    "Towarzysze sprawdzają papiery. Danina może być większa niż zwykle.": "The comrades are checking the paperwork. The tribute may be higher than usual.",
    "Zalegalizowana! (+50% zysków)": "Legalised! (+50% income)",
    "Układ technologiczny podpisany": "Technology treaty signed",
    "Linia kredytowa aktywna": "Credit line active"
};
const REVERSE_TRANSLATIONS = Object.fromEntries(Object.entries(TRANSLATIONS).map(([polish, english]) => [english, polish]));

function translateText(value) {
    const text = String(value);
    if (currentLanguage === "pl") return text;
    const dictionary = TRANSLATIONS;
    if (dictionary[text]) return dictionary[text];
    return Object.entries(dictionary)
        .sort((a, b) => b[0].length - a[0].length)
        .reduce((result, [source, target]) => result.split(source).join(target), text);
}

function translateStaticTextNodes(targetLanguage) {
    const dictionary = targetLanguage === "en" ? TRANSLATIONS : REVERSE_TRANSLATIONS;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
        const original = node.nodeValue;
        const trimmed = original.trim();
        if (trimmed) {
            const translated = dictionary[trimmed] || Object.entries(dictionary)
                .sort((a, b) => b[0].length - a[0].length)
                .reduce((result, [source, target]) => result.split(source).join(target), trimmed);
            if (translated !== trimmed) node.nodeValue = original.replace(trimmed, translated);
        }
        node = walker.nextNode();
    }
}

function currencyLabel() { return currentLanguage === "en" ? "PLN" : "zł"; }

function applyLanguage() {
    const previousLanguage = document.documentElement.lang === "en" ? "en" : "pl";
    if (previousLanguage !== currentLanguage) translateStaticTextNodes(currentLanguage);
    document.documentElement.lang = currentLanguage;
    langPlBtn.classList.toggle("active", currentLanguage === "pl");
    langEnBtn.classList.toggle("active", currentLanguage === "en");
    langPlBtn.setAttribute("aria-pressed", String(currentLanguage === "pl"));
    langEnBtn.setAttribute("aria-pressed", String(currentLanguage === "en"));
    updateDisplay();
    updateStartMenu();
}
let score = 0;
let gameStarted = false;
let selectedMapRegion = "capital";
let westernCurrency = 0;
let westernMachinesBought = false;
let westernLicenseBought = false;
let westernCreditBought = false;
let westernRelations = 0;
let techTreatySigned = false;
let creditLineActive = false;

let planningOfficeBought = false;
let railwayElectrified = false;
let smogFiltersBought = false;
let housingProgramBought = false;
let rationingSystemBought = false;

let socialStability = 70;
let queueTimer = 60;
let activeQueueKey = "";
let queueStatusMessage = "Szybkie decyzje utrzymują stabilność i odblokowują premie.";
let planMessage = "Centrala wyznaczyła cztery cele. Każdy wykonany cel daje premię.";
let planClaims = { industrialization: false, urbanization: false, agriculture: false, trade: false };

let presidentPoints = 0;
let electionsUnlocked = false; 

let giereks = 0;       
let jaruzelskis = 0;   
let walesas = 0;       

let kwasniewskis = 0;
let kaczynskis = 0;
let dudas = 0;

let oppositionBought = false;
let oppositionCost = 50000;
let isStrikeActive = false;
let strikeCost = 0;

const TAX_POLICIES = {
    balanced: { name: "Podatki na równo", incomeMultiplier: 1, strikeChance: 0.25 },
    high: { name: "Wysokie podatki", incomeMultiplier: 1.35, strikeChance: 1.75 }
};
const USSR_TRIBUTE_INTERVAL = 45;
let taxPolicy = "balanced";
let ussrTributeTimer = USSR_TRIBUTE_INTERVAL;
let ussrTributeDue = 50;
let missedUssrPayments = 0;
let ussrStatusMessage = "Moskwa czeka na przelew.";

const CHRONICLE_INTERVAL = 30;
const CHRONICLE_EVENTS = [
    { key: "orangeDelivery", name: "Dostawa pomarańczy", description: "Na półkach pojawił się towar luksusowy. Ludzie klikają z nową energią.", duration: 24, type: "good", clickMultiplier: 2, bpsMultiplier: 1, strikeChanceModifier: -0.25, tributeMultiplier: 1 },
    { key: "propagandaSuccess", name: "Propaganda sukcesu", description: "Dziennik pokazuje same sukcesy. Nastroje chwilowo się poprawiają.", duration: 28, type: "good", clickMultiplier: 1, bpsMultiplier: 1.1, strikeChanceModifier: -0.9, tributeMultiplier: 1 },
    { key: "socialAction", name: "Czyn społeczny", description: "Załoga przyszła po godzinach i produkcja dostała krótkiego kopa.", duration: 22, type: "good", clickMultiplier: 1, bpsMultiplier: 1.25, strikeChanceModifier: 0, tributeMultiplier: 1 },
    { key: "factoryFailure", name: "Awaria taśmy", description: "Maszyny stanęły, magazyn narzeka, a plan pięcioletni patrzy surowo.", duration: 20, type: "bad", clickMultiplier: 1, bpsMultiplier: 0.72, strikeChanceModifier: 0.55, tributeMultiplier: 1 },
    { key: "moscowInspection", name: "Kontrola z Moskwy", description: "Towarzysze sprawdzają papiery. Danina może być większa niż zwykle.", duration: 26, type: "mixed", clickMultiplier: 1, bpsMultiplier: 0.9, strikeChanceModifier: 0.6, tributeMultiplier: 1.3 }
];
let chronicleTimer = CHRONICLE_INTERVAL;
let activeEventKey = "";
let activeEventTimer = 0;
let chronicleMessage = "Centrala obserwuje sytuację. Następny meldunek już w drodze.";

let workers = 0;         let workerCost = 10;
let farmers = 0;         let farmerCost = 50;   
let ursuses = 0;         let ursusCost = 100;
let mines = 0;           let mineCost = 1000;
let steelworks = 0;      let steelworkCost = 5000;
let fiats = 0;           let fiatCost = 10000;
let blocks = 0;          let blockCost = 100000;

const QUEUE_EVENTS = [
    { key: "bread", title: "Kolejka po chleb", description: "Piekarnia nie dowiozła mąki. Tłum rośnie przed sklepem Społem.", duration: 22, resolveLabel: "Uruchom rezerwę (300 zł)", cost: 300, stability: 8, ignoredStability: -10, strike: 0.8, relations: 0 },
    { key: "fuel", title: "Kolejka po benzynę", description: "Transport stoi. Jeden zły rozkaz i fabryki zaczną czekać na paliwo.", duration: 18, resolveLabel: "Daj priorytet transportowi (500 zł)", cost: 500, stability: 5, ignoredStability: -7, strike: 1.2, relations: 1 },
    { key: "shoes", title: "Kolejka po buty", description: "Magazyny mają towar, ale nie ma go w sklepach. Centrala musi zareagować.", duration: 25, resolveLabel: "Przerzuć dostawę (700 zł)", cost: 700, stability: 7, ignoredStability: -8, strike: 0.6, relations: 0 },
    { key: "passport", title: "Kolejka po paszporty", description: "Obywatele chcą zobaczyć Zachód. Biuro paszportowe nie nadąża.", duration: 20, resolveLabel: "Otwórz dodatkowe okienko (2 $)", costWestern: 2, stability: 4, ignoredStability: -5, strike: 0.3, relations: 3 }
];

const PLAN_GOALS = {
    industrialization: { target: 3, rewardScore: 2000, rewardCurrency: 0 },
    urbanization: { target: 2, rewardScore: 3000, rewardCurrency: 0 },
    agriculture: { target: 3, rewardScore: 2500, rewardCurrency: 0 },
    trade: { target: 1, rewardScore: 0, rewardCurrency: 5 }
};

const NATIONAL_UPGRADES = {
    planningOffice: { cost: 2500, label: "Biuro planowania" },
    railway: { cost: 8000, label: "Elektryfikacja kolei" },
    smogFilters: { cost: 15000, label: "Filtry przemysłowe" },
    housing: { cost: 20000, label: "Mieszkania pracownicze" },
    rationing: { cost: 5000, label: "Racjonalizacja dostaw" }
};

const MAP_BUILD_COSTS = { village: 250, city: 1500, factory: 750, pgr: 600, warehouse: 2500, shop: 4500, pewex: 12000 };
const WESTERN_UPGRADES = { machines: 5, license: 12, credit: 25 };
const MAP_REGION_KEYS = ["coast", "capital", "silesia", "malopolska", "south", "west"];
const MAP_REGIONS = {
    coast: { title: "Wybrzeże", empty: "Porty i stocznie czekają na decyzję.", active: "Wybrzeże pracuje i karmi region." },
    capital: { title: "Mazowsze", empty: "Mazowsze czeka na plan centralny.", active: "Mazowsze (Warszawa) napędza centralne inwestycje." },
    silesia: { title: "Śląsk", empty: "Śląsk ma ogromny potencjał.", active: "Śląsk dokłada ciężki przemysł i stabilne wpływy." },
    malopolska: { title: "Małopolska", empty: "Małopolska czeka na rozruch miast.", active: "Małopolska łączy produkcję z handlem lokalnym." },
    south: { title: "Podkarpacie", empty: "Na południu są wolne grunty pod PGR-y.", active: "Podkarpacie rozwija wsie, miasta i produkcję rolną." },
    west: { title: "Wielkopolska", empty: "Wielkopolska czeka na handel z Zachodem.", active: "Wielkopolska szybko obraca towarem Pewexu." }
};
let mapRegions = createDefaultMapRegions();

// Pobieranie referencji DOM
const startMenu = document.getElementById('start-menu');
const startContinueBtn = document.getElementById('start-continue-btn');
const startNewBtn = document.getElementById('start-new-btn');
const startSaveInfo = document.getElementById('start-save-info');
const langPlBtn = document.getElementById('lang-pl-btn');
const langEnBtn = document.getElementById('lang-en-btn');
const scoreDisplay = document.getElementById('score');
const bpsDisplay = document.getElementById('bps');
const clickButton = document.getElementById('click-btn');
const westernCurrencyDisplay = document.getElementById('western-currency');
const presPointsDisplay = document.getElementById('pres-points');
const pendingPointsDisplay = document.getElementById('pending-points');
const smogLevelDisplay = document.getElementById('smog-level');
const smogMeterFill = document.getElementById('smog-meter-fill');
const stabilityLevelDisplay = document.getElementById('stability-level');
const stabilityMeterFill = document.getElementById('stability-meter-fill');
const stateStatusDisplay = document.getElementById('state-status');
const stateSmogDescriptionDisplay = document.querySelector('.state-panel p:not(#state-status)');
const strikeContainer = document.getElementById('strike-container');
const strikeCostDisplay = document.getElementById('strike-cost');
const resolveStrikeBtn = document.getElementById('resolve-strike-btn');
const taxPolicyNameDisplay = document.getElementById('tax-policy-name');
const taxIncomeBonusDisplay = document.getElementById('tax-income-bonus');
const strikeRiskDisplay = document.getElementById('strike-risk');
const taxBalancedBtn = document.getElementById('tax-balanced-btn');
const taxHighBtn = document.getElementById('tax-high-btn');
const ussrTimerDisplay = document.getElementById('ussr-timer');
const ussrTributeDisplay = document.getElementById('ussr-tribute');
const ussrStatusDisplay = document.getElementById('ussr-status');
const payUssrBtn = document.getElementById('pay-ussr-btn');
const chroniclePanel = document.getElementById('chronicle-panel');
const eventNameDisplay = document.getElementById('event-name');
const eventDescDisplay = document.getElementById('event-desc');
const eventTimerLabel = document.getElementById('event-timer-label');
const eventTimerDisplay = document.getElementById('event-timer');
const eventEffectDisplay = document.getElementById('event-effect');
const queuePanel = document.getElementById('queue-panel');
const queueTitleDisplay = document.getElementById('queue-title');
const queueDescriptionDisplay = document.getElementById('queue-description');
const queueTimerLabel = document.getElementById('queue-timer-label');
const queueTimerDisplay = document.getElementById('queue-timer');
const queueResolveBtn = document.getElementById('queue-resolve-btn');
const queueIgnoreBtn = document.getElementById('queue-ignore-btn');
const queueStatusDisplay = document.getElementById('queue-status');
const planMessageDisplay = document.getElementById('plan-message');
const planGoalElements = {
    industrialization: { card: document.getElementById('goal-industrialization'), progress: document.getElementById('goal-industrialization-progress') },
    urbanization: { card: document.getElementById('goal-urbanization'), progress: document.getElementById('goal-urbanization-progress') },
    agriculture: { card: document.getElementById('goal-agriculture'), progress: document.getElementById('goal-agriculture-progress') },
    trade: { card: document.getElementById('goal-trade'), progress: document.getElementById('goal-trade-progress') }
};
const mapRegionButtons = document.querySelectorAll('[data-map-region]');

const mapCountDisplays = {
    coast: document.getElementById('map-coast-level'),
    capital: document.getElementById('map-capital-level'),
    silesia: document.getElementById('map-silesia-level'),
    malopolska: document.getElementById('map-malopolska-level'),
    south: document.getElementById('map-south-level'),
    west: document.getElementById('map-west-level')
};

const mapFocusTitleDisplay = document.getElementById('map-focus-title');
const mapFocusDescDisplay = document.getElementById('map-focus-desc');
const activeRegionsCountDisplay = document.getElementById('active-regions-count');
const selectedVillagesCountDisplay = document.getElementById('selected-villages-count');
const selectedCitiesCountDisplay = document.getElementById('selected-cities-count');
const selectedFactoriesCountDisplay = document.getElementById('selected-factories-count');
const selectedPgrsCountDisplay = document.getElementById('selected-pgrs-count');
const selectedWarehousesCountDisplay = document.getElementById('selected-warehouses-count');
const selectedShopsCountDisplay = document.getElementById('selected-shops-count');
const selectedPewexesCountDisplay = document.getElementById('selected-pewexes-count');

const buildVillageBtn = document.getElementById('build-village-btn');
const buildCityBtn = document.getElementById('build-city-btn');
const buildMapFactoryBtn = document.getElementById('build-map-factory-btn');
const buildPgrBtn = document.getElementById('build-pgr-btn');
const buildWarehouseBtn = document.getElementById('build-warehouse-btn');
const buildShopBtn = document.getElementById('build-shop-btn');
const buildPewexBtn = document.getElementById('build-pewex-btn');

const villageCostDisplay = document.getElementById('village-cost');
const cityCostDisplay = document.getElementById('city-cost');
const mapFactoryCostDisplay = document.getElementById('map-factory-cost');
const pgrCostDisplay = document.getElementById('pgr-cost');
const warehouseCostDisplay = document.getElementById('warehouse-cost');
const shopCostDisplay = document.getElementById('shop-cost');
const pewexCostDisplay = document.getElementById('pewex-cost');

const westernPanel = document.getElementById('western-panel');
const westernStatusDisplay = document.getElementById('western-status');
const westernIncomeDisplay = document.getElementById('western-income');
const buyWestMachinesBtn = document.getElementById('buy-west-machines-btn');
const buyWestLicenseBtn = document.getElementById('buy-west-license-btn');
const buyWestCreditBtn = document.getElementById('buy-west-credit-btn');
const planningOfficeBtn = document.getElementById('buy-planning-office-btn');
const railwayBtn = document.getElementById('buy-railway-btn');
const smogFiltersBtn = document.getElementById('buy-smog-filters-btn');
const housingBtn = document.getElementById('buy-housing-btn');
const rationingBtn = document.getElementById('buy-rationing-btn');
const westernRelationsDisplay = document.getElementById('western-relations');
const westernRelationsFill = document.getElementById('western-relations-fill');
const diplomacyStatusDisplay = document.getElementById('diplomacy-status');
const tradeWestBtn = document.getElementById('trade-west-btn');
const signTechTreatyBtn = document.getElementById('sign-tech-treaty-btn');
const buyCreditLineBtn = document.getElementById('buy-credit-line-btn');

const buyKierownikBtn = document.getElementById('buy-kierownik-btn');
const kierownikCountDisplay = document.getElementById('kierownik-count');
const buyZwiazkowiecBtn = document.getElementById('buy-zwiazkowiec-btn');
const zwiazkowiecCountDisplay = document.getElementById('zwiazkowiec-count');
const buyPrywaciarzBtn = document.getElementById('buy-prywaciarz-btn');
const prywaciarzCountDisplay = document.getElementById('prywaciarz-count');

const buyOppositionBtn = document.getElementById('buy-opposition-btn');
const oppositionStatus = document.getElementById('opposition-status');
const oppositionCostDisplay = document.getElementById('opposition-cost');

const buyWorkerBtn = document.getElementById('buy-worker-btn');
const workerCostDisplay = document.getElementById('worker-cost');
const workersCountDisplay = document.getElementById('workers-count');
const buyFarmerBtn = document.getElementById('buy-farmer-btn');
const farmerCostDisplay = document.getElementById('farmer-cost');
const farmersCountDisplay = document.getElementById('farmers-count');
const farmerReqNotice = document.getElementById('farmer-req');
const buyUrsusBtn = document.getElementById('buy-ursus-btn');
const ursusCostDisplay = document.getElementById('ursus-cost');
const ursusesCountDisplay = document.getElementById('ursuses-count');
const ursusReqNotice = document.getElementById('ursus-req');
const buyMineBtn = document.getElementById('buy-mine-btn');
const mineCostDisplay = document.getElementById('mine-cost');
const minesCountDisplay = document.getElementById('mines-count');
const buySteelworkBtn = document.getElementById('buy-steelwork-btn');
const steelworkCostDisplay = document.getElementById('steelwork-cost');
const steelworksCountDisplay = document.getElementById('steelworks-count');
const buyFiatBtn = document.getElementById('buy-fiat-btn');
const fiatCostDisplay = document.getElementById('fiat-cost');
const fiatsCountDisplay = document.getElementById('fiats-count');
const buyBlockBtn = document.getElementById('buy-block-btn');
const blockCostDisplay = document.getElementById('block-cost');
const blocksCountDisplay = document.getElementById('blocks-count');

const prestigeBtn = document.getElementById('prestige-btn');
const electionBtn = document.getElementById('election-btn');
const modernPresidentsSection = document.getElementById('modern-presidents-section');
const buyGierekBtn = document.getElementById('buy-gierek-btn');
const gierekCountDisplay = document.getElementById('gierek-count');
const buyJaruzelskiBtn = document.getElementById('buy-jaruzelski-btn');
const jaruzelskiCountDisplay = document.getElementById('jaruzelski-count');
const buyWalesaBtn = document.getElementById('buy-walesa-btn');
const walesaCountDisplay = document.getElementById('walesa-count');

const buyKwasniewskiBtn = document.getElementById('buy-kwasniewski-btn');
const kwasniewskiCountDisplay = document.getElementById('kwasniewski-count');
const buyKaczynskiBtn = document.getElementById('buy-kaczynski-btn');
const kaczynskiCountDisplay = document.getElementById('kaczynski-count');
const buyDudaBtn = document.getElementById('buy-duda-btn');
const dudaCountDisplay = document.getElementById('duda-count');

function getClickValue() {
    let baseClick = 1 + (giereks * 5);
    if (kaczynskis > 0) baseClick *= (1 + kaczynskis);
    if (westernLicenseBought) baseClick *= 1.75;
    return Math.floor(baseClick * getChronicleClickMultiplier());
}

function calculateBps() {
    let workerBonus = 1 + (jaruzelskis * 0.5);
    let totalWorkers = workers * 1 * workerBonus;
    let totalFarmers = farmers * 25; 
    let dudaBonus = 1 + (dudas * 0.3);
    let totalUrsus = (ursuses * 10) * dudaBonus;
    let totalFiats = (fiats * 1000) * dudaBonus;
    let totalBlocks = (blocks * 10000) * dudaBonus;
    let kwasniewskiBonus = 1 + (kwasniewskis * 0.5);
    let totalMines = (mines * 100) * kwasniewskiBonus;
    let totalSteelworks = (steelworks * 400) * kwasniewskiBonus;

    let totalMapProduction = calculateMapBps();
    let baseBps = totalWorkers + totalFarmers + totalUrsus + totalMines + totalSteelworks + totalFiats + totalBlocks + totalMapProduction;
    
    let globalMultiplier = 1 + (walesas * 0.25);
    if (oppositionBought) globalMultiplier += 0.5;
    if (westernCreditBought) globalMultiplier += 0.4;
    if (creditLineActive) globalMultiplier += 0.2;
    if (planningOfficeBought) globalMultiplier += 0.1;
    if (railwayElectrified) globalMultiplier += 0.15;
    if (techTreatySigned) globalMultiplier += 0.25;
    
    let taxMultiplier = TAX_POLICIES[taxPolicy].incomeMultiplier;
    let chronicleMultiplier = getChronicleBpsMultiplier();
    let smogMultiplier = Math.max(0.5, 1 - (calculateSmogLevel() / 220));
    let finalBps = Math.floor(baseBps * globalMultiplier * taxMultiplier * chronicleMultiplier * smogMultiplier);

    if (isStrikeActive) finalBps = Math.floor(finalBps / 2);
    return finalBps;
}

function getStrikeChance() {
    let chance = TAX_POLICIES[taxPolicy].strikeChance;
    if (oppositionBought) chance += 2;
    if (missedUssrPayments > 0) chance += missedUssrPayments * 1.25;
    MAP_REGION_KEYS.forEach(k => {
        if (mapRegions[k].kierownik) chance += mapRegions[k].kierownik * 0.50;
        if (mapRegions[k].zwiazkowiec) chance -= mapRegions[k].zwiazkowiec * 0.40;
    });
    chance += calculateSmogLevel() * 0.025;
    if (housingProgramBought) chance -= 1.2;
    if (socialStability < 50) chance += (50 - socialStability) * 0.05;
    chance += getChronicleStrikeModifier();
    return Math.max(0.05, chance);
}

function calculateUssrTribute() {
    let currentBps = calculateBps();
    return Math.max(50, Math.floor(((currentBps * 8) + (score * 0.04)) * getChronicleTributeMultiplier()));
}

function resetUssrTimer() {
    ussrTributeTimer = USSR_TRIBUTE_INTERVAL;
    ussrTributeDue = calculateUssrTribute();
}

function payUssrTribute(isManualPayment) {
    if (score >= ussrTributeDue) {
        score -= ussrTributeDue;
        missedUssrPayments = Math.max(0, missedUssrPayments - 1);
        ussrStatusMessage = isManualPayment ? "Danina wysłana przed czasem." : "Danina zapłacona w terminie.";
        resetUssrTimer();
        return true;
    }
    if (!isManualPayment) {
        missedUssrPayments++;
        isStrikeActive = true;
        strikeCost = Math.max(500, Math.floor((calculateBps() + 1) * 12));
        ussrStatusMessage = "Brak funduszy na daninę! Wybuchły strajki.";
        resetUssrTimer();
    }
    return false;
}

function setTaxPolicy(policyKey) {
    taxPolicy = policyKey;
    updateDisplay();
    saveGame();
}

function getActiveChronicleEvent() { return CHRONICLE_EVENTS.find((e) => e.key === activeEventKey) || null; }
function getChronicleClickMultiplier() { let e = getActiveChronicleEvent(); return e ? e.clickMultiplier : 1; }
function getChronicleBpsMultiplier() { let e = getActiveChronicleEvent(); return e ? e.bpsMultiplier : 1; }
function getChronicleStrikeModifier() { let e = getActiveChronicleEvent(); return e ? e.strikeChanceModifier : 0; }
function getChronicleTributeMultiplier() { let e = getActiveChronicleEvent(); return e ? e.tributeMultiplier : 1; }

function describeEventEffect(event) {
    let effects = [];
    const formatModifier = (value) => `${value > 0 ? "+" : ""}${value}`;
    if (event.clickMultiplier !== 1) effects.push(`${currentLanguage === "en" ? "click" : "klik"} x${event.clickMultiplier}`);
    if (event.bpsMultiplier !== 1) effects.push(`${currentLanguage === "en" ? "income" : "zarobki"} ${formatModifier(Math.round((event.bpsMultiplier - 1) * 100))}%`);
    if (event.strikeChanceModifier !== 0) effects.push(`${currentLanguage === "en" ? "strike" : "strajk"} ${formatModifier(event.strikeChanceModifier)}`);
    return effects.length > 0 ? `${currentLanguage === "en" ? "Effects" : "Efekty"}: ${effects.join(", ")}.` : (currentLanguage === "en" ? "No effect." : "Brak wpływu.");
}

function startChronicleEvent() {
    let event = CHRONICLE_EVENTS[Math.floor(Math.random() * CHRONICLE_EVENTS.length)];
    activeEventKey = event.key;
    activeEventTimer = event.duration;
    chronicleMessage = event.description;
}

function tickChronicle() {
    if (activeEventTimer > 0) {
        activeEventTimer--;
        if (activeEventTimer <= 0) {
            activeEventKey = "";
            chronicleTimer = CHRONICLE_INTERVAL;
            chronicleMessage = "Meldunek archiwalny zamknięty.";
        }
        return;
    }
    chronicleTimer--;
    if (chronicleTimer <= 0) startChronicleEvent();
}

function createDefaultMapRegions() {
    let regions = {};
    MAP_REGION_KEYS.forEach((key) => {
        regions[key] = { villages: (key === "capital" ? 1 : 0), cities: 0, factories: 0, pgrs: 0, warehouses: 0, shops: 0, pewexes: 0, kierownik: 0, zwiazkowiec: 0, prywaciarz: 0 };
    });
    return regions;
}

function normalizeMapRegions(savedRegions) {
    let normalized = createDefaultMapRegions();
    if (!savedRegions || typeof savedRegions !== "object") return normalized;
    MAP_REGION_KEYS.forEach((rk) => {
        if (!savedRegions[rk]) return;
        Object.keys(normalized[rk]).forEach((bk) => {
            let value = Number(savedRegions[rk][bk]);
            if (Number.isFinite(value)) normalized[rk][bk] = Math.floor(clampValue(value, 0, 1000000));
        });
    });
    return normalized;
}

function getSelectedRegionState() { return mapRegions[selectedMapRegion]; }
function getMapDevelopmentScore(regionKey) {
    let r = mapRegions[regionKey];
    return r ? (r.villages + r.cities + r.factories + r.pgrs + r.warehouses + r.shops + r.pewexes) : 0;
}
function getTotalMapBuildings(buildingKey) { return MAP_REGION_KEYS.reduce((total, rKey) => total + mapRegions[rKey][buildingKey], 0); }

function calculateMapBps() {
    let total = 0;
    MAP_REGION_KEYS.forEach((regionKey) => {
        let r = mapRegions[regionKey];
        let regProd = (r.villages * 3) + (r.cities * 12) + (r.factories * 50) + (r.pgrs * 15) + (r.warehouses * 60) + (r.shops * 90) + (r.pewexes * 120);
        let mod = 1;
        if (r.kierownik) mod += r.kierownik * 0.25;
        if (r.zwiazkowiec) mod -= r.zwiazkowiec * 0.10;
        total += regProd * Math.max(0, mod);
    });
    if (westernMachinesBought) total *= 1.25;
    return Math.floor(total);
}

function calculateWesternIncome() {
    let pewexes = getTotalMapBuildings("pewexes");
    let activePrywaciarze = MAP_REGION_KEYS.reduce((t, k) => t + mapRegions[k].prywaciarz, 0);
    let relationMultiplier = 1 + (westernRelations / 200);
    return ((pewexes * 0.25) + (activePrywaciarze * 0.1)) * relationMultiplier;
}

function clampValue(value, minimum, maximum) {
    return Math.max(minimum, Math.min(maximum, value));
}

function calculateSmogLevel() {
    let industrialPressure = 0;
    industrialPressure += getTotalMapBuildings("factories") * 5;
    industrialPressure += mines * 4;
    industrialPressure += steelworks * 6;
    industrialPressure += fiats * 2;
    industrialPressure += blocks * 0.2;
    industrialPressure += getTotalMapBuildings("pgrs") * 0.2;

    if (smogFiltersBought) {
        industrialPressure -= 30;
    }

    return Math.round(clampValue(industrialPressure, 0, 100));
}

function getQueueInterval() {
    return rationingSystemBought ? 90 : 60;
}

function getActiveQueueEvent() {
    return QUEUE_EVENTS.find((event) => event.key === activeQueueKey) || null;
}

function startQueueEvent() {
    let event = QUEUE_EVENTS[Math.floor(Math.random() * QUEUE_EVENTS.length)];
    activeQueueKey = event.key;
    queueTimer = event.duration;
    queueStatusMessage = "Raport przyjęty. Centrala czeka na decyzję.";
}

function closeQueueEvent() {
    activeQueueKey = "";
    queueTimer = getQueueInterval();
}

function resolveQueueEvent() {
    let event = getActiveQueueEvent();
    if (!event) return;

    if (event.costWestern && westernCurrency < event.costWestern) return;
    if (event.cost && score < event.cost) return;

    if (event.costWestern) westernCurrency -= event.costWestern;
    if (event.cost) score -= event.cost;
    socialStability = clampValue(socialStability + event.stability, 0, 100);
    westernRelations = clampValue(westernRelations + event.relations, 0, 100);
    queueStatusMessage = `Kolejka rozładowana. Stabilność +${event.stability} pkt.`;
    closeQueueEvent();
    updateDisplay();
    saveGame();
}

function ignoreQueueEvent(timedOut = false) {
    let event = getActiveQueueEvent();
    if (!event) return;

    socialStability = clampValue(socialStability + event.ignoredStability, 0, 100);
    queueStatusMessage = timedOut
        ? "Termin minął. Kolejka przerodziła się w gniew społeczny."
        : "Centrala przeczekała problem. Magazyny zapamiętają tę decyzję.";
    closeQueueEvent();
    updateDisplay();
    saveGame();
}

function tickQueue() {
    queueTimer--;

    if (activeQueueKey) {
        if (queueTimer <= 0) {
            ignoreQueueEvent(true);
        }
        return;
    }

    if (queueTimer <= 0) {
        startQueueEvent();
    }
}

function getPlanProgress() {
    return {
        industrialization: getTotalMapBuildings("factories"),
        urbanization: getTotalMapBuildings("cities"),
        agriculture: getTotalMapBuildings("pgrs"),
        trade: getTotalMapBuildings("pewexes")
    };
}

function checkPlanGoals() {
    let progress = getPlanProgress();
    let rewards = [];

    Object.keys(PLAN_GOALS).forEach((goalKey) => {
        let goal = PLAN_GOALS[goalKey];
        if (progress[goalKey] >= goal.target && !planClaims[goalKey]) {
            planClaims[goalKey] = true;
            score += goal.rewardScore;
            westernCurrency += goal.rewardCurrency;
            rewards.push(goal.rewardScore > 0 ? `+${goal.rewardScore} zł` : `+${goal.rewardCurrency} $`);
        }
    });

    if (rewards.length > 0) {
        planMessage = `Plan wykonany. Centrala wypłaca premię: ${rewards.join(", ")}.`;
    }
}

function buyNationalUpgrade(upgradeKey) {
    let upgrade = NATIONAL_UPGRADES[upgradeKey];
    if (!upgrade || score < upgrade.cost) return;

    let alreadyBought = {
        planningOffice: planningOfficeBought,
        railway: railwayElectrified,
        smogFilters: smogFiltersBought,
        housing: housingProgramBought,
        rationing: rationingSystemBought
    }[upgradeKey];

    if (alreadyBought) return;
    score -= upgrade.cost;

    if (upgradeKey === "planningOffice") planningOfficeBought = true;
    if (upgradeKey === "railway") railwayElectrified = true;
    if (upgradeKey === "smogFilters") smogFiltersBought = true;
    if (upgradeKey === "housing") housingProgramBought = true;
    if (upgradeKey === "rationing") rationingSystemBought = true;

    planMessage = `${upgrade.label} zatwierdzone przez Centralę.`;
    updateDisplay();
    saveGame();
}

function tradeWithWest() {
    if (score < 2000 || westernRelations >= 100) return;
    score -= 2000;
    westernRelations = clampValue(westernRelations + 8, 0, 100);
    if (hasWesternCurrencyUnlocked()) westernCurrency += 1;
    socialStability = clampValue(socialStability + 2, 0, 100);
    diplomacyStatusDisplay.textContent = "Misja handlowa zakończona. Zachód odpowiada ostrożnym uściskiem dłoni.";
    updateDisplay();
    saveGame();
}

function signTechnologyTreaty() {
    if (techTreatySigned || westernRelations < 25 || westernCurrency < 10) return;
    westernCurrency -= 10;
    westernRelations = clampValue(westernRelations + 10, 0, 100);
    techTreatySigned = true;
    diplomacyStatusDisplay.textContent = "Układ technologiczny podpisany. Maszyny z Zachodu wchodzą do planu.";
    updateDisplay();
    saveGame();
}

function activateCreditLine() {
    if (creditLineActive || westernRelations < 50) return;
    creditLineActive = true;
    score += 10000;
    westernRelations = clampValue(westernRelations - 8, 0, 100);
    diplomacyStatusDisplay.textContent = "Uruchomiono linię kredytową. Kasa rośnie, ale kontrakt będzie pamiętał.";
    updateDisplay();
    saveGame();
}

function hasWesternCurrencyUnlocked() { return getTotalMapBuildings("pewexes") > 0; }
function getMapBuildCost(action) { return Math.floor(MAP_BUILD_COSTS[action] * Math.pow(1.35, getTotalMapBuildings(getBuildingKeyForAction(action)))); }

function getBuildingKeyForAction(action) {
    switch (action) {
        case "village": return "villages"; case "city": return "cities"; case "factory": return "factories";
        case "pgr": return "pgrs"; case "warehouse": return "warehouses"; case "shop": return "shops"; case "pewex": return "pewexes";
        default: return "";
    }
}

function canBuildMapAction(action) {
    let region = getSelectedRegionState();
    if (!region) return false;
    if (action === "pgr") return (region.villages > 0 || region.cities > 0);
    if (action === "factory" || action === "warehouse" || action === "shop" || action === "pewex") return region.cities > 0;
    return true;
}

function buyMapAction(action) {
    let bKey = getBuildingKeyForAction(action);
    let region = getSelectedRegionState();
    let cost = getMapBuildCost(action);
    if (!bKey || !region || !canBuildMapAction(action) || score < cost) return;
    score -= cost;
    region[bKey]++;
    updateDisplay();
    saveGame();
}

function buyRepresentative(repKey) {
    let region = getSelectedRegionState();
    if (!region) return;
    if (repKey === 'kierownik' && score >= 500) { score -= 500; region.kierownik = (region.kierownik || 0) + 1; }
    else if (repKey === 'zwiazkowiec' && score >= 1000) { score -= 1000; region.zwiazkowiec = (region.zwiazkowiec || 0) + 1; }
    else if (repKey === 'prywaciarz' && score >= 2500) {
        if (region.cities === 0) { alert(translateText("Prywaciarz potrzebuje Miasta!")); return; }
        score -= 2500; region.prywaciarz = (region.prywaciarz || 0) + 1;
    }
    updateDisplay();
    saveGame();
}

function buyWesternUpgrade(upgradeKey) {
    if (!hasWesternCurrencyUnlocked()) return;
    let cost = WESTERN_UPGRADES[upgradeKey];
    if (westernCurrency < cost) return;
    if (upgradeKey === "machines" && !westernMachinesBought) { westernCurrency -= cost; westernMachinesBought = true; }
    if (upgradeKey === "license" && !westernLicenseBought) { westernCurrency -= cost; westernLicenseBought = true; }
    if (upgradeKey === "credit" && !westernCreditBought) { westernCurrency -= cost; westernCreditBought = true; }
    updateDisplay();
    saveGame();
}

function checksumString(value) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index++) {
        hash ^= value.charCodeAt(index);
        hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16);
}

function readSaveRecord() {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    try {
        const record = JSON.parse(raw);
        if (!record || typeof record !== "object") return null;
        if (!record.payload) return record;
        if (typeof record.checksum !== "string" || record.checksum !== checksumString(JSON.stringify(record.payload))) return null;
        return record.payload;
    } catch (error) {
        return null;
    }
}

function hasSavedGame() { return readSaveRecord() !== null; }
function updateStartMenu() {
    if (hasSavedGame()) {
        startContinueBtn.textContent = translateText("Kontynuuj plan pięcioletni"); startNewBtn.style.display = "block";
        startSaveInfo.textContent = translateText("Zapis odnaleziony w Centralnym Archiwum.");
    } else {
        startContinueBtn.textContent = translateText("Rozpocznij Nowy Plan"); startNewBtn.style.display = "none";
        startSaveInfo.textContent = translateText("Nowa karta historii czeka na zapisanie.");
    }
}

function beginGame() {
    gameStarted = true;
    startMenu.classList.add("is-hidden");
    updateDisplay();
}

function resetGameState() {
    score = 0; presidentPoints = 0; electionsUnlocked = false; giereks = 0; jaruzelskis = 0; walesas = 0; kwasniewskis = 0; kaczynskis = 0; dudas = 0;
    farmers = 0; farmerCost = 50; westernCurrency = 0; westernMachinesBought = false; westernLicenseBought = false; westernCreditBought = false; westernRelations = 0; techTreatySigned = false; creditLineActive = false;
    planningOfficeBought = false; railwayElectrified = false; smogFiltersBought = false; housingProgramBought = false; rationingSystemBought = false;
    socialStability = 70; queueTimer = 60; activeQueueKey = ""; queueStatusMessage = "Szybkie decyzje utrzymują stabilność i odblokowują premie."; planMessage = "Centrala wyznaczyła cztery cele. Każdy wykonany cel daje premię."; planClaims = { industrialization: false, urbanization: false, agriculture: false, trade: false };
    oppositionBought = false; isStrikeActive = false; strikeCost = 0; taxPolicy = "balanced"; ussrTributeTimer = USSR_TRIBUTE_INTERVAL; ussrTributeDue = 50;
    missedUssrPayments = 0; ussrStatusMessage = "Moskwa czeka na przelew."; chronicleTimer = CHRONICLE_INTERVAL; activeEventKey = ""; activeEventTimer = 0;
    chronicleMessage = "Centrala obserwuje sytuację."; workers = 0; workerCost = 10; ursuses = 0; ursusCost = 100; mines = 0; mineCost = 1000;
    steelworks = 0; steelworkCost = 5000; fiats = 0; fiatCost = 10000; blocks = 0; blockCost = 100000; mapRegions = createDefaultMapRegions();
    selectedMapRegion = "capital"; strikeContainer.style.display = "none";
}

function selectMapRegion(regionKey) {
    if (!MAP_REGIONS[regionKey]) return;
    selectedMapRegion = regionKey;
    updateMap();
    saveGame();
}

function updateMap() {
    let activeRegions = 0;
    mapRegionButtons.forEach((btn) => {
        let rk = btn.dataset.mapRegion; let c = getMapDevelopmentScore(rk);
        if (mapCountDisplays[rk]) mapCountDisplays[rk].textContent = c;
        if (c > 0) activeRegions++;
        btn.classList.toggle("online", c > 0); btn.classList.toggle("hot", c >= 10); btn.classList.toggle("selected", rk === selectedMapRegion);
    });

    let sRegion = MAP_REGIONS[selectedMapRegion]; let sState = getSelectedRegionState(); let sCount = getMapDevelopmentScore(selectedMapRegion);
    mapFocusTitleDisplay.textContent = translateText(sRegion.title); mapFocusDescDisplay.textContent = translateText(sCount > 0 ? sRegion.active : sRegion.empty); activeRegionsCountDisplay.textContent = activeRegions;

    selectedVillagesCountDisplay.textContent = sState.villages; selectedCitiesCountDisplay.textContent = sState.cities; selectedFactoriesCountDisplay.textContent = sState.factories;
    selectedPgrsCountDisplay.textContent = sState.pgrs; selectedWarehousesCountDisplay.textContent = sState.warehouses; selectedShopsCountDisplay.textContent = sState.shops; selectedPewexesCountDisplay.textContent = sState.pewexes;

    villageCostDisplay.textContent = getMapBuildCost("village"); cityCostDisplay.textContent = getMapBuildCost("city"); mapFactoryCostDisplay.textContent = getMapBuildCost("factory");
    pgrCostDisplay.textContent = getMapBuildCost("pgr"); warehouseCostDisplay.textContent = getMapBuildCost("warehouse"); shopCostDisplay.textContent = getMapBuildCost("shop"); pewexCostDisplay.textContent = getMapBuildCost("pewex");

    buildVillageBtn.disabled = score < getMapBuildCost("village"); buildCityBtn.disabled = score < getMapBuildCost("city") || sState.villages === 0;
    buildMapFactoryBtn.disabled = !canBuildMapAction("factory") || score < getMapBuildCost("factory"); buildPgrBtn.disabled = !canBuildMapAction("pgr") || score < getMapBuildCost("pgr");
    buildWarehouseBtn.disabled = !canBuildMapAction("warehouse") || score < getMapBuildCost("warehouse"); buildShopBtn.disabled = !canBuildMapAction("shop") || score < getMapBuildCost("shop");
    buildPewexBtn.disabled = !canBuildMapAction("pewex") || score < getMapBuildCost("pewex");

    kierownikCountDisplay.textContent = sState.kierownik || 0; zwiazkowiecCountDisplay.textContent = sState.zwiazkowiec || 0; prywaciarzCountDisplay.textContent = sState.prywaciarz || 0;
    buyKierownikBtn.disabled = score < 500; buyZwiazkowiecBtn.disabled = score < 1000; buyPrywaciarzBtn.disabled = score < 2500 || sState.cities === 0;

    farmerReqNotice.textContent = translateText(sState.pgrs > 0 ? "✓ PGR aktywny w tym regionie." : "⚠️ Wymaga PGR w wybranym regionie!");
    farmerReqNotice.style.color = sState.pgrs > 0 ? "var(--accent-green)" : "var(--accent-gold)";
    ursusReqNotice.textContent = translateText(sState.factories > 0 ? "✓ Fabryka aktywna w tym regionie." : "⚠️ Wymaga Fabryki w wybranym regionie!");
    ursusReqNotice.style.color = sState.factories > 0 ? "var(--accent-green)" : "var(--accent-gold)";

    updateWesternPanel();
}

function updateWesternPanel() {
    let unlocked = hasWesternCurrencyUnlocked();
    westernPanel.classList.toggle("locked", !unlocked);
    westernStatusDisplay.textContent = translateText(unlocked ? "Pewexy generują twardą walutę." : "Zablokowana. Postaw Pewex w mieście.");
    westernIncomeDisplay.textContent = calculateWesternIncome().toFixed(1);
    buyWestMachinesBtn.disabled = !unlocked || westernMachinesBought || westernCurrency < WESTERN_UPGRADES.machines;
    buyWestLicenseBtn.disabled = !unlocked || westernLicenseBought || westernCurrency < WESTERN_UPGRADES.license;
    buyWestCreditBtn.disabled = !unlocked || westernCreditBought || westernCurrency < WESTERN_UPGRADES.credit;
}

clickButton.addEventListener('click', () => { if (gameStarted) { score += getClickValue(); updateDisplay(); } });
startContinueBtn.addEventListener('click', beginGame);
startNewBtn.addEventListener('click', () => {
    if (hasSavedGame() && !confirm(translateText("Czy na pewno skasować archiwum?"))) return;
    localStorage.removeItem("gierkoclickerSave"); resetGameState(); beginGame(); saveGame();
});

mapRegionButtons.forEach((b) => b.addEventListener('click', () => selectMapRegion(b.dataset.mapRegion)));
buildVillageBtn.addEventListener('click', () => buyMapAction("village"));
buildCityBtn.addEventListener('click', () => { let s = getSelectedRegionState(); let cost = getMapBuildCost("city"); if(s.villages > 0 && score >= cost) { s.villages--; buyMapAction("city"); } });
buildPgrBtn.addEventListener('click', () => buyMapAction("pgr"));
buildMapFactoryBtn.addEventListener('click', () => buyMapAction("factory"));
buildWarehouseBtn.addEventListener('click', () => buyMapAction("warehouse"));
buildShopBtn.addEventListener('click', () => buyMapAction("shop"));
buildPewexBtn.addEventListener('click', () => buyMapAction("pewex"));

buyKierownikBtn.addEventListener('click', () => buyRepresentative('kierownik'));
buyZwiazkowiecBtn.addEventListener('click', () => buyRepresentative('zwiazkowiec'));
buyPrywaciarzBtn.addEventListener('click', () => buyRepresentative('prywaciarz'));

buyWestMachinesBtn.addEventListener('click', () => buyWesternUpgrade("machines"));
buyWestLicenseBtn.addEventListener('click', () => buyWesternUpgrade("license"));
buyWestCreditBtn.addEventListener('click', () => buyWesternUpgrade("credit"));
planningOfficeBtn.addEventListener('click', () => buyNationalUpgrade("planningOffice"));
railwayBtn.addEventListener('click', () => buyNationalUpgrade("railway"));
smogFiltersBtn.addEventListener('click', () => buyNationalUpgrade("smogFilters"));
housingBtn.addEventListener('click', () => buyNationalUpgrade("housing"));
rationingBtn.addEventListener('click', () => buyNationalUpgrade("rationing"));
tradeWestBtn.addEventListener('click', tradeWithWest);
signTechTreatyBtn.addEventListener('click', signTechnologyTreaty);
buyCreditLineBtn.addEventListener('click', activateCreditLine);
queueResolveBtn.addEventListener('click', resolveQueueEvent);
queueIgnoreBtn.addEventListener('click', () => ignoreQueueEvent(false));

buyWorkerBtn.addEventListener('click', () => { if (score >= workerCost) { score -= workerCost; workers++; workerCost = Math.floor(workerCost * 1.5); updateDisplay(); } });
buyFarmerBtn.addEventListener('click', () => { if (score >= farmerCost && getSelectedRegionState().pgrs > 0) { score -= farmerCost; farmers++; farmerCost = Math.floor(farmerCost * 1.5); updateDisplay(); } });
buyUrsusBtn.addEventListener('click', () => { if (score >= ursusCost && getSelectedRegionState().factories > 0) { score -= ursusCost; ursuses++; ursusCost = Math.floor(ursusCost * 1.5); updateDisplay(); } });
buyMineBtn.addEventListener('click', () => { if (score >= mineCost) { score -= mineCost; mines++; mineCost = Math.floor(mineCost * 1.5); updateDisplay(); } });
buySteelworkBtn.addEventListener('click', () => { if (score >= steelworkCost) { score -= steelworkCost; steelworks++; steelworkCost = Math.floor(steelworkCost * 1.5); updateDisplay(); } });
buyFiatBtn.addEventListener('click', () => { if (score >= fiatCost) { score -= fiatCost; fiats++; fiatCost = Math.floor(fiatCost * 1.5); updateDisplay(); } });
buyBlockBtn.addEventListener('click', () => { if (score >= blockCost) { score -= blockCost; blocks++; blockCost = Math.floor(blockCost * 1.5); updateDisplay(); } });

buyOppositionBtn.addEventListener('click', () => { if (score >= oppositionCost && !oppositionBought) { score -= oppositionCost; oppositionBought = true; updateDisplay(); } });
taxBalancedBtn.addEventListener('click', () => setTaxPolicy("balanced"));
taxHighBtn.addEventListener('click', () => setTaxPolicy("high"));
payUssrBtn.addEventListener('click', () => { if (payUssrTribute(true)) { updateDisplay(); saveGame(); } });
resolveStrikeBtn.addEventListener('click', () => { if (score >= strikeCost) { score -= strikeCost; isStrikeActive = false; strikeContainer.style.display = "none"; updateDisplay(); } });

buyGierekBtn.addEventListener('click', () => { if (presidentPoints >= 1) { presidentPoints -= 1; giereks++; updateDisplay(); saveGame(); } });
buyJaruzelskiBtn.addEventListener('click', () => { if (presidentPoints >= 5) { presidentPoints -= 5; jaruzelskis++; updateDisplay(); saveGame(); } });
buyWalesaBtn.addEventListener('click', () => { if (presidentPoints >= 15) { presidentPoints -= 15; walesas++; updateDisplay(); saveGame(); } });
electionBtn.addEventListener('click', () => { if (presidentPoints >= 5 && !electionsUnlocked) { presidentPoints -= 5; electionsUnlocked = true; updateDisplay(); saveGame(); } });
buyKwasniewskiBtn.addEventListener('click', () => { if (presidentPoints >= 3) { presidentPoints -= 3; kwasniewskis++; updateDisplay(); saveGame(); } });
buyKaczynskiBtn.addEventListener('click', () => { if (presidentPoints >= 6) { presidentPoints -= 6; kaczynskis++; updateDisplay(); saveGame(); } });
buyDudaBtn.addEventListener('click', () => { if (presidentPoints >= 10) { presidentPoints -= 10; dudas++; updateDisplay(); saveGame(); } });

prestigeBtn.addEventListener('click', () => {
    let gained = Math.floor(score / 200000);
    let prestigePrompt = currentLanguage === "en"
        ? `Announce a generational change? You will gain: ${gained} 👑 President points.`
        : `Ogłosić wymianę pokoleniową? Zyskasz: ${gained} 👑 Punktów Prezydenta.`;
    if (gained >= 1 && confirm(prestigePrompt)) {
        presidentPoints += gained; resetGameState(); updateDisplay(); saveGame();
    }
});

setInterval(() => {
    if (!gameStarted) return;
    let currentBps = calculateBps();
    score += currentBps; westernCurrency += calculateWesternIncome(); ussrTributeTimer--; tickChronicle(); tickQueue();
    socialStability = clampValue(socialStability + 0.04, 0, 100);
    if (ussrTributeTimer <= 0) payUssrTribute(false);
    if (!isStrikeActive && Math.random() * 100 < getStrikeChance()) { isStrikeActive = true; strikeCost = Math.max(500, Math.floor(currentBps * 12)); }
    updateDisplay();
}, 1000);

setInterval(() => { if (gameStarted) saveGame(); }, 10000);

function updateStatePanel() {
    let smog = calculateSmogLevel();
    let stability = Math.round(socialStability);
    stateSmogDescriptionDisplay.textContent = translateText("Im więcej kopalń i fabryk, tym większy smog. Filtry przemysłowe pomagają, ale kosztują.");
    smogLevelDisplay.textContent = smog;
    smogMeterFill.style.width = `${smog}%`;
    stabilityLevelDisplay.textContent = stability;
    stabilityMeterFill.style.width = `${stability}%`;
    stateStatusDisplay.textContent = translateText(smog >= 75
        ? "Smog przekroczył normy. Robotnicy zaczynają kaszleć, a Centrala traci spokój."
        : stability < 35
            ? "Stabilność krytyczna. Jedna kolejka może uruchomić cały protest."
            : stability < 60
                ? "Sytuacja napięta. Dostawy i mieszkania wymagają uwagi."
                : "Centrala ocenia sytuację jako stabilną.");
}

function updateQueuePanel() {
    let event = getActiveQueueEvent();
    queuePanel.className = event ? "queue-panel active" : "queue-panel calm";

    if (!event) {
        queueTitleDisplay.textContent = translateText("Kolejki pod kontrolą");
        queueDescriptionDisplay.textContent = translateText("Centrala nie odnotowała nadzwyczajnych braków.");
        queueTimerLabel.textContent = translateText("Następny raport za:");
        queueTimerDisplay.textContent = queueTimer;
        queueResolveBtn.disabled = true;
        queueIgnoreBtn.disabled = true;
        queueResolveBtn.textContent = translateText("Wybierz reakcję");
    } else {
        queueTitleDisplay.textContent = translateText(event.title);
        queueDescriptionDisplay.textContent = translateText(event.description);
        queueTimerLabel.textContent = translateText("Na decyzję zostało:");
        queueTimerDisplay.textContent = queueTimer;
        queueResolveBtn.textContent = translateText(event.resolveLabel);
        queueResolveBtn.disabled = event.costWestern ? westernCurrency < event.costWestern : score < event.cost;
        queueIgnoreBtn.disabled = false;
    }

    queueStatusDisplay.textContent = translateText(queueStatusMessage);
}

function updatePlanPanel() {
    let progress = getPlanProgress();
    planMessageDisplay.textContent = translateText(planMessage);

    Object.keys(PLAN_GOALS).forEach((goalKey) => {
        let goal = PLAN_GOALS[goalKey];
        let elements = planGoalElements[goalKey];
        let current = Math.min(progress[goalKey], goal.target);
        elements.progress.textContent = `${current}/${goal.target}`;
        elements.card.classList.toggle("completed", planClaims[goalKey]);
    });
}

function updateNationalUpgrades() {
    let upgrades = [
        [planningOfficeBtn, planningOfficeBought, "Biuro planowania zatwierdzone", "Biuro planowania<br><small>+10% produkcji · 2 500 zł</small>"],
        [railwayBtn, railwayElectrified, "Elektryfikacja kolei zatwierdzona", "Elektryfikacja kolei<br><small>+15% produkcji · 8 000 zł</small>"],
        [smogFiltersBtn, smogFiltersBought, "Filtry przemysłowe zamontowane", "Filtry przemysłowe<br><small>-30 smogu · 15 000 zł</small>"],
        [housingBtn, housingProgramBought, "Mieszkania pracownicze oddane", "Mieszkania pracownicze<br><small>-1.2 pkt ryzyka · 20 000 zł</small>"],
        [rationingBtn, rationingSystemBought, "Racjonalizacja dostaw działa", "Racjonalizacja dostaw<br><small>rzadsze kolejki · 5 000 zł</small>"]
    ];

    upgrades.forEach(([button, bought, boughtLabel, availableLabel]) => {
        button.disabled = bought || score < Number(button.dataset.cost || 0);
        button.innerHTML = translateText(bought ? boughtLabel : availableLabel);
    });
}

function updateDiplomacyPanel() {
    westernRelationsDisplay.textContent = Math.round(westernRelations);
    westernRelationsFill.style.width = `${westernRelations}%`;
    tradeWestBtn.disabled = score < 2000 || westernRelations >= 100;
    signTechTreatyBtn.disabled = techTreatySigned || westernRelations < 25 || westernCurrency < 10;
    buyCreditLineBtn.disabled = creditLineActive || westernRelations < 50;

    signTechTreatyBtn.textContent = translateText(techTreatySigned ? "Układ technologiczny podpisany" : "Układ technologiczny (25 relacji, 10 $)");
    buyCreditLineBtn.textContent = translateText(creditLineActive ? "Linia kredytowa aktywna" : "Linia kredytowa (50 relacji)");

    if (!techTreatySigned && !creditLineActive && westernRelations === 0) {
        diplomacyStatusDisplay.textContent = translateText("Zachód obserwuje sytuację. Pierwszy krok należy do Centrali.");
    } else {
        diplomacyStatusDisplay.textContent = translateText(diplomacyStatusDisplay.textContent);
    }
}

function updateDisplay() {
    checkPlanGoals();
    let currentBps = calculateBps();
    scoreDisplay.textContent = score; bpsDisplay.textContent = currentBps; clickButton.textContent = currentLanguage === "en" ? `Will you help? (+${getClickValue()} PLN)` : `Pomożecie? (+${getClickValue()} zł)`; westernCurrencyDisplay.textContent = westernCurrency.toFixed(1);
    presPointsDisplay.textContent = presidentPoints; pendingPointsDisplay.textContent = Math.floor(score / 200000);

    let currentTax = TAX_POLICIES[taxPolicy];
    taxPolicyNameDisplay.textContent = translateText(currentTax.name); taxIncomeBonusDisplay.textContent = `${Math.round((currentTax.incomeMultiplier - 1) * 100)}%`; strikeRiskDisplay.textContent = `${getStrikeChance().toFixed(2)}% / ${currentLanguage === "en" ? "sec" : "sek"}`;
    taxBalancedBtn.classList.toggle("active-policy", taxPolicy === "balanced"); taxHighBtn.classList.toggle("active-policy", taxPolicy === "high");

    ussrTimerDisplay.textContent = ussrTributeTimer; ussrTributeDisplay.textContent = ussrTributeDue; ussrStatusDisplay.textContent = translateText(ussrStatusMessage); payUssrBtn.disabled = score < ussrTributeDue;

    let activeEvent = getActiveChronicleEvent();
    chroniclePanel.className = activeEvent ? `chronicle-panel ${activeEvent.type}` : "chronicle-panel";
    if (activeEvent) {
        eventNameDisplay.textContent = translateText(activeEvent.name); eventDescDisplay.textContent = translateText(activeEvent.description); eventTimerDisplay.textContent = activeEventTimer; eventEffectDisplay.textContent = describeEventEffect(activeEvent);
    } else {
        eventNameDisplay.textContent = translateText("Spokojny dzień w kraju"); eventDescDisplay.textContent = translateText(chronicleMessage); eventTimerDisplay.textContent = chronicleTimer; eventEffectDisplay.textContent = translateText("Brak aktywnego efektu.");
    }

    strikeContainer.style.display = isStrikeActive ? "block" : "none";
    if (isStrikeActive) { strikeCostDisplay.textContent = strikeCost; resolveStrikeBtn.disabled = score < strikeCost; }

    if (oppositionBought) { oppositionStatus.textContent = translateText("Zalegalizowana! (+50% zysków)"); buyOppositionBtn.disabled = true; }
    else { oppositionStatus.textContent = translateText("Nielegalna"); buyOppositionBtn.disabled = score < oppositionCost; }

    workersCountDisplay.textContent = workers; workerCostDisplay.textContent = workerCost;
    farmersCountDisplay.textContent = farmers; farmerCostDisplay.textContent = farmerCost;
    ursusesCountDisplay.textContent = ursuses; ursusCostDisplay.textContent = ursusCost;
    minesCountDisplay.textContent = mines; mineCostDisplay.textContent = mineCost;
    steelworksCountDisplay.textContent = steelworks; steelworkCostDisplay.textContent = steelworkCost;
    fiatsCountDisplay.textContent = fiats; fiatCostDisplay.textContent = fiatCost;
    blocksCountDisplay.textContent = blocks; blockCostDisplay.textContent = blockCost;

    gierekCountDisplay.textContent = giereks; jaruzelskiCountDisplay.textContent = jaruzelskis; walesaCountDisplay.textContent = walesas;
    kwasniewskiCountDisplay.textContent = kwasniewskis; kaczynskiCountDisplay.textContent = kaczynskis; dudaCountDisplay.textContent = dudas;

    buyWorkerBtn.disabled = score < workerCost;
    buyFarmerBtn.disabled = score < farmerCost || getSelectedRegionState().pgrs === 0;
    buyUrsusBtn.disabled = score < ursusCost || getSelectedRegionState().factories === 0;
    buyMineBtn.disabled = score < mineCost; buySteelworkBtn.disabled = score < steelworkCost; buyFiatBtn.disabled = score < fiatCost; buyBlockBtn.disabled = score < blockCost;
    buyGierekBtn.disabled = presidentPoints < 1; buyJaruzelskiBtn.disabled = presidentPoints < 5; buyWalesaBtn.disabled = presidentPoints < 15;

    if (electionsUnlocked) { electionBtn.style.display = "none"; modernPresidentsSection.style.display = "block"; } 
    else { electionBtn.style.display = "block"; electionBtn.disabled = presidentPoints < 5; modernPresidentsSection.style.display = "none"; }

    prestigeBtn.disabled = score < 200000;
    updateStatePanel();
    updateQueuePanel();
    updatePlanPanel();
    updateNationalUpgrades();
    updateDiplomacyPanel();
    updateMap();
}

function saveGame() {
    const gameSave = {
        score, workers, workerCost, farmers, farmerCost, ursuses, ursusCost, mines, mineCost, steelworks, steelworkCost, fiats, fiatCost, blocks, blockCost,
        presidentPoints, electionsUnlocked, giereks, jaruzelskis, walesas, kwasniewskis, kaczynskis, dudas,
        oppositionBought, isStrikeActive, strikeCost, taxPolicy, ussrTributeTimer, ussrTributeDue, missedUssrPayments, ussrStatusMessage,
        chronicleTimer, activeEventKey, activeEventTimer, chronicleMessage, selectedMapRegion, mapRegions, westernCurrency, westernMachinesBought, westernLicenseBought, westernCreditBought,
        westernRelations, techTreatySigned, creditLineActive, planningOfficeBought, railwayElectrified, smogFiltersBought, housingProgramBought, rationingSystemBought,
        socialStability, queueTimer, activeQueueKey, queueStatusMessage, planMessage, planClaims, gameVersion: GAME_VERSION
    };
    const payload = JSON.stringify(gameSave);
    const record = { schemaVersion: SAVE_SCHEMA_VERSION, payload: gameSave, checksum: checksumString(payload) };
    localStorage.setItem(SAVE_KEY, JSON.stringify(record));
}

function loadGame() {
    const saved = readSaveRecord();
    if (!saved) return;

    const number = (key, fallback, minimum = 0, maximum = 1000000000000000) => {
        const value = Number(saved[key]);
        return Number.isFinite(value) ? clampValue(value, minimum, maximum) : fallback;
    };
    const integer = (key, fallback, minimum = 0, maximum = 1000000) => Math.floor(number(key, fallback, minimum, maximum));
    const boolean = (key, fallback) => typeof saved[key] === "boolean" ? saved[key] : fallback;

    score = number("score", score);
    workers = integer("workers", workers); workerCost = integer("workerCost", workerCost, 1);
    farmers = integer("farmers", farmers); farmerCost = integer("farmerCost", farmerCost, 1);
    ursuses = integer("ursuses", ursuses); ursusCost = integer("ursusCost", ursusCost, 1);
    mines = integer("mines", mines); mineCost = integer("mineCost", mineCost, 1);
    steelworks = integer("steelworks", steelworks); steelworkCost = integer("steelworkCost", steelworkCost, 1);
    fiats = integer("fiats", fiats); fiatCost = integer("fiatCost", fiatCost, 1);
    blocks = integer("blocks", blocks); blockCost = integer("blockCost", blockCost, 1);
    presidentPoints = integer("presidentPoints", presidentPoints);
    electionsUnlocked = boolean("electionsUnlocked", electionsUnlocked);
    giereks = integer("giereks", giereks); jaruzelskis = integer("jaruzelskis", jaruzelskis); walesas = integer("walesas", walesas);
    kwasniewskis = integer("kwasniewskis", kwasniewskis); kaczynskis = integer("kaczynskis", kaczynskis); dudas = integer("dudas", dudas);
    oppositionBought = boolean("oppositionBought", oppositionBought); isStrikeActive = boolean("isStrikeActive", isStrikeActive);
    strikeCost = integer("strikeCost", strikeCost); missedUssrPayments = integer("missedUssrPayments", missedUssrPayments, 0, 1000);
    if (saved.taxPolicy === "balanced" || saved.taxPolicy === "high") taxPolicy = saved.taxPolicy;
    if (MAP_REGION_KEYS.includes(saved.selectedMapRegion)) selectedMapRegion = saved.selectedMapRegion;
    mapRegions = normalizeMapRegions(saved.mapRegions);
    westernCurrency = number("westernCurrency", westernCurrency, 0, 1000000000);
    westernMachinesBought = boolean("westernMachinesBought", westernMachinesBought); westernLicenseBought = boolean("westernLicenseBought", westernLicenseBought); westernCreditBought = boolean("westernCreditBought", westernCreditBought);
    westernRelations = number("westernRelations", westernRelations, 0, 100);
    techTreatySigned = boolean("techTreatySigned", techTreatySigned); creditLineActive = boolean("creditLineActive", creditLineActive);
    planningOfficeBought = boolean("planningOfficeBought", planningOfficeBought); railwayElectrified = boolean("railwayElectrified", railwayElectrified); smogFiltersBought = boolean("smogFiltersBought", smogFiltersBought); housingProgramBought = boolean("housingProgramBought", housingProgramBought); rationingSystemBought = boolean("rationingSystemBought", rationingSystemBought);
    socialStability = number("socialStability", socialStability, 0, 100);
    queueTimer = integer("queueTimer", queueTimer, 0, 100000);
    if (saved.activeQueueKey === "" || QUEUE_EVENTS.some((event) => event.key === saved.activeQueueKey)) activeQueueKey = saved.activeQueueKey || "";
    if (saved.activeEventKey === "" || CHRONICLE_EVENTS.some((event) => event.key === saved.activeEventKey)) activeEventKey = saved.activeEventKey || "";
    chronicleTimer = integer("chronicleTimer", chronicleTimer, 0, 100000); activeEventTimer = integer("activeEventTimer", activeEventTimer, 0, 100000);
    ussrTributeTimer = integer("ussrTributeTimer", ussrTributeTimer, 0, 100000); ussrTributeDue = integer("ussrTributeDue", ussrTributeDue, 0, 1000000000);
    if (typeof saved.queueStatusMessage === "string") queueStatusMessage = saved.queueStatusMessage.slice(0, 300);
    if (typeof saved.planMessage === "string") planMessage = saved.planMessage.slice(0, 300);
    if (typeof saved.chronicleMessage === "string") chronicleMessage = saved.chronicleMessage.slice(0, 300);
    if (typeof saved.ussrStatusMessage === "string") ussrStatusMessage = saved.ussrStatusMessage.slice(0, 300);
    if (saved.planClaims && typeof saved.planClaims === "object") {
        planClaims = {
            industrialization: Boolean(saved.planClaims.industrialization),
            urbanization: Boolean(saved.planClaims.urbanization),
            agriculture: Boolean(saved.planClaims.agriculture),
            trade: Boolean(saved.planClaims.trade)
        };
    }
}

document.getElementById('save-btn').addEventListener('click', () => { saveGame(); alert(translateText("Gra zapisana pomyślnie w czynie społecznym!")); });
document.getElementById('reset-btn').addEventListener('click', () => { if (confirm(translateText("Czy zresetować postęp?"))) { localStorage.removeItem(SAVE_KEY); location.reload(); } });

langPlBtn.addEventListener('click', () => {
    currentLanguage = "pl";
    localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    applyLanguage();
});
langEnBtn.addEventListener('click', () => {
    currentLanguage = "en";
    localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    applyLanguage();
});

loadGame();
applyLanguage();
