/* ==========================================================
   DATA — products, categories, why-us and reviews content.
   Kept as plain data so the markup below stays generated
   and easy to split into separate files later.
   ========================================================== */

// Hard-coded alternating assignment: every other product uses 8121000465,
// the rest use 8143773537. No randomness — the pattern is fixed on each load.
const WHATSAPP_NUMBERS = ["918121000465", "918143773537"];

function getWhatsappNumber(index){
  return index % 2 === 0 ? WHATSAPP_NUMBERS[0] : WHATSAPP_NUMBERS[1];
}

const products = [
  { id: 1, name: "Woven Tote Bag", category: "bags", categoryLabel: "Bags", price: "\u20B9899", icon: "\uD83D\uDC5C", desc: "A sturdy everyday tote, hand-braided with a reinforced base and cotton lining." },
  { id: 2, name: "Market Shopper", category: "bags", categoryLabel: "Bags", price: "\u20B9699", icon: "\uD83D\uDECD", desc: "Foldable, lightweight, and strong enough for a full week's groceries." },
  { id: 3, name: "Round Wall Mirror Frame", category: "decor", categoryLabel: "Home Decor", price: "\u20B91,199", icon: "\uD83D\uDDBC", desc: "A jute-wrapped mirror frame that adds texture to any bare wall." },
  { id: 4, name: "Table Runner", category: "decor", categoryLabel: "Home Decor", price: "\u20B9549", icon: "\uD83C\uDF7D", desc: "Hand-loomed runner in natural fiber tones, finished with a fringed edge." },
  { id: 5, name: "Stackable Storage Basket", category: "storage", categoryLabel: "Storage", price: "\u20B9749", icon: "\uD83E\uDDFA", desc: "Collapsible basket with handles, ideal for laundry, toys or pantry goods." },
  { id: 6, name: "Utility Organiser Box", category: "storage", categoryLabel: "Storage", price: "\u20B9599", icon: "\uD83D\uDCE6", desc: "A rigid-base box with dividers, for desks, shelves or vanity counters." },
  { id: 7, name: "Wedding Favor Pouch Set", category: "gifts", categoryLabel: "Gift Items", price: "\u20B9449", icon: "\uD83C\uDF81", desc: "Set of 10 mini pouches, hand-tied, perfect for return gifts and favors." },
  { id: 8, name: "Festive Gift Hamper Box", category: "gifts", categoryLabel: "Gift Items", price: "\u20B91,499", icon: "\uD83C\uDF80", desc: "A decorative hamper box lined with cotton, ready to fill and gift." },
  { id: 9, name: "Braided Coasters (Set of 6)", category: "accessories", categoryLabel: "Accessories", price: "\u20B9349", icon: "\uD83E\uDD64", desc: "Heat-resistant coasters, tightly coiled and finished by hand." },
  { id: 10, name: "Jute Phone Sling", category: "accessories", categoryLabel: "Accessories", price: "\u20B9399", icon: "\uD83D\uDCF1", desc: "A slim crossbody sling sized for a phone, cards and keys." },
  { id: 11, name: "Bottle Sling Bag", category: "bags", categoryLabel: "Bags", price: "\u20B9299", icon: "\uD83C\uDF7E", desc: "A compact carry sling shaped for a water bottle or flask." },
  { id: 12, name: "Hanging Planter Cover", category: "decor", categoryLabel: "Home Decor", price: "\u20B9499", icon: "\uD83E\uDEB4", desc: "A macrame-style jute cover that dresses up any plain plant pot." },
];

const categories = [
  { name: "Bags", filter: "bags", icon: "\uD83D\uDC5C", desc: "Totes, slings & shoppers" },
  { name: "Home Decor", filter: "decor", icon: "\uD83E\uDEB4", desc: "Frames, runners & planters" },
  { name: "Storage", filter: "storage", icon: "\uD83E\uDDFA", desc: "Baskets & organisers" },
  { name: "Gift Items", filter: "gifts", icon: "\uD83C\uDF81", desc: "Favors & hampers" },
  { name: "Accessories", filter: "accessories", icon: "\uD83E\uDD64", desc: "Coasters, slings & more" },
];

const whyUs = [
  { icon: "\u270B", title: "Handmade", desc: "Every piece passes through human hands, start to finish." },
  { icon: "\uD83C\uDF3F", title: "Eco-Friendly", desc: "100% natural jute fiber, fully biodegradable." },
  { icon: "\u267B", title: "Sustainable", desc: "Grown, spun and woven with minimal environmental impact." },
  { icon: "\u2728", title: "Premium Quality", desc: "Tightly woven and reinforced for everyday, long-term use." },
  { icon: "\u2764", title: "Made with Care", desc: "Checked by a family member before it ever leaves the workshop." },
];

// No customer reviews yet — the Reviews section shows an honest empty state
// instead of fabricated testimonials. Add real reviews here as they come in:
// { name: "...", initials: "..", stars: 5, text: "..." }
const reviews = [];

/* ==========================================================
   RENDER — build sections from the data above
   ========================================================== */

function whatsappLink(productName, price, index){
  const message = encodeURIComponent(`Hi SV Creations, I'd like to order the "${productName}" (${price}).`);
  return `https://wa.me/${getWhatsappNumber(index)}?text=${message}`;
}

function renderProducts(list){
  const grid = document.getElementById("productGrid");
  const noResults = document.getElementById("noResults");

  if (list.length === 0){
    grid.innerHTML = "";
    noResults.classList.add("show");
    return;
  }
  noResults.classList.remove("show");

  grid.innerHTML = list.map((p, i) => `
    <article class="product-card" style="--i:${i}" data-category="${p.category}" data-name="${p.name.toLowerCase()}" data-desc="${p.desc.toLowerCase()}">
      <div class="tile-media"><div class="tile-icon">${p.icon}</div></div>
      <div class="product-body">
        <span class="product-cat">${p.categoryLabel}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-price-row">
          <span class="price-tag">${p.price}</span>
        </div>
        <a class="btn btn-whatsapp" href="${whatsappLink(p.name, p.price, p.id - 1)}" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.1.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.5-.9-.8-1.4-1.7-1.6-2-.1-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.2-.5.1-.2 0-.4 0-.5C10.3 9.7 9.8 8.4 9.6 8c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9 1-.9 2.3 0 1.3 1 2.6 1.1 2.8.1.2 2 3 4.7 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.6-.7 1.9-1.3.2-.6.2-1.1.2-1.3-.1-.1-.3-.2-.6-.3z"/><path d="M12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.7 1.5 5.3L2 22l4.8-1.5C8.4 21.5 10.1 22 12 22c5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.7 0-3.3-.5-4.7-1.3l-.3-.2-3.1 1 1-3-.2-.3C3.6 15 3 13.5 3 12 3 7.1 7.1 3 12 3s9 4.1 9 9-4.1 8.2-9 8.2z"/></svg>
          Order on WhatsApp
        </a>
      </div>
    </article>
  `).join("");
}

function renderCategories(){
  document.getElementById("categoryGrid").innerHTML = categories.map((c, i) => `
    <button class="category-card" style="--i:${i}" data-filter="${c.filter}">
      <div class="category-icon">${c.icon}</div>
      <h3>${c.name}</h3>
      <span>${c.desc}</span>
    </button>
  `).join("");
}

function renderWhyUs(){
  document.getElementById("whyGrid").innerHTML = whyUs.map((w, i) => `
    <div class="why-card" style="--i:${i}">
      <div class="why-icon">${w.icon}</div>
      <h3>${w.title}</h3>
      <p>${w.desc}</p>
    </div>
  `).join("");
}

function renderReviews(){
  const grid = document.getElementById("reviewGrid");

  if (reviews.length === 0){
    grid.innerHTML = `
      <div class="no-reviews">
        <span class="no-reviews-icon">&#9734;</span>
        <h3>No reviews yet</h3>
        <p>SV Creations is just getting started here &mdash; be the first to share your experience after your order.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = reviews.map((r, i) => `
    <div class="review-card" style="--i:${i}">
      <div class="stars">${"\u2605".repeat(r.stars)}${"\u2606".repeat(5 - r.stars)}</div>
      <p>&ldquo;${r.text}&rdquo;</p>
      <div class="review-person">
        <span class="review-avatar">${r.initials}</span>
        <div><strong>${r.name}</strong><span>Verified buyer</span></div>
      </div>
    </div>
  `).join("");
}

function renderGallery(){
  const icons = ["\uD83E\uDDFA","\uD83D\uDC5C","\uD83E\uDEB4","\uD83C\uDF7D","\uD83C\uDF81","\uD83E\uDD64","\uD83D\uDCF1","\uD83C\uDF80"];
  const grid = document.getElementById("galleryGrid");
  grid.innerHTML = icons.map((icon, i) => `
    <div class="gallery-item reveal" style="--i:${i}">
      <div class="tile-media"><div class="tile-icon">${icon}</div></div>
    </div>
  `).join("");
}

/* ==========================================================
   FILTER + SEARCH
   ========================================================== */

let activeFilter = "all";
let activeSearch = "";

function applyFilters(){
  const filtered = products.filter(p => {
    const matchesFilter = activeFilter === "all" || p.category === activeFilter;
    const matchesSearch = activeSearch === "" ||
      p.name.toLowerCase().includes(activeSearch) ||
      p.desc.toLowerCase().includes(activeSearch);
    return matchesFilter && matchesSearch;
  });
  renderProducts(filtered);
  observeReveals(); // re-attach scroll animation to newly rendered cards
}

function setupFilters(){
  const pills = document.querySelectorAll("#filterPills .pill");
  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      activeFilter = pill.dataset.filter;
      applyFilters();
    });
  });

  // Category cards in the Categories section also act as filters
  document.getElementById("categoryGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".category-card");
    if (!card) return;
    const filter = card.dataset.filter;
    activeFilter = filter;
    pills.forEach(p => p.classList.toggle("active", p.dataset.filter === filter));
    applyFilters();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("productSearch").addEventListener("input", (e) => {
    activeSearch = e.target.value.trim().toLowerCase();
    applyFilters();
  });
}

/* ==========================================================
   NAVIGATION — sticky header, hamburger, active link, smooth scroll
   ========================================================== */

function setupHeader(){
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
    toggleBackToTop();
  });
}

function setupHamburger(){
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  hamburger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
  });

  // Close the mobile menu whenever a link is tapped
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}

function setupActiveNavHighlight(){
  const sections = document.querySelectorAll("main section[id], header + main section[id]");
  const navLinkMap = {};
  document.querySelectorAll(".nav-link").forEach(link => {
    navLinkMap[link.getAttribute("href").slice(1)] = link;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const id = entry.target.id;
        Object.values(navLinkMap).forEach(link => link.classList.remove("active"));
        if (navLinkMap[id]) navLinkMap[id].classList.add("active");
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });

  document.querySelectorAll("section[id]").forEach(section => observer.observe(section));
}

/* ==========================================================
   BACK TO TOP
   ========================================================== */

function toggleBackToTop(){
  const btn = document.getElementById("backToTop");
  btn.classList.toggle("show", window.scrollY > 480);
}

function setupBackToTop(){
  document.getElementById("backToTop").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ==========================================================
   SCROLL REVEAL ANIMATIONS
   ========================================================== */

function observeReveals(){
  const revealEls = document.querySelectorAll(".reveal:not(.in-view)");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));
}

/* ==========================================================
   CONTACT FORM — static demo handler
   ========================================================== */

function setupContactForm(){
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    note.textContent = "Thanks! This demo form doesn't send yet \u2014 connect it to your email service to receive messages.";
    note.style.color = "var(--green-dark)";
    form.reset();
  });
}

/* ==========================================================
   INIT
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  renderProducts(products);
  renderCategories();
  renderWhyUs();
  renderReviews();
  renderGallery();

  setupFilters();
  setupHeader();
  setupHamburger();
  setupActiveNavHighlight();
  setupBackToTop();
  setupContactForm();
  observeReveals();

  document.getElementById("year").textContent = new Date().getFullYear();

  // Contact section and footer each get one of the two hard-coded numbers
  const contactLink = document.getElementById("whatsappContactLink");
  const footerLink = document.getElementById("whatsappFooterLink");
  if (contactLink) contactLink.href = `https://wa.me/${WHATSAPP_NUMBERS[0]}`;
  if (footerLink) footerLink.href = `https://wa.me/${WHATSAPP_NUMBERS[1]}`;
});