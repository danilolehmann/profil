// Kleine Helfer für die Profilseite
document.addEventListener('DOMContentLoaded', () => {
  // Jahr im Footer aktuell halten
  const year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Trennlinie im Header erst zeigen, wenn die Seite gescrollt wurde
  const header = document.getElementById('siteHeader');
  if (!header) return;

  const toggleLine = () => {
    header.classList.toggle('scrolled', window.scrollY > 8);
  };

  toggleLine();
  window.addEventListener('scroll', toggleLine, { passive: true });
});
