// IMPORT
import { fetchProducts } from "./api.js";
import { dropdownFooter, footerYear } from "./footer.js";
import { createProductCard } from "./products-card.js";
import { profileIcon } from "./nav-bar.js";

// DOM
const menuBtn = document.querySelector('.menu');
const productsContainer = document.querySelector('.products-container');

// FUNCTIONS

menuBtn.addEventListener('click', ()=> {
  const menuEl = document.querySelector('.menu-el');
  menuEl.classList.toggle('open');
})

function renderProduct(products){
  productsContainer.innerHTML = "";

  products.forEach((product) => {
    const card = createProductCard(product);
    productsContainer.appendChild(card);
  })
}

// Carousel that shows 3 highest rated products.
const productCarousel = document.querySelector('.product-carousel');
const prevBtn = document.querySelector('.carousel-btn--prev');
const nextBtn = document.querySelector('.carousel-btn--next');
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

// CALL
async function startApp() {
  try{
    const products = await fetchProducts();
    renderProduct(products);

    renderProductCarousel(products)

    profileIcon('./account')
    dropdownFooter()
    footerYear()
  }catch(error){
    throw error;
  }
}
startApp()