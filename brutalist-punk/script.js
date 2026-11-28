// Brutalist Punk Edition Controller — Interactive Zine Polish & Copy Action
document.addEventListener('DOMContentLoaded', () => {
  const stamp = document.getElementById('stampKinetic');
  const cards = document.querySelectorAll('.punk-card');

  // Subtle handmade zine tilt without causing horizontal overflow
  cards.forEach((card, index) => {
    const angle = index % 2 === 0 ? -0.45 : 0.45;
    card.style.transform = `rotate(${angle}deg)`;
  });

  if (stamp) {
    stamp.addEventListener('click', () => {
      stamp.style.transform = `rotate(${Math.round(Math.random() * 14 - 7)}deg) scale(1.06)`;
      window.setTimeout(() => {
        stamp.style.transform = 'rotate(-5deg) scale(1)';
      }, 240);
    });
  }

  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const orig = copyBtn.textContent;
      try {
        await navigator.clipboard.writeText('keerthivasan.swe@gmail.com');
        copyBtn.textContent = '[COPIED ✓]';
      } catch {
        copyBtn.textContent = '[keerthivasan.swe@gmail.com]';
      }
      window.setTimeout(() => {
        copyBtn.textContent = orig;
      }, 1800);
    });
  }
});
