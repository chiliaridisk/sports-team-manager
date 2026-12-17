import {NavLink , useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext";
import '../css/NavBar.css'
import { useState } from "react";

function NavBar() {
    const {user, logout} = useAuth()
    const navigate = useNavigate()
    const [open , setOpen] = useState(false)

    if (!user) {
        return null
    }

    const closeMenu = () => setOpen(false)

    const handleLogout = () => {
        logout()
        setOpen(false)
        navigate('/login')
}



return (

  <nav className= "navbar">
    <div className="navbar-top">
      <span className = "navbar-brand">Sports Team Manager</span>
      <button className="navbar-toggle" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
      </div>


      <div className={open ? 'navbar-menu navbar-menu-open' : 'navbar-menu'}>
        <div className="navbar-links">
          <NavLink to="/players" className="nav-link" onClick={closeMenu}>Παίκτες</NavLink>
          <NavLink to="/trainings" className="nav-link" onClick={closeMenu}>Προπονήσεις</NavLink>
          <NavLink to="/tasks" className="nav-link" onClick={closeMenu}>Tasks</NavLink>
          <NavLink to="/matches" className="nav-link" onClick={closeMenu}>Αγώνες</NavLink>
          <NavLink to="/stats" className="nav-link" onClick={closeMenu}>Στατιστικά</NavLink>
        </div>

        <div className="navbar-user">
          <span className="user-info">
            {user.name} · {user.role === 'admin' ? 'Προπονητής' : 'Παίκτης'}
          </span>
          <button className="logout-btn" onClick={handleLogout}>Αποσύνδεση</button>
        </div>
      </div>
    </nav>
  )
}

 




export default NavBar