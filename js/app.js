(function(IB) {
const {
  getState, logout,
  renderHome, renderImpact, renderAbout, renderPrivacy, renderTerms,
  renderLogin, bindLoginEvents, renderInvestorRegister, bindInvestorRegisterEvents,
  renderStartupRegister, bindStartupRegisterEvents,
  renderDiscover, bindDiscoverEvents,
  renderDashboard, renderPortfolio, bindPortfolioEvents,
  renderCollaboration, bindCollaborationEvents,
  renderAdmin, bindAdminEvents
} = IB;

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function navigate(hash) {
  window.location.hash = hash;
}

function renderHeader(currentHash) {
  const { currentUser } = getState();
  const header = document.getElementById('site-header');
  if (!header) return;

  const links = [
    { href: '#/', label: 'Home' },
    { href: '#/discover', label: 'Discover Startups' },
    { href: '#/collaboration', label: 'Collaboration' },
    { href: '#/impact', label: 'Employment Impact' },
    { href: '#/about', label: 'About Us' },
    { href: '#/admin', label: 'Admin' }
  ];

  header.innerHTML = `
    <div class="container header-inner">
      <a href="#/" class="brand-logo">
        <span class="brand-mark">IB</span>
        <span>IndiaBridge</span>
      </a>

      <nav class="nav-links" id="nav-links">
        ${links.map((l) => `
          <a href="${l.href}" class="nav-link ${currentHash === l.href ? 'active' : ''}">${l.label}</a>
        `).join('')}
      </nav>

      <div class="nav-actions">
        ${currentUser ? `
          <a href="#/dashboard" class="btn btn-outline btn-sm">${currentUser.name}</a>
          <button id="logout-btn" class="btn btn-primary btn-sm">Sign Out</button>
        ` : `
          <a href="#/login" class="btn btn-outline btn-sm">Sign In</a>
          <a href="#/investor-register" class="btn btn-primary btn-sm">Join as Investor</a>
        `}
      </div>

      <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle Menu">â˜°</button>
    </div>
  `;

  document.getElementById('logout-btn')?.addEventListener('click', () => {
    logout();
    showToast('Signed out.');
    navigate('#/');
    renderApp();
  });

  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    document.getElementById('nav-links')?.classList.toggle('open');
  });
}

function renderFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="brand-logo" style="color:#ffffff; margin-bottom:10px;">
            <span class="brand-mark" style="background:#132b4c;">IB</span>
            <span>IndiaBridge</span>
          </div>
          <p style="font-size:0.88rem; color:#94a3b8; max-width:300px;">
            Connecting Global Investors. Empowering Indian Startups. Aligned with UN SDG 8 â€” Decent Work and Economic Growth.
          </p>
        </div>
        <div>
          <h4 class="footer-title">Platform</h4>
          <ul class="footer-links">
            <li><a href="#/discover">Discover Startups</a></li>
            <li><a href="#/investor-register">Foreign Investor Portal</a></li>
            <li><a href="#/startup-register">Indian Startup Portal</a></li>
            <li><a href="#/collaboration">Collaboration Centre</a></li>
          </ul>
        </div>
        <div>
          <h4 class="footer-title">Organization</h4>
          <ul class="footer-links">
            <li><a href="#/about">About Us &amp; Mission</a></li>
            <li><a href="#/impact">Employment Impact</a></li>
            <li><a href="#/admin">Admin Dashboard</a></li>
          </ul>
        </div>
        <div>
          <h4 class="footer-title">Legal &amp; Contact</h4>
          <ul class="footer-links">
            <li><a href="#/privacy">Privacy Policy</a></li>
            <li><a href="#/terms">Terms of Use</a></li>
            <li><a href="mailto:contact@indiabridge.example">contact@indiabridge.example</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>Â© 2026 IndiaBridge Prototype. Demonstration Platform.</span>
        <span>All statistics &amp; verifications are simulated for prototype evaluation.</span>
      </div>
    </div>
  `;
}

function renderApp() {
  const hash = window.location.hash || '#/';
  renderHeader(hash);
  renderFooter();

  const main = document.getElementById('main-content');
  if (!main) return;

  switch (hash) {
    case '#/':
      main.innerHTML = renderHome();
      break;
    case '#/discover':
      main.innerHTML = renderDiscover();
      bindDiscoverEvents(navigate, showToast);
      break;
    case '#/investor-register':
      main.innerHTML = renderInvestorRegister();
      bindInvestorRegisterEvents(navigate, showToast);
      break;
    case '#/startup-register':
      main.innerHTML = renderStartupRegister();
      bindStartupRegisterEvents(navigate, showToast);
      break;
    case '#/login':
      main.innerHTML = renderLogin();
      bindLoginEvents(navigate, showToast);
      break;
    case '#/dashboard':
      main.innerHTML = renderDashboard();
      break;
    case '#/portfolio':
      main.innerHTML = renderPortfolio();
      bindPortfolioEvents(navigate, showToast);
      break;
    case '#/collaboration':
      main.innerHTML = renderCollaboration();
      bindCollaborationEvents(renderApp, showToast);
      break;
    case '#/impact':
      main.innerHTML = renderImpact();
      break;
    case '#/about':
      main.innerHTML = renderAbout();
      break;
    case '#/privacy':
      main.innerHTML = renderPrivacy();
      break;
    case '#/terms':
      main.innerHTML = renderTerms();
      break;
    case '#/admin':
      main.innerHTML = renderAdmin();
      bindAdminEvents(renderApp, showToast);
      break;
    default:
      main.innerHTML = renderHome();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('hashchange', renderApp);
window.addEventListener('DOMContentLoaded', renderApp);


})(window.IB);
