const sky = document.querySelector('.sky');
const STAR_COUNT = 60;

for (let i = 0; i < STAR_COUNT; i++) {
  const star = document.createElement('span');
  star.className = 'star';
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 100 + '%';
  const size = Math.random() > 0.85 ? '3px' : '2px';
  star.style.width = size;
  star.style.height = size;
  star.style.animationDelay = Math.random() * 4 + 's';
  sky.appendChild(star);
}
