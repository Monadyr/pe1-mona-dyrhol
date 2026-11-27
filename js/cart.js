import { readCart, addToCart, removeFromCart, calculatePrice, clearCart } from "./shopping-cart.js";
import { footerYear, dropdownFooter } from "./footer.js";
import { navLinks } from "./nav-bar.js";
import { createProductCard } from "./products-card.js";

// -- DOM -- 
const cartList = document.querySelector(".cart-list");
const subTotal = document.getElementById('subtotal');
const shipping = document.getElementById('shipping');
const total = document.getElementById('total');
const checkoutBtn = document.querySelector(".checkout-btn");
const checkoutBtnMsg = document.querySelector('.checkout-btn-msg');
const clearCartBtn = document.querySelector('.clear-cart');

// -- FUNCTIONS -- 
function renderCart(){
  const cart = readCart();
  cartList.innerHTML = '';
  if(cart.length === 0){
    cartList.classList.add('info-text');
    cartList.innerHTML = '<p>Empty cart. Add an item to proceed.</p>';
    return;
  }
  
  cart.forEach((product) => {
    const productCard = createProductCard(product, 'cart');
    cartList.appendChild(productCard);

    const addQuantity = productCard.querySelector('.add-quantity');
    const removeQuantity = productCard.querySelector('.remove-quantity');
    const quantity = productCard.querySelector('.quantity');

    addQuantity.addEventListener('click', () => {
      addToCart(product);
      quantity.textContent = product.quantity;
      calculatePrice()
    });

    removeQuantity.addEventListener('click', () => {
      removeFromCart(product.id, productCard, quantity, cartList);
      calculatePrice()
    });
  });
}

// -- EVENT LISTENER --
if(checkoutBtn){
checkoutBtn.addEventListener('click', () => {
  checkoutBtn.classList.add('clicked');
  const shoppingCart = readCart();
  if(shoppingCart.length >=1){
    window.location.href = '../checkout/index.html';
  }else{
    checkoutBtnMsg.textContent = 'Your cart is empty. Add a product to continue.';
  }
})
}
clearCartBtn.addEventListener('click', () => {
  clearCart();
  renderCart();
})


// -- CALL --
async function startApp() {
  try{
    navLinks('../account', '../category') //navigation bar

    renderCart();
    calculatePrice()

    dropdownFooter() //footer
    footerYear()//footer year
  }catch(error){
    throw error;
  }
}
startApp()