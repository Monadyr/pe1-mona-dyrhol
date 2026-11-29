import { categories } from "./categories.js";
import { fetchProducts } from "./api.js";
import { createProductCard } from "./products-card.js";
import { loadCartFromStorage } from "./shopping-cart.js";

// -- DOM --
const menuBtn = document.querySelector('.menu');

// EVENT LISTENER
function hamburgerMenu(){
  const menuEl = document.querySelector('.menu-el');
  menuBtn.addEventListener('click', ()=> {
    menuEl.classList.toggle('open');
  })
      // Close menu when clicking outside
  document.addEventListener("click", (event) => {
    if (
      !menuEl.contains(event.target) &&
      !menuBtn.contains(event.target)) 
      {
      menuEl.classList.remove('open');
    }
  });
}
// If the user is logged in, the profile icon will send the user to profile page.
// if user is not logged in, the icon will send to login page.
export function profileIcon(linkPath){
  const profileLink = document.getElementById('profile-link');
  const accessToken = sessionStorage.getItem('accessToken')

  if (!profileLink) return;
  
  if(accessToken){
    profileLink.href = `${linkPath}/profile.html`;
  }else {
    profileLink.href = `${linkPath}/login.html`;
  }
}
// Redirect user to profile page if logged in
export function redirectIfLoggedIn(){
  if(sessionStorage.getItem('accessToken')){
    window.location.replace('./profile.html');
  }
}
// Navigation category links
function categoryLinks(categoryPath){
  const navLinks = document.querySelector('.nav-links');

  if(!navLinks) return;

  navLinks.innerHTML = "";

  const activeCategory = new URLSearchParams(window.location.search).get('category');

  categories.forEach((category) => {
    const li = document.createElement('li');

    const link = document.createElement('a');
    link.textContent = category.title
    link.href = `${categoryPath}/index.html?category=${category.title}`;

    if(activeCategory === category.title) {
      link.classList.add('active');
    }

    li.append(link)
    navLinks.appendChild(li)
  })
}
// Search function with result displayed in a container
async function searchBar (productPath){
  const searchInput = document.querySelector('.search input');
  const searchResult = document.querySelector('.search-result');

  if(!searchInput || !searchResult) return;

  let products;
  try{
    products = await fetchProducts();
  }catch(error) {
    searchResult.textContent = 'Could not load products.';
  }

  searchInput.addEventListener('input', () =>{
    const searchValue = searchInput.value.trim().toLowerCase();
    console.log(searchValue)

    searchResult.innerHTML = "";

    if(!searchValue) return;

    const matchingProducts = products.filter((product)=>
    product.title.toLowerCase().includes(searchValue)||
    product.tags.some((tag) =>
      tag.toLowerCase().includes(searchValue))
    )
    matchingProducts.slice(0,4).forEach((product) => {
      const productCard = createProductCard(product, 'default', productPath);
      productCard.classList.add('search-products')
      searchResult.appendChild(productCard)
    })

    if (matchingProducts.length === 0) {
      searchResult.textContent = 'Sorry, no products were found';
    }
  })
    // Close search when clicking outside
  document.addEventListener("click", (event) => {
    if (!searchInput.closest('.search').contains(event.target)) {
      searchResult.innerHTML = "";
    }
  });
}

export function navLinks(linkPath, categoryPath, productPath){
  profileIcon(linkPath)
  categoryLinks(categoryPath)
  hamburgerMenu()
  searchBar(productPath)
  loadCartFromStorage()
}
