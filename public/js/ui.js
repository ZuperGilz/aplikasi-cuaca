(function(){
  // Theme toggle (persist ke localStorage)
  const root = document.documentElement;
  const key = 'theme';
  const saved = localStorage.getItem(key);
  if(saved === 'light') root.classList.add('light');

  const btn = document.querySelector('.theme-toggle');
  if(btn){
    btn.addEventListener('click', () => {
      root.classList.toggle('light');
      localStorage.setItem(key, root.classList.contains('light') ? 'light' : 'dark');
    });
  }

  // Mobile menu
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('primary-menu');
  if(toggle && menu){
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
})();
