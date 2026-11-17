import { createProductCard } from "./products-card.js";
import { categories } from "./categories.js";
import { fetchProducts } from "./api.js";
import { navLinks } from "./nav-bar.js";
import { dropdownFooter, footerYear } from "./footer.js";

const heading = document.querySelector('.heading');
const productsContainer = document.querySelector('.products-container');


function renderCategory(products){
  const params = new URLSearchParams(window.location.search);
  const categoryTitle = params.get('category');

  const category = categories.find((item) =>
  item.title === categoryTitle)


  if(!category) return;

  heading.textContent = category.title;
  productsContainer.innerHTML = "";


  const categoryProducts = products.filter((product) => {
      return product.tags.some((tag)=> 
      category.tags.includes(tag.toLowerCase())
    );
    })

  categoryProducts.forEach((product) => {
    const productCard = createProductCard(product);
    productsContainer.appendChild(productCard);
  })
}


// CALL
async function startApp() {
  try{
    const products = await fetchProducts();
    renderCategory(products)

    navLinks('../account', '.')
    dropdownFooter() //footer
    footerYear()//footer year
  }catch(error){
    throw error;
  }
}
startApp()