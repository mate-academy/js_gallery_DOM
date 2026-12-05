'use strict';

const largeImage = document.querySelector('#largeImg');
const thumbs = document.querySelector('#thumbs');

thumbs.addEventListener('click', (e) => {
  const listItem = e.target.closest('.list-item__link');

  if (listItem) {
    e.preventDefault();
    largeImage.src = listItem.href;
  }
});
