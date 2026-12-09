import {NavLink , useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext";
import '../css/NavBar.css'

function NavBar() {
    const {user, logout} = useAuth()
    const navigate = useNavigate()

    if (!user) {
        return null
    }

    const handleLogout = () => {
        logout()
        navigate('/login')
}



return (
 <nav className="navbar">
      <div className="navbar-links">
        <NavLink to="/players" className="nav-link">Παίκτες</NavLink>
        <NavLink to="/trainings" className="nav-link">Προπονήσεις</NavLink>
        <NavLink to="/tasks" className="nav-link">Tasks</NavLink>
      </div>

      <div className="navbar-user">
        <span className="user-info">
          {user.name} · {user.role === 'admin' ? 'Προπονητής' : 'Παίκτης'}
        </span>
        <button className="logout-btn" onClick={handleLogout}>Αποσύνδεση</button>
      </div>
    </nav>
  )
}




export default NavBar