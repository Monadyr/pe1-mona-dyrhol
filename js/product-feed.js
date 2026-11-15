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

// CALL
async function startApp() {
  try{
    const products = await fetchProducts();
    renderProduct(products);
    
    profileIcon('./account')
    dropdownFooter()
    footerYear()
  }catch(error){
    throw error;
  }
}
startApp()