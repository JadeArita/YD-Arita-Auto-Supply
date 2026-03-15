// Burger menu toggle
(function () {
  const burger  = document.getElementById('burger');
  const navMenu = document.getElementById('nav-menu');
  if (!burger || !navMenu) return;

  burger.addEventListener('click', () => {
    const open = navMenu.classList.toggle('nav-open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  });

  // Close on link click (mobile)
  navMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navMenu.classList.remove('nav-open');
      burger.classList.remove('open');
    });
  });

  // Active link highlight
  const path = location.pathname.split('/').pop() || 'home.html';
  navMenu.querySelectorAll('a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
})();
