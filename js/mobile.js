const menuButton =
document.querySelector('.menu-mobile');

const nav =
document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  nav.classList.toggle('active');
});