import { useEffect, useMemo, useState } from 'react'
import { getSkills, getUserSkills, addUserSkill, deleteUserSkill, getMatchSuggestions, addMatch, getMyMatches, addSkill } from '../api'

export default function Dashboard(){
  const currentUser = useMemo(()=>{ try{ return JSON.parse(localStorage.getItem('currentUser')) }catch{ return null } },[])
  const [skills, setSkills] = useState([])
  const [mySkills, setMySkills] = useState({offer:[], want:[]})
  const [selectedOffer, setSelectedOffer] = useState('')
  const [selectedWant, setSelectedWant] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [matches, setMatches] = useState([])
  const [newSkill, setNewSkill] = useState('')

  useEffect(()=>{
    getSkills().then(setSkills)
    if(currentUser?.user_id){
      getMyMatches(currentUser.user_id).then(setMatches)
    }
    if(currentUser?.user_id){
      refreshUserSkills();
      loadSuggestions();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[])

  async function refreshUserSkills(){
    const list = await getUserSkills(currentUser.user_id)
    setMySkills({
      offer: list.filter(s=>s.skill_type==='offer'),
      want: list.filter(s=>s.skill_type==='want')
    })
  }

  async function loadSuggestions(){
    const list = await getMatchSuggestions(currentUser.user_id)
    setSuggestions(list)
  }

  async function addOffer(){
    if(!selectedOffer) return
    await addUserSkill({ user_id: currentUser.user_id, skill_id: Number(selectedOffer), skill_type: 'offer' })
    setSelectedOffer('')
    refreshUserSkills(); loadSuggestions()
  }
  async function addWant(){
    if(!selectedWant) return
    await addUserSkill({ user_id: currentUser.user_id, skill_id: Number(selectedWant), skill_type: 'want' })
    setSelectedWant('')
    refreshUserSkills(); loadSuggestions()
  }
  async function removeSkill(id){ await deleteUserSkill(id); refreshUserSkills(); loadSuggestions() }

  async function createSkillAndAdd(type){
    if(!newSkill.trim()) return;
    const created = await addSkill({ skill_name: newSkill.trim() })
    setNewSkill('')
    // refresh skills catalog and attach to user
    const all = await getSkills(); setSkills(all)
    await addUserSkill({ user_id: currentUser.user_id, skill_id: created.id, skill_type: type })
    refreshUserSkills(); loadSuggestions()
  }

  async function sendRequest(user2_id){
    await addMatch({ user1_id: currentUser.user_id, user2_id, status:'pending' })
    alert('Match request sent!')
    const m = await getMatches(); setMatches(m)
  }

  if(!currentUser) return <div className="card"><h2>Please login first</h2></div>

  return (
    <div className="grid" style={{gap:20}}>
      <div className="card">
        <h2>Welcome, {currentUser.name}</h2>
        <p className="small">Manage your skills and discover matches.</p>
      </div>

      <div className="grid two">
        <div className="card">
          <h3>Skills I Offer</h3>
          <div className="grid two" style={{marginBottom:8}}>
            <input className="input" placeholder="Add new skill to catalogue" value={newSkill} onChange={e=>setNewSkill(e.target.value)} />
            <button className="btn" onClick={()=>createSkillAndAdd('offer')}>Create + Add</button>
          </div>
          <div className="grid two">
            <select value={selectedOffer} onChange={e=>setSelectedOffer(e.target.value)}>
              <option value="">Select skill</option>
              {skills.map(s=> <option key={s.skill_id} value={s.skill_id}>{s.skill_name}</option>)}
            </select>
            <button className="btn" onClick={addOffer}>Add</button>
          </div>
          <ul>
            {mySkills.offer.map(s=> (
              <li key={s.user_skill_id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'6px 0', borderBottom:'1px solid #eee'}}>
                <span>{s.skill_name}</span>
                <button className="btn" onClick={()=>removeSkill(s.user_skill_id)}>Remove</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h3>Skills I Want</h3>
          <div className="grid two" style={{marginBottom:8}}>
            <input className="input" placeholder="Add new skill to catalogue" value={newSkill} onChange={e=>setNewSkill(e.target.value)} />
            <button className="btn" onClick={()=>createSkillAndAdd('want')}>Create + Add</button>
          </div>
          <div className="grid two">
            <select value={selectedWant} onChange={e=>setSelectedWant(e.target.value)}>
              <option value="">Select skill</option>
              {skills.map(s=> <option key={s.skill_id} value={s.skill_id}>{s.skill_name}</option>)}
            </select>
            <button className="btn" onClick={addWant}>Add</button>
          </div>
          <ul>
            {mySkills.want.map(s=> (
              <li key={s.user_skill_id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'6px 0', borderBottom:'1px solid #eee'}}>
                <span>{s.skill_name}</span>
                <button className="btn" onClick={()=>removeSkill(s.user_skill_id)}>Remove</button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <h3>Suggested Matches</h3>
          <button className="btn" onClick={loadSuggestions}>Refresh</button>
        </div>
        {suggestions.length===0 && <p className="small">No suggestions yet. Add your offered and wanted skills above.</p>}
        <div className="grid two">
          {suggestions.map(u=> (
            <div key={u.user_id} className="card">
              <div style={{display:'flex',justifyContent:'space-between'}}>
                <div>
                  <strong>{u.name}</strong>
                  <div className="small">{u.city}</div>
                </div>
                <div className="small">Score: {u.score}</div>
              </div>
              <div className="small">Offers {u.offers_for_me} • Wants {u.wants_from_me}</div>
              <button className="btn" style={{marginTop:8}} onClick={()=>sendRequest(u.user_id)}>Send Match Request</button>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>Existing Matches</h3>
        <div className="grid two">
          {matches.map(m=> (
            <div key={m.match_id} className="card">
              Match #{m.match_id}: {m.user1_id} ↔ {m.user2_id} ({m.status})
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
