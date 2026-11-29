import { navLinks, redirectIfLoggedIn } from "./nav-bar.js";
import { footerYear, dropdownFooter } from "./footer.js";

// -- DOM --
const loginForm = document.querySelector('.form');
const errorMsg = document.querySelector('.error-msg');

// -- FUNCTION --
async function logIn(event) {
  event.preventDefault();

  errorMsg.textContent = "";

  const URL = 'https://v2.api.noroff.dev/auth/login';

  const email = document.querySelector('#email').value.trim();
  const password = document.querySelector('#psw').value;

  const user = {
    email: email,
    password: password,
  };

  const postData = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(user),
  };

  try {
    const response = await fetch(URL, postData);
    const result = await response.json();

    if(!response.ok) {
      console.error(result.errors);

    throw new Error(result.errors?.[0]?.message || 'Invalid mail or password.');
    }
    // save accessToken in sessionStorage
    sessionStorage.setItem('accessToken', result.data.accessToken);
    // Save name and email in sessionStorage
    sessionStorage.setItem('userName', result.data.name);
    sessionStorage.setItem('userEmail', result.data.email);

    // Send user to profile page if success
    window.location.href = './profile.html';
  }catch(error){
    console.log(error)
    errorMsg.textContent = error.message;
  }
}
// -- EVENT LISTENER --
loginForm.addEventListener('submit', logIn)


// -- CALL --
function startApp() {
  redirectIfLoggedIn()
  
  navLinks('.', '../category', '..') //navigation bar

  dropdownFooter() //footer
  footerYear()//footer year
}
startApp()