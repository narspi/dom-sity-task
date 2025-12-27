document.addEventListener("DOMContentLoaded", () => {
    const burger = document.querySelector('.burger');
    const menuClose = document.querySelector('.menu-close');
    const nav = document.querySelector('.nav');

    const toogleNavFoo = () => {
        nav.classList.toggle('open')
    }

    if (nav && menuClose && menuClose) {
        burger.addEventListener('click', toogleNavFoo);
        menuClose.addEventListener('click', toogleNavFoo);
    }
})