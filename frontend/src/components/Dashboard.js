import React, { useEffect, useState } from "react";
import { getUsers, getSkills, getMatches, getUserSkills, addUserSkill, deleteUserSkill, getMatchSuggestions, addMatch } from "../api";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [skills, setSkills] = useState([]);
  const [matches, setMatches] = useState([]);
  const [mySkills, setMySkills] = useState({ offer: [], want: [] });
  const [selectedOffer, setSelectedOffer] = useState("");
  const [selectedWant, setSelectedWant] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  // Demo currentUser from localStorage if available
  const currentUser = (() => {
    try { return JSON.parse(localStorage.getItem('currentUser')); } catch { return null; }
  })();

  useEffect(() => {
    getUsers().then(setUsers);
    getSkills().then(setSkills);
    getMatches().then(setMatches);
    if (currentUser?.user_id) {
      refreshUserSkills();
      loadSuggestions();
    }
  }, []);

  const refreshUserSkills = async () => {
    if (!currentUser?.user_id) return;
    const list = await getUserSkills(currentUser.user_id);
    setMySkills({
      offer: list.filter(s => s.skill_type === 'offer'),
      want: list.filter(s => s.skill_type === 'want')
    });
  };

  const handleAddOffer = async () => {
    if (!selectedOffer || !currentUser?.user_id) return;
    await addUserSkill({ user_id: currentUser.user_id, skill_id: Number(selectedOffer), skill_type: 'offer' });
    setSelectedOffer("");
    refreshUserSkills();
    loadSuggestions();
  };

  const handleAddWant = async () => {
    if (!selectedWant || !currentUser?.user_id) return;
    await addUserSkill({ user_id: currentUser.user_id, skill_id: Number(selectedWant), skill_type: 'want' });
    setSelectedWant("");
    refreshUserSkills();
    loadSuggestions();
  };

  const handleRemoveSkill = async (user_skill_id) => {
    await deleteUserSkill(user_skill_id);
    refreshUserSkills();
    loadSuggestions();
  };

  // Compute suggestions client-side without changing backend logic
  const loadSuggestions = async () => {
    if (!currentUser?.user_id) return;
    try {
      const suggestions = await getMatchSuggestions(currentUser.user_id);
      setSuggestions(suggestions);
    } catch (err) {
      console.error('Error loading suggestions:', err);
      setSuggestions([]);
    }
  };

  const handleSendMatchRequest = async (otherUserId) => {
    console.log('=== SEND MATCH REQUEST CLICKED ===');
    console.log('Current user:', currentUser);
    console.log('Other user ID:', otherUserId);
    
    if (!currentUser?.user_id) {
      console.error('❌ No current user found in localStorage!');
      alert('You must be logged in to send match requests');
      return;
    }
    
    const matchData = {
      user1_id: currentUser.user_id,
      user2_id: otherUserId,
      status: 'pending'
    };
    
    console.log('Sending match data:', matchData);
    
    try {
      const result = await addMatch(matchData);
      console.log('✅ Match created successfully:', result);
      alert('Match request sent!');
      
      console.log('Refreshing suggestions...');
      loadSuggestions();
      
      console.log('Refreshing matches list...');
      const updatedMatches = await getMatches();
      console.log('Updated matches:', updatedMatches);
      setMatches(updatedMatches);
    } catch (err) {
      console.error('❌ Error sending match request:', err);
      alert('Failed to send match request: ' + err.message);
    }
  };

  return (
    <div className="container mx-auto mt-10 space-y-6">
      <h2 className="text-2xl font-bold text-indigo-600">Dashboard</h2>

      <div>
        <h3 className="font-semibold mb-2">Users</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {users.map(u => (
            <div key={u.user_id} className="p-4 bg-white shadow-md rounded hover:shadow-lg transition">
              <p><span className="font-bold">Name:</span> {u.name}</p>
              <p><span className="font-bold">Email:</span> {u.email}</p>
              <p><span className="font-bold">City:</span> {u.city}</p>
              <p><span className="font-bold">Avg Rating:</span> {u.avg_rating || 0}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-2">Skills</h3>
        <div className="grid md:grid-cols-4 gap-4">
          {skills.map(s => (
            <div key={s.skill_id} className="p-2 bg-indigo-100 text-indigo-700 rounded text-center">{s.skill_name}</div>
          ))}
        </div>
      </div>

      {/* My Skills Management */}
      {currentUser && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Skills I Offer</h3>
            <div className="flex gap-2 mb-3">
              <select className="border p-2 rounded flex-1" value={selectedOffer} onChange={e=>setSelectedOffer(e.target.value)}>
                <option value="">Select a skill</option>
                {skills.map(s=> <option key={s.skill_id} value={s.skill_id}>{s.skill_name}</option>)}
              </select>
              <button className="bg-indigo-600 text-white px-4 rounded" onClick={handleAddOffer}>Add</button>
            </div>
            <ul className="space-y-2">
              {mySkills.offer.map(s => (
                <li key={s.user_skill_id} className="flex justify-between items-center bg-indigo-50 p-2 rounded">
                  <span>{s.skill_name}</span>
                  <button className="text-red-600" onClick={()=>handleRemoveSkill(s.user_skill_id)}>Remove</button>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Skills I Want</h3>
            <div className="flex gap-2 mb-3">
              <select className="border p-2 rounded flex-1" value={selectedWant} onChange={e=>setSelectedWant(e.target.value)}>
                <option value="">Select a skill</option>
                {skills.map(s=> <option key={s.skill_id} value={s.skill_id}>{s.skill_name}</option>)}
              </select>
              <button className="bg-indigo-600 text-white px-4 rounded" onClick={handleAddWant}>Add</button>
            </div>
            <ul className="space-y-2">
              {mySkills.want.map(s => (
                <li key={s.user_skill_id} className="flex justify-between items-center bg-indigo-50 p-2 rounded">
                  <span>{s.skill_name}</span>
                  <button className="text-red-600" onClick={()=>handleRemoveSkill(s.user_skill_id)}>Remove</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Suggested Matches */}
      {currentUser && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold">Suggested Matches</h3>
            <button className="text-indigo-600" onClick={loadSuggestions}>Refresh</button>
          </div>
          {suggestions.length === 0 && (
            <p className="text-gray-600">No suggestions yet. Add your offered and wanted skills above.</p>
          )}
          <div className="grid md:grid-cols-2 gap-4">
            {suggestions.map(s => (
              <div key={s.user_id} className="p-4 bg-white rounded shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{s.name}</p>
                    <p className="text-sm text-gray-600">{s.city}</p>
                  </div>
                  <span className="text-yellow-600">⭐ {Number(s.avg_rating||0).toFixed(2)}</span>
                </div>
                <p className="mt-2 text-sm text-gray-700">
                  <span className="font-medium">Match Score:</span> {s.score}
                  <br />
                  <span className="text-xs text-gray-600">
                    Offers {s.offers_for_me} skill(s) you want • Wants {s.wants_from_me} skill(s) you offer
                  </span>
                </p>
                <button 
                  className="mt-3 w-full bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
                  onClick={() => handleSendMatchRequest(s.user_id)}
                >
                  Send Match Request
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="font-semibold mb-2">Existing Matches</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {matches.map(m => (
            <div key={m.match_id} className="p-4 bg-white shadow-md rounded hover:shadow-lg transition">
              <p><span className="font-bold">Match ID:</span> {m.match_id}</p>
              <p><span className="font-bold">User1:</span> {m.user1_id}</p>
              <p><span className="font-bold">User2:</span> {m.user2_id}</p>
              <p><span className="font-bold">Status:</span> {m.status}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
