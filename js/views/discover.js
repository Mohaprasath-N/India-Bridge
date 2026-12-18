(function(IB) {
const { getState, computeDemoMatchScore, toggleSaveStartup, createCollaborationRequest } = IB;

window.IB.renderDiscover = function renderDiscover() {
  const { startups, investors, currentUser, savedStartupIds } = getState();
  const activeInvestor = currentUser?.role === 'investor'
    ? investors.find((i) => i.id === currentUser.id)
    : investors[0];

  return `
    <div class="view-enter section">
      <div class="container">
        <div class="section-header">
          <span class="section-eyebrow">Startup Discovery &amp; Smart Matching</span>
          <h1 class="section-title">Discover Verified Indian Startups</h1>
          <p class="section-subtitle">
            Filter ventures by industry, budget, location, stage, and investment type. Compatibility scores are a <strong>demonstration feature</strong> comparing investor preferences with startup profiles.
          </p>
        </div>

        <!-- Search & Filters -->
        <div class="card" style="margin-bottom:28px;">
          <div class="grid-3" style="gap:14px;">
            <div class="form-group">
              <label class="form-label">Search</label>
              <input type="text" id="filter-search" class="form-control" placeholder="Name, description, or keyword..." />
            </div>
            <div class="form-group">
              <label class="form-label">Industry</label>
              <select id="filter-industry" class="form-control">
                <option value="">All Industries</option>
                <option value="CleanTech">CleanTech</option>
                <option value="FinTech">FinTech</option>
                <option value="AgriTech">AgriTech</option>
                <option value="HealthTech">HealthTech</option>
                <option value="DeepTech">DeepTech</option>
                <option value="EdTech">EdTech</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Max Investment Budget</label>
              <select id="filter-budget" class="form-control">
                <option value="">Any Budget</option>
                <option value="500000">Up to $500,000</option>
                <option value="1000000">Up to $1,000,000</option>
                <option value="2500000">Up to $2,500,000</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Location</label>
              <input type="text" id="filter-location" class="form-control" placeholder="e.g. Bengaluru, Mumbai, Pune" />
            </div>
            <div class="form-group">
              <label class="form-label">Startup Stage</label>
              <select id="filter-stage" class="form-control">
                <option value="">All Stages</option>
                <option value="Idea">Idea</option>
                <option value="Early Stage">Early Stage</option>
                <option value="Growth Stage">Growth Stage</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Investment Type</label>
              <select id="filter-type" class="form-control">
                <option value="">All Types</option>
                <option value="Equity">Equity</option>
                <option value="Partnership">Partnership</option>
                <option value="Strategic Investment">Strategic Investment</option>
              </select>
            </div>
          </div>
        </div>

        <div id="discover-grid" class="grid-3">
          ${renderStartupCards(startups, activeInvestor, savedStartupIds)}
        </div>
      </div>
    </div>
  `;
}

function renderStartupCards(list, activeInvestor, savedIds) {
  if (!list.length) {
    return `<div class="card" style="grid-column:1/-1; text-align:center; padding:40px;">No startups match your current filters.</div>`;
  }
  return list.map((s) => {
    const score = computeDemoMatchScore(activeInvestor, s);
    const isSaved = savedIds.includes(s.id);
    return `
      <div class="card card-hover" style="display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:12px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <div class="brand-mark">${s.logoInitials}</div>
              <div>
                <h3 style="font-size:1.05rem;">${s.name}</h3>
                <div style="font-size:0.8rem; color:var(--text-muted);">${s.industry} â€¢ ${s.location}</div>
              </div>
            </div>
            <span class="badge ${s.verificationStatus === 'Verified' ? 'badge-verified' : s.verificationStatus === 'Rejected' ? 'badge-rejected' : 'badge-pending'}">${s.verificationStatus}</span>
          </div>

          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px;">
            <span class="badge badge-navy">${s.stage}</span>
            <span class="badge badge-gold">${score}% Demo Match</span>
          </div>

          <p style="font-size:0.88rem; color:var(--text-secondary); margin-bottom:12px;">${s.description}</p>
        </div>

        <div>
          <div style="border-top:1px solid var(--border-light); padding-top:12px; display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:12px;">
            <div>
              <span style="color:var(--text-muted);">Required:</span>
              <strong style="color:var(--navy-900);">$${s.requiredInvestment.toLocaleString()}</strong>
            </div>
            <div>
              <span style="color:var(--text-muted);">Jobs:</span>
              <strong style="color:var(--success);">+${s.potentialNewJobs}</strong>
            </div>
          </div>

          <div style="display:flex; gap:8px;">
            <button class="btn btn-primary btn-sm" style="flex:1;" data-request-col="${s.id}" data-startup-name="${s.name}">Request Collaboration</button>
            <button class="btn btn-outline btn-sm" data-save-startup="${s.id}">${isSaved ? 'Saved âœ“' : 'Save'}</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

window.IB.bindDiscoverEvents = function bindDiscoverEvents(navigate, toast) {
  const { startups, investors, currentUser } = getState();
  const activeInvestor = currentUser?.role === 'investor'
    ? investors.find((i) => i.id === currentUser.id)
    : investors[0];

  const applyFilters = () => {
    const q = (document.getElementById('filter-search')?.value || '').toLowerCase();
    const ind = document.getElementById('filter-industry')?.value || '';
    const budget = Number(document.getElementById('filter-budget')?.value || 0);
    const loc = (document.getElementById('filter-location')?.value || '').toLowerCase();
    const stage = document.getElementById('filter-stage')?.value || '';
    const type = document.getElementById('filter-type')?.value || '';

    const filtered = startups.filter((s) => {
      if (q && !`${s.name} ${s.description} ${s.industry}`.toLowerCase().includes(q)) return false;
      if (ind && s.industry !== ind) return false;
      if (budget && s.requiredInvestment > budget) return false;
      if (loc && !s.location.toLowerCase().includes(loc)) return false;
      if (stage && s.stage !== stage) return false;
      if (type && s.investmentType !== type) return false;
      return true;
    });

    const grid = document.getElementById('discover-grid');
    if (grid) {
      grid.innerHTML = renderStartupCards(filtered, activeInvestor, getState().savedStartupIds);
      bindCardButtons(navigate, toast);
    }
  };

  ['filter-search', 'filter-industry', 'filter-budget', 'filter-location', 'filter-stage', 'filter-type'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', applyFilters);
    document.getElementById(id)?.addEventListener('change', applyFilters);
  });

  bindCardButtons(navigate, toast);
}

function bindCardButtons(navigate, toast) {
  document.querySelectorAll('[data-save-startup]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-save-startup');
      const saved = toggleSaveStartup(id);
      btn.textContent = saved ? 'Saved âœ“' : 'Save';
      toast(saved ? 'Startup saved to your shortlist.' : 'Removed from shortlist.');
    });
  });

  document.querySelectorAll('[data-request-col]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const { currentUser, investors } = getState();
      const inv = currentUser?.role === 'investor'
        ? investors.find((i) => i.id === currentUser.id)
        : investors[0];
      const startupId = btn.getAttribute('data-request-col');
      const startupName = btn.getAttribute('data-startup-name');

      createCollaborationRequest({
        investorId: inv.id,
        investorName: inv.fullName,
        startupId,
        startupName,
        type: inv.investmentType || 'Equity',
        proposedAmount: `$${inv.budgetMin.toLocaleString()} ${inv.currency}`,
        meetingDate: 'Pending scheduling',
        note: `Collaboration request initiated from Startup Discovery by ${inv.fullName}.`
      });
      toast(`Collaboration request sent to ${startupName}!`);
      navigate('#/collaboration');
    });
  });
}


})(window.IB);
