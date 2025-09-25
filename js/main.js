// obtenemos el elemento con el id para poder manipularlo después
const menuList = document.getElementById('nav__list');
const menuIcon = document.getElementById('nav__menu-icon');
const closeIcon = document.querySelector('.nav__item--close-icon');

// icono menú abrir menú lateral
menuIcon.addEventListener('click', () => {
    menuList.classList.add('nav--open');
});

// icono ❌ cerrar menú lateral
closeIcon.addEventListener('click', () => {
    menuList.classList.remove('nav--open');
});