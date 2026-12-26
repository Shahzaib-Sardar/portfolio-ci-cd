// Marks the navigation link for the section currently on screen.
// All content lives in index.html, so the page works fully without this script.
const links = [...document.querySelectorAll('.nav-list a')];
const sections = links.map(link => document.querySelector(link.hash));

function updateCurrentLink() {
  const line = window.innerHeight * 0.4;
  const atBottom =
    window.scrollY > 0 &&
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

  // The last section that has crossed the line is current. At the bottom of the
  // page the final section wins, because it may be too short to reach the line.
  const current = atBottom
    ? sections.length - 1
    : sections.findLastIndex(section => section.getBoundingClientRect().top <= line);

  links.forEach((link, index) => {
    if (index === current) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

window.addEventListener('scroll', updateCurrentLink, { passive: true });
window.addEventListener('resize', updateCurrentLink);
updateCurrentLink();
