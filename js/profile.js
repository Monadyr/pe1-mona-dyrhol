import { profileIcon, navLinks } from "../js/nav-bar.js";
import { createProductCard } from "./products-card.js";
import { clearCart } from "./shopping-cart.js";
import { dropdownFooter, footerYear } from "./footer.js";

// -- DOM --
const accessToken = sessionStorage.getItem('accessToken');
const productList = document.querySelector('.product-list');


// Check it user is logged in
if(!accessToken){
  window.location.replace('./login.html');
}else{
  const userEmail = sessionStorage.getItem('userEmail');
  const userName = sessionStorage.getItem('userName');
  const profileName = document.querySelector('.profile-name');
  const logOutBtn = document.querySelector('.log-out-btn');

  // Display user name from register
  if(profileName && userName){
  profileName.textContent = `Hello ${userName.replaceAll('_', ' ')} !`;
  }

  // Logout btn and direct to login.html
  logOutBtn.addEventListener('click', () => {
    clearCart();
    sessionStorage.removeItem('accessToken');
    sessionStorage.removeItem('userEmail');
    sessionStorage.removeItem('userName');

    window.location.replace('./login.html');
});

profileIcon('../');
}

// -- FUNCTION --
function readOrders(){
  const userEmail = sessionStorage.getItem('userEmail');

  if (!userEmail) return [];

  const orders = localStorage.getItem(`orders_${userEmail}`);

  return JSON.parse(orders) || [];
}

function renderOrders(){
  const orders = readOrders();

  productList.innerHTML = "";

  if(orders.length === 0 ){
    productList.textContent = "This list is empty."
  } 

  orders.forEach((order) => {
    const orderWrapper = document.createElement('div');
    orderWrapper.classList.add('order-wrapper')
    const orderDate = document.createElement('span');
    orderDate.textContent = new Date(order.date).toLocaleString('nb-NO');
    
    orderWrapper.appendChild(orderDate)

    order.products.forEach((product) => {
      const productCard = createProductCard(product, 'checkout');
      orderWrapper.appendChild(productCard);
    });
    productList.appendChild(orderWrapper);
  });
}


// -- CALL --
function startApp() {
    renderOrders()

    navLinks('.', '../category', '..') //navigation bar

    dropdownFooter() //footer
    footerYear()//footer year
}
startApp()