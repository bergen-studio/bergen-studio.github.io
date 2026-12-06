const filterButtons = [...document.querySelectorAll('[data-filter]')];
const priceRows = [...document.querySelectorAll('.prices li')];
const centralBooking = document.querySelector('[data-price-branch="central"]');
const northBooking = document.querySelector('[data-price-branch="north"]');
function filter(category) {
  for (const button of filterButtons) button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  for (const row of priceRows) row.hidden = category !== 'all' && row.dataset.category !== category;
  centralBooking.hidden = category === 'brows';
  northBooking.hidden = category !== 'all' && category !== 'brows';
  northBooking.className = category === 'brows' ? 'button' : 'under';
}
for (const button of filterButtons) button.addEventListener('click', () => filter(button.dataset.filter));
for (const link of document.querySelectorAll('.direction')) link.addEventListener('click', () => filter(link.dataset.category));

const photos = [...document.querySelectorAll('.photo img')];
const dialog = document.querySelector('dialog');
const image = dialog.querySelector('img');
const caption = dialog.querySelector('p');
let index = 0;
function showPhoto(next) {
  index = (next + photos.length) % photos.length;
  const photo = photos[index];
  image.src = photo.src;
  image.alt = photo.alt;
  caption.textContent = photo.alt;
}
photos.forEach((photo, position) => photo.closest('button').addEventListener('click', () => {
  showPhoto(position);
  dialog.showModal();
}));
dialog.querySelector('[data-action="prev"]').addEventListener('click', () => showPhoto(index - 1));
dialog.querySelector('[data-action="next"]').addEventListener('click', () => showPhoto(index + 1));
dialog.querySelector('[data-action="close"]').addEventListener('click', () => dialog.close());
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showPhoto(index - 1);
  if (event.key === 'ArrowRight') showPhoto(index + 1);
});
