import { categories } from "./categories.js";

const menuBtn = document.querySelector('.menu');

// EVENT LISTENER
function hamburgerMenu(){
menuBtn.addEventListener('click', ()=> {
  const menuEl = document.querySelector('.menu-el');
  menuEl.classList.toggle('open');
})
}
// If the user is logged in, the profile icon will send the user to profile page.
// if user is not logged in, the icon will send to login page.
function profileIcon(linkPath){
  const profileLink = document.getElementById('profile-link');
  const accessToken = sessionStorage.getItem('accessToken')

  if (!profileLink) return;
  
  if(accessToken){
    profileLink.href = `${linkPath}/profile.html`;
  }else {
    profileLink.href = `${linkPath}/login.html`;
  }
}
// Redirect user to profile page if logged in
function redirectIfLoggedIn(){
  if(sessionStorage.getItem('accessToken')){
    window.location.replace('./profile.html');
  }
}

function categoryLinks(categoryPath){
  const navLinks = document.querySelector('.nav-links');
  const navLink = document.querySelector('.nav-link')

  if(!navLinks) return;

  navLinks.innerHTML = "";

  categories.forEach((category) => {
    const li = document.createElement('li');

    const link = document.createElement('a');
    link.textContent = category.title
    link.href = `${categoryPath}/index.html?category=${category.title}`;

    li.append(link)
    navLinks.appendChild(li)
  })
}


export function navLinks(linkPath, categoryPath){
  profileIcon(linkPath)
  redirectIfLoggedIn(linkPath)
  categoryLinks(categoryPath)
  hamburgerMenu()

}
