const input = document.querySelector('#wishInput');
if (input) {
  const message = document.querySelector('#cardMessage');
  const preview = document.querySelector('#cardPreview');
  const themeName = document.querySelector('#themeName');
  const themeCounter = document.querySelector('#themeCounter');
  const themeLabels = {
    christmas: 'Classic red & gold',
    evergreen: 'Evergreen elegance',
    midnight: 'Midnight stars',
    champagne: 'Champagne wishes'
  };

  function updateWish() {
    const wish = input.value.trim() || 'Your lovely wish';
    const words = wish.split(/\s+/);
    if (words.length > 1) {
      const middle = Math.ceil(words.length / 2);
      message.replaceChildren(document.createTextNode(words.slice(0, middle).join(' ')), document.createElement('br'), document.createTextNode(words.slice(middle).join(' ')));
    } else {
      message.textContent = wish;
    }
  }

  input.addEventListener('input', updateWish);
  const themeButtons = document.querySelectorAll('.theme-chip');
  themeButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      const theme = button.dataset.theme;
      preview.className = `card-preview ${theme}`;
      themeName.textContent = themeLabels[theme];
      if (themeCounter) themeCounter.textContent = `0${index + 1} / 04`;
      themeButtons.forEach((chip) => {
        const selected = chip === button;
        chip.classList.toggle('selected', selected);
        chip.setAttribute('aria-pressed', String(selected));
      });
    });
  });

}

const menuToggle = document.querySelector('.menu-toggle');
const mainNavigation = document.querySelector('#mainNavigation');

function closeMenu() {
  if (!menuToggle || !mainNavigation) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  mainNavigation.classList.remove('is-open');
}

if (menuToggle && mainNavigation) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    mainNavigation.classList.toggle('is-open', !isOpen);
  });

  mainNavigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}
