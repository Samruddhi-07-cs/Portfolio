const menuButton = document.getElementById('menu-btn');
const navigation = document.getElementById('navbar');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('active');
  menuButton.setAttribute('aria-expanded', isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('active');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});
