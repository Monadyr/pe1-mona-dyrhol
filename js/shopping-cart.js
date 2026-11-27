// -- DOM -- 
const cartCount = document.getElementById('cartCount');
const subTotal = document.getElementById('subtotal');
const shipping = document.getElementById('shipping');
const total = document.getElementById('total');

// -- STATE -- 
let cart = [];

// Create cart quantity
export function displayCartQuantity(){
  if(!cartCount) return;

  let cartQuantity = 0;

  cart.forEach((item) => {
    cartQuantity += item.quantity;
  });
  cartCount.textContent = cartQuantity;
}

// Load cart and display on all pages
export function loadCartFromStorage(){
  const loadCart = localStorage.getItem('cart');

  if(loadCart){
    cart = JSON.parse(loadCart);
  }
  displayCartQuantity();
}

// Add to cart
export function addToCart(product){
  const matchingItem = cart.find(item => item.id === product.id);

  if(matchingItem){
    matchingItem.quantity += 1;
  }else{
    cart.push({
      id: product.id,
      title: product.title,
      image: product.image,
      price: product.price,
      discountedPrice: product.discountedPrice,
      onSale: product.discountedPrice < product.price,
      quantity: 1
  });
  }

    displayCartQuantity();
    saveCartToStorage();
}

// Save cart items to localStorage
export function saveCartToStorage(){
  try{
   localStorage.setItem('cart', JSON.stringify(cart));
  }catch(error){
    throw new Error ('');
  }
}

// Read cart from localStorage
export function readCart(){
  return cart;
}

// Remove item from cart
export function removeFromCart(productId, productCard, cartQuantity, cartList){
  const matchingItem = cart.find(product => product.id === productId);  

if(matchingItem.quantity > 1){
  matchingItem.quantity -= 1;
  cartQuantity.textContent = matchingItem.quantity;
}else{
  cart = cart.filter(product => product.id !== productId);
  productCard.remove();
}
if(!cart.length){
  cartList.innerHTML = '<p class="cart-text">All item has been removed</p>'
}

  localStorage.setItem('cart', JSON.stringify(cart));
  displayCartQuantity();
}
// Remove all items from cart
export function clearCart() {
  cart = [];
  localStorage.removeItem('cart');
  displayCartQuantity();

  if (document.getElementById('total')) {
    calculatePrice();
  }
}

// Calculate total price
export function calculatePrice(){
  const cart = readCart();
  const shippingCost = 0;
  let totalSub = 0;


  cart.forEach((product) => {
    if(product.onSale){
      totalSub += product.discountedPrice * product.quantity;
    }else{
      totalSub += product.price * product.quantity;
    }
  })
  const totalPrice = totalSub + shippingCost;

  subTotal.textContent = `${totalSub.toFixed(2)} kr.`;
  shipping.textContent = `${shippingCost.toFixed(2)} kr.`;
  total.textContent = `${totalPrice.toFixed(2)} kr.`
}