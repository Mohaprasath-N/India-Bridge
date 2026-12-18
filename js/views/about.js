(function(IB) {
window.IB.renderAbout = function renderAbout() {
  return `
    <div class="view-enter section">
      <div class="container" style="max-width:900px;">
        <span class="section-eyebrow">About IndiaBridge</span>
        <h1 class="section-title">Our Mission</h1>
        <div class="card" style="margin:24px 0; border-left:4px solid var(--gold-500);">
          <p style="font-size:1.1rem; color:var(--navy-900); font-weight:500; line-height:1.7;">
            "Our mission is to create a strong connection between international investors and India's emerging startup ecosystem. By encouraging foreign investment, sharing global expertise and promoting business collaborations, we aim to strengthen Indian businesses, accelerate innovation and generate employment opportunities for India's future generations."
          </p>
        </div>

        <div class="card" style="margin-top:28px; background:var(--bg-subtle);">
          <span class="badge badge-navy" style="margin-bottom:10px;">Global Alignment</span>
          <h2 style="font-size:1.4rem; margin-bottom:10px;">UN Sustainable Development Goal 8: Decent Work and Economic Growth</h2>
          <p style="color:var(--text-secondary); margin-bottom:14px;">
            IndiaBridge is aligned with <strong>UN SDG 8</strong>, which promotes sustained, inclusive, and sustainable economic growth, full and productive employment, and decent work for all.
          </p>
          <ul style="padding-left:20px; color:var(--text-secondary); display:flex; flex-direction:column; gap:8px;">
            <li>Encouraging productive entrepreneurship, creativity, and innovation.</li>
            <li>Supporting formalization and growth of micro, small, and medium-sized Indian enterprises.</li>
            <li>Facilitating cross-border capital and knowledge exchange for high-value job creation.</li>
          </ul>
        </div>
      </div>
    </div>
  `;
}

window.IB.renderPrivacy = function renderPrivacy() {
  return `
    <div class="view-enter section">
      <div class="container" style="max-width:820px;">
        <h1 class="section-title">Privacy Policy (Prototype)</h1>
        <div class="card" style="margin-top:20px; display:flex; flex-direction:column; gap:14px; color:var(--text-secondary);">
          <p>IndiaBridge is a demonstration prototype. No sensitive personal identity documents, passport files, or raw passwords are transmitted to external servers or stored in plain text.</p>
          <p>Profile and preference data entered during demonstration is stored locally in your browser's <code>localStorage</code> and can be cleared at any time.</p>
        </div>
      </div>
    </div>
  `;
}

window.IB.renderTerms = function renderTerms() {
  return `
    <div class="view-enter section">
      <div class="container" style="max-width:820px;">
        <h1 class="section-title">Terms of Use (Prototype)</h1>
        <div class="card" style="margin-top:20px; display:flex; flex-direction:column; gap:14px; color:var(--text-secondary);">
          <p>IndiaBridge is presented as a prototype platform for demonstrating cross-border startup investment workflows. All verification badges, compatibility scores, and impact statistics are simulated for demonstration purposes.</p>
          <p>Users should not treat prototype figures as financial advice or verified regulatory filings.</p>
        </div>
      </div>
    </div>
  `;
}


})(window.IB);
