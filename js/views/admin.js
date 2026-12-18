(function(IB) {
const { getState, setVerificationStatus, resetDemoData } = IB;

window.IB.renderAdmin = function renderAdmin() {
  const { investors, startups, collaborations } = getState();

  return `
    <div class="view-enter section">
      <div class="container">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:28px;">
          <div>
            <span class="section-eyebrow">Administration</span>
            <h1 class="section-title" style="margin-bottom:0;">Platform Admin Dashboard</h1>
          </div>
          <button id="reset-demo-btn" class="btn btn-outline btn-sm">Reset Sample Data</button>
        </div>

        <div class="grid-4" style="margin-bottom:32px;">
          <div class="card">
            <div style="font-size:0.82rem; color:var(--text-muted);">Registered Investors</div>
            <div style="font-size:1.8rem; font-weight:800; color:var(--navy-900);">${investors.length}</div>
          </div>
          <div class="card">
            <div style="font-size:0.82rem; color:var(--text-muted);">Registered Startups</div>
            <div style="font-size:1.8rem; font-weight:800; color:var(--navy-900);">${startups.length}</div>
          </div>
          <div class="card">
            <div style="font-size:0.82rem; color:var(--text-muted);">Collaboration Requests</div>
            <div style="font-size:1.8rem; font-weight:800; color:var(--navy-900);">${collaborations.length}</div>
          </div>
          <div class="card">
            <div style="font-size:0.82rem; color:var(--text-muted);">Pending Verifications</div>
            <div style="font-size:1.8rem; font-weight:800; color:var(--warning);">
              ${investors.filter((i) => i.verificationStatus === 'Pending').length + startups.filter((s) => s.verificationStatus === 'Pending').length}
            </div>
          </div>
        </div>

        <!-- Foreign Investors Verification Table -->
        <h2 style="font-size:1.25rem; margin-bottom:12px;">Foreign Investor Registrations</h2>
        <div class="table-wrap" style="margin-bottom:32px;">
          <table>
            <thead>
              <tr>
                <th>Investor</th>
                <th>Company &amp; Country</th>
                <th>Simulated Docs</th>
                <th>Status</th>
                <th>Controls</th>
              </tr>
            </thead>
            <tbody>
              ${investors.map((inv) => `
                <tr>
                  <td><strong>${inv.fullName}</strong><br><span style="font-size:0.8rem; color:var(--text-muted);">${inv.email}</span></td>
                  <td>${inv.companyName}<br><span style="font-size:0.8rem; color:var(--text-muted);">${inv.flag} ${inv.country}</span></td>
                  <td style="font-size:0.82rem; color:var(--text-secondary);">${inv.passportDocName || 'ID_Sim.pdf'}<br>${inv.companyDocName || 'Corp_Sim.pdf'}</td>
                  <td><span class="badge ${inv.verificationStatus === 'Verified' ? 'badge-verified' : inv.verificationStatus === 'Rejected' ? 'badge-rejected' : 'badge-pending'}">${inv.verificationStatus}</span></td>
                  <td>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button class="btn btn-primary btn-sm" data-verify="investor:${inv.id}:Verified">Approve</button>
                      <button class="btn btn-outline btn-sm" data-verify="investor:${inv.id}:Pending">Pending</button>
                      <button class="btn btn-danger btn-sm" data-verify="investor:${inv.id}:Rejected">Reject</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <!-- Indian Startups Verification Table -->
        <h2 style="font-size:1.25rem; margin-bottom:12px;">Indian Startup Registrations</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Startup</th>
                <th>Founder &amp; Location</th>
                <th>Pitch Deck (Sim)</th>
                <th>Status</th>
                <th>Controls</th>
              </tr>
            </thead>
            <tbody>
              ${startups.map((s) => `
                <tr>
                  <td><strong>${s.name}</strong><br><span style="font-size:0.8rem; color:var(--text-muted);">${s.industry} â€¢ ${s.regNumber}</span></td>
                  <td>${s.founderName}<br><span style="font-size:0.8rem; color:var(--text-muted);">${s.location}</span></td>
                  <td style="font-size:0.82rem; color:var(--text-secondary);">${s.pitchDeckName || 'PitchDeck_Sim.pdf'}</td>
                  <td><span class="badge ${s.verificationStatus === 'Verified' ? 'badge-verified' : s.verificationStatus === 'Rejected' ? 'badge-rejected' : 'badge-pending'}">${s.verificationStatus}</span></td>
                  <td>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button class="btn btn-primary btn-sm" data-verify="startup:${s.id}:Verified">Approve</button>
                      <button class="btn btn-outline btn-sm" data-verify="startup:${s.id}:Pending">Pending</button>
                      <button class="btn btn-danger btn-sm" data-verify="startup:${s.id}:Rejected">Reject</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

window.IB.bindAdminEvents = function bindAdminEvents(refresh, toast) {
  document.querySelectorAll('[data-verify]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [type, id, status] = btn.getAttribute('data-verify').split(':');
      setVerificationStatus(type, id, status);
      toast(`Updated ${type} status to ${status}.`);
      refresh();
    });
  });

  document.getElementById('reset-demo-btn')?.addEventListener('click', () => {
    resetDemoData();
    toast('Demo data reset to defaults.');
    refresh();
  });
}


})(window.IB);
