/* =========================================================
   Aazil — Fragrance Collection Tracker
   script.js
   Organized into: DATA, STORAGE, RENDER, FILTERS, MODAL,
   TOAST, NAV/UX, DECORATIVE (mist + wheel)
========================================================= */

/* ---------------------------------------------------------
   1. DATA — the perfume database.
   To expand later: add fields like notes, concentration,
   size, rating, price, purchaseDate, occasion, etc. right
   on each object below.
--------------------------------------------------------- */
const PERFUMES = [
  { id: 1,  name: "Sauvage Eau de Parfum",     brand: "Dior",               family: "Fresh",     gender: "Men" },
  { id: 2,  name: "Sauvage Elixir",             brand: "Dior",               family: "Amber",     gender: "Men" },
  { id: 3,  name: "Homme Intense",              brand: "Dior",               family: "Woody",     gender: "Men" },
  { id: 4,  name: "Miss Dior EDP",              brand: "Dior",               family: "Floral",    gender: "Women" },
  { id: 5,  name: "J'adore EDP",                brand: "Dior",               family: "Floral",    gender: "Women" },
  { id: 6,  name: "Homme Cologne",              brand: "Dior",               family: "Citrus",    gender: "Men" },
  { id: 7,  name: "Bleu de Chanel",             brand: "Chanel",             family: "Woody",     gender: "Men" },
  { id: 8,  name: "N°5",                        brand: "Chanel",             family: "Floral",    gender: "Women" },
  { id: 9,  name: "Coco Mademoiselle",          brand: "Chanel",             family: "Oriental",  gender: "Women" },
  { id: 10, name: "Égoïste",                    brand: "Chanel",             family: "Woody",     gender: "Men" },
  { id: 11, name: "Aventus",                    brand: "Creed",              family: "Fresh",     gender: "Men" },
  { id: 12, name: "Green Irish Tweed",          brand: "Creed",              family: "Aromatic",  gender: "Men" },
  { id: 13, name: "Silver Mountain Water",      brand: "Creed",              family: "Fresh",     gender: "Unisex" },
  { id: 14, name: "Oud Wood",                   brand: "Tom Ford",           family: "Woody",     gender: "Unisex" },
  { id: 15, name: "Tobacco Vanille",            brand: "Tom Ford",           family: "Gourmand",  gender: "Unisex" },
  { id: 16, name: "Black Orchid",               brand: "Tom Ford",           family: "Oriental",  gender: "Unisex" },
  { id: 17, name: "Y Eau de Parfum",            brand: "YSL",                family: "Aromatic",  gender: "Men" },
  { id: 18, name: "Libre",                      brand: "YSL",                family: "Floral",    gender: "Women" },
  { id: 19, name: "La Nuit de L'Homme",         brand: "YSL",                family: "Amber",     gender: "Men" },
  { id: 20, name: "Eros",                       brand: "Versace",            family: "Aromatic",  gender: "Men" },
  { id: 21, name: "Eros Flame",                 brand: "Versace",            family: "Amber",     gender: "Men" },
  { id: 22, name: "Dylan Blue",                 brand: "Versace",            family: "Aquatic",   gender: "Men" },
  { id: 23, name: "Luna Rossa",                 brand: "Prada",              family: "Aromatic",  gender: "Men" },
  { id: 24, name: "Candy",                      brand: "Prada",              family: "Gourmand",  gender: "Women" },
  { id: 25, name: "Paradoxe",                   brand: "Prada",              family: "Floral",    gender: "Women" },
  { id: 26, name: "Stronger With You",          brand: "Armani",             family: "Sweet",     gender: "Men" },
  { id: 27, name: "Acqua di Giò",               brand: "Armani",             family: "Aquatic",   gender: "Men" },
  { id: 28, name: "My Way",                     brand: "Armani",             family: "Floral",    gender: "Women" },
  { id: 29, name: "Jazz Club",                  brand: "Maison Margiela",    family: "Woody",     gender: "Men" },
  { id: 30, name: "By the Fireplace",           brand: "Maison Margiela",    family: "Gourmand",  gender: "Unisex" },
  { id: 31, name: "Cedrat Boisé",               brand: "Mancera",            family: "Citrus",    gender: "Unisex" },
  { id: 32, name: "Roses Vanille",              brand: "Mancera",            family: "Sweet",     gender: "Women" },
  { id: 33, name: "Khamrah",                    brand: "Lattafa",            family: "Oriental",  gender: "Unisex" },
  { id: 34, name: "Yara",                       brand: "Lattafa",            family: "Sweet",     gender: "Women" },
  { id: 35, name: "Asad",                       brand: "Lattafa",            family: "Woody",     gender: "Men" },
  { id: 36, name: "9pm",                        brand: "Afnan",              family: "Amber",     gender: "Men" },
  { id: 37, name: "Supremacy Silver",           brand: "Afnan",              family: "Fresh",     gender: "Men" },
  { id: 38, name: "Naxos",                      brand: "Xerjoff",            family: "Gourmand",  gender: "Unisex" },
  { id: 39, name: "Erba Pura",                  brand: "Xerjoff",            family: "Citrus",    gender: "Unisex" },
  { id: 40, name: "Hacivat",                    brand: "Nishane",            family: "Citrus",    gender: "Unisex" },
  { id: 41, name: "Ani",                        brand: "Nishane",            family: "Leather",   gender: "Unisex" },
  { id: 42, name: "Le Male",                    brand: "Jean Paul Gaultier", family: "Aromatic",  gender: "Men" },
     { id: 43,  name: "Le Beau",                     brand: "Jean Paul Gaultier", family: "Woody",     gender: "Men" },
  { id: 44,  name: "Scandal Pour Homme",          brand: "Jean Paul Gaultier", family: "Amber",     gender: "Men" },
  { id: 45,  name: "Ultra Male",                  brand: "Jean Paul Gaultier", family: "Sweet",     gender: "Men" },
  { id: 46,  name: "Le Male Le Parfum",           brand: "Jean Paul Gaultier", family: "Amber",     gender: "Men" },
  { id: 47,  name: "Light Blue",                  brand: "Dolce & Gabbana",    family: "Citrus",    gender: "Women" },
  { id: 48,  name: "Light Blue Pour Homme",       brand: "Dolce & Gabbana",    family: "Fresh",     gender: "Men" },
  { id: 49,  name: "The One",                     brand: "Dolce & Gabbana",    family: "Amber",     gender: "Men" },
  { id: 50,  name: "The One for Women",           brand: "Dolce & Gabbana",    family: "Floral",    gender: "Women" },
  { id: 51,  name: "K by Dolce & Gabbana",        brand: "Dolce & Gabbana",    family: "Woody",     gender: "Men" },
  { id: 52,  name: "L'Imperatrice",               brand: "Dolce & Gabbana",    family: "Fruity",    gender: "Women" },
  { id: 53,  name: "Invictus",                    brand: "Paco Rabanne",       family: "Aquatic",   gender: "Men" },
  { id: 54,  name: "Invictus Victory",            brand: "Paco Rabanne",       family: "Amber",     gender: "Men" },
  { id: 55,  name: "1 Million",                   brand: "Paco Rabanne",       family: "Sweet",     gender: "Men" },
  { id: 56,  name: "1 Million Elixir",            brand: "Paco Rabanne",       family: "Sweet",     gender: "Men" },
  { id: 57,  name: "Lady Million",                brand: "Paco Rabanne",       family: "Floral",    gender: "Women" },
  { id: 58,  name: "Phantom",                     brand: "Paco Rabanne",       family: "Aromatic",  gender: "Men" },
  { id: 59,  name: "One Million Lucky",           brand: "Paco Rabanne",       family: "Gourmand",  gender: "Men" },
  { id: 60,  name: "Terre d'Hermès",              brand: "Hermès",             family: "Woody",     gender: "Men" },
  { id: 61,  name: "H24",                         brand: "Hermès",             family: "Green",     gender: "Men" },
  { id: 62,  name: "Twilly d'Hermès",             brand: "Hermès",             family: "Floral",    gender: "Women" },
  { id: 63,  name: "Un Jardin Sur Le Nil",        brand: "Hermès",             family: "Fresh",     gender: "Unisex" },
  { id: 64,  name: "Ombré Leather",               brand: "Tom Ford",           family: "Leather",   gender: "Unisex" },
  { id: 65,  name: "Lost Cherry",                 brand: "Tom Ford",           family: "Gourmand",  gender: "Unisex" },
  { id: 66,  name: "Noir Extreme",                brand: "Tom Ford",           family: "Amber",     gender: "Men" },
  { id: 67,  name: "Costa Azzurra",               brand: "Tom Ford",           family: "Aquatic",   gender: "Unisex" },
  { id: 68,  name: "Fucking Fabulous",            brand: "Tom Ford",           family: "Leather",   gender: "Unisex" },
  { id: 69,  name: "Black Opium",                 brand: "YSL",                family: "Gourmand",  gender: "Women" },
  { id: 70,  name: "Mon Paris",                   brand: "YSL",                family: "Floral",    gender: "Women" },
  { id: 71,  name: "L'Homme",                     brand: "YSL",                family: "Woody",     gender: "Men" },
  { id: 72,  name: "MYSLF",                       brand: "YSL",                family: "Fresh",     gender: "Men" },
  { id: 73,  name: "Born in Roma Uomo",           brand: "Valentino",          family: "Woody",     gender: "Men" },
  { id: 74,  name: "Born in Roma Donna",          brand: "Valentino",          family: "Floral",    gender: "Women" },
  { id: 75,  name: "Voce Viva",                   brand: "Valentino",          family: "Floral",    gender: "Women" },
  { id: 76,  name: "Uomo Intense",                brand: "Valentino",          family: "Leather",   gender: "Men" },
  { id: 77,  name: "Bad Boy",                     brand: "Carolina Herrera",   family: "Amber",     gender: "Men" },
  { id: 78,  name: "212 VIP Black",               brand: "Carolina Herrera",   family: "Aromatic",  gender: "Men" },
  { id: 79,  name: "Good Girl",                   brand: "Carolina Herrera",   family: "Sweet",     gender: "Women" },
  { id: 80,  name: "Very Good Girl",              brand: "Carolina Herrera",   family: "Fruity",    gender: "Women" },
  { id: 81,  name: "Wanted",                      brand: "Azzaro",             family: "Woody",     gender: "Men" },
  { id: 82,  name: "Wanted by Night",             brand: "Azzaro",             family: "Amber",     gender: "Men" },
  { id: 83,  name: "The Most Wanted",             brand: "Azzaro",             family: "Sweet",     gender: "Men" },
  { id: 84,  name: "Chrome",                      brand: "Azzaro",             family: "Fresh",     gender: "Men" },
  { id: 85,  name: "Explorer",                    brand: "Montblanc",          family: "Woody",     gender: "Men" },
  { id: 86,  name: "Legend",                      brand: "Montblanc",          family: "Aromatic",  gender: "Men" },
  { id: 87,  name: "Legend Spirit",               brand: "Montblanc",          family: "Fresh",     gender: "Men" },
  { id: 88,  name: "Individuel",                  brand: "Montblanc",          family: "Sweet",     gender: "Men" },
  { id: 89,  name: "Club de Nuit Intense Man",    brand: "Armaf",              family: "Woody",     gender: "Men" },
  { id: 90,  name: "Club de Nuit Sillage",        brand: "Armaf",              family: "Fresh",     gender: "Unisex" },
  { id: 91,  name: "Club de Nuit Milestone",      brand: "Armaf",              family: "Aquatic",   gender: "Unisex" },
  { id: 92,  name: "Club de Nuit Untold",         brand: "Armaf",              family: "Amber",     gender: "Unisex" },
  { id: 93,  name: "Hunter Intense",              brand: "Armaf",              family: "Fresh",     gender: "Men" },
  { id: 94,  name: "Detour Noir",                 brand: "Al Haramain",        family: "Amber",     gender: "Men" },
  { id: 95,  name: "Amber Oud Gold Edition",      brand: "Al Haramain",        family: "Sweet",     gender: "Unisex" },
  { id: 96,  name: "Amber Oud Tobacco",           brand: "Al Haramain",        family: "Gourmand",  gender: "Unisex" },
  { id: 97,  name: "L'Aventure",                  brand: "Al Haramain",        family: "Fresh",     gender: "Men" },
  { id: 98,  name: "Hawas",                       brand: "Rasasi",             family: "Aquatic",   gender: "Men" },
  { id: 99,  name: "Daarej",                      brand: "Rasasi",             family: "Amber",     gender: "Men" },
  { id: 100, name: "Shuhrah",                     brand: "Rasasi",             family: "Woody",     gender: "Men" },
  { id: 101, name: "Fakhar Black",                brand: "Lattafa",            family: "Fresh",     gender: "Men" },
  { id: 102, name: "Fakhar Rose",                 brand: "Lattafa",            family: "Floral",    gender: "Women" },
  { id: 103, name: "Qaed Al Fursan",              brand: "Lattafa",            family: "Fruity",    gender: "Unisex" },
  { id: 104, name: "Oud for Glory",               brand: "Lattafa",            family: "Woody",     gender: "Unisex" },
  { id: 105, name: "Nebras",                      brand: "Lattafa",            family: "Gourmand",  gender: "Unisex" },
  { id: 106, name: "Honor & Glory",               brand: "Lattafa",            family: "Sweet",     gender: "Unisex" },
  { id: 107, name: "Turathi Blue",                brand: "Afnan",              family: "Fresh",     gender: "Men" },
  { id: 108, name: "Supremacy Not Only Intense",  brand: "Afnan",              family: "Woody",     gender: "Men" },
  { id: 109, name: "Rare Carbon",                 brand: "Afnan",              family: "Leather",   gender: "Men" },
  { id: 110, name: "Modest Une",                  brand: "Afnan",              family: "Fresh",     gender: "Men" },
  { id: 111, name: "Reflection Man",              brand: "Amouage",            family: "Floral",    gender: "Men" },
  { id: 112, name: "Interlude Man",               brand: "Amouage",            family: "Amber",     gender: "Men" },
  { id: 113, name: "Jubilation XXV",              brand: "Amouage",            family: "Woody",     gender: "Men" },
  { id: 114, name: "Epic Woman",                  brand: "Amouage",            family: "Oriental",  gender: "Women" },
  { id: 115, name: "Baccarat Rouge 540",          brand: "Maison Francis Kurkdjian", family: "Amber", gender: "Unisex" },
  { id: 116, name: "Grand Soir",                  brand: "Maison Francis Kurkdjian", family: "Amber", gender: "Unisex" },
  { id: 117, name: "Gentle Fluidity Silver",      brand: "Maison Francis Kurkdjian", family: "Fresh", gender: "Unisex" },
  { id: 118, name: "Amyris Homme",                brand: "Maison Francis Kurkdjian", family: "Woody", gender: "Men" },
  { id: 119, name: "Layton",                      brand: "Parfums de Marly",   family: "Amber",     gender: "Men" },
  { id: 120, name: "Herod",                       brand: "Parfums de Marly",   family: "Tobacco",   gender: "Men" },
  { id: 121, name: "Pegasus",                     brand: "Parfums de Marly",   family: "Sweet",     gender: "Men" },
  { id: 122, name: "Delina",                      brand: "Parfums de Marly",   family: "Floral",    gender: "Women" },
  { id: 123, name: "Carlisle",                    brand: "Parfums de Marly",   family: "Amber",     gender: "Unisex" },
  { id: 124, name: "Virgin Island Water",         brand: "Creed",              family: "Citrus",    gender: "Unisex" },
  { id: 125, name: "Millesime Imperial",          brand: "Creed",              family: "Aquatic",   gender: "Unisex" },
  { id: 126, name: "Original Vetiver",            brand: "Creed",              family: "Fresh",     gender: "Unisex" },
  { id: 127, name: "Royal Oud",                   brand: "Creed",              family: "Woody",     gender: "Unisex" },
  { id: 128, name: "Aventus Cologne",             brand: "Creed",              family: "Fresh",     gender: "Men" },
  { id: 129, name: "L'Eau d'Issey Pour Homme",    brand: "Issey Miyake",       family: "Aquatic",   gender: "Men" },
  { id: 130, name: "Fusion d'Issey",              brand: "Issey Miyake",       family: "Woody",     gender: "Men" },
  { id: 131, name: "Wood & Wood",                 brand: "Issey Miyake",       family: "Woody",     gender: "Men" },
  { id: 132, name: "Boss Bottled",                brand: "Hugo Boss",          family: "Woody",     gender: "Men" },
  { id: 133, name: "Boss Bottled Infinite",       brand: "Hugo Boss",          family: "Fresh",     gender: "Men" },
  { id: 134, name: "Boss The Scent",              brand: "Hugo Boss",          family: "Amber",     gender: "Men" },
  { id: 135, name: "Boss Alive",                  brand: "Hugo Boss",          family: "Floral",    gender: "Women" },
  { id: 136, name: "CK One",                      brand: "Calvin Klein",       family: "Citrus",    gender: "Unisex" },
  { id: 137, name: "Eternity for Men",            brand: "Calvin Klein",       family: "Aromatic",  gender: "Men" },
  { id: 138, name: "Defy",                        brand: "Calvin Klein",       family: "Fresh",     gender: "Men" },
  { id: 139, name: "Obsession",                   brand: "Calvin Klein",       family: "Amber",     gender: "Men" },
  { id: 140, name: "Toy Boy",                     brand: "Moschino",           family: "Woody",     gender: "Men" },
  { id: 141, name: "Toy 2",                       brand: "Moschino",           family: "Floral",    gender: "Women" },
  { id: 142, name: "Red Tobacco",                 brand: "Mancera",            family: "Tobacco",   gender: "Unisex" },
];

const FAMILY_COLORS = {
  Fresh:     "#8fb996",
  Citrus:    "#d9a441",
  Woody:     "#8a6a4a",
  Aromatic:  "#7c9c8f",
  Oriental:  "#b06a4f",
  Amber:     "#c98a3f",
  Sweet:     "#d98fa0",
  Gourmand:  "#c9a468",
  Floral:    "#d98fbb",
  Leather:   "#7a4a3a",
  Aquatic:   "#5a8fae",
};
const ALL_FAMILIES = Object.keys(FAMILY_COLORS);
const ALL_BRANDS = [...new Set(PERFUMES.map(p => p.brand))].sort();

/* ---------------------------------------------------------
   2. STORAGE — collection persisted as { [id]: "Bought"|"Want" }
--------------------------------------------------------- */
const STORAGE_KEY = "Aazil_collection_v1";

function loadCollection(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  }catch(e){
    console.warn("Could not read collection from storage", e);
    return {};
  }
}
function saveCollection(collection){
  try{
    localStorage.setItem(STORAGE_KEY, JSON.stringify(collection));
  }catch(e){
    console.warn("Could not save collection", e);
  }
}

let collection = loadCollection(); // { id: status }

/* ---------------------------------------------------------
   3. BOTTLE SVG — a single reusable illustration, tinted by
   fragrance family, so every card feels consistent without
   needing external image assets.
--------------------------------------------------------- */
function bottleSVG(family, size = "card"){
  const color = FAMILY_COLORS[family] || "#c6a45c";
  const big = size === "modal";
  const w = big ? 200 : 140;
  const h = big ? 300 : 210;
  return `
  <svg viewBox="0 0 200 300" width="${w}" height="${h}" aria-hidden="true">
    <defs>
      <linearGradient id="glass-${family}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${color}" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="${color}" stop-opacity="0.08"/>
      </linearGradient>
    </defs>
    <rect x="80" y="6" width="40" height="26" rx="5" fill="none" stroke="${color}" stroke-width="1.6"/>
    <rect x="92" y="0" width="16" height="12" rx="2" fill="${color}" fill-opacity="0.5"/>
    <path d="M65 34 Q65 28 74 28 L126 28 Q135 28 135 34 L142 78 Q152 96 152 122 L152 268 Q152 292 128 292 L72 292 Q48 292 48 268 L48 122 Q48 96 58 78 Z"
          fill="url(#glass-${family})" stroke="${color}" stroke-width="1.6"/>
    <rect x="58" y="150" width="84" height="86" rx="3" fill="rgba(18,18,18,0.35)" stroke="${color}" stroke-width="1" stroke-opacity="0.7"/>
    <line x1="70" y1="170" x2="130" y2="170" stroke="${color}" stroke-width="1" stroke-opacity="0.6"/>
    <line x1="70" y1="182" x2="118" y2="182" stroke="${color}" stroke-width="1" stroke-opacity="0.4"/>
  </svg>`;
}

/* ---------------------------------------------------------
   4. RENDER — Browse grid
--------------------------------------------------------- */
const browseGrid = document.getElementById("browseGrid");
const resultCount = document.getElementById("resultCount");

function perfumeCardHTML(p, context){
  const inCollection = Object.prototype.hasOwnProperty.call(collection, p.id);
  const status = collection[p.id];

  const footer = context === "browse"
    ? `<div class="card-footer">
         <span class="status-pill ${inCollection ? status.toLowerCase() : ''}">
           ${inCollection ? `<span class="dot"></span> ${status}` : ''}
         </span>
         <button class="add-btn ${inCollection ? 'added' : ''}" data-add="${p.id}" aria-label="Add to collection" title="${inCollection ? 'Already in collection' : 'Add to collection'}">
           ${inCollection ? '✓' : '+'}
         </button>
       </div>`
    : `<div class="card-footer">
         <span class="status-pill ${status ? status.toLowerCase() : ''}"><span class="dot"></span> ${status}</span>
       </div>`;

  return `
  <article class="card" data-id="${p.id}" data-context="${context}">
    <div class="card-bottle">${bottleSVG(p.family)}</div>
    <p class="card-brand">${p.brand}</p>
    <h3 class="card-name">${p.name}</h3>
    <div class="badge-row">
      <span class="badge family">${p.family}</span>
      <span class="badge gender">${p.gender}</span>
    </div>
    ${footer}
  </article>`;
}

function renderBrowse(){
  const list = getFilteredPerfumes();
  resultCount.textContent = `${list.length} fragrance${list.length === 1 ? '' : 's'} found`;
  browseGrid.innerHTML = list.length
    ? list.map(p => perfumeCardHTML(p, "browse")).join("")
    : `<p style="color:var(--ivory-faint); font-family: var(--font-mono); font-size:13px; letter-spacing:1px;">No fragrances match your search. Try a different brand or family.</p>`;
}

/* ---------------------------------------------------------
   5. RENDER — Collection grid
--------------------------------------------------------- */
const collectionGrid = document.getElementById("collectionGrid");
const emptyState = document.getElementById("emptyState");
let activeTab = "All";

function renderCollection(){
  const ids = Object.keys(collection);
  const items = ids
    .map(id => PERFUMES.find(p => p.id === Number(id)))
    .filter(Boolean)
    .filter(p => activeTab === "All" || collection[p.id] === activeTab);

  if (ids.length === 0){
    collectionGrid.style.display = "none";
    emptyState.hidden = false;
    return;
  }
  collectionGrid.style.display = "grid";
  emptyState.hidden = true;

  collectionGrid.innerHTML = items.length
    ? items.map(p => perfumeCardHTML(p, "collection")).join("")
    : `<p style="color:var(--ivory-faint); font-family: var(--font-mono); font-size:13px; letter-spacing:1px;">Nothing in this view yet.</p>`;
}

document.getElementById("collectionTabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  btn.classList.add("active");
  activeTab = btn.dataset.tab;
  renderCollection();
});

/* ---------------------------------------------------------
   6. FILTERS + SEARCH
--------------------------------------------------------- */
const searchInput = document.getElementById("searchInput");
const brandFilter = document.getElementById("brandFilter");
const familyFilter = document.getElementById("familyFilter");
const genderFilter = document.getElementById("genderFilter");

function populateFilters(){
  brandFilter.innerHTML = `<option value="All">All Brands</option>` +
    ALL_BRANDS.map(b => `<option value="${b}">${b}</option>`).join("");
  familyFilter.innerHTML = `<option value="All">All</option>` +
    ALL_FAMILIES.map(f => `<option value="${f}">${f}</option>`).join("");
}

function getFilteredPerfumes(){
  const q = searchInput.value.trim().toLowerCase();
  const brand = brandFilter.value;
  const family = familyFilter.value;
  const gender = genderFilter.value;

  return PERFUMES.filter(p => {
    const matchesQuery = !q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || `${p.brand} ${p.name}`.toLowerCase().includes(q);
    const matchesBrand = brand === "All" || p.brand === brand;
    const matchesFamily = family === "All" || p.family === family;
    const matchesGender = gender === "All" || p.gender === gender;
    return matchesQuery && matchesBrand && matchesFamily && matchesGender;
  });
}

[searchInput, brandFilter, familyFilter, genderFilter].forEach(el => {
  const evt = el === searchInput ? "input" : "change";
  el.addEventListener(evt, renderBrowse);
});

/* ---------------------------------------------------------
   7. ADD / STATUS CHANGE / REMOVE
--------------------------------------------------------- */
function addToCollection(id){
  if (Object.prototype.hasOwnProperty.call(collection, id)) {
    showToast("Already in your collection");
    return;
  }
  collection[id] = "Want";
  saveCollection(collection);
  renderBrowse();
  renderCollection();
  showToast("Added to your collection!");
}

function setStatus(id, status){
  collection[id] = status;
  saveCollection(collection);
  renderBrowse();
  renderCollection();
  updateModalForCurrentItem();
  showToast(`Marked as ${status}`);
}

function removeFromCollection(id){
  delete collection[id];
  saveCollection(collection);
  renderBrowse();
  renderCollection();
  closeModal();
  showToast("Removed from your collection");
}

browseGrid.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  if (addBtn){
    e.stopPropagation();
    addToCollection(Number(addBtn.dataset.add));
    return;
  }
  const card = e.target.closest(".card");
  if (card) openModal(Number(card.dataset.id));
});

collectionGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (card) openModal(Number(card.dataset.id));
});

/* ---------------------------------------------------------
   8. MODAL
--------------------------------------------------------- */
const modalOverlay = document.getElementById("modalOverlay");
const modalBottle = document.getElementById("modalBottle");
const modalBrand = document.getElementById("modalBrand");
const modalTitle = document.getElementById("modalTitle");
const modalBadges = document.getElementById("modalBadges");
const modalStatus = document.getElementById("modalStatus");
const btnBought = document.getElementById("btnBought");
const btnWant = document.getElementById("btnWant");
const btnRemove = document.getElementById("btnRemove");

let currentModalId = null;

function openModal(id){
  currentModalId = id;
  const p = PERFUMES.find(x => x.id === id);
  if (!p) return;

  modalBottle.innerHTML = bottleSVG(p.family, "modal");
  modalBrand.textContent = p.brand;
  modalTitle.textContent = p.name;
  modalBadges.innerHTML = `
    <span class="badge family">${p.family}</span>
    <span class="badge gender">${p.gender}</span>`;

  updateModalForCurrentItem();
  modalOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function updateModalForCurrentItem(){
  if (currentModalId === null) return;
  const inCollection = Object.prototype.hasOwnProperty.call(collection, currentModalId);
  const status = inCollection ? collection[currentModalId] : "Not in collection";
  modalStatus.textContent = status;
  btnBought.classList.toggle("active", status === "Bought");
  btnWant.classList.toggle("active", status === "Want");
  btnRemove.style.display = inCollection ? "flex" : "none";
}

function closeModal(){
  modalOverlay.classList.remove("open");
  document.body.style.overflow = "";
  currentModalId = null;
}

document.getElementById("modalClose").addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalOverlay.classList.contains("open")) closeModal();
});

btnBought.addEventListener("click", () => {
  if (currentModalId === null) return;
  setStatus(currentModalId, "Bought");
});
btnWant.addEventListener("click", () => {
  if (currentModalId === null) return;
  setStatus(currentModalId, "Want");
});
btnRemove.addEventListener("click", () => {
  if (currentModalId === null) return;
  removeFromCollection(currentModalId);
});

/* ---------------------------------------------------------
   9. TOAST
--------------------------------------------------------- */
let toastTimer = null;
function showToast(message){
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

/* ---------------------------------------------------------
   10. NAV / SCROLL UX
--------------------------------------------------------- */
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

hamburger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  hamburger.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll("[data-link], [data-scroll]").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

// Active nav link on scroll
const sections = ["home", "add", "collection", "about"].map(id => document.getElementById(id));
const navLinkEls = document.querySelectorAll(".nav-link");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      navLinkEls.forEach(l => l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => s && sectionObserver.observe(s));

// Reveal-on-scroll for section headers
document.querySelectorAll(".section-eyebrow, .section-title, .section-desc, .controls, .about-inner").forEach(el => {
  el.classList.add("reveal");
});
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Ripple effect
document.querySelectorAll(".ripple").forEach(btn => {
  btn.addEventListener("click", function(e){
    const rect = this.getBoundingClientRect();
    const circle = document.createElement("span");
    const size = Math.max(rect.width, rect.height);
    circle.className = "ripple-circle";
    circle.style.width = circle.style.height = `${size}px`;
    circle.style.left = `${e.clientX - rect.left - size/2}px`;
    circle.style.top = `${e.clientY - rect.top - size/2}px`;
    this.appendChild(circle);
    setTimeout(() => circle.remove(), 650);
  });
});

/* ---------------------------------------------------------
   11. DECORATIVE — ambient gold mist particles
--------------------------------------------------------- */
(function mist(){
  const canvas = document.getElementById("mist-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let w, h;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  function init(){
    resize();
    const count = window.innerWidth < 700 ? 26 : 50;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.4,
      speed: Math.random() * 0.25 + 0.05,
      drift: Math.random() * 0.4 - 0.2,
      alpha: Math.random() * 0.5 + 0.15,
    }));
  }

  function tick(){
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#c6a45c";
    particles.forEach(p => {
      ctx.globalAlpha = p.alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      p.y -= p.speed;
      p.x += p.drift * 0.3;
      if (p.y < -10){ p.y = h + 10; p.x = Math.random() * w; }
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  init();
  window.addEventListener("resize", resize);
  if (!reduceMotion) requestAnimationFrame(tick);
})();

/* ---------------------------------------------------------
   12. DECORATIVE — fragrance wheel (About section)
--------------------------------------------------------- */
(function drawWheel(){
  const g = document.getElementById("wheelSegments");
  if (!g) return;
  const cx = 150, cy = 150, rOuter = 140, rInner = 50;
  const n = ALL_FAMILIES.length;
  const slice = (Math.PI * 2) / n;

  ALL_FAMILIES.forEach((family, i) => {
    const start = i * slice - Math.PI / 2;
    const end = start + slice - 0.02;
    const x1 = cx + rInner * Math.cos(start), y1 = cy + rInner * Math.sin(start);
    const x2 = cx + rOuter * Math.cos(start), y2 = cy + rOuter * Math.sin(start);
    const x3 = cx + rOuter * Math.cos(end), y3 = cy + rOuter * Math.sin(end);
    const x4 = cx + rInner * Math.cos(end), y4 = cy + rInner * Math.sin(end);
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", `M${x1} ${y1} L${x2} ${y2} A${rOuter} ${rOuter} 0 0 1 ${x3} ${y3} L${x4} ${y4} A${rInner} ${rInner} 0 0 0 ${x1} ${y1} Z`);
    path.setAttribute("fill", FAMILY_COLORS[family]);
    path.setAttribute("fill-opacity", "0.55");
    path.setAttribute("stroke", "#121212");
    path.setAttribute("stroke-width", "1.5");
    g.appendChild(path);
  });
})();

/* ---------------------------------------------------------
   13. INIT
--------------------------------------------------------- */
populateFilters();
renderBrowse();
renderCollection();