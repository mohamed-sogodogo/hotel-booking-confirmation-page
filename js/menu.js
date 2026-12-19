// Mobile menu: the sidebar opens as a drawer on small screens.
// The state lives in aria-expanded on the button; the CSS reads it from there.

const sidebar = document.querySelector('.sidebar');
const toggle = document.querySelector('.sidebar__toggle');

// Everything outside the drawer, made unreachable while it is open
const pageContent = [...document.body.children].filter(
  (element) => element !== sidebar && element.tagName !== 'SCRIPT'
);

const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  pageContent.forEach((element) => {
    element.inert = open;
  });
}

toggle.addEventListener('click', () => setMenu(!isOpen()));

// Escape closes the menu and gives the focus back to the button
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && isOpen()) {
    setMenu(false);
    toggle.focus();
  }
});

// Close after a click on a link, or anywhere outside the drawer
document.addEventListener('click', (event) => {
  if (!isOpen()) return;

  const clickedLink = event.target.closest('.sidebar a');
  const clickedOutside = !sidebar.contains(event.target);

  if (clickedLink || clickedOutside) setMenu(false);
});

// The desktop layout has no drawer: never leave the page inert behind it
window.matchMedia('(min-width: 64rem)').addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});
