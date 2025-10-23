// Use proxy in CRA (frontend/package.json -> proxy) so we can call relative paths during development
// Optionally allow overriding with REACT_APP_API_BASE for production builds
const API_BASE = process.env.REACT_APP_API_BASE || "";

export const getUsers = async () => {
  const res = await fetch(`${API_BASE}/users`);
  return res.json();
};

export const addUser = async (userData) => {
  const res = await fetch(`${API_BASE}/users/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return res.json();
};

export const getSkills = async () => {
  const res = await fetch(`${API_BASE}/skills`);
  return res.json();
};

export const addSkill = async (skillData) => {
  const res = await fetch(`${API_BASE}/skills/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(skillData),
  });
  return res.json();
};

// UserSkills API
export const getUserSkills = async (userId) => {
  const res = await fetch(`${API_BASE}/user-skills/${userId}`);
  return res.json();
};

export const addUserSkill = async (data) => {
  const res = await fetch(`${API_BASE}/user-skills/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteUserSkill = async (userSkillId) => {
  const res = await fetch(`${API_BASE}/user-skills/${userSkillId}`, {
    method: "DELETE",
  });
  return res.json();
};

export const getMatches = async () => {
  const res = await fetch(`${API_BASE}/matches`);
  return res.json();
};

export const addMatch = async (matchData) => {
  const res = await fetch(`${API_BASE}/matches/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(matchData),
  });
  return res.json();
};

export const getMatchSuggestions = async (userId) => {
  const res = await fetch(`${API_BASE}/matches/suggestions/${userId}`);
  return res.json();
};

export const getFeedbacks = async () => {
  const res = await fetch(`${API_BASE}/feedback`);
  return res.json();
};

export const addFeedback = async (feedbackData) => {
  const res = await fetch(`${API_BASE}/feedback/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(feedbackData),
  });
  return res.json();
};
