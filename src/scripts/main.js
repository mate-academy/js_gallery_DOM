'use strict';

const largeImg = document.getElementById('largeImg');
const thumbsList = document.getElementById('thumbs');

thumbsList.addEventListener('click', (event) => {
  const link = event.target.closest('a');

  if (!link) {
    return;
  }

  event.preventDefault();

  largeImg.src = link.href;
  largeImg.alt = link.title;
});
