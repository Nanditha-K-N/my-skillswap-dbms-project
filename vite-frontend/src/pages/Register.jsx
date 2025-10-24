import { useState } from 'react'
import { addUser } from '../api'

export default function Register(){
  const [form, setForm] = useState({name:'', email:'', password:'', bio:'', city:''})
  const onChange = e => setForm(f=>({...f, [e.target.name]: e.target.value}))
  const submit = async ()=>{
    if(!form.name || !form.email){ alert('Name and Email required'); return }
    const res = await addUser({
      name: form.name,
      email: form.email,
      password_hash: form.password || 'demo',
      bio: form.bio,
      city: form.city
    })
    alert('Registered! Your ID: '+res.id)
    window.location.href='/login'
  }
  return (
    <div className="card">
      <h2>Register</h2>
      <div className="grid two">
        <div>
          <label>Name</label>
          <input name="name" className="input" value={form.name} onChange={onChange} />
        </div>
        <div>
          <label>Email</label>
          <input name="email" className="input" value={form.email} onChange={onChange} />
        </div>
        <div>
          <label>Password</label>
          <input name="password" type="password" className="input" value={form.password} onChange={onChange} />
        </div>
        <div>
          <label>City</label>
          <input name="city" className="input" value={form.city} onChange={onChange} />
        </div>
        <div className="" style={{gridColumn:'1/-1'}}>
          <label>Bio</label>
          <textarea name="bio" className="input" rows={3} value={form.bio} onChange={onChange} />
        </div>
      </div>
      <div style={{marginTop:12}}>
        <button className="btn" onClick={submit}>Create account</button>
      </div>
    </div>
  )
}
