'use strict';

const gallery = document.querySelector('.gallery');
const largeImg = document.querySelector('#largeImg');

gallery.addEventListener('click', (e) => {
  e.preventDefault();

  const target = e.target.closest('a');

  if (!target || target === largeImg) {
    return;
  }

  largeImg.src = target.href;
});
