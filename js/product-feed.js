// IMPORT
import { allProducts, fetchProducts } from "./api.js";
import { dropdownFooter, footerYear } from "./footer.js";
import { createProductCard } from "./products-card.js";
import { profileIcon } from "./nav-bar.js";
import { createCategories } from "./categories.js";

// DOM
const menuBtn = document.querySelector('.menu');
const productsContainer = document.querySelector('.products-container');
const productCarousel = document.querySelector('.product-carousel');
const prevBtn = document.querySelector('.carousel-btn--prev');
const nextBtn = document.querySelector('.carousel-btn--next');
const paginationNextBtn = document.querySelector('.pagination-next-btn');
const paginationPrevBtn = document.querySelector('.pagination-prev-btn');

// EVENT LISTENER
menuBtn.addEventListener('click', ()=> {
  const menuEl = document.querySelector('.menu-el');
  menuEl.classList.toggle('open');
})

// FUNCTIONS

//HERO
// Carousel that shows 3 highest rated products.
function renderProductCarousel(products){
  const featProducts = [...products]
    .sort((a,b)=> b.rating - a.rating)
    .slice(0,3);

  featProducts.forEach((product) =>{
    const productCard = createProductCard(product);
    productCarousel.appendChild(productCard);
  })
}

// Carousel slides
let currentIndex = 0;
function goToSlide(index){
  const cards = productCarousel.children;

  if (!cards.length) return;

  currentIndex = (index + cards.length) % cards.length;

  productCarousel.scrollTo({
    left: cards[currentIndex].offsetLeft - cards[0].offsetLeft,
    behavior: 'smooth'
  });
}
prevBtn.addEventListener('click', ()=>{
  goToSlide(currentIndex - 1 )
})
nextBtn.addEventListener('click', ()=>{
  goToSlide(currentIndex + 1 )
})

// PRODUCTS SECTION
// Render products in product section and pagination
let currentPage = 1
const productsOnPage = 12;
let activeProducts = [];

function renderProduct(products){
  activeProducts = products;

  productsContainer.innerHTML = "";

  const firstPage = (currentPage - 1) * productsOnPage;
  const lastPage = firstPage + productsOnPage;
  const featProducts = products.slice(firstPage, lastPage);

  featProducts.forEach((product) => {
    const card = createProductCard(product);
    productsContainer.appendChild(card);
  })
  createPageNumbers(products);
}

function createPageNumbers(products){
  const pageNumbers = document.querySelector('.page-numbers');
  pageNumbers.innerHTML = "";

  const totalPages = Math.ceil(products.length / productsOnPage);

  for(let i = 1; i <= totalPages; i++) {
    const button = document.createElement('button');
    button.classList.add('pagination__number');
    button.textContent = i;

    if( i === currentPage){
      button.classList.add('active');
    }

    button.addEventListener('click', ()=> {
      currentPage = i;
      renderProduct(products)
    });

    pageNumbers.appendChild(button);

    paginationPrevBtn.disabled = currentPage === 1;
    paginationNextBtn.disabled = currentPage === totalPages;
  }
}
// Previous and Next button
 paginationPrevBtn.addEventListener('click', ()=> {
    if(currentPage > 1 ){
      updatePage(currentPage - 1, activeProducts);
    }
  });
  paginationNextBtn.addEventListener('click', ()=> {
    const totalPages = Math.ceil(activeProducts.length / productsOnPage);

  if (currentPage < totalPages) {
    updatePage(currentPage + 1, activeProducts);
  }
  })
// Update pagination
function updatePage(page, products) {
  currentPage = page;
  renderProduct(products);
}

// CATEGORY SECTION
  //imported from categories.js

// CALL
async function startApp() {
  try{
    const products = await fetchProducts();
    renderProductCarousel(products); //hero section
    renderProduct(products); //product section
    createCategories(products) //category section

    profileIcon('./account')
    dropdownFooter() //footer
    footerYear()//footer year
  }catch(error){
    throw error;
  }
}
startApp()