let score = 0;
let gameStarted = false;
let selectedMapRegion = "capital";
let westernCurrency = 0;
let westernMachinesBought = false;
let westernLicenseBought = false;
let westernCreditBought = false;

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
const scoreDisplay = document.getElementById('score');
const bpsDisplay = document.getElementById('bps');
const clickButton = document.getElementById('click-btn');
const westernCurrencyDisplay = document.getElementById('western-currency');
const presPointsDisplay = document.getElementById('pres-points');
const pendingPointsDisplay = document.getElementById('pending-points');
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
    
    let taxMultiplier = TAX_POLICIES[taxPolicy].incomeMultiplier;
    let chronicleMultiplier = getChronicleBpsMultiplier();
    let finalBps = Math.floor(baseBps * globalMultiplier * taxMultiplier * chronicleMultiplier);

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
    if (event.clickMultiplier !== 1) effects.push(`klik x${event.clickMultiplier}`);
    if (event.bpsMultiplier !== 1) effects.push(`zarobki +${Math.round((event.bpsMultiplier - 1) * 100)}%`);
    if (event.strikeChanceModifier !== 0) effects.push(`strajk ${event.strikeChanceModifier > 0 ? "+" : ""}${event.strikeChanceModifier}`);
    return effects.length > 0 ? `Efekty: ${effects.join(", ")}.` : "Brak wpływu.";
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
            if (typeof savedRegions[rk][bk] === "number") normalized[rk][bk] = savedRegions[rk][bk];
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
    return (pewexes * 0.25) + (activePrywaciarze * 0.1);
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
        if (region.cities === 0) { alert("Prywaciarz potrzebuje Miasta!"); return; }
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

function hasSavedGame() { return localStorage.getItem("gierkoclickerSave") !== null; }
function updateStartMenu() {
    if (hasSavedGame()) {
        startContinueBtn.textContent = "Kontynuuj plan pięcioletni"; startNewBtn.style.display = "block";
        startSaveInfo.textContent = "Zapis odnaleziony w Centralnym Archiwum.";
    } else {
        startContinueBtn.textContent = "Rozpocznij Nowy Plan"; startNewBtn.style.display = "none";
        startSaveInfo.textContent = "Nowa karta historii czeka na zapisanie.";
    }
}

function beginGame() {
    gameStarted = true;
    startMenu.classList.add("is-hidden");
    updateDisplay();
}

function resetGameState() {
    score = 0; presidentPoints = 0; electionsUnlocked = false; giereks = 0; jaruzelskis = 0; walesas = 0; kwasniewskis = 0; kaczynskis = 0; dudas = 0;
    farmers = 0; farmerCost = 50; westernCurrency = 0; westernMachinesBought = false; westernLicenseBought = false; westernCreditBought = false;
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
    mapFocusTitleDisplay.textContent = sRegion.title; mapFocusDescDisplay.textContent = sCount > 0 ? sRegion.active : sRegion.empty; activeRegionsCountDisplay.textContent = activeRegions;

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

    farmerReqNotice.textContent = sState.pgrs > 0 ? "✓ PGR aktywny w tym regionie." : "⚠️ Wymaga PGR w wybranym regionie!";
    farmerReqNotice.style.color = sState.pgrs > 0 ? "var(--accent-green)" : "var(--accent-gold)";
    ursusReqNotice.textContent = sState.factories > 0 ? "✓ Fabryka aktywna w tym regionie." : "⚠️ Wymaga Fabryki w wybranym regionie!";
    ursusReqNotice.style.color = sState.factories > 0 ? "var(--accent-green)" : "var(--accent-gold)";

    updateWesternPanel();
}

function updateWesternPanel() {
    let unlocked = hasWesternCurrencyUnlocked();
    westernPanel.classList.toggle("locked", !unlocked);
    westernStatusDisplay.textContent = unlocked ? "Pewexy generują twardą walutę." : "Zablokowana. Postaw Pewex w mieście.";
    westernIncomeDisplay.textContent = calculateWesternIncome().toFixed(1);
    buyWestMachinesBtn.disabled = !unlocked || westernMachinesBought || westernCurrency < WESTERN_UPGRADES.machines;
    buyWestLicenseBtn.disabled = !unlocked || westernLicenseBought || westernCurrency < WESTERN_UPGRADES.license;
    buyWestCreditBtn.disabled = !unlocked || westernCreditBought || westernCurrency < WESTERN_UPGRADES.credit;
}

clickButton.addEventListener('click', () => { if (gameStarted) { score += getClickValue(); updateDisplay(); } });
startContinueBtn.addEventListener('click', beginGame);
startNewBtn.addEventListener('click', () => {
    if (hasSavedGame() && !confirm("Czy na pewno skasować archiwum?")) return;
    localStorage.removeItem("gierkoclickerSave"); resetGameState(); beginGame(); saveGame();
});

mapRegionButtons.forEach((b) => b.addEventListener('click', () => selectMapRegion(b.dataset.mapRegion)));
buildVillageBtn.addEventListener('click', () => buyMapAction("village"));
buildCityBtn.addEventListener('click', () => { let s = getSelectedRegionState(); if(s.villages > 0) { s.villages--; buyMapAction("city"); } });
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
    if (gained >= 1 && confirm(`Ogłosić wymianę pokoleniową? Zyskasz: ${gained} 👑 Punktów Prezydenta.`)) {
        presidentPoints += gained; resetGameState(); updateDisplay(); saveGame();
    }
});

setInterval(() => {
    if (!gameStarted) return;
    let currentBps = calculateBps();
    score += currentBps; westernCurrency += calculateWesternIncome(); ussrTributeTimer--; tickChronicle();
    if (ussrTributeTimer <= 0) payUssrTribute(false);
    if (!isStrikeActive && Math.random() * 100 < getStrikeChance()) { isStrikeActive = true; strikeCost = Math.max(500, Math.floor(currentBps * 12)); }
    updateDisplay();
}, 1000);

setInterval(() => { if (gameStarted) saveGame(); }, 10000);

function updateDisplay() {
    let currentBps = calculateBps();
    scoreDisplay.textContent = score; bpsDisplay.textContent = currentBps; clickButton.textContent = `Pomożecie? (+${getClickValue()} zł)`; westernCurrencyDisplay.textContent = westernCurrency.toFixed(1);
    presPointsDisplay.textContent = presidentPoints; pendingPointsDisplay.textContent = Math.floor(score / 200000);

    let currentTax = TAX_POLICIES[taxPolicy];
    taxPolicyNameDisplay.textContent = currentTax.name; taxIncomeBonusDisplay.textContent = `${Math.round((currentTax.incomeMultiplier - 1) * 100)}%`; strikeRiskDisplay.textContent = `${getStrikeChance().toFixed(2)}% / sek`;
    taxBalancedBtn.classList.toggle("active-policy", taxPolicy === "balanced"); taxHighBtn.classList.toggle("active-policy", taxPolicy === "high");

    ussrTimerDisplay.textContent = ussrTributeTimer; ussrTributeDisplay.textContent = ussrTributeDue; ussrStatusDisplay.textContent = ussrStatusMessage; payUssrBtn.disabled = score < ussrTributeDue;

    let activeEvent = getActiveChronicleEvent();
    chroniclePanel.className = activeEvent ? `chronicle-panel ${activeEvent.type}` : "chronicle-panel";
    if (activeEvent) {
        eventNameDisplay.textContent = activeEvent.name; eventDescDisplay.textContent = activeEvent.description; eventTimerDisplay.textContent = activeEventTimer; eventEffectDisplay.textContent = describeEventEffect(activeEvent);
    } else {
        eventNameDisplay.textContent = "Spokojny dzień w kraju"; eventDescDisplay.textContent = chronicleMessage; eventTimerDisplay.textContent = chronicleTimer; eventEffectDisplay.textContent = "Brak aktywnego efektu.";
    }

    strikeContainer.style.display = isStrikeActive ? "block" : "none";
    if (isStrikeActive) { strikeCostDisplay.textContent = strikeCost; resolveStrikeBtn.disabled = score < strikeCost; }

    if (oppositionBought) { oppositionStatus.textContent = "Zalegalizowana! (+50% zysków)"; buyOppositionBtn.disabled = true; } 
    else { oppositionStatus.textContent = "Nielegalna"; buyOppositionBtn.disabled = score < oppositionCost; }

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
    updateMap();
}

function saveGame() {
    let gameSave = {
        score, workers, workerCost, farmers, farmerCost, ursuses, ursusCost, mines, mineCost, steelworks, steelworkCost, fiats, fiatCost, blocks, blockCost,
        presidentPoints, electionsUnlocked, giereks, jaruzelskis, walesas, kwasniewskis, kaczynskis, dudas,
        oppositionBought, isStrikeActive, strikeCost, taxPolicy, ussrTributeTimer, ussrTributeDue, missedUssrPayments, ussrStatusMessage,
        chronicleTimer, activeEventKey, activeEventTimer, chronicleMessage, selectedMapRegion, mapRegions, westernCurrency, westernMachinesBought, westernLicenseBought, westernCreditBought
    };
    localStorage.setItem("gierkoclickerSave", JSON.stringify(gameSave));
}

function loadGame() {
    let saved = JSON.parse(localStorage.getItem("gierkoclickerSave"));
    if (saved !== null) {
        if (typeof saved.score !== "undefined") score = saved.score;
        if (typeof saved.workers !== "undefined") workers = saved.workers;
        if (typeof saved.workerCost !== "undefined") workerCost = saved.workerCost;
        if (typeof saved.farmers !== "undefined") farmers = saved.farmers;
        if (typeof saved.farmerCost !== "undefined") farmerCost = saved.farmerCost;
        if (typeof saved.ursuses !== "undefined") ursuses = saved.ursuses;
        if (typeof saved.ursusCost !== "undefined") ursusCost = saved.ursusCost;
        if (typeof saved.mines !== "undefined") mines = saved.mines;
        if (typeof saved.mineCost !== "undefined") mineCost = saved.mineCost;
        if (typeof saved.steelworks !== "undefined") steelworks = saved.steelworks;
        if (typeof saved.steelworkCost !== "undefined") steelworkCost = saved.steelworkCost;
        if (typeof saved.fiats !== "undefined") fiats = saved.fiats;
        if (typeof saved.fiatCost !== "undefined") fiatCost = saved.fiatCost;
        if (typeof saved.blocks !== "undefined") blocks = saved.blocks;
        if (typeof saved.blockCost !== "undefined") blockCost = saved.blockCost;
        if (typeof saved.presidentPoints !== "undefined") presidentPoints = saved.presidentPoints;
        if (typeof saved.electionsUnlocked !== "undefined") electionsUnlocked = saved.electionsUnlocked;
        if (typeof saved.giereks !== "undefined") giereks = saved.giereks;
        if (typeof saved.jaruzelskis !== "undefined") jaruzelskis = saved.jaruzelskis;
        if (typeof saved.walesas !== "undefined") walesas = saved.walesas;
        if (typeof saved.kwasniewskis !== "undefined") kwasniewskis = saved.kwasniewskis;
        if (typeof saved.kaczynskis !== "undefined") kaczynskis = saved.kaczynskis;
        if (typeof saved.dudas !== "undefined") dudas = saved.dudas;
        if (typeof saved.oppositionBought !== "undefined") oppositionBought = saved.oppositionBought;
        if (typeof saved.isStrikeActive !== "undefined") isStrikeActive = saved.isStrikeActive;
        if (typeof saved.strikeCost !== "undefined") strikeCost = saved.strikeCost;
        if (typeof saved.taxPolicy !== "undefined") taxPolicy = saved.taxPolicy;
        if (typeof saved.selectedMapRegion !== "undefined") selectedMapRegion = saved.selectedMapRegion;
        if (typeof saved.mapRegions !== "undefined") mapRegions = normalizeMapRegions(saved.mapRegions);
        if (typeof saved.westernCurrency !== "undefined") westernCurrency = saved.westernCurrency;
        if (typeof saved.westernMachinesBought !== "undefined") westernMachinesBought = saved.westernMachinesBought;
        if (typeof saved.westernLicenseBought !== "undefined") westernLicenseBought = saved.westernLicenseBought;
        if (typeof saved.westernCreditBought !== "undefined") westernCreditBought = saved.westernCreditBought;
    }
}

document.getElementById('save-btn').addEventListener('click', () => { saveGame(); alert("Gra zapisana pomyślnie w czynie społecznym!"); });
document.getElementById('reset-btn').addEventListener('click', () => { if (confirm("Czy zresetować postęp?")) { localStorage.removeItem("gierkoclickerSave"); location.reload(); } });

loadGame();
updateDisplay();
updateStartMenu();