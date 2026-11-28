// Unfold Studio Dark — Filter, Mobile Navigation & Copy Controller
document.addEventListener('DOMContentLoaded', () => {
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Mobile menu drawer toggle
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileNavDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const opening = drawer.hidden;
      drawer.hidden = !opening;
      menuBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Portfolio category filter
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const cards = Array.from(document.querySelectorAll('.portfolio-card'));
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      cards.forEach((card) => {
        const show = cat === 'all' || card.getAttribute('data-category') === cat;
        card.hidden = !show;
      });
    });
  });

  // Copy email helper
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const orig = copyBtn.textContent;
      try {
        await navigator.clipboard.writeText('keerthivasan.swe@gmail.com');
        copyBtn.textContent = 'Copied ✓';
      } catch {
        copyBtn.textContent = 'keerthivasan.swe@gmail.com';
      }
      window.setTimeout(() => {
        copyBtn.textContent = orig;
      }, 1800);
    });
  }
});
