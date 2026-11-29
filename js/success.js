import { createProductCard } from "./products-card.js";
import { navLinks } from "./nav-bar.js";
import { footerYear, dropdownFooter } from "./footer.js";
// -- DOM --
const productList = document.querySelector('.product-list');
const shippingInfo = document.querySelector('.shipping-info');
const paymentInfo = document.querySelector('.payment-info');
// -- FUNCTION --
function readOrder(){
  const order = sessionStorage.getItem('order');

  return JSON.parse(order) || [];
}

function renderOrder() {
  const order = readOrder();

  if (!order) return;

  order.products.forEach((product) => {
    const productCard = createProductCard(product, 'checkout');
    productList.appendChild(productCard);
  });
}

function renderShippingInfo(){
  const order = readOrder();

  if(!order) return;

  const shipping = order.shipping;

  shippingInfo.innerHTML = 
  `<h3>Shipping</h3>
  <p>${shipping.country}</p>
  <p>${shipping.address}</p>
  <div class="city-zip">
  <p>${shipping.city}</p>
  <p>${shipping.zip}</p>
  </div>`
}

function renderPaymentInfo(){
  const order = readOrder();

  if(!order) return;

  const payment = order.payment;

  paymentInfo.innerHTML = `<h3>Payment</h3><p>${payment.payment}</p>`
}

// -- CALL --
function startApp() {
  navLinks('../account', '../category', '..') //navigation bar

  renderOrder()
  renderShippingInfo()
  renderPaymentInfo()

  dropdownFooter() //footer
  footerYear()//footer year
}
startApp()