// IMPORT
import { allProducts, fetchProducts } from "./api.js";
import { dropdownFooter, footerYear } from "./footer.js";

// DOM
const menuBtn = document.querySelector('.menu')

// FUNCTIONS

menuBtn.addEventListener('click', ()=> {
  const menuEl = document.querySelector('.menu-el')
  menuEl.classList.toggle('open');
})

// CALL

fetchProducts()
dropdownFooter()
footerYear()

