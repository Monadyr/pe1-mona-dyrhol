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
    }else{
      await navigator.clipboard.writeText(window.location.href);
      copyMessage.hidden = false;

        clearTimeout(timeoutId);

        timeoutId = setTimeout(() => {
          copyMessage.hidden = true;
        }, 3000);
      }
    }catch(error){
        copyMessage.textContent = 'Could not share link. Please try again.';
        copyMessage.hidden = false;

        clearTimeout(timeoutId);

        timeoutId = setTimeout(() => {
          copyMessage.hidden = true;
        }, 3000);
      }
  })
}
// Reviews card 
function renderReviews(product){
  reviewsWrapper.innerHTML = "";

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
    console.log(review)
  })
}


// -- CALL --
async function startApp() {
  try{
    const product = await fetchProductById(getId());
    renderProduct(product)
    renderReviews(product)
    showAddCartBtn()
    setupAddToCart(product)
    shareProduct(product)

    navLinks('../account', '../category') //navigation bar

    dropdownFooter() //footer
    footerYear()//footer year
  }catch(error){
    throw error;
  }
}
startApp()