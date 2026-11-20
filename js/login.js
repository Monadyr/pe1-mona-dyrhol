import { navLinks, redirectIfLoggedIn } from "./nav-bar.js";

const loginForm = document.querySelector('.form');
const errorMsg = document.querySelector('.error-msg');

async function logIn(event) {
  event.preventDefault();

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

    throw new Error(result.error?.[0]?.message || 'Failed login');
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

loginForm.addEventListener('submit', logIn)

redirectIfLoggedIn()
navLinks('.', '../category')
