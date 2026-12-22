'use strict';

const galleryList = document.querySelector('.gallery__list');
const BigImage = document.querySelector('.gallery__large-img');

galleryList.addEventListener('click', (clickEvent) => {
  const targetImage = clickEvent.target.closest('a');
  const imageUrl = targetImage.href;

  if (!targetImage) {
    return;
  }

  clickEvent.preventDefault();
  BigImage.setAttribute('src', imageUrl);
});
