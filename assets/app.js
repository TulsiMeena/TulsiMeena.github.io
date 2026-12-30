(() => {
  const menuBtn = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');

  if (menuBtn && nav) {
    const closeNav = () => {
      nav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    };

    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        menuBtn.focus();
      }
    });
  }

  const filterButtons = [...document.querySelectorAll('.filter-btn')];
  const searchInput = document.getElementById('archive-search');
  const cards = [...document.querySelectorAll('#archive-grid .site-card')];
  const countEl = document.getElementById('archive-count');
  const emptyEl = document.getElementById('archive-empty');

  let activeCategory = 'All';

  function applyFilters() {
    if (!cards.length) return;
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
      const cat = card.dataset.category || '';
      const haystack = (card.dataset.search || card.textContent || '').toLowerCase();
      const matchesCat = activeCategory === 'All' || cat === activeCategory;
      const matchesQuery = !query || haystack.includes(query);
      const show = matchesCat && matchesQuery;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (countEl) {
      countEl.textContent = `Showing ${visible} of ${cards.length} published website${cards.length === 1 ? '' : 's'}`;
    }
    if (emptyEl) {
      emptyEl.hidden = visible !== 0;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filter || 'All';
      filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  applyFilters();

  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailToast = document.getElementById('email-toast');

  if (copyEmailBtn && emailToast) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'amitda@proton.me';
      try {
        await navigator.clipboard.writeText(email);
        emailToast.textContent = `Copied ${email} to clipboard.`;
      } catch {
        emailToast.textContent = `Email: ${email}`;
      }
      window.setTimeout(() => {
        emailToast.textContent = '';
      }, 3500);
    });
  }
})();
