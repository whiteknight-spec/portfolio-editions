// Editorial Magazine Interactive Controller
document.addEventListener('DOMContentLoaded', () => {
  const stage = document.querySelector('.cover-hero-stage');
  const portrait = document.querySelector('.cover-portrait-img');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (stage && portrait && !prefersReduced) {
    stage.addEventListener('mousemove', (e) => {
      const rect = stage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      portrait.style.transform = `scale(1.02) translate(${(x * 8).toFixed(1)}px, ${(y * 6).toFixed(1)}px)`;
    });

    stage.addEventListener('mouseleave', () => {
      portrait.style.transform = 'scale(1) translate(0px, 0px)';
    });
  }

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
