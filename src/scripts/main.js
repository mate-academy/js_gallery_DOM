'use strict';

const gallery = document.querySelector('.gallery');
const largeImage = document.querySelector('#largeImg');

gallery.addEventListener('click', function (e) {
  const link = e.target.closest('a');

  if (link) {
    e.preventDefault();
    largeImage.src = link.href;

    const img = link.querySelector('img');

    largeImage.alt = img.alt;

    const current = gallery.querySelector('.active');

    if (current) {
      current.classList.remove('active');
    }

    link.classList.add('active');
  }
});
