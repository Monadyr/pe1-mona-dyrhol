import { navLinks, redirectIfLoggedIn } from "./nav-bar.js";

const registerForm = document.querySelector('.form');
const errorMsg = document.querySelector('.error-msg');
// Create a new user
async function createNewUser(event) {
  event.preventDefault();

  const URL = 'https://v2.api.noroff.dev/auth/register';

  const firstName = document.querySelector('#first-name').value.trim();
  const lastName = document.querySelector('#last-name').value.trim();
  const email = document.querySelector('#email').value.trim();
  const password = document.querySelector('#psw').value;
  const repeatPassword = document.querySelector('#repeat-psw').value;

  // Check if password match
  if(password !== repeatPassword){
    errorMsg.textContent = 'Password do not match';

    return;
  }

  errorMsg.textContent = "";

  // Email must use @stud.noroff.no
  // Password must be over 8
  const newUser = {
    name: `${firstName}_${lastName}`,
    email: email,
    password: password,
  };

  const postData = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newUser),
  };

  try {
    const response = await fetch(URL, postData);
    const result = await response.json();

    if(!response.ok) {
      console.error(result.errors);

    throw new Error(
      errorMsg.textContent = `${result.errors}`
    );
    }
    
    console.log(result)

    // Send user to login page if success
    window.location.href = './login.html';
  }catch(error){
    console.log(error)
  }
}

registerForm.addEventListener('submit', createNewUser)

redirectIfLoggedIn()
navLinks('.', '../category')
