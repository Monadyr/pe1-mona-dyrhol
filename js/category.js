import { createProductCard } from "./products-card.js";
import { categories } from "./categories.js";
import { fetchProducts } from "./api.js";
import { navLinks } from "./nav-bar.js";
import { dropdownFooter, footerYear } from "./footer.js";

// -- DOM --
const heading = document.querySelector('.heading');
const productsContainer = document.querySelector('.products-container');

const highRating = document.getElementById('highRating');
const bestPrice = document.getElementById('bestPrice');
const isOnSale = document.getElementById('isOnSale');

// -- FUNCTION --
// Checkboxes that sorts the products in at the category page.
function sortCheckbox(products){
  const sortedProducts = [...products];

  sortedProducts.sort((a,b) => {
     if (isOnSale.checked) {
      const aSale = a.discountedPrice < a.price;
      const bSale = b.discountedPrice < b.price;
      if (aSale !== bSale) {
        return bSale - aSale;
      }
    }

    if (highRating.checked) {
      const rating = b.rating - a.rating;

      if (rating !== 0) {
        return rating;
      }
    }

    if (bestPrice.checked) {
      return a.discountedPrice - b.discountedPrice;
    }

    return 0;
  });
  
  return sortedProducts;
}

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

  const sortedProducts = sortCheckbox(categoryProducts);

  sortedProducts.forEach((product) => {
    const productCard = createProductCard(product, 'default', '..');
    productsContainer.appendChild(productCard);
  })
}

// CALL
async function startApp() {
  const spinner = '<div class="spinner" role="status" aria-label="Loading products"></div>';
  
  productsContainer.innerHTML = spinner;
  try{
    const products = await fetchProducts();
    renderCategory(products);

    [highRating, bestPrice, isOnSale].forEach((checkbox) => {
      checkbox.addEventListener('change', () => renderCategory(products));
    });

    navLinks('../account', '.', '..')
  }catch(error){
    productsContainer.innerHTML = '<p>Could not load products. Please try again later.</p>';
  }

    dropdownFooter() //footer
    footerYear()//footer year
}
startApp()