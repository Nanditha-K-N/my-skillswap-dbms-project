import { Link } from 'react-router-dom'

export default function Navbar(){
  const user = (()=>{ try{ return JSON.parse(localStorage.getItem('currentUser')) }catch{ return null } })()
  return (
    <nav>
      <div className="nav-inner">
        <strong>SkillSwap</strong>
        <div>
          {!user && <Link to="/login">Login</Link>}
          {!user && <Link to="/register">Register</Link>}
          {user && <Link to="/dashboard">Dashboard</Link>}
          {user && <Link to="/logout">Logout</Link>}
        </div>
      </div>
    </nav>
  )
}
