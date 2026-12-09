import {useEffect, useState} from "react"
import api from "../services/api"
import PlayerCard from "../components/PlayerCard";
import {useAuth} from "../context/AuthContext";
import type { SyntheticEvent } from 'react'
import ConfirmModal from "../components/ConfirmModal";

//Περιγράφει πως ειναι ενας παίκτης όπως τον στέλνει το backend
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
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [position, setPosition] = useState('PG')
  const [age, setAge] = useState('')
  const [jerseyNumber, setJerseyNumber] = useState('')
  const [height, setHeight] = useState('')
  const [photoUrl, setPhotoUrl] = useState('')
  const [formError, setFormError] = useState('')
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [editId, setEditId] = useState<string | null>(null)

  const {user} = useAuth()

  const handleToggleStatus = async (player : Player) => {
    const newStatus = player.status === 'injured' ? 'active' : 'injured'
    try {
      const response = await api.put(`/players/${player._id}`, { status: newStatus })
      setPlayers(players.map((p) => (p._id === player._id ? response.data : p)))
    } catch (error) {
      console.error('Σφάλμα κατά την ενημέρωση του παίκτη:', error)
    }
  }

  const handleDelete = async () => {
    try {
      await api.delete(`/players/${deleteId}`)
      setDeleteId(null)
      loadPlayers()
    } catch (error) {
      console.error('Σφάλμα κατά τη διαγραφή του παίκτη:', error)
      setDeleteId(null)
    }
  }

  const resetForm = () => {
    setName('')
    setEmail('')
    setPassword('')
    setPosition('PG')
    setAge('')
    setJerseyNumber('')
    setHeight('')
    setPhotoUrl('')
    setFormError('')
    setEditId(null)
    setShowForm(false)
  }

  const handleEdit = (player: Player) => {
    setEditId(player._id)
    setPosition(player.position)
    setAge(String(player.age))
    setJerseyNumber(String(player.jerseyNumber))
    setHeight(String(player.height))
    setPhotoUrl(player.photoUrl || '')
    setFormError('')
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCreate = async (e: SyntheticEvent) => {
    e.preventDefault()
    setFormError('')
    try {
      if (editId) {
        await api.put(`/players/${editId}`, {
          position,
          age: Number(age),
          jerseyNumber: Number(jerseyNumber),
          height: Number(height),
          photoUrl
        })
      } else {
        const registered = await api.post('/auth/register', { name, email, password })

        await api.post('/players', {
          user: registered.data.user.id,
          position,
          age: Number(age),
          jerseyNumber: Number(jerseyNumber),
          height: Number(height),
          photoUrl
        })
      }

      resetForm()
      loadPlayers()
    } catch (error: any) {
      setFormError(error.response?.data?.message || 'Κάτι πήγε στραβά')
    }
  }

  const loadPlayers = async () => {
    try {
      const response = await api.get('/players')
      setPlayers(response.data)
    } catch (error) {
      console.error('Σφάλμα κατά τη φόρτωση των παικτών:', error)
    }
  }

  useEffect(() => {
    loadPlayers()
  }, [])

  return (
    <div className="players-page">
      <h1>ΠΑΙΚΤΕΣ</h1>

      {user?.role === 'admin' && (
        <button className="new-btn" onClick={() => (showForm ? resetForm() : setShowForm(true))}>
          {showForm ? 'Ακύρωση' : '+ Νέος παίκτης'}
        </button>
      )}

      {showForm && (
        <form className="training-form" onSubmit={handleCreate}>
          {!editId && (
            <>
              <input placeholder="Ονοματεπώνυμο" value={name} onChange={(e) => setName(e.target.value)} required />
              <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <input type="password" placeholder="Κωδικός" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </>
          )}

          <select value={position} onChange={(e) => setPosition(e.target.value)}>
            <option value="PG">PG</option>
            <option value="SG">SG</option>
            <option value="SF">SF</option>
            <option value="PF">PF</option>
            <option value="C">C</option>
          </select>

          <div className="form-row">
            <input type="number" placeholder="Ηλικία" value={age} onChange={(e) => setAge(e.target.value)} required />
            <input type="number" placeholder="Νούμερο" value={jerseyNumber} onChange={(e) => setJerseyNumber(e.target.value)} required />
            <input type="number" placeholder="Ύψος (εκ.)" value={height} onChange={(e) => setHeight(e.target.value)} required />
          </div>

          <input placeholder="Φωτογραφία, π.χ. /players/nikos.jpg (προαιρετικό)" value={photoUrl} onChange={(e) => setPhotoUrl(e.target.value)} />

          {formError && <p className="form-error">{formError}</p>}

          <button type="submit" className="new-btn">
            {editId ? 'Αποθήκευση αλλαγών' : 'Αποθήκευση'}
          </button>
        </form>
      )}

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
            onEdit={user?.role === 'admin' ? () => handleEdit(p) : undefined}
            onDelete={user?.role === 'admin' ? () => setDeleteId(p._id) : undefined}
          />
        ))}
      </div>

      {deleteId && (
        <ConfirmModal
          title="Διαγραφή Παίκτη"
          message="Είσαι σίγουρος ότι θέλεις να διαγράψεις αυτόν τον παίκτη;"
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  )
}

export default PlayersPage