import {useEffect, useState} from "react"
import api from "../services/api"
import PlayerCard from "../components/PlayerCard";


type Player = {
  _id: string
  age: number
  height: number
  jerseyNumber: number
  position: string
  status: string
  photoUrl: string
  user: { _id: string; name: string; email: string }
}

function PlayersPage() {
  const [players, setPlayers] = useState<Player[]>([])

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
      <h1>Παίκτες</h1>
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
          />
        ))}
      </div>
    </div>
  )
}

export default PlayersPage