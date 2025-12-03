const elements = document.querySelectorAll('h1, h2, h3, p, li, img');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, {
  threshold: 0.15
});

elements.forEach(el => {
  el.classList.add('show-on-scroll');
  observer.observe(el);
});
