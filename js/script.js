// Mobile navigation menu
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', open);
    menuButton.textContent = open ? '×' : '☰';
  });
}

// Food page: category filters and live search
const foodSearch = document.querySelector('#foodSearch');
const foodItems = [...document.querySelectorAll('.food-item')];
const foodFilters = [...document.querySelectorAll('[data-filter]')];
const emptyMessage = document.querySelector('#emptyMessage');
let selectedFoodCategory = 'all';

function updateFoodResults() {
  const term = foodSearch ? foodSearch.value.trim().toLowerCase() : '';
  let visibleCount = 0;
  foodItems.forEach(item => {
    const categoryMatch = selectedFoodCategory === 'all' ||
                          item.dataset.category === selectedFoodCategory;
    const searchMatch = item.dataset.name.includes(term);
    const show = categoryMatch && searchMatch;
    item.classList.toggle('hidden', !show);
    if (show) visibleCount++;
  });
  if (emptyMessage) emptyMessage.classList.toggle('show', visibleCount === 0);
}
foodFilters.forEach(button => {
  button.addEventListener('click', () => {
    selectedFoodCategory = button.dataset.filter;
    foodFilters.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    updateFoodResults();
  });
});
foodSearch?.addEventListener('input', updateFoodResults);

// Restaurant/food spot search
const placeSearch = document.querySelector('#placeSearch');
const placeItems = [...document.querySelectorAll('.place-item')];
const placeEmpty = document.querySelector('#placeEmpty');
placeSearch?.addEventListener('input', () => {
  const term = placeSearch.value.trim().toLowerCase();
  let count = 0;
  placeItems.forEach(item => {
    const show = item.dataset.name.includes(term);
    item.classList.toggle('hidden', !show);
    if (show) count++;
  });
  if (placeEmpty) placeEmpty.classList.toggle('show', count === 0);
});

// Contact form: browser-side validation only; no email is sent
const contactForm = document.querySelector('#contactForm');
contactForm?.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#name').value.trim();
  const email = document.querySelector('#email').value.trim();
  const message = document.querySelector('#message').value.trim();
  const feedback = document.querySelector('.form-message');

  if (!name || !email || !message) {
    feedback.textContent = 'Please complete all fields.';
    feedback.style.color = '#b34838';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    feedback.textContent = 'Please enter a valid email address.';
    feedback.style.color = '#b34838';
    return;
  }
  feedback.textContent = `Thank you, ${name}! Your message has been checked.`;
  feedback.style.color = '#28734e';
  contactForm.reset();
});
