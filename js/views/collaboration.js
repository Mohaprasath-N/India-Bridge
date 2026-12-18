(function(IB) {
const { getState, updateCollaborationStatus, addMessage, createCollaborationRequest } = IB;

window.IB.renderCollaboration = function renderCollaboration() {
  const { collaborations, messages, startups, investors } = getState();

  return `
    <div class="view-enter section">
      <div class="container">
        <div class="section-header">
          <span class="section-eyebrow">Business Collaboration Centre</span>
          <h1 class="section-title">Partnerships, Meetings &amp; Enquiries</h1>
          <p class="section-subtitle">Manage incoming and outgoing collaboration requests, schedule meetings, and communicate directly with partners.</p>
        </div>

        <div class="grid-2" style="margin-bottom:32px;">
          <!-- Collaboration Requests -->
          <div class="card">
            <h3 style="margin-bottom:14px;">Active Collaboration Requests</h3>
            <div style="display:flex; flex-direction:column; gap:12px;">
              ${collaborations.map((c) => `
                <div style="padding:14px; border:1px solid var(--border-light); border-radius:var(--radius-sm);">
                  <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                    <div>
                      <strong>${c.investorName}</strong> â†’ <strong>${c.startupName}</strong>
                      <div style="font-size:0.82rem; color:var(--text-muted);">${c.type} â€¢ ${c.proposedAmount}</div>
                    </div>
                    <span class="badge ${c.status === 'Accepted' ? 'badge-verified' : c.status === 'Rejected' ? 'badge-rejected' : 'badge-pending'}">${c.status}</span>
                  </div>
                  <p style="font-size:0.86rem; color:var(--text-secondary); margin:8px 0;">${c.note}</p>
                  <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:10px;">Meeting: ${c.meetingDate}</div>
                  ${c.status === 'Pending' ? `
                    <div style="display:flex; gap:8px;">
                      <button class="btn btn-primary btn-sm" data-col-action="Accepted" data-col-id="${c.id}">Accept</button>
                      <button class="btn btn-outline btn-sm" data-col-action="Rejected" data-col-id="${c.id}">Reject</button>
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Schedule Meeting / Business Enquiry Form -->
          <div class="card">
            <h3 style="margin-bottom:14px;">Schedule Meeting / Business Enquiry</h3>
            <form id="enquiry-form" class="form-grid" style="grid-template-columns:1fr;">
              <div class="form-group">
                <label class="form-label">Select Indian Startup</label>
                <select class="form-control" name="startupId">
                  ${startups.map((s) => `<option value="${s.id}">${s.name} (${s.industry})</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Collaboration Type</label>
                <select class="form-control" name="type">
                  <option value="Equity Investment">Equity Investment</option>
                  <option value="Strategic Partnership">Strategic Partnership</option>
                  <option value="Joint Venture">Joint Venture</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Proposed Meeting Date &amp; Time</label>
                <input type="text" class="form-control" name="meetingDate" placeholder="e.g. 2026-12-29 15:00 IST" required />
              </div>
              <div class="form-group">
                <label class="form-label">Business Enquiry Note</label>
                <textarea class="form-control" name="note" rows="3" required placeholder="Outline your partnership proposal..."></textarea>
              </div>
              <button type="submit" class="btn btn-primary">Send Enquiry &amp; Schedule</button>
            </form>
          </div>
        </div>

        <!-- Messaging Interface -->
        <div class="card">
          <h3 style="margin-bottom:14px;">Direct Partner Messaging (Sample)</h3>
          <div style="display:flex; flex-direction:column; gap:10px; max-height:260px; overflow-y:auto; padding:12px; background:var(--bg-subtle); border-radius:var(--radius-sm); margin-bottom:14px;">
            ${messages.map((m) => `
              <div style="background:#ffffff; padding:10px 14px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
                <div style="display:flex; justify-content:space-between; font-size:0.8rem; color:var(--text-muted); margin-bottom:4px;">
                  <strong>${m.sender} â†’ ${m.recipient}</strong>
                  <span>${m.time}</span>
                </div>
                <div style="font-size:0.9rem; color:var(--text-primary);">${m.text}</div>
              </div>
            `).join('')}
          </div>
          <form id="message-form" style="display:flex; gap:10px;">
            <input type="text" class="form-control" name="text" placeholder="Write a message to your partner..." required />
            <button type="submit" class="btn btn-primary">Send</button>
          </form>
        </div>
      </div>
    </div>
  `;
}

window.IB.bindCollaborationEvents = function bindCollaborationEvents(refresh, toast) {
  document.querySelectorAll('[data-col-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-col-id');
      const status = btn.getAttribute('data-col-action');
      updateCollaborationStatus(id, status);
      toast(`Collaboration request marked as ${status}.`);
      refresh();
    });
  });

  document.getElementById('enquiry-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const { startups, investors, currentUser } = getState();
    const startup = startups.find((s) => s.id === fd.get('startupId')) || startups[0];
    const inv = (currentUser?.role === 'investor' && investors.find((i) => i.id === currentUser.id)) || investors[0];

    createCollaborationRequest({
      investorId: inv.id,
      investorName: inv.fullName,
      startupId: startup.id,
      startupName: startup.name,
      type: fd.get('type'),
      proposedAmount: `${inv.currency} ${inv.budgetMin.toLocaleString()}`,
      meetingDate: fd.get('meetingDate'),
      note: fd.get('note')
    });
    toast('Business enquiry sent and meeting scheduled!');
    refresh();
  });

  document.getElementById('message-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const { currentUser } = getState();
    addMessage({
      sender: currentUser?.name || 'Dr. Marcus Vance',
      recipient: 'Partner',
      text: fd.get('text')
    });
    toast('Message sent.');
    refresh();
  });
}


})(window.IB);
