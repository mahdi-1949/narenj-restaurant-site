const dishes = [
  ['saffron', 'زعفران', 'زرشک‌پلو با مرغ', 'زرشک ترش روی پلوی زعفرانی، کنار مرغی که آرام برشته شده.', 'zereshk'],
  ['pomegranate', 'انار', 'خورش فسنجان', 'گردوی آسیاب‌شده و رب انار، آرام در دیگ جا می‌افتند.', 'fesenjan'],
  ['embers', 'آتش', 'کباب زعفرانی', 'عطر زعفران و دود زغال، کنار گوجهٔ کبابی و برنج داغ.', 'kebab']
];
const tasting = document.querySelector('.tasting');
const choices = [...tasting.querySelectorAll('[data-choice]')];
const photos = [...tasting.querySelectorAll('.tasting-scene img')];
choices.forEach((button, index) => {
  button.addEventListener('click', () => {
    const [theme, flavour, title, description, dishId] = dishes[index];
    tasting.dataset.flavour = theme;
    tasting.querySelector('#flavour').textContent = flavour;
    tasting.querySelector('.tasting-notes h2').textContent = title;
    tasting.querySelector('.tasting-notes p').textContent = description;
    tasting.querySelector('.tasting-link').href = 'menu.html#' + dishId;
    choices.forEach((choice, i) => choice.setAttribute('aria-pressed', String(i === index)));
    photos.forEach((photo, i) => photo.classList.toggle('selected', i === index));
  });
});
