import { useState } from 'react'
import { login } from '../api'

export default function Login(){
  const [form, setForm] = useState({ email:'', password:'' })
  const [loading, setLoading] = useState(false)
  const onChange = e=> setForm(f=>({...f, [e.target.name]: e.target.value}))

  const handleLogin = async ()=>{
    if(!form.email || !form.password){ alert('Email and password required'); return }
    try{
      setLoading(true)
      const user = await login({ email: form.email, password: form.password })
      localStorage.setItem('currentUser', JSON.stringify(user))
      window.location.href='/dashboard'
    }catch(err){
      alert(err.message || 'Login failed')
    }finally{ setLoading(false) }
  }

  return (
    <div className="card">
      <h2>Login</h2>
      <div className="grid two">
        <div>
          <label>Email</label>
          <input className="input" name="email" value={form.email} onChange={onChange} />
        </div>
        <div>
          <label>Password</label>
          <input type="password" className="input" name="password" value={form.password} onChange={onChange} />
        </div>
      </div>
      <div style={{marginTop:12}}>
        <button className="btn" onClick={handleLogin} disabled={loading}>{loading? 'Logging in...' : 'Login'}</button>
      </div>
      <p className="small" style={{marginTop:8}}>No account? <a href="/register">Register</a></p>
    </div>
  )
}
