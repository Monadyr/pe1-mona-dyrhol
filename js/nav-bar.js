// If the user is logged in, the profile icon will send the user to profile page.
// if user is not logged in, the icon will send to login page.
export function profileIcon(linkPath){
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
export function redirectIfLoggedIn(){
  if(sessionStorage.getItem('accessToken')){
    window.location.replace('./profile.html');
  }
}
