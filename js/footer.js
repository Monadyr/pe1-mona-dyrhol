// Dropdown questions in footer section
export function dropdownFooter(){
  document.querySelectorAll('.dropdown-btn').forEach((button) => {
    button.addEventListener('click', ()=> {
      const dropdown = button.parentElement.querySelector('.dropdown-body');
      dropdown.classList.toggle('active')
      button.classList.toggle('open')
    });
  });
}
// Display year in copyright section
export function footerYear(){
  document.getElementById('year').textContent = new Date().getFullYear();
}