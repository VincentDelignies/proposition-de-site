// Séquences de la page Les vins : la photo de bouteille pivote légèrement au défilement,
// et chaque caractéristique s'affiche à son tour.
(function(){
  const blocks = document.querySelectorAll('.vin-block');
  if (!blocks.length) return;

  const items = [];
  blocks.forEach(block => {
    const bottle = block.querySelector('.bottle');
    const feats = block.querySelectorAll('.feat');
    const bars = block.querySelectorAll('.progress span');
    items.push({block, bottle, feats, bars, active: -1});
  });

  function progressOf(block) {
    const rect = block.getBoundingClientRect();
    const total = block.offsetHeight - window.innerHeight;
    return Math.min(1, Math.max(0, -rect.top / Math.max(1, total)));
  }

  let ticking = false;
  function update() {
    ticking = false;
    items.forEach(it => {
      const p = progressOf(it.block);
      // Pivot doux de la bouteille : elle tourne légèrement d'un côté puis de l'autre
      const angle = (p * 2 - 1) * 38;
      const lift = Math.sin(p * Math.PI) * -12;
      if (it.bottle) {
        it.bottle.style.transform = 'perspective(1000px) rotateY(' + angle.toFixed(2) + 'deg) translateY(' + lift.toFixed(1) + 'px)';
      }
      const n = it.feats.length;
      const idx = Math.min(n - 1, Math.floor(p * n));
      if (idx !== it.active) {
        it.active = idx;
        it.feats.forEach((el, i) => el.classList.toggle('on', i === idx));
        it.bars.forEach((el, i) => el.classList.toggle('on', i <= idx));
      }
    });
  }

  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', onScroll, {passive: true});
  window.addEventListener('resize', onScroll);
  update();
})();
