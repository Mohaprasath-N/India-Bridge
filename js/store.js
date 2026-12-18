(function(IB) {
const { SAMPLE_INVESTORS, SAMPLE_STARTUPS, SAMPLE_COLLABORATIONS, SAMPLE_MESSAGES } = IB;

const STORAGE_KEY = 'indiabridge_prototype_v1';

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.warn('Could not read localStorage, using fresh state.', err);
  }
  return {
    investors: SAMPLE_INVESTORS,
    startups: SAMPLE_STARTUPS,
    collaborations: SAMPLE_COLLABORATIONS,
    messages: SAMPLE_MESSAGES,
    savedStartupIds: ['stp-1', 'stp-3'],
    currentUser: null // { role: 'investor' | 'startup' | 'admin', id: string, name: string }
  };
}

let state = loadInitialState();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Could not persist state.', err);
  }
}

window.IB.getState = function getState() {
  return state;
}

window.IB.resetDemoData = function resetDemoData() {
  localStorage.removeItem(STORAGE_KEY);
  state = loadInitialState();
  persist();
}

window.IB.loginAs = function loginAs(role, id) {
  if (role === 'admin') {
    state.currentUser = { role: 'admin', id: 'admin-1', name: 'Platform Administrator' };
    persist();
    return state.currentUser;
  }
  if (role === 'investor') {
    const inv = state.investors.find((i) => i.id === id) || state.investors[0];
    state.currentUser = { role: 'investor', id: inv.id, name: inv.fullName };
    persist();
    return state.currentUser;
  }
  if (role === 'startup') {
    const stp = state.startups.find((s) => s.id === id) || state.startups[0];
    state.currentUser = { role: 'startup', id: stp.id, name: stp.name };
    persist();
    return state.currentUser;
  }
  return null;
}

window.IB.logout = function logout() {
  state.currentUser = null;
  persist();
}

window.IB.registerInvestor = function registerInvestor(payload) {
  const newInvestor = {
    ...payload,
    id: 'inv-' + Date.now(),
    flag: getCountryFlag(payload.country),
    verificationStatus: 'Pending',
    photoInitials: getInitials(payload.fullName),
    budgetMin: Number(payload.budgetMin) || 100000,
    budgetMax: Number(payload.budgetMax) || 1000000,
    currency: payload.currency || 'USD',
    preferredStage: payload.preferredStage || 'Early Stage',
    investmentType: payload.investmentType || 'Equity',
    collaborationDuration: payload.collaborationDuration || '3-5 Years',
    objectives: payload.objectives || 'Long-term strategic growth and job creation.'
  };
  state.investors.unshift(newInvestor);
  state.currentUser = { role: 'investor', id: newInvestor.id, name: newInvestor.fullName };
  persist();
  return newInvestor;
}

window.IB.registerStartup = function registerStartup(payload) {
  const newStartup = {
    ...payload,
    id: 'stp-' + Date.now(),
    logoInitials: getInitials(payload.name),
    requiredInvestment: Number(payload.requiredInvestment) || 500000,
    existingEmployees: Number(payload.existingEmployees) || 5,
    potentialNewJobs: Number(payload.potentialNewJobs) || 25,
    currency: 'USD',
    verificationStatus: 'Pending'
  };
  state.startups.unshift(newStartup);
  state.currentUser = { role: 'startup', id: newStartup.id, name: newStartup.name };
  persist();
  return newStartup;
}

window.IB.updateInvestorProfile = function updateInvestorProfile(id, updates) {
  const idx = state.investors.findIndex((i) => i.id === id);
  if (idx !== -1) {
    state.investors[idx] = { ...state.investors[idx], ...updates };
    if (state.currentUser && state.currentUser.id === id) {
      state.currentUser.name = state.investors[idx].fullName;
    }
    persist();
    return state.investors[idx];
  }
  return null;
}

window.IB.toggleSaveStartup = function toggleSaveStartup(startupId) {
  if (state.savedStartupIds.includes(startupId)) {
    state.savedStartupIds = state.savedStartupIds.filter((id) => id !== startupId);
  } else {
    state.savedStartupIds.push(startupId);
  }
  persist();
  return state.savedStartupIds.includes(startupId);
}

window.IB.createCollaborationRequest = function createCollaborationRequest({ investorId, investorName, startupId, startupName, type, proposedAmount, meetingDate, note }) {
  const req = {
    id: 'col-' + Date.now(),
    investorId,
    investorName,
    startupId,
    startupName,
    type,
    proposedAmount,
    status: 'Pending',
    meetingDate: meetingDate || 'To be scheduled',
    note,
    createdAt: new Date().toISOString().slice(0, 10)
  };
  state.collaborations.unshift(req);
  persist();
  return req;
}

window.IB.updateCollaborationStatus = function updateCollaborationStatus(colId, status) {
  const item = state.collaborations.find((c) => c.id === colId);
  if (item) {
    item.status = status;
    persist();
  }
}

window.IB.addMessage = function addMessage({ sender, recipient, text }) {
  state.messages.push({
    id: 'msg-' + Date.now(),
    sender,
    recipient,
    text,
    time: 'Just now'
  });
  persist();
}

window.IB.setVerificationStatus = function setVerificationStatus(entityType, id, status) {
  const list = entityType === 'investor' ? state.investors : state.startups;
  const item = list.find((x) => x.id === id);
  if (item) {
    item.verificationStatus = status;
    persist();
  }
}

window.IB.computeDemoMatchScore = function computeDemoMatchScore(investor, startup) {
  if (!investor) return 78;
  let score = 52;
  const interests = (investor.investmentInterests || []).map((s) => s.toLowerCase());
  if (interests.some((i) => startup.industry.toLowerCase().includes(i) || i.includes(startup.industry.toLowerCase()))) {
    score += 24;
  }
  if (startup.requiredInvestment >= investor.budgetMin && startup.requiredInvestment <= investor.budgetMax) {
    score += 14;
  }
  if (investor.preferredStage === startup.stage) {
    score += 6;
  }
  if (investor.investmentType === startup.investmentType) {
    score += 4;
  }
  return Math.min(98, score);
}

function getInitials(name) {
  return (name || 'IB')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');
}

function getCountryFlag(country) {
  const map = {
    'United Kingdom': 'ðŸ‡¬ðŸ‡§',
    'United States': 'ðŸ‡ºðŸ‡¸',
    Germany: 'ðŸ‡©ðŸ‡ª',
    Singapore: 'ðŸ‡¸ðŸ‡¬',
    Japan: 'ðŸ‡¯ðŸ‡µ',
    UAE: 'ðŸ‡¦ðŸ‡ª',
    Canada: 'ðŸ‡¨ðŸ‡¦',
    Australia: 'ðŸ‡¦ðŸ‡º'
  };
  return map[country] || 'ðŸŒ';
}


})(window.IB);
