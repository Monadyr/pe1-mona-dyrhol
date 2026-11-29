import { navLinks, redirectIfLoggedIn } from "./nav-bar.js";
import { dropdownFooter, footerYear } from "./footer.js";
// -- DOM --
const registerForm = document.querySelector('.form');
const errorMsg = document.querySelector('.error-msg');
// -- FUNCTION --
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
  // Check mail criteria 
   if(!/^[^\s@]+@stud\.noroff\.no$/i.test(email)){
    errorMsg.textContent = 'Email must end with @stud.noroff.no';
    return;
  }
    // Check password length
   if(password.length < 8){
    errorMsg.textContent = 'Password must contain minimum of 8 characters';
    return;
  }
  
  errorMsg.textContent = "";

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
      throw new Error(
        result.errors?.[0]?.message || 'Registration failed. Try again.'
      );
    }

    // Send user to login page if success
    window.location.href = './login.html';
  }catch(error){
    console.log(error)
    errorMsg.textContent = error.message;
  }
}
// -- EVENT LISTENER --
registerForm.addEventListener('submit', createNewUser)


// -- CALL --
function startApp() {
  redirectIfLoggedIn()
  
  navLinks('.', '../category', '..') //navigation bar

  dropdownFooter() //footer
  footerYear()//footer year
}
startApp()
