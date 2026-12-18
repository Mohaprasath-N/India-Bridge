(function(IB) {
const { getState, updateInvestorProfile, computeDemoMatchScore } = IB;

window.IB.renderDashboard = function renderDashboard() {
  const { currentUser, investors, startups, collaborations, savedStartupIds } = getState();

  if (!currentUser) {
    return `
      <div class="view-enter section">
        <div class="container" style="max-width:600px; text-align:center;">
          <div class="card">
            <h1 style="font-size:1.6rem; margin-bottom:10px;">Sign In Required</h1>
            <p style="color:var(--text-secondary); margin-bottom:20px;">
              Please sign in or use a quick demo account to view your personalized Investor or Startup dashboard.
            </p>
            <a href="#/login" class="btn btn-primary">Go to Sign In</a>
          </div>
        </div>
      </div>
    `;
  }

  if (currentUser.role === 'startup') {
    const startup = startups.find((s) => s.id === currentUser.id) || startups[0];
    const reqs = collaborations.filter((c) => c.startupId === startup.id);

    return `
      <div class="view-enter section">
        <div class="container">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:28px;">
            <div>
              <span class="section-eyebrow">Indian Startup Dashboard</span>
              <h1 class="section-title" style="margin-bottom:0;">${startup.name}</h1>
            </div>
            <span class="badge ${startup.verificationStatus === 'Verified' ? 'badge-verified' : 'badge-pending'}">
              Verification: ${startup.verificationStatus}
            </span>
          </div>

          <div class="grid-4" style="margin-bottom:28px;">
            <div class="card">
              <div style="font-size:0.82rem; color:var(--text-muted);">Profile Completion</div>
              <div style="font-size:1.8rem; font-weight:800; color:var(--navy-900);">92%</div>
            </div>
            <div class="card">
              <div style="font-size:0.82rem; color:var(--text-muted);">Funding Requirement</div>
              <div style="font-size:1.8rem; font-weight:800; color:var(--navy-900);">$${startup.requiredInvestment.toLocaleString()}</div>
            </div>
            <div class="card">
              <div style="font-size:0.82rem; color:var(--text-muted);">Interested Investors</div>
              <div style="font-size:1.8rem; font-weight:800; color:var(--navy-900);">${reqs.length + 2}</div>
            </div>
            <div class="card">
              <div style="font-size:0.82rem; color:var(--text-muted);">Projected New Jobs</div>
              <div style="font-size:1.8rem; font-weight:800; color:var(--success);">+${startup.potentialNewJobs}</div>
            </div>
          </div>

          <div class="grid-2">
            <div class="card">
              <h3 style="margin-bottom:14px;">Collaboration Requests</h3>
              ${reqs.length ? reqs.map((r) => `
                <div style="padding:12px 0; border-bottom:1px solid var(--border-light); display:flex; justify-content:space-between; align-items:center;">
                  <div>
                    <strong>${r.investorName}</strong>
                    <div style="font-size:0.82rem; color:var(--text-muted);">${r.type} â€¢ ${r.proposedAmount}</div>
                  </div>
                  <span class="badge badge-navy">${r.status}</span>
                </div>
              `).join('') : '<p style="color:var(--text-muted);">No collaboration requests yet.</p>'}
              <a href="#/collaboration" class="btn btn-outline btn-sm" style="margin-top:14px;">Open Collaboration Centre</a>
            </div>
            <div class="card">
              <h3 style="margin-bottom:14px;">Startup Summary</h3>
              <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:10px;"><strong>Founder:</strong> ${startup.founderName}</p>
              <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:10px;"><strong>Location:</strong> ${startup.location}</p>
              <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:10px;"><strong>Stage:</strong> ${startup.stage}</p>
              <p style="font-size:0.9rem; color:var(--text-secondary);"><strong>Pitch Deck:</strong> ${startup.pitchDeckName || 'Uploaded (Sim)'}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Foreign Investor Dashboard
  const investor = investors.find((i) => i.id === currentUser.id) || investors[0];
  const matched = startups
    .map((s) => ({ ...s, score: computeDemoMatchScore(investor, s) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  const myReqs = collaborations.filter((c) => c.investorId === investor.id);

  return `
    <div class="view-enter section">
      <div class="container">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:28px;">
          <div>
            <span class="section-eyebrow">Foreign Investor Dashboard</span>
            <h1 class="section-title" style="margin-bottom:0;">Welcome, ${investor.flag} ${investor.fullName}</h1>
          </div>
          <div style="display:flex; gap:10px; align-items:center;">
            <span class="badge ${investor.verificationStatus === 'Verified' ? 'badge-verified' : 'badge-pending'}">
              ${investor.verificationStatus}
            </span>
            <a href="#/portfolio" class="btn btn-outline btn-sm">Edit Portfolio &amp; Budget</a>
          </div>
        </div>

        <div class="grid-4" style="margin-bottom:28px;">
          <div class="card">
            <div style="font-size:0.82rem; color:var(--text-muted);">Profile Completion</div>
            <div style="font-size:1.8rem; font-weight:800; color:var(--navy-900);">95%</div>
          </div>
          <div class="card">
            <div style="font-size:0.82rem; color:var(--text-muted);">Investment Budget</div>
            <div style="font-size:1.4rem; font-weight:800; color:var(--navy-900); margin-top:4px;">
              ${investor.currency} ${investor.budgetMin.toLocaleString()} â€“ ${investor.budgetMax.toLocaleString()}
            </div>
          </div>
          <div class="card">
            <div style="font-size:0.82rem; color:var(--text-muted);">Saved Startups</div>
            <div style="font-size:1.8rem; font-weight:800; color:var(--navy-900);">${savedStartupIds.length}</div>
          </div>
          <div class="card">
            <div style="font-size:0.82rem; color:var(--text-muted);">Collaboration Requests</div>
            <div style="font-size:1.8rem; font-weight:800; color:var(--gold-500);">${myReqs.length}</div>
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3 style="margin-bottom:14px;">Top Matched Indian Startups (Demo)</h3>
            ${matched.map((s) => `
              <div style="padding:12px 0; border-bottom:1px solid var(--border-light); display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong>${s.name}</strong>
                  <div style="font-size:0.82rem; color:var(--text-muted);">${s.industry} â€¢ ${s.location}</div>
                </div>
                <span class="badge badge-gold">${s.score}% Match</span>
              </div>
            `).join('')}
            <a href="#/discover" class="btn btn-primary btn-sm" style="margin-top:14px;">Explore All Startups</a>
          </div>

          <div class="card">
            <h3 style="margin-bottom:14px;">Recent Activity</h3>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:10px; font-size:0.9rem; color:var(--text-secondary);">
              <li>â€¢ Investment budget configured: <strong>${investor.currency} ${investor.budgetMin.toLocaleString()} â€“ ${investor.budgetMax.toLocaleString()}</strong></li>
              <li>â€¢ Preferred stage: <strong>${investor.preferredStage}</strong> (${investor.investmentType})</li>
              <li>â€¢ Verification status: <strong>${investor.verificationStatus}</strong></li>
            </ul>
            <a href="#/collaboration" class="btn btn-outline btn-sm" style="margin-top:14px;">Open Collaboration Centre</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

window.IB.renderPortfolio = function renderPortfolio() {
  const { currentUser, investors } = getState();
  const investor = (currentUser?.role === 'investor' && investors.find((i) => i.id === currentUser.id)) || investors[0];

  return `
    <div class="view-enter section">
      <div class="container" style="max-width:940px;">
        <div class="card" style="margin-bottom:28px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:16px;">
            <div style="display:flex; align-items:center; gap:16px;">
              <div class="brand-mark" style="width:56px; height:56px; font-size:1.3rem;">${investor.photoInitials}</div>
              <div>
                <h1 style="font-size:1.6rem;">${investor.flag} ${investor.fullName}</h1>
                <div style="color:var(--text-secondary);">${investor.designation} at <strong>${investor.companyName}</strong></div>
                <div style="font-size:0.85rem; color:var(--text-muted);">${investor.country} â€¢ ${investor.experienceYears} yrs experience</div>
              </div>
            </div>
            <span class="badge ${investor.verificationStatus === 'Verified' ? 'badge-verified' : 'badge-pending'}">${investor.verificationStatus}</span>
          </div>
          <p style="margin-top:16px; color:var(--text-secondary);">${investor.bio}</p>
        </div>

        <form id="portfolio-edit-form" class="card form-grid">
          <div class="form-group full">
            <h2 style="font-size:1.25rem; margin-bottom:4px;">Edit Profile &amp; Investment Budget Preferences</h2>
            <p class="form-hint">Updates are reflected immediately in your dashboard and smart matching.</p>
          </div>

          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input type="text" class="form-control" name="fullName" value="${investor.fullName}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Company Name</label>
            <input type="text" class="form-control" name="companyName" value="${investor.companyName}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Minimum Investment Budget</label>
            <input type="number" class="form-control" name="budgetMin" value="${investor.budgetMin}" min="10000" required />
          </div>
          <div class="form-group">
            <label class="form-label">Maximum Investment Budget</label>
            <input type="number" class="form-control" name="budgetMax" value="${investor.budgetMax}" min="10000" required />
          </div>
          <div class="form-group">
            <label class="form-label">Currency</label>
            <select class="form-control" name="currency">
              ${['USD', 'EUR', 'GBP', 'INR', 'SGD'].map((c) => `<option value="${c}" ${investor.currency === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Preferred Startup Stage</label>
            <select class="form-control" name="preferredStage">
              ${['Idea', 'Early Stage', 'Growth Stage'].map((st) => `<option value="${st}" ${investor.preferredStage === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Investment Type</label>
            <select class="form-control" name="investmentType">
              ${['Equity', 'Partnership', 'Strategic Investment'].map((t) => `<option value="${t}" ${investor.investmentType === t ? 'selected' : ''}>${t}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Preferred Collaboration Duration</label>
            <input type="text" class="form-control" name="collaborationDuration" value="${investor.collaborationDuration}" />
          </div>
          <div class="form-group full">
            <label class="form-label">Preferred Business Sectors (comma-separated)</label>
            <input type="text" class="form-control" name="investmentInterests" value="${(investor.investmentInterests || []).join(', ')}" />
          </div>
          <div class="form-group full">
            <label class="form-label">Investment Objectives</label>
            <textarea class="form-control" name="objectives" rows="2">${investor.objectives}</textarea>
          </div>
          <div class="form-group full" style="display:flex; justify-content:flex-end; gap:10px;">
            <a href="#/dashboard" class="btn btn-outline">Back to Dashboard</a>
            <button type="submit" class="btn btn-primary">Save Preferences</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

window.IB.bindPortfolioEvents = function bindPortfolioEvents(navigate, toast) {
  const { currentUser, investors } = getState();
  const investor = (currentUser?.role === 'investor' && investors.find((i) => i.id === currentUser.id)) || investors[0];

  document.getElementById('portfolio-edit-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    updateInvestorProfile(investor.id, {
      fullName: fd.get('fullName'),
      companyName: fd.get('companyName'),
      budgetMin: Number(fd.get('budgetMin')),
      budgetMax: Number(fd.get('budgetMax')),
      currency: fd.get('currency'),
      preferredStage: fd.get('preferredStage'),
      investmentType: fd.get('investmentType'),
      collaborationDuration: fd.get('collaborationDuration'),
      investmentInterests: String(fd.get('investmentInterests') || '').split(',').map((s) => s.trim()).filter(Boolean),
      objectives: fd.get('objectives')
    });
    toast('Investor portfolio & budget preferences updated.');
    navigate('#/dashboard');
  });
}


})(window.IB);
