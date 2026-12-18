(function(IB) {
const { DEMO_STATS, getState } = IB;

window.IB.renderHome = function renderHome() {
  const { startups } = getState();
  const featured = startups.slice(0, 3);

  return `
    <div class="view-enter">
      <!-- Hero Section -->
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <div class="hero-badge">
              <span>ðŸŒ</span> Cross-Border Startup Investment &amp; Collaboration
            </div>
            <h1 class="hero-title">Your Global Capital. India's Next Big Opportunity.</h1>
            <p class="hero-desc">
              IndiaBridge connects verified international investors, global entrepreneurs, and foreign enterprises with high-potential Indian startupsâ€”accelerating innovation, strategic partnerships, and skilled employment across India.
            </p>
            <div class="hero-cta">
              <a href="#/investor-register" class="btn btn-primary">Join as Foreign Investor</a>
              <a href="#/startup-register" class="btn btn-gold">Register Your Indian Startup</a>
              <a href="#/discover" class="btn btn-outline">Explore Startups</a>
            </div>
          </div>

          <div class="hero-visual" aria-label="Illustrative Cross-Border Collaboration Summary">
            <div class="hero-visual-header">
              <div>
                <div style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.06em; color:#94a3b8;">Global Deal Flow</div>
                <div style="font-size:1.15rem; font-weight:700; color:#ffffff;">IndiaBridge Corridor</div>
              </div>
              <span class="badge badge-gold">Demonstration</span>
            </div>
            <div class="hero-metric-row">
              <span style="color:#cbd5e1;">Active Foreign Investors</span>
              <strong style="color:#ffffff; font-size:1.1rem;">${DEMO_STATS.investors}</strong>
            </div>
            <div class="hero-metric-row">
              <span style="color:#cbd5e1;">Vetted Indian Startups</span>
              <strong style="color:#ffffff; font-size:1.1rem;">${DEMO_STATS.startups}</strong>
            </div>
            <div class="hero-metric-row">
              <span style="color:#cbd5e1;">Cross-Border Partnerships</span>
              <strong style="color:#ffffff; font-size:1.1rem;">${DEMO_STATS.partnerships}</strong>
            </div>
            <div class="hero-metric-row">
              <span style="color:#cbd5e1;">Projected Employment Impact</span>
              <strong style="color:#c9a227; font-size:1.1rem;">${DEMO_STATS.jobsPotential}</strong>
            </div>
          </div>
        </div>
      </section>

      <!-- Demonstration Statistics -->
      <section class="section section-subtle" style="padding: 44px 0;">
        <div class="container">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:24px;">
            <h2 style="font-size:1.25rem;">Platform Overview</h2>
            <span class="badge badge-navy">Illustrative Demonstration Statistics</span>
          </div>
          <div class="grid-4">
            <div class="card">
              <div style="font-size:0.84rem; color:var(--text-muted);">Global Investors</div>
              <div style="font-size:2rem; font-weight:800; color:var(--navy-900); margin:4px 0;">${DEMO_STATS.investors}</div>
              <div style="font-size:0.82rem; color:var(--text-secondary);">Across 28+ countries</div>
            </div>
            <div class="card">
              <div style="font-size:0.84rem; color:var(--text-muted);">Indian Startups</div>
              <div style="font-size:2rem; font-weight:800; color:var(--navy-900); margin:4px 0;">${DEMO_STATS.startups}</div>
              <div style="font-size:0.82rem; color:var(--text-secondary);">FinTech, CleanTech &amp; DeepTech</div>
            </div>
            <div class="card">
              <div style="font-size:0.84rem; color:var(--text-muted);">Partnerships Formed</div>
              <div style="font-size:2rem; font-weight:800; color:var(--navy-900); margin:4px 0;">${DEMO_STATS.partnerships}</div>
              <div style="font-size:0.82rem; color:var(--text-secondary);">Equity &amp; strategic alliances</div>
            </div>
            <div class="card">
              <div style="font-size:0.84rem; color:var(--text-muted);">Potential Jobs Created</div>
              <div style="font-size:2rem; font-weight:800; color:var(--gold-500); margin:4px 0;">${DEMO_STATS.jobsPotential}</div>
              <div style="font-size:0.82rem; color:var(--text-secondary);">Skilled &amp; graduate roles</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Featured Indian Startups -->
      <section class="section">
        <div class="container">
          <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:16px; margin-bottom:36px;">
            <div>
              <span class="section-eyebrow">Featured Ventures</span>
              <h2 class="section-title" style="margin-bottom:4px;">High-Potential Indian Startups</h2>
              <p class="section-subtitle">Sample ventures seeking international capital and strategic partnerships.</p>
            </div>
            <a href="#/discover" class="btn btn-outline">View All Startups â†’</a>
          </div>
          <div class="grid-3">
            ${featured.map((s) => `
              <div class="card card-hover" style="display:flex; flex-direction:column; justify-content:space-between; gap:16px;">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:14px;">
                    <div style="display:flex; align-items:center; gap:12px;">
                      <div class="brand-mark">${s.logoInitials}</div>
                      <div>
                        <h3 style="font-size:1.08rem;">${s.name}</h3>
                        <div style="font-size:0.82rem; color:var(--text-muted);">${s.industry} â€¢ ${s.location}</div>
                      </div>
                    </div>
                    <span class="badge ${s.verificationStatus === 'Verified' ? 'badge-verified' : 'badge-pending'}">${s.verificationStatus}</span>
                  </div>
                  <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:14px;">${s.description}</p>
                </div>
                <div style="border-top:1px solid var(--border-light); padding-top:14px; display:flex; justify-content:space-between; align-items:center;">
                  <div>
                    <div style="font-size:0.76rem; color:var(--text-muted);">Seeking</div>
                    <div style="font-weight:700; color:var(--navy-900);">$${s.requiredInvestment.toLocaleString()}</div>
                  </div>
                  <div style="text-align:right;">
                    <div style="font-size:0.76rem; color:var(--text-muted);">Job Potential</div>
                    <div style="font-weight:700; color:var(--success);">+${s.potentialNewJobs} roles</div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- How IndiaBridge Works -->
      <section class="section section-subtle">
        <div class="container">
          <div class="section-header">
            <span class="section-eyebrow">Process</span>
            <h2 class="section-title">How IndiaBridge Works</h2>
            <p class="section-subtitle">A structured, transparent workflow designed for international due diligence and partnership building.</p>
          </div>
          <div class="grid-4">
            <div class="card">
              <div style="font-weight:800; color:var(--gold-500); font-size:1.25rem; margin-bottom:8px;">01</div>
              <h3 style="font-size:1.05rem; margin-bottom:8px;">Register &amp; Verify</h3>
              <p style="font-size:0.88rem; color:var(--text-secondary);">Investors and Indian startups complete structured onboarding with simulated identity and company verification.</p>
            </div>
            <div class="card">
              <div style="font-weight:800; color:var(--gold-500); font-size:1.25rem; margin-bottom:8px;">02</div>
              <h3 style="font-size:1.05rem; margin-bottom:8px;">Set Preferences</h3>
              <p style="font-size:0.88rem; color:var(--text-secondary);">Define investment budgets, preferred currencies, target sectors, and startup stages.</p>
            </div>
            <div class="card">
              <div style="font-weight:800; color:var(--gold-500); font-size:1.25rem; margin-bottom:8px;">03</div>
              <h3 style="font-size:1.05rem; margin-bottom:8px;">Smart Matching</h3>
              <p style="font-size:0.88rem; color:var(--text-secondary);">Discover compatible Indian startups using sector, stage, and budget alignment indicators.</p>
            </div>
            <div class="card">
              <div style="font-weight:800; color:var(--gold-500); font-size:1.25rem; margin-bottom:8px;">04</div>
              <h3 style="font-size:1.05rem; margin-bottom:8px;">Collaborate &amp; Grow</h3>
              <p style="font-size:0.88rem; color:var(--text-secondary);">Send partnership requests, schedule meetings, and drive innovation and employment in India.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Benefits & Success Stories -->
      <section class="section">
        <div class="container grid-2" style="gap:40px;">
          <div>
            <span class="section-eyebrow">Why India</span>
            <h2 class="section-title">Benefits of Investing in Indian Startups</h2>
            <div style="display:flex; flex-direction:column; gap:16px; margin-top:20px;">
              <div class="card">
                <h3 style="font-size:1rem; margin-bottom:4px;">Deep Engineering &amp; Digital Talent</h3>
                <p style="font-size:0.88rem; color:var(--text-secondary);">Access one of the world's largest pools of STEM graduates, AI engineers, and product builders.</p>
              </div>
              <div class="card">
                <h3 style="font-size:1rem; margin-bottom:4px;">Cost-Efficient Scaling</h3>
                <p style="font-size:0.88rem; color:var(--text-secondary);">Achieve longer capital runway and rapid product iteration compared to mature Western markets.</p>
              </div>
              <div class="card">
                <h3 style="font-size:1rem; margin-bottom:4px;">Expanding Domestic &amp; Export Demand</h3>
                <p style="font-size:0.88rem; color:var(--text-secondary);">Serve India's fast-growing digital economy while building globally competitive SaaS and DeepTech exports.</p>
              </div>
            </div>
          </div>

          <div>
            <span class="section-eyebrow">Sample Success Stories</span>
            <h2 class="section-title">Illustrative Partnerships</h2>
            <div style="display:flex; flex-direction:column; gap:16px; margin-top:20px;">
              <div class="card" style="border-left:4px solid var(--gold-500);">
                <div style="font-size:0.78rem; color:var(--text-muted); margin-bottom:4px;">SAMPLE CASE â€¢ CLEAN ENERGY</div>
                <h3 style="font-size:1.05rem; margin-bottom:6px;">Vance Global Ventures Ã— VayuGrid Energy</h3>
                <p style="font-size:0.88rem; color:var(--text-secondary);">A UK clean-tech fund partnered with a Bengaluru microgrid startup, supporting 65+ projected engineering and field-operations jobs.</p>
              </div>
              <div class="card" style="border-left:4px solid var(--navy-800);">
                <div style="font-size:0.78rem; color:var(--text-muted); margin-bottom:4px;">SAMPLE CASE â€¢ INDUSTRIAL AI</div>
                <h3 style="font-size:1.05rem; margin-bottom:6px;">NordicBridge Partners Ã— Nirmaan Robotics</h3>
                <p style="font-size:0.88rem; color:var(--text-secondary);">German industrial investors collaborated with a Chennai robotics venture to co-develop automated warehouse systems for export.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}


})(window.IB);
