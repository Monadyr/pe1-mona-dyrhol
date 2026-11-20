import { profileIcon, navLinks } from "../js/nav-bar.js";

const accessToken = sessionStorage.getItem('accessToken');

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
  profileName.innerHTML = `Hello ${userName.replaceAll('_', ' ')} !`;
  }

  console.log(userEmail, userName);

  // Logout btn and direct to login.html
  logOutBtn.addEventListener('click', () => {
    sessionStorage.removeItem('accessToken');
    sessionStorage.removeItem('userEmail');
    sessionStorage.removeItem('userName');

    window.location.replace('./login.html');
});

profileIcon('../');
}

navLinks('.', '../category')