const API_BASE = import.meta.env.VITE_API_BASE || ''

export async function getUsers(){
  const r = await fetch(`${API_BASE}/users`); return r.json();
}
export async function addUser(data){
  const r = await fetch(`${API_BASE}/users/add`, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)}); return r.json();
}
export async function login(data){
  const r = await fetch(`${API_BASE}/users/login`, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)});
  if(!r.ok){ throw new Error((await r.json()).error || 'Login failed') }
  return r.json();
}

export async function getSkills(){
  const r = await fetch(`${API_BASE}/skills`); return r.json();
}
export async function addSkill(data){
  const r = await fetch(`${API_BASE}/skills/add`, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)}); return r.json();
}

export async function getUserSkills(userId){
  const r = await fetch(`${API_BASE}/user-skills/${userId}`); return r.json();
}
export async function addUserSkill(data){
  const r = await fetch(`${API_BASE}/user-skills/add`, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)}); return r.json();
}
export async function deleteUserSkill(id){
  const r = await fetch(`${API_BASE}/user-skills/${id}`, {method:'DELETE'}); return r.json();
}

export async function getMatches(){
  const r = await fetch(`${API_BASE}/matches`); return r.json();
}
export async function getMyMatches(userId){
  const r = await fetch(`${API_BASE}/matches/user/${userId}`); return r.json();
}
export async function addMatch(data){
  const r = await fetch(`${API_BASE}/matches/add`, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)});
  if(!r.ok){ throw new Error(await r.text()) }
  return r.json();
}
export async function getMatchSuggestions(userId){
  const r = await fetch(`${API_BASE}/matches/suggestions/${userId}`); return r.json();
}
