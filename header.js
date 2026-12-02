const header = document.querySelector('.site-header');
const hero = document.querySelector('.hero');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');
const mobileQuery = matchMedia('(max-width: 1200px)');

// Use the transparent header over the hero; other pages keep the red header.
function updateHeader() {
  const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
  const isOverHero = heroBottom > header.offsetHeight;

  header.classList.toggle('over-hero', isOverHero);
}

// Keep the menu's appearance, keyboard access, and button label in sync.
function setMenuOpen(open) {
  header.classList.toggle('menu-open', open);
  navigation.inert = !open && mobileQuery.matches;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute(
    'aria-label',
    open ? 'Close navigation menu' : 'Open navigation menu'
  );

  if (open) {
    const firstLink = navigation.querySelector('a');
    firstLink.focus({ preventScroll: true });
  }
}

setMenuOpen(false);
updateHeader();

// Recheck the hero position as the page moves or changes size.
window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('resize', updateHeader);
window.addEventListener('load', updateHeader);

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  setMenuOpen(!isOpen);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    setMenuOpen(false);
  }
});

// Escape closes the menu and returns keyboard focus to its button.
document.addEventListener('keydown', (event) => {
  const isOpen = header.classList.contains('menu-open');

  if (event.key === 'Escape' && isOpen) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

// Desktop links must become usable again when leaving the mobile layout.
mobileQuery.addEventListener('change', () => {
  setMenuOpen(false);
});
