import { useEffect, useState } from 'react'
import type { SyntheticEvent } from 'react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'
import MatchCard from '../components/MatchCard'
import ConfirmModal from '../components/ConfirmModal'
import '../css/MatchesPage.css'

type Match = {
  _id: string
  opponent: string
  date: string
  location: string
  isHome: boolean
  result?: { ourScore?: number; opponentScore?: number }
}

const timeOptions: string[] = []
for (let h = 8; h <= 22; h++) {
  for (const m of ['00', '30']) {
    timeOptions.push(`${String(h).padStart(2, '0')}:${m}`)
  }
}

function MatchesPage() {
  const [matches, setMatches] = useState<Match[]>([])
  const [showForm, setShowForm] = useState(false)
  const [opponent, setOpponent] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('18:00')
  const [location, setLocation] = useState('')
  const [isHome, setIsHome] = useState(true)
  const [ourScore, setOurScore] = useState('')
  const [opponentScore, setOpponentScore] = useState('')
  const [formError, setFormError] = useState('')
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [editId, setEditId] = useState<string | null>(null)

  const { user } = useAuth()

  const loadMatches = async () => {
    try {
      const response = await api.get('/matches')
      setMatches(response.data)
    } catch (error) {
      console.error('Σφάλμα κατά τη φόρτωση των αγώνων:', error)
    }
  }

  useEffect(() => {
    loadMatches()
  }, [])

  const resetForm = () => {
    setOpponent('')
    setDate('')
    setTime('18:00')
    setLocation('')
    setIsHome(true)
    setOurScore('')
    setOpponentScore('')
    setFormError('')
    setEditId(null)
    setShowForm(false)
  }

  const handleEdit = (match: Match) => {
    const d = new Date(match.date)
    setEditId(match._id)
    setOpponent(match.opponent)
    setDate(d.toLocaleDateString('sv-SE'))
    setTime(d.toLocaleTimeString('el-GR', { hour: '2-digit', minute: '2-digit', hour12: false }))
    setLocation(match.location)
    setIsHome(match.isHome)
    setOurScore(match.result?.ourScore !== undefined ? String(match.result.ourScore) : '')
    setOpponentScore(match.result?.opponentScore !== undefined ? String(match.result.opponentScore) : '')
    setFormError('')
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault()
    setFormError('')
    try {
      const body: Record<string, unknown> = {
        opponent,
        date: new Date(`${date}T${time}`).toISOString(),
        location,
        isHome,
      }

      if (editId) {
        if (ourScore !== '' && opponentScore !== '') {
          body.result = { ourScore: Number(ourScore), opponentScore: Number(opponentScore) }
        }
        await api.put(`/matches/${editId}`, body)
      } else {
        await api.post('/matches', body)
      }

      resetForm()
      loadMatches()
    } catch (error: any) {
      setFormError(error.response?.data?.message || 'Κάτι πήγε στραβά')
    }
  }

  const handleDelete = async () => {
    try {
      await api.delete(`/matches/${deleteId}`)
      setDeleteId(null)
      loadMatches()
    } catch (error) {
      console.error('Σφάλμα κατά τη διαγραφή του αγώνα:', error)
      setDeleteId(null)
    }
  }

  return (
    <div className="matches-page">
      <h1>ΑΓΩΝΕΣ</h1>

      {user?.role === 'admin' && (
        <button className="new-btn" onClick={() => (showForm ? resetForm() : setShowForm(true))}>
          {showForm ? 'Ακύρωση' : '+ Νέος αγώνας'}
        </button>
      )}

      {showForm && (
        <form className="training-form" onSubmit={handleSubmit}>
          <input placeholder="Αντίπαλος" value={opponent} onChange={(e) => setOpponent(e.target.value)} required />

          <div className="form-row">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
            <select value={time} onChange={(e) => setTime(e.target.value)}>
              {timeOptions.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <input placeholder="Γήπεδο" value={location} onChange={(e) => setLocation(e.target.value)} required />

          <select value={isHome ? 'home' : 'away'} onChange={(e) => setIsHome(e.target.value === 'home')}>
            <option value="home">Εντός έδρας</option>
            <option value="away">Εκτός έδρας</option>
          </select>

          {editId && (
            <div className="form-row">
              <input type="number" min="0" placeholder="Δικό μας σκορ" value={ourScore} onChange={(e) => setOurScore(e.target.value)} />
              <input type="number" min="0" placeholder="Σκορ αντιπάλου" value={opponentScore} onChange={(e) => setOpponentScore(e.target.value)} />
            </div>
          )}

          {formError && <p className="form-error">{formError}</p>}

          <button type="submit" className="new-btn">
            {editId ? 'Αποθήκευση αλλαγών' : 'Αποθήκευση'}
          </button>
        </form>
      )}

      <div className="matches-list">
        {matches.map((m) => (
          <MatchCard
            key={m._id}
            opponent={m.opponent}
            date={m.date}
            location={m.location}
            isHome={m.isHome}
            ourScore={m.result?.ourScore}
            opponentScore={m.result?.opponentScore}
            onEdit={user?.role === 'admin' ? () => handleEdit(m) : undefined}
            onDelete={user?.role === 'admin' ? () => setDeleteId(m._id) : undefined}
          />
        ))}
      </div>

      {deleteId && (
        <ConfirmModal
          title="Διαγραφή Αγώνα"
          message="Είσαι σίγουρος ότι θέλεις να διαγράψεις αυτόν τον αγώνα;"
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  )
}

export default MatchesPage