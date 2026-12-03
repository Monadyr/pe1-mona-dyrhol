// -- IMPORT --
import { fetchProducts } from "./api.js";
import { dropdownFooter, footerYear } from "./footer.js";
import { createProductCard } from "./products-card.js";
import { navLinks } from "./nav-bar.js";
import { createCategories } from "./categories.js";

// -- DOM --
const productsContainer = document.querySelector(".products-container");
const productSection = document.querySelector('.product-section');
const productCarousel = document.querySelector(".product-carousel");
const prevBtn = document.querySelector(".carousel-btn--prev");
const nextBtn = document.querySelector(".carousel-btn--next");
const paginationNextBtn = document.querySelector(".pagination-next-btn");
const paginationPrevBtn = document.querySelector(".pagination-prev-btn");
const categorySection = document.querySelector(".category-section");

// -- STATE --
// Carousel section
let currentIndex = 0;
// Product section
let currentPage = 1;
const productsOnPage = 12;
let activeProducts = [];

// -- FUNCTIONS --

//HERO
// Carousel that shows 3 highest rated products.
function renderProductCarousel(products) {
  const featProducts = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  productCarousel.innerHTML = "";

  const carouselProducts = [...featProducts, ...featProducts, ...featProducts];

  carouselProducts.forEach((product, index) => {
    const productCard = createProductCard(product);

    const viewProduct = document.createElement("span");
    viewProduct.classList.add("view-product-btn");
    viewProduct.textContent = "View product";

    productCard.appendChild(viewProduct);

    if (index < 3 || index >= 6) {
      productCard.setAttribute("aria-hidden", "true");
      productCard.inert = true;
    }

    productCarousel.appendChild(productCard);
  });

  currentIndex = 3;
  goToSlide(currentIndex, "instant");
}

// Carousel slides
function goToSlide(index, behavior = "smooth") {
  const cards = productCarousel.children;

  if (index < 0 || index >= cards.length) return;

  currentIndex = index;

  productCarousel.scrollTo({
    left: cards[currentIndex].offsetLeft - cards[0].offsetLeft,
    behavior,
  });
}
window.addEventListener("resize", () => {
  goToSlide(currentIndex, "instant");
});
productCarousel.addEventListener("scrollend", () => {
  if (currentIndex >= 6) {
    goToSlide(currentIndex - 3, "instant");
  } else if (currentIndex < 3) {
    goToSlide(currentIndex + 3, "instant");
  }
});
prevBtn.addEventListener("click", () => {
  goToSlide(currentIndex - 1);
});
nextBtn.addEventListener("click", () => {
  goToSlide(currentIndex + 1);
});

// PRODUCTS SECTION
// Render products in product section and pagination
function renderProduct(products) {
  activeProducts = products;

  productsContainer.innerHTML = "";

  const firstPage = (currentPage - 1) * productsOnPage;
  const lastPage = firstPage + productsOnPage;
  const featProducts = products.slice(firstPage, lastPage);

  featProducts.forEach((product) => {
    const card = createProductCard(product);
    productsContainer.appendChild(card);
  });
  createPageNumbers(products);
}

function createPageNumbers(products) {
  const pageNumbers = document.querySelector(".page-numbers");
  pageNumbers.innerHTML = "";

  const totalPages = Math.ceil(products.length / productsOnPage);

  for (let i = 1; i <= totalPages; i++) {
    const button = document.createElement("button");
    button.classList.add("pagination__number");
    button.textContent = i;

    if (i === currentPage) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      currentPage = i;
      renderProduct(products);
      productSection.scrollIntoView({
        block: "start",
        behavior: "smooth",
      });
    });

    pageNumbers.appendChild(button);

    paginationPrevBtn.disabled = currentPage === 1;
    paginationNextBtn.disabled = currentPage === totalPages;
  }
}

// Update pagination
function updatePage(page, products) {
  currentPage = page;
  renderProduct(products);
}
// -- EVENT LISTENER --
// Previous and Next button for product section
paginationPrevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    updatePage(currentPage - 1, activeProducts);
    productSection.scrollIntoView({
      block: "start",
      behavior: "smooth",
    });
  }
});
paginationNextBtn.addEventListener("click", () => {
  const totalPages = Math.ceil(activeProducts.length / productsOnPage);

  if (currentPage < totalPages) {
    updatePage(currentPage + 1, activeProducts);
    productSection.scrollIntoView({
      block: "start",
      behavior: "smooth",
    });
  }
});

// CATEGORY SECTION
//imported from categories.js

// -- CALL --
async function startApp() {
  const spinner =
    '<div class="spinner" role="status" aria-label="Loading products"></div>';

  productCarousel.innerHTML = spinner;
  productsContainer.innerHTML = spinner;
  categorySection.innerHTML = spinner;

  try {
    const products = await fetchProducts();
    renderProductCarousel(products); //hero section
    renderProduct(products); //product section
    createCategories(products); //category section

    navLinks("./account", "./category"); //navigation bar
  } catch (error) {
    console.error(error);
    const errorMsg = "<p>Could not load products. Please try again later.</p>";

    productCarousel.innerHTML = errorMsg;
    productsContainer.innerHTML = errorMsg;
    categorySection.innerHTML = errorMsg;
  }

  dropdownFooter(); //footer
  footerYear(); //footer year
}
startApp();
