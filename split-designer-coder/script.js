// Split Designer / Coder Interactive Controller
document.addEventListener('DOMContentLoaded', () => {
  const faceBox = document.getElementById('faceSplitBox');
  const stage = document.getElementById('splitStage');
  const modeButtons = Array.from(document.querySelectorAll('.split-mode-btn'));
  let pinnedSplit = 54;

  function setSplit(percent) {
    const clamped = Math.max(12, Math.min(88, percent));
    if (faceBox) {
      faceBox.style.setProperty('--split-pos', `${clamped}%`);
    }
  }

  if (stage && faceBox) {
    faceBox.addEventListener('pointermove', (e) => {
      const rect = faceBox.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setSplit(pct);
    });

    faceBox.addEventListener('pointerleave', () => {
      setSplit(pinnedSplit);
    });
  }

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.getAttribute('data-split') || 54);
      pinnedSplit = target;
      setSplit(target);
      modeButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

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
