// Smooth in-page navigation for header links
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Drag-to-scroll for the horizontally scrolling carousels
function enableDragScroll(selector) {
  const el = document.querySelector(selector);
  if (!el) return;

  let isDown = false;
  let startX = 0;
  let scrollStart = 0;

  el.addEventListener('mousedown', (e) => {
    isDown = true;
    el.classList.add('is-dragging');
    startX = e.pageX;
    scrollStart = el.scrollLeft;
  });

  ['mouseleave', 'mouseup'].forEach((evt) => {
    el.addEventListener(evt, () => {
      isDown = false;
      el.classList.remove('is-dragging');
    });
  });

  el.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const walk = e.pageX - startX;
    el.scrollLeft = scrollStart - walk;
  });
}

enableDragScroll('.deals-section');
enableDragScroll('.mosaic-section');

// Prevent full page reload on the search form; give lightweight feedback instead
const searchForm = document.getElementById('searchForm');
if (searchForm) {
  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const departure = searchForm.departure.value.trim();
    const arrival = searchForm.arrival.value.trim();
    const button = searchForm.querySelector('.btn-continue');
    if (!departure || !arrival) {
      button.textContent = 'Enter both airports';
      setTimeout(() => (button.textContent = 'Continue'), 1800);
      return;
    }
    button.textContent = 'Searching…';
    setTimeout(() => (button.textContent = 'Continue'), 1800);
  });
}
