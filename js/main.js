// En-tête, menu mobile, page courante, apparition au défilement et formulaires sans envoi réel
(function(){
  const header = document.querySelector('header.nav');
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');

  const onScroll = () => header && header.classList.toggle('solid', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  if (burger && menu) {
    burger.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open);
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      menu.classList.remove('open'); burger.classList.remove('open'); burger.setAttribute('aria-expanded', false);
    }));
  }

  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.menu a').forEach(a => {
    if (a.getAttribute('href') === here) a.classList.add('on');
  });

  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), {threshold: .12});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Lettre d'information : pas encore reliée à un service d'envoi
  const nl = document.getElementById('nl');
  const nlMsg = document.getElementById('nl-msg');
  if (nl) nl.addEventListener('submit', e => {
    e.preventDefault();
    if (nlMsg) nlMsg.textContent = 'L\'inscription à la lettre sera bientôt disponible.';
    nl.reset();
  });

  // Formulaire de contact : pas encore relié à une adresse d'envoi
  const contact = document.getElementById('contact-form');
  const ok = document.getElementById('contact-ok');
  if (contact) contact.addEventListener('submit', e => {
    e.preventDefault();
    if (ok) ok.textContent = 'Le formulaire n\'est pas encore relié à une adresse d\'envoi. Appelez-nous au 05 57 32 51 61.';
  });
})();
