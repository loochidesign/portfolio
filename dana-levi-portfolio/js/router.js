/**
 * router.js — Page navigation & dynamic project rendering
 */

/* ── SHOW PAGE ── */
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + name);
  if (target) target.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'instant' });
  setTimeout(initReveal, 60);
}

/* ── SCROLL TO SECTION ── */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* ── LINK DELEGATION ── */
// Handles all [data-page] and [data-scroll] attributes on <a> and <button>
function handleNavClick(e) {
  const el = e.target.closest('[data-page]');
  if (!el) return;
  e.preventDefault();
  const page   = el.getAttribute('data-page');
  const scroll = el.getAttribute('data-scroll');
  showPage(page);
  if (scroll) {
    setTimeout(() => scrollToSection(scroll), 80);
  }
  // Close mobile menu if open
  closeMobileMenu();
}

/* ── PROJECT CLICK DELEGATION ── */
function handleProjectClick(e) {
  const item = e.target.closest('[data-project]');
  if (!item) return;
  const projectId = item.getAttribute('data-project');
  renderProject(projectId);
}

/* ── RENDER PROJECT PAGE ── */
function renderProject(id) {
  const p = PROJECTS[id];
  if (!p) { showPage('portfolio'); return; }

  const galleryHTML = p.gallery.map(img => `
    <div class="gal-item${img.wide ? ' wide' : ''}">
      <img src="${img.src}" alt="${p.title}" onerror="this.parentElement.style.background='var(--cream3)';this.remove()">
    </div>
  `).join('');

  const html = `
    <div id="project-page">
      <div class="proj-hero">
        <img src="${p.coverImage}" alt="${p.title}"
          onerror="this.parentElement.style.background='var(--cream3)';this.remove()">
      </div>

      <div class="proj-content">
        <div class="proj-header">
          <div>
            <p class="proj-cat-label">${p.category}</p>
            <h1 class="proj-title">${p.title}</h1>
          </div>
          <div class="proj-meta">
            <div class="proj-meta-item">
              <span class="pm-label">לקוח</span>
              <span class="pm-val">${p.client}</span>
            </div>
            <div class="proj-meta-item">
              <span class="pm-label">שנה</span>
              <span class="pm-val">${p.year}</span>
            </div>
            <div class="proj-meta-item">
              <span class="pm-label">תחום</span>
              <span class="pm-val">${p.scope}</span>
            </div>
            <div class="proj-meta-item">
              <span class="pm-label">משך</span>
              <span class="pm-val">${p.duration}</span>
            </div>
          </div>
        </div>

        <p class="proj-description">${p.description}</p>

        <div class="proj-gallery">
          ${galleryHTML}
        </div>
      </div>

      <div class="proj-actions">
        <a class="btn-primary" href="#" data-page="portfolio">← חזרה לעבודות</a>
        <a class="btn-gold" href="#" data-page="home" data-scroll="contact">בואו נעבוד יחד</a>
      </div>
    </div>
  `;

  document.getElementById('project-content').innerHTML = html;
  showPage('project');
}

/* ── PORTFOLIO FILTER ── */
function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      document.querySelectorAll('.p-item').forEach(item => {
        const cat = item.getAttribute('data-cat') || '';
        const show = filter === 'all' || cat.includes(filter);
        item.classList.toggle('hidden', !show);
        if (show) {
          item.classList.remove('show');
          void item.offsetWidth; // force reflow
          item.classList.add('show');
        }
      });
    });
  });
}

/* ── MOBILE MENU ── */
function closeMobileMenu() {
  document.getElementById('mobile-menu')?.classList.remove('open');
  document.getElementById('hamburger')?.classList.remove('open');
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  // All nav/link clicks
  document.addEventListener('click', handleNavClick);

  // Portfolio & featured work project clicks
  document.getElementById('portfolio-grid')?.addEventListener('click', handleProjectClick);
  document.getElementById('work')?.addEventListener('click', handleProjectClick);

  // Hamburger toggle
  document.getElementById('hamburger')?.addEventListener('click', () => {
    document.getElementById('mobile-menu')?.classList.toggle('open');
    document.getElementById('hamburger')?.classList.toggle('open');
  });

  initFilters();
});
