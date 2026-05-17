// Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('active'));
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('active'))
);

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Board carousel
const track = document.getElementById('boardTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function cardStep() {
  const card = track.querySelector('.board-card');
  if (!card) return 300;
  const style = getComputedStyle(track);
  const gap = parseInt(style.columnGap || style.gap || 24, 10);
  return card.offsetWidth + gap;
}
nextBtn.addEventListener('click', () => {
  track.scrollBy({ left: cardStep(), behavior: 'smooth' });
});
prevBtn.addEventListener('click', () => {
  track.scrollBy({ left: -cardStep(), behavior: 'smooth' });
});

// Scroll-triggered fade in
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = 1;
      e.target.style.transform = 'translateY(0)';
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.section').forEach(s => {
  s.style.opacity = 0;
  s.style.transform = 'translateY(30px)';
  s.style.transition = 'opacity .8s ease, transform .8s ease';
  observer.observe(s);
});
