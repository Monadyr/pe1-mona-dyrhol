import { fetchProductById } from "./api.js";
import { createProductCard } from "./products-card.js";
import { navLinks } from "./nav-bar.js";
import { dropdownFooter, footerYear } from "./footer.js";
import { addToCart } from "./shopping-cart.js";

// -- DOM --
const productDetail = document.querySelector('.product-detail');
const reviewsWrapper = document.querySelector('.reviews-wrapper');
const addCartBtn = document.querySelector('.add-cart-btn');
const shareBtn = document.querySelector('.share-btn');
const copyMessage = document.querySelector('.copy-message');

// -- FUNCTIONS --

// Get product id
function getId(){
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
}

// Product
function renderProduct(product){
  productDetail.innerHTML = "";

  const productCard = createProductCard(product, 'detail');
  productDetail.appendChild(productCard);
}

// Show add to cart button when logged in
function showAddCartBtn(){
  const isLoggedIn = sessionStorage.getItem('accessToken');

  if(isLoggedIn){
    addCartBtn.hidden = false
  }else{
    const productAction = document.querySelector('.product-action')
    const infoText = document.createElement('span');
    infoText.textContent = 'Log in to buy product';
    productAction.prepend(infoText)
  }
}
// Add a click listener for add to cart button
function setupAddToCart(product) {
addCartBtn.addEventListener('click', () => {
  addToCart(product);

  addCartBtn.classList.add('clicked-btn');
  addCartBtn.textContent = 'Added to cart';

  setTimeout(() => {
    addCartBtn.classList.remove('clicked-btn');
    addCartBtn.textContent = 'Add to cart';
  }, 2000);
});
}

// Copy link if share is not supported
async function copyLink() {
  try{
    await navigator.clipboard.writeText(window.location.href);
    copyMessage.textContent = 'Link copied!';
  }catch(error){
    copyMessage.textContent = 'Could not copy link.';
  }
  copyMessage.hidden = false;
}
// Share function
function shareProduct(product){
  let timeoutId;

  shareBtn.addEventListener('click', async () => {
    try {
      if(navigator.share){
      await navigator.share({
        title: product.title,
        text: product.description,
        url: window.location.href
      });
      return;
    }

      await copyLink();

    }catch(error){
      if(error.name === 'AbortError') return;
      await copyLink();
    }
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() =>{
      copyMessage.hidden = true
    }, 3000000)
  });
}
// Reviews card 
function renderReviews(product){
  reviewsWrapper.innerHTML = "";

  if(product.reviews.length === 0){
    reviewsWrapper.innerHTML = '<p class="info-text">No reviews</p>'
  }

  product.reviews.forEach((review) => {
    const reviewCard = document.createElement('div');
    reviewCard.classList.add('review-card');

    const userName = document.createElement('h3');
    userName.classList.add('user-name');
    userName.textContent = review.username;

    const ratingInfo = document.createElement('div');
    ratingInfo.classList.add('rating-info');

      const userRating = document.createElement('span');
      userRating.classList.add('user-rating');
      userRating.textContent = review.rating;

      const ratingStar = document.createElement('span');
      ratingStar.classList.add('rating-star')
      ratingStar.innerHTML =`<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 0L10.472 5.26604L16 6.11567L12 10.2124L12.944 16L8 13.266L3.056 16L4 10.2124L0 6.11567L5.528 5.26604L8 0Z" fill="#B1A094"/>
      </svg>
      `

    const userDescription = document.createElement('p');
    userDescription.classList.add('user-description');
    userDescription.textContent = review.description;

    ratingInfo.append(userRating, ratingStar)
    reviewCard.append(userName, ratingInfo, userDescription)
    reviewsWrapper.appendChild(reviewCard)    
  })
}


// -- CALL --
async function startApp() {
  const spinner = '<div class="spinner" role="status" aria-label="Loading products"></div>';
  
  productDetail.innerHTML = spinner;

  try{
    const product = await fetchProductById(getId());

    renderProduct(product)
    renderReviews(product)
    showAddCartBtn()
    setupAddToCart(product)
    shareProduct(product)

    navLinks('../account', '../category') //navigation bar
  }catch(error){
    productDetail.innerHTML = '<p>Could not load product. Please try again later.</p>';
  }

    dropdownFooter() //footer
    footerYear()//footer year
}
startApp()