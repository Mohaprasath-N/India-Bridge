(function(IB) {
const { getState, loginAs, registerInvestor, registerStartup } = IB;

window.IB.renderLogin = function renderLogin() {
  const { investors, startups } = getState();
  return `
    <div class="view-enter section">
      <div class="container" style="max-width:540px;">
        <div class="card">
          <span class="section-eyebrow">Platform Access</span>
          <h1 style="font-size:1.75rem; margin-bottom:8px;">Sign In to IndiaBridge</h1>
          <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:20px;">
            Simulated authentication for prototype demonstration.
          </p>

          <form id="login-form" class="form-grid" style="grid-template-columns:1fr;">
            <div class="form-group">
              <label class="form-label">Account Type</label>
              <select class="form-control" name="role" required>
                <option value="investor">Foreign Investor</option>
                <option value="startup">Indian Startup</option>
                <option value="admin">Platform Administrator</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input type="email" class="form-control" name="email" placeholder="name@company.com" required />
            </div>
            <div class="form-group">
              <label class="form-label">Password</label>
              <input type="password" class="form-control" name="password" placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢" required />
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <button type="button" id="forgot-pw-btn" style="background:none; border:none; color:var(--blue-500); font-size:0.85rem; cursor:pointer;">Forgot Password?</button>
              <button type="submit" class="btn btn-primary">Sign In</button>
            </div>
          </form>

          <div style="border-top:1px solid var(--border-light); margin-top:24px; padding-top:20px;">
            <div style="font-size:0.82rem; font-weight:600; color:var(--text-muted); margin-bottom:10px;">QUICK DEMO ACCESS (FOR JUDGES)</div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <button class="btn btn-outline btn-sm" data-demo-login="investor" data-id="${investors[0].id}">Demo Investor (${investors[0].fullName})</button>
              <button class="btn btn-outline btn-sm" data-demo-login="startup" data-id="${startups[0].id}">Demo Startup (${startups[0].name})</button>
              <button class="btn btn-outline btn-sm" data-demo-login="admin" data-id="admin-1">Demo Admin</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

window.IB.bindLoginEvents = function bindLoginEvents(navigate, toast) {
  const form = document.getElementById('login-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const role = fd.get('role');
      loginAs(role);
      toast(`Signed in as ${role} (simulated).`);
      navigate(role === 'admin' ? '#/admin' : '#/dashboard');
    });
  }

  document.getElementById('forgot-pw-btn')?.addEventListener('click', () => {
    toast('Simulated password reset link sent to your email.');
  });

  document.querySelectorAll('[data-demo-login]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const role = btn.getAttribute('data-demo-login');
      const id = btn.getAttribute('data-id');
      loginAs(role, id);
      toast(`Logged in to demo ${role} account.`);
      navigate(role === 'admin' ? '#/admin' : '#/dashboard');
    });
  });
}

window.IB.renderInvestorRegister = function renderInvestorRegister() {
  return `
    <div class="view-enter section">
      <div class="container" style="max-width:860px;">
        <span class="section-eyebrow">Foreign Investor Onboarding</span>
        <h1 class="section-title">Register as a Foreign Investor</h1>
        <div class="demo-notice">
          <strong>Simulated Verification Notice:</strong> Email, OTP, Passport/Government ID, and Company Document uploads are simulated for this prototype. Do not upload real sensitive documents; passwords are not stored.
        </div>

        <form id="investor-reg-form" class="card form-grid">
          <div class="form-group">
            <label class="form-label">Full Name *</label>
            <input type="text" class="form-control" name="fullName" required placeholder="e.g. Dr. Marcus Vance" />
          </div>
          <div class="form-group">
            <label class="form-label">Profile Photograph</label>
            <input type="file" class="form-control" name="photoFile" accept="image/*" />
          </div>
          <div class="form-group">
            <label class="form-label">Email Address *</label>
            <input type="email" class="form-control" name="email" required placeholder="investor@globalfund.com" />
          </div>
          <div class="form-group">
            <label class="form-label">Password *</label>
            <input type="password" class="form-control" name="password" required minlength="6" placeholder="Min. 6 characters" />
          </div>
          <div class="form-group">
            <label class="form-label">Country *</label>
            <select class="form-control" name="country" required>
              <option value="United Kingdom">United Kingdom</option>
              <option value="United States">United States</option>
              <option value="Germany">Germany</option>
              <option value="Singapore">Singapore</option>
              <option value="Japan">Japan</option>
              <option value="UAE">UAE</option>
              <option value="Canada">Canada</option>
              <option value="Australia">Australia</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Nationality *</label>
            <input type="text" class="form-control" name="nationality" required placeholder="e.g. British" />
          </div>
          <div class="form-group">
            <label class="form-label">Phone Number (with country code) *</label>
            <input type="tel" class="form-control" name="phone" required placeholder="+44 20 7946 0821" />
          </div>
          <div class="form-group">
            <label class="form-label">Company Name *</label>
            <input type="text" class="form-control" name="companyName" required placeholder="e.g. Vance Global Ventures" />
          </div>
          <div class="form-group">
            <label class="form-label">Company Website</label>
            <input type="url" class="form-control" name="companyWebsite" placeholder="https://company.com" />
          </div>
          <div class="form-group">
            <label class="form-label">Business Industry *</label>
            <input type="text" class="form-control" name="industry" required placeholder="e.g. CleanTech &amp; Venture Capital" />
          </div>
          <div class="form-group">
            <label class="form-label">Professional Designation *</label>
            <input type="text" class="form-control" name="designation" required placeholder="e.g. Managing Partner" />
          </div>
          <div class="form-group">
            <label class="form-label">Years of Business Experience *</label>
            <input type="number" class="form-control" name="experienceYears" min="0" max="60" required placeholder="e.g. 12" />
          </div>
          <div class="form-group">
            <label class="form-label">Investment Interests (comma-separated) *</label>
            <input type="text" class="form-control" name="investmentInterests" required placeholder="CleanTech, FinTech, DeepTech" />
          </div>
          <div class="form-group">
            <label class="form-label">LinkedIn Profile</label>
            <input type="url" class="form-control" name="linkedin" placeholder="https://linkedin.com/in/..." />
          </div>
          <div class="form-group full">
            <label class="form-label">Short Professional Biography *</label>
            <textarea class="form-control" name="bio" rows="3" required placeholder="Briefly describe your investment focus and international experience..."></textarea>
          </div>

          <!-- Simulated Verification Section -->
          <div class="form-group full" style="border-top:1px solid var(--border-light); padding-top:18px; margin-top:6px;">
            <h3 style="font-size:1.05rem; margin-bottom:10px;">Simulated Identity &amp; Compliance Verification</h3>
            <div class="grid-2" style="gap:14px;">
              <div style="display:flex; align-items:center; justify-content:space-between; padding:12px; border:1px solid var(--border-light); border-radius:var(--radius-sm);">
                <span style="font-size:0.88rem;">Email Verification</span>
                <button type="button" id="sim-email-btn" class="btn btn-outline btn-sm">Verify Email</button>
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between; padding:12px; border:1px solid var(--border-light); border-radius:var(--radius-sm);">
                <span style="font-size:0.88rem;">OTP Verification</span>
                <button type="button" id="sim-otp-btn" class="btn btn-outline btn-sm">Send &amp; Verify OTP</button>
              </div>
              <div class="form-group">
                <label class="form-label">Passport / Gov ID (Simulated Upload)</label>
                <input type="file" class="form-control" name="passportDoc" />
              </div>
              <div class="form-group">
                <label class="form-label">Company Registration Doc (Simulated)</label>
                <input type="file" class="form-control" name="companyDoc" />
              </div>
            </div>
          </div>

          <div class="form-group full" style="display:flex; justify-content:flex-end; gap:12px; margin-top:8px;">
            <a href="#/" class="btn btn-outline">Cancel</a>
            <button type="submit" class="btn btn-primary">Complete Investor Registration</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

window.IB.bindInvestorRegisterEvents = function bindInvestorRegisterEvents(navigate, toast) {
  let emailVerified = false;
  let otpVerified = false;

  const emailBtn = document.getElementById('sim-email-btn');
  emailBtn?.addEventListener('click', () => {
    emailVerified = true;
    emailBtn.textContent = 'âœ“ Email Verified (Sim)';
    emailBtn.classList.add('badge-verified');
    toast('Email verification simulated.');
  });

  const otpBtn = document.getElementById('sim-otp-btn');
  otpBtn?.addEventListener('click', () => {
    otpVerified = true;
    otpBtn.textContent = 'âœ“ OTP Verified (Sim)';
    otpBtn.classList.add('badge-verified');
    toast('OTP 482910 verified (simulated).');
  });

  const form = document.getElementById('investor-reg-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const interests = String(fd.get('investmentInterests') || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    registerInvestor({
      fullName: fd.get('fullName'),
      email: fd.get('email'),
      country: fd.get('country'),
      nationality: fd.get('nationality'),
      phone: fd.get('phone'),
      companyName: fd.get('companyName'),
      companyWebsite: fd.get('companyWebsite'),
      industry: fd.get('industry'),
      designation: fd.get('designation'),
      experienceYears: Number(fd.get('experienceYears')),
      investmentInterests: interests,
      expertise: interests,
      preferredStates: ['Karnataka', 'Maharashtra'],
      previousCollaborations: 'New international partner on IndiaBridge.',
      bio: fd.get('bio'),
      emailVerified,
      otpVerified,
      passportDocName: fd.get('passportDoc')?.name || 'Simulated_ID_Upload.pdf',
      companyDocName: fd.get('companyDoc')?.name || 'Simulated_Company_Doc.pdf'
    });
    toast('Investor account created! Status: Pending Verification.');
    navigate('#/dashboard');
  });
}

window.IB.renderStartupRegister = function renderStartupRegister() {
  return `
    <div class="view-enter section">
      <div class="container" style="max-width:860px;">
        <span class="section-eyebrow">Indian Startup Portal</span>
        <h1 class="section-title">Register Your Indian Startup</h1>
        <div class="demo-notice">
          <strong>Prototype Notice:</strong> Document uploads and business verification are simulated for demonstration.
        </div>

        <form id="startup-reg-form" class="card form-grid">
          <div class="form-group">
            <label class="form-label">Startup Name *</label>
            <input type="text" class="form-control" name="name" required placeholder="e.g. VayuGrid Energy" />
          </div>
          <div class="form-group">
            <label class="form-label">Founder Name *</label>
            <input type="text" class="form-control" name="founderName" required placeholder="e.g. Aarav Mehta" />
          </div>
          <div class="form-group">
            <label class="form-label">Company Email *</label>
            <input type="email" class="form-control" name="email" required placeholder="founders@startup.in" />
          </div>
          <div class="form-group">
            <label class="form-label">Business Registration Number (CIN/LLPIN) *</label>
            <input type="text" class="form-control" name="regNumber" required placeholder="e.g. U40106KA2023PTC174920" />
          </div>
          <div class="form-group">
            <label class="form-label">Startup Logo</label>
            <input type="file" class="form-control" name="logoFile" accept="image/*" />
          </div>
          <div class="form-group">
            <label class="form-label">Industry &amp; Business Category *</label>
            <select class="form-control" name="industry" required>
              <option value="CleanTech">CleanTech</option>
              <option value="FinTech">FinTech</option>
              <option value="AgriTech">AgriTech</option>
              <option value="HealthTech">HealthTech</option>
              <option value="DeepTech">DeepTech</option>
              <option value="EdTech">EdTech</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Location in India *</label>
            <input type="text" class="form-control" name="location" required placeholder="e.g. Bengaluru, Karnataka" />
          </div>
          <div class="form-group">
            <label class="form-label">Year of Establishment *</label>
            <input type="number" class="form-control" name="establishedYear" min="2000" max="2026" required value="2024" />
          </div>
          <div class="form-group">
            <label class="form-label">Current Business Stage *</label>
            <select class="form-control" name="stage" required>
              <option value="Idea">Idea</option>
              <option value="Early Stage">Early Stage</option>
              <option value="Growth Stage">Growth Stage</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Preferred Investment Type *</label>
            <select class="form-control" name="investmentType" required>
              <option value="Equity">Equity</option>
              <option value="Partnership">Partnership</option>
              <option value="Strategic Investment">Strategic Investment</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Expected Investment Budget (USD) *</label>
            <input type="number" class="form-control" name="requiredInvestment" min="10000" step="10000" required placeholder="500000" />
          </div>
          <div class="form-group">
            <label class="form-label">Existing Employees *</label>
            <input type="number" class="form-control" name="existingEmployees" min="1" required placeholder="12" />
          </div>
          <div class="form-group">
            <label class="form-label">Potential New Jobs *</label>
            <input type="number" class="form-control" name="potentialNewJobs" min="1" required placeholder="40" />
          </div>
          <div class="form-group">
            <label class="form-label">Business Website</label>
            <input type="url" class="form-control" name="website" placeholder="https://startup.in" />
          </div>
          <div class="form-group">
            <label class="form-label">Pitch Deck Upload (Simulated PDF)</label>
            <input type="file" class="form-control" name="pitchDeck" accept=".pdf,.ppt,.pptx" />
          </div>
          <div class="form-group">
            <label class="form-label">Contact Information *</label>
            <input type="text" class="form-control" name="contactInfo" required placeholder="+91 98765 43210" />
          </div>
          <div class="form-group full">
            <label class="form-label">Startup Description *</label>
            <textarea class="form-control" name="description" rows="3" required placeholder="Describe your product, traction, and how foreign investment will scale your impact..."></textarea>
          </div>

          <div class="form-group full" style="display:flex; justify-content:flex-end; gap:12px;">
            <a href="#/" class="btn btn-outline">Cancel</a>
            <button type="submit" class="btn btn-gold">Submit Startup for Verification</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

window.IB.bindStartupRegisterEvents = function bindStartupRegisterEvents(navigate, toast) {
  const form = document.getElementById('startup-reg-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    registerStartup({
      name: fd.get('name'),
      founderName: fd.get('founderName'),
      email: fd.get('email'),
      regNumber: fd.get('regNumber'),
      industry: fd.get('industry'),
      location: fd.get('location'),
      establishedYear: Number(fd.get('establishedYear')),
      stage: fd.get('stage'),
      investmentType: fd.get('investmentType'),
      requiredInvestment: Number(fd.get('requiredInvestment')),
      existingEmployees: Number(fd.get('existingEmployees')),
      potentialNewJobs: Number(fd.get('potentialNewJobs')),
      website: fd.get('website'),
      pitchDeckName: fd.get('pitchDeck')?.name || 'Startup_Pitch_Deck_Sim.pdf',
      contactInfo: fd.get('contactInfo'),
      description: fd.get('description')
    });
    toast('Startup registered! Status: Pending Verification.');
    navigate('#/dashboard');
  });
}


})(window.IB);
