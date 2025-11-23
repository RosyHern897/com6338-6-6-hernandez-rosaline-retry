// Grab the elements we need
const hamburgerBtn = document.querySelector('.hamburger-btn');
const hamburgerMenu = document.querySelector('.hamburger-menu');

// Helper: is the menu currently open?
function isMenuOpen() {
  return hamburgerMenu.classList.contains('show-menu');
}

// Open the menu: add the class + set aria-expanded
function openMenu() {
  hamburgerMenu.classList.add('show-menu');
  hamburgerBtn.setAttribute('aria-expanded', 'true');
}

// Close the menu: remove the class + set aria-expanded
function closeMenu() {
  hamburgerMenu.classList.remove('show-menu');
  hamburgerBtn.setAttribute('aria-expanded', 'false');
}

// 1️⃣ Toggle menu when hamburger button is clicked
hamburgerBtn.addEventListener('click', (event) => {
  // Prevent the click from being treated as a click "outside"
  event.stopPropagation();

  if (isMenuOpen()) {
    closeMenu();
  } else {
    openMenu();
  }
});

// 2️⃣ & 3️⃣ Close menu when clicking outside, but NOT when clicking inside
document.addEventListener('click', (event) => {
  // If menu isn't open, nothing to do
  if (!isMenuOpen()) return;

  const clickedInsideMenu = hamburgerMenu.contains(event.target);
  const clickedButton = hamburgerBtn.contains(event.target);

  // If click is inside menu or on the button, do nothing
  if (clickedInsideMenu || clickedButton) {
    return;
  }

  // Otherwise, click was outside -> close menu
  closeMenu();
});

// 4️⃣ Close menu on Escape and focus the button
document.addEventListener('keydown', (event) => {
  if (!isMenuOpen()) return;

  if (event.key === 'Escape' || event.key === 'Esc') {
    closeMenu();
    hamburgerBtn.focus();
  }
});
