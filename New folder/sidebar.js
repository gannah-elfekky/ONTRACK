// sidebar.js — inject sidebar into every page
(function(){
  const currentPage = window.location.pathname.split('/').pop();
  const pages = [
    { href: 'index.html', num: '00', label: 'Cover & Overview' },
    { href: '01-strategy.html', num: '01', label: 'Strategic Concept & Value' },
    { href: '02-vision.html', num: '02', label: 'Vision, Mission & Objectives' },
    { href: '03-business-model.html', num: '03', label: 'Business Model & Revenue' },
    { href: '04-product-scope.html', num: '04', label: 'Product Scope & Roadmap' },
    { href: '05-competitive.html', num: '05', label: 'Competitive Analysis' },
    { href: '06-operations.html', num: '06', label: 'Operations & Team' },
    { href: '07-financials.html', num: '07', label: 'Financial Overview' },
    { href: '08-marketing.html', num: '08', label: 'Marketing Strategy' },
    { href: '09-learning.html', num: '09', label: 'Founder Learning Roadmap' },
  ];
  const sidebar = document.getElementById('sidebar');
  if(!sidebar) return;
  let html = `
    <div class="sidebar-brand">
      <a href="index.html"><div class="brand-name">KAI<span>TECH</span></div>
      <div class="brand-sub">ONTRACK Report — 2026</div></a>
    </div>
    <div class="nav-section-label">Contents</div>
  `;
  pages.forEach(p => {
    const active = (currentPage === p.href || (currentPage === '' && p.href === 'index.html')) ? ' active' : '';
    html += `<a href="${p.href}" class="nav-item${active}"><span class="num">${p.num}</span>${p.label}</a>`;
  });
  sidebar.innerHTML = html;
})();
