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
const owl = document.querySelector('#owl');
const eyes = owl.querySelector('.eyes');
const head = owl.querySelector('.owl-head');

document.addEventListener('pointermove', (event) => {
  const box = owl.getBoundingClientRect();
  const eyeX = box.left + box.width / 2;
  const eyeY = box.top + box.height * 0.39;

  const dx = event.clientX - eyeX;
  const dy = event.clientY - eyeY;
  const distance = Math.hypot(dx, dy) || 1;
  const reach = Math.min(1, distance / 260) * 5;

  const x = (dx / distance) * reach;
  const y = (dy / distance) * reach;

  eyes.style.transform = `translate(${x}px, ${y}px)`;
  head.style.transform = `translate(0px, ${y * 0.6}px) rotate(${x * 1.5}deg)`;
});

  const TIPS = [
    "If a check can't verify a control, that's an error. Never a pass.",
    "Evidence is never edited. Fix forward and write down what happened.",
    "Least privilege applies to every step. Only hand out the secrets it uses.",
    "A green run can still be wrong. Check what it actually checked.",
    "Short-lived credentials beat stored keys. Nothing to leak, nothing to rotate.",
    "Accepted risk is still risk. Give it an owner and a review date."
  ];
  
  const bubble = document.querySelector('.bubble');
  const owlButton = document.querySelector('.owl-btn');
  let tipIndex = 0;
  
  owlButton.addEventListener('click', () => {
    bubble.textContent = TIPS[tipIndex];
    tipIndex = (tipIndex + 1) % TIPS.length;

    owl.classList.remove('hooting');
    void owl.getBoundingClientRect();
    owl.classList.add('hooting');
    setTimeout(() => owl.classList.remove('hooting'), 650);
});