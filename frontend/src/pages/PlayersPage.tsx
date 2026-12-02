import {useEffect, useState} from "react"
import api from "../services/api"
import PlayerCard from "../components/PlayerCard";
import {useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext";


type Player = {
  _id: string
  age: number
  height: number
  jerseyNumber: number
  position: string
  status: string
  photoUrl: string
  onToggleStatus?: () => void
  user: { _id: string; name: string; email: string }
}

function PlayersPage() {
  const [players, setPlayers] = useState<Player[]>([])

  const {user, logout} = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleToggleStatus = async (player : Player) => {
    const newStatus = player.status === 'injured' ? 'active' : 'injured'
    try {
      const response = await api.put(`/players/${player._id}`, { status: newStatus })
      setPlayers(players.map((p) => (p._id === player._id ? response.data : p)))
    } catch (error) {
      console.error('Σφάλμα κατά την ενημέρωση του παίκτη:', error)
    }
  }

  useEffect(() => {
    const loadPlayers = async () => {
      try {
        const response = await api.get('/players')
        console.log('Παικτες απο backend:', response.data)
        setPlayers(response.data)
      } catch (error) {
        console.error('Σφάλμα κατά τη φόρτωση των παικτών:', error)
      }
    }

    loadPlayers()
  }, [])

      return (
    <div className="players-page">
      <h1>ΠΑΙΚΤΕΣ</h1>
      <div className="user-box">
        <span className="user-info">
          {user?.name} · {user?.role === 'admin' ? 'Προπονητής' : 'Παίκτης'}
        </span>
      <button className="logout-btn" onClick={handleLogout}>Αποσύνδεση</button>
      </div>
      <div className="players-grid">
        {players.map((p) => (
          <PlayerCard
            key={p._id}
            number={p.jerseyNumber}
            name={p.user.name}
            position={p.position}
            height={p.height}
            age={p.age}
            status={p.status}
            photo={p.photoUrl}
            onToggleStatus={user?.role === 'admin' ? () => handleToggleStatus(p) : undefined}
          />
        ))}
      </div>
    </div>
  )
}

export default PlayersPage