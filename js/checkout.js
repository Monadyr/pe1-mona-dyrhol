import { readCart, calculatePrice, clearCart } from "./shopping-cart.js";
import { footerYear, dropdownFooter } from "./footer.js";
import { navLinks } from "./nav-bar.js";
import { createProductCard } from "./products-card.js";


// -- DOM --
const cartList = document.querySelector(".cart-list");
const checkoutForm = document.getElementById('checkoutForm');
const cardInfo = document.getElementById('cardInfo');
const paymentOptions = document.querySelectorAll('input[name="paymentInfo"]');
const typeCountry = document.getElementById('typeCountry');
const country = document.getElementById('country');
const backToCartBtn = document.querySelector('.back-cart-btn'); 

// -- FUNCTION --
function renderCheckoutCart(){
  const cart = readCart();

  if(cart.length === 0) return;

  cartList.innerHTML = '';

  if (cart.length === 0) {
    cartList.textContent = "Your cart is empty.";
    return;
  }

  cart.forEach((product) => {
    const productCard = createProductCard(product, 'checkout');
    cartList.appendChild(productCard);
  });
}
// Go back to cart button
backToCartBtn.addEventListener('click', () =>{
  window.location.href = '../cart/index.html'
})
// Submit order
checkoutForm.addEventListener('submit', (event) =>{
  event.preventDefault();

  const cart = readCart();

  if(cart.length === 0){
    alert('Your cart is empty. Go back and add a product to continue.');
    return;
  }

  const userEmail = sessionStorage.getItem('userEmail');
  const accessToken = sessionStorage.getItem('accessToken');

  if(!userEmail || !accessToken){
    alert('Log in to complete your order.');
    return;
  }

  const orderKey = `orders_${userEmail}`;
  const orders = JSON.parse(localStorage.getItem(orderKey)) || [];

  const formData = new FormData(checkoutForm);

  const shippingInfo = {
    country: formData.get('country'),
    address: formData.get('address'),
    city: formData.get('city'),
    zip: formData.get('zip'),
  };

  const paymentInfo = {
    payment: formData.get('paymentInfo')
  };

  const order = {
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
    products: structuredClone(cart),
    shipping: shippingInfo,
    payment: paymentInfo
  };

  orders.push(order);

  localStorage.setItem(orderKey, JSON.stringify(orders));
  sessionStorage.setItem('order', JSON.stringify(order));

  clearCart();

  window.location.href = '../success/index.html';
})

  // When choosing payment method - If credit card option is chosen, cartInfo is displayed
paymentOptions.forEach((option) => {
  option.addEventListener('change', () => {
    const isCreditCard = option.value === 'creditCard';

    cardInfo.hidden = !isCreditCard;

    cardInfo.querySelectorAll('input').forEach((input) => {
      input.disabled = !isCreditCard;
    });
  });
});

// Autofill name and email
function autofillCheckoutForm(){
  const fullNameInput = document.getElementById('fullname'); 
  const emailInput = document.getElementById('email'); 
  const userName = sessionStorage.getItem('userName');
  const userEmail = sessionStorage.getItem('userEmail');

  if( userName && fullNameInput){
    fullNameInput.value = userName.replace('_', " ");
  }
  if( userEmail && emailInput){
    emailInput.value = userEmail;
  }
}
// -- EVENT LISTENER --
  // when choosing country - If Other is chosen, a country input is displayed
country.addEventListener('change', () => {
  const isOther = country.value === 'other';

  typeCountry.hidden = !isOther;
  typeCountry.required = isOther;

  if (!isOther) {
    typeCountry.value = '';
  }
});

// -- CALL --
function startApp() {
    navLinks('../account', '../category', '..') //navigation bar

    renderCheckoutCart();
    calculatePrice()
    autofillCheckoutForm()

    dropdownFooter() //footer
    footerYear()//footer year
}
startApp()