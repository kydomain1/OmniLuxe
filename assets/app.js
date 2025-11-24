const posts = [
  {
    slug: "tailored-revival",
    title: "Tailored Revival: Linen, Leather, and Literary Dressing",
    categories: ["Clothing & Accessories"],
    date: "2025-01-18",
    displayDate: "January 18, 2025",
    excerpt:
      "Tracing the renaissance of travel-ready tailoring inspired by railway novels, with heirloom leather satchels and botanical dyes.",
    image:
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=900&q=80",
    articleUrl: "articles/tailored-revival.html",
  },
  {
    slug: "apothecary-hushed-glow",
    title: "Hushed Glow: Apothecary Rituals for Modern Evenings",
    categories: ["Health & Beauty"],
    date: "2025-03-05",
    displayDate: "March 5, 2025",
    excerpt:
      "A candlelit study of cold-pressed elixirs, brass vanity trays, and the science of slow skincare inspired by Victorian parlors.",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
    articleUrl: "articles/apothecary-hushed-glow.html",
  },
  {
    slug: "garden-symposium",
    title: "Garden Symposium: Tea Roses, Terracotta, and Quiet Wealth",
    categories: ["Home & Garden"],
    date: "2025-05-22",
    displayDate: "May 22, 2025",
    excerpt:
      "From espaliered citrus to wrought-iron daybeds, we map a garden salon that doubles as an alfresco reading room.",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80",
    articleUrl: "articles/garden-symposium.html",
  },
  {
    slug: "atlantic-caravan",
    title: "Atlantic Caravan: Boutique Rail Journeys & Drawing-Room Inns",
    categories: ["Travel & Stay"],
    date: "2025-07-11",
    displayDate: "July 11, 2025",
    excerpt:
      "We test sleeper-car linens, correspondence services, and the charm of marble-clad station hotels across the Atlantic coast.",
    image:
      "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=900&q=80",
    articleUrl: "articles/atlantic-caravan.html",
  },
  {
    slug: "harvest-ledgers",
    title: "Harvest Ledgers: Dining Bonds and Insurance for Fine Pantries",
    categories: ["Finance & Insurance", "Food & Beverage"],
    date: "2025-08-19",
    displayDate: "August 19, 2025",
    excerpt:
      "We decode heritage food co-ops, micro-insurance for artisanal purveyors, and dividend-paying cellar programs.",
    image:
      "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=80",
    articleUrl: "articles/harvest-ledgers.html",
  },
];

const products = [
  {
    name: "Marinersfield Linen Trench",
    slug: "marinersfield-linen",
    category: "Clothing & Accessories",
    description: "Double-vented sand linen coat with horn buttons and detachable silk storm collar.",
    verdict: "Best for twilight train decks and shoulder-season markets.",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    link: "https://example.com/marinersfield",
  },
  {
    name: "Saint-Rémy Botanical Serum",
    slug: "saint-remy-serum",
    category: "Health & Beauty",
    description: "Rosehip, neroli, and sea buckthorn concentrate bottled in smoked glass.",
    verdict: "Featherweight finish with a faint orange-blossom note.",
    image:
      "https://images.unsplash.com/photo-1500839941678-aae14dbfae9a?auto=format&fit=crop&w=900&q=80",
    link: "https://example.com/saint-remy",
  },
  {
    name: "Parlour Conservatory Daybed",
    slug: "parlour-daybed",
    category: "Home & Garden",
    description: "Wrought iron frame with cane base and cotton-linen mattress in muted sage.",
    verdict: "Transforms patios into salons when dressed with ticking pillows.",
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80",
    link: "https://example.com/parlour-daybed",
  },
  {
    name: "Arcadia Rail Journal Set",
    slug: "arcadia-journal",
    category: "Travel & Stay",
    description: "Handbound ledger with brass corners and indigo marbling for itineraries.",
    verdict: "Paperweight heft keeps correspondence orderly on sleeper desks.",
    image:
      "https://images.unsplash.com/photo-1500336624523-d727130c3328?auto=format&fit=crop&w=900&q=80",
    link: "https://example.com/arcadia-journal",
  },
  {
    name: "Heritage Pantry Assurance Kit",
    slug: "pantry-assurance",
    category: "Finance & Insurance",
    description: "Consultation set pairing climate monitors with boutique supply coverage.",
    verdict: "A safety net for collectors of aged teas, oils, and rare preserves.",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80",
    link: "https://example.com/pantry-assurance",
  },
  {
    name: "Copperleaf Tea Service",
    slug: "copperleaf-service",
    category: "Food & Beverage",
    description: "Hand-hammered kettle with matching cups, interior tin lining, and oak handles.",
    verdict: "Retains heat for woodland picnics and makes bitters ceremonious.",
    image:
      "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=900&q=80",
    link: "https://example.com/copperleaf-service",
  },
];

const pageSize = 3;
let activeCategory = "all";
let activePage = 1;

const postGrid = document.getElementById("postGrid");
const paginationEl = document.getElementById("pagination");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const categoryFilters = document.getElementById("categoryFilters");
const featuredProductsEl = document.getElementById("featuredProducts");

const featuredProductSlugs = ["marinersfield-linen", "saint-remy-serum", "copperleaf-service"];

function normalize(text) {
  return text?.toLowerCase().trim() ?? "";
}

function filterPosts() {
  const term = normalize(searchInput?.value);
  return posts.filter((post) => {
    const categories = post.categories ?? [];
    const matchesCategory = activeCategory === "all" || categories.includes(activeCategory);
    const matchesTerm =
      !term ||
      normalize(post.title).includes(term) ||
      normalize(post.excerpt).includes(term) ||
      categories.some((cat) => normalize(cat).includes(term));
    return matchesCategory && matchesTerm;
  });
}

function renderPosts() {
  if (!postGrid) return;
  const filtered = filterPosts();
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  if (activePage > totalPages) activePage = totalPages;
  const start = (activePage - 1) * pageSize;
  const pageItems = filtered.slice(start, start + pageSize);

  postGrid.innerHTML = pageItems
    .map(
      (post) => `
      <article class="post-card">
        <img src="${post.image}" alt="${post.title}" loading="lazy">
        <div class="post-content">
          <div class="post-meta">
            <span>${post.categories.join(" · ")}</span>
            <span>${post.displayDate}</span>
          </div>
          <h3>${post.title}</h3>
          <p>${post.excerpt}</p>
          <a class="cta-button" href="${post.articleUrl}">Read Story</a>
        </div>
      </article>
    `
    )
    .join("");

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  if (!paginationEl) return;
  const buttons = Array.from({ length: totalPages }, (_, i) => {
    const page = i + 1;
    return `<button class="${page === activePage ? "active" : ""}" data-page="${page}">${page}</button>`;
  }).join("");
  paginationEl.innerHTML = buttons;
}

function renderFeaturedProducts() {
  if (!featuredProductsEl) return;
  featuredProductsEl.innerHTML = featuredProductSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter(Boolean)
    .map(
      (product) => `
      <article class="product-card">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div>
          <p class="eyebrow">${product.category}</p>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <strong>${product.verdict}</strong>
        </div>
        <a href="${product.link}" target="_blank" rel="noreferrer">View dossier</a>
      </article>
    `
    )
    .join("");
}

function handlePaginationClick(event) {
  if (event.target.matches("button[data-page]")) {
    activePage = Number(event.target.dataset.page);
    renderPosts();
  }
}

function handleCategoryClick(event) {
  if (!event.target.matches(".tag")) return;
  activeCategory = event.target.dataset.category;
  activePage = 1;
  document.querySelectorAll(".category-tags .tag").forEach((button) => button.classList.remove("active"));
  event.target.classList.add("active");
  renderPosts();
}

function handleSearch() {
  activePage = 1;
  renderPosts();
}

function initHome() {
  if (!postGrid) return;
  renderPosts();
  renderFeaturedProducts();
  paginationEl?.addEventListener("click", handlePaginationClick);
  categoryFilters?.addEventListener("click", handleCategoryClick);
  searchButton?.addEventListener("click", handleSearch);
  searchInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  });
}

function renderProductsPage() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  grid.innerHTML = products
    .map(
      (product) => `
      <article class="product-card">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <p class="eyebrow">${product.category}</p>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p><strong>Verdict:</strong> ${product.verdict}</p>
        <a href="${product.link}" target="_blank" rel="noreferrer">View dossier</a>
      </article>
    `
    )
    .join("");
}

function highlightActiveNav() {
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".primary-nav a").forEach((link) => {
    if (link.getAttribute("href") === current) {
      link.classList.add("active");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  highlightActiveNav();
  initHome();
  renderProductsPage();
});

