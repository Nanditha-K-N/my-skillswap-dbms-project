import { useEffect } from 'react'

export default function Logout(){
  useEffect(()=>{
    localStorage.removeItem('currentUser')
    window.location.href='/login'
  },[])
  return <div className="card"><p>Logging out...</p></div>
}
