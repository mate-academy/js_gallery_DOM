'use strict';

const thumbnails = document.getElementById('thumbs');

thumbnails.addEventListener('click', (ev) => {
  const anchor = ev.target.closest('a');

  if (!anchor?.href || !thumbnails.contains(anchor)) {
    return;
  }
  ev.preventDefault();

  document.getElementById('largeImg').src = anchor.href;
});
