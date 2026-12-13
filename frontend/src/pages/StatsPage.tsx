import { useEffect, useState } from "react";
import type { SyntheticEvent } from "react";
import api from '../services/api'
import { useAuth } from "../context/AuthContext";
import StatBox from "../components/StatBox";
import StatRow from "../components/StatRow";
import ConfirmModal from "../components/ConfirmModal";
import '../css/StatsPage.css'

type PlayerOption = {
    _id: string
    jerseyNumber: number
    user: {_id: string, name: string}
}

type MatchOption = {
    _id:string
    opponent: string
    date: string
}

type Averages = {
    games: number
    minutes: number
    points: number
    rebounds: number
    assists: number
}

type Stat = {
    _id: string
    minutes : number
    points: number
    rebounds : number
    assists : number
    match : { opponent: string; date: string} | null
}

function StatsPage() {
    const {user} = useAuth()

    const [players , setPlayers] = useState<PlayerOption[]>([])
    const [matches, setMatches] = useState<MatchOption[]>([])
    const [selectedPlayerId, setSelectedPlayerId] = useState('')
    const [averages, setAverages] = useState<Averages | null>(null)
    const [stats, setStats] = useState<Stat[]>([])

    const [showForm , setShowForm] = useState(false)
    const [matchId, setMatchId] = useState('')
    const [minutes, setMinutes] = useState('')
    const [points, setPoints] = useState('')
    const [rebounds, setRebounds] = useState('')
    const [assists, setAssists] = useState('')
    const [formError , setFormError] = useState('')
    const [deleteId , setDeleteId] = useState<string | null>(null)

    const isAdmin = user?.role === 'admin'

    const loadStats = async (playerId : string) => {
        try {
            const [averagesResponse, statsResponse] = await Promise.all ([
                api.get(`/stats/player/${playerId}/averages`),
                api.get(`/stats/player/${playerId}`),
            ])
            setAverages(averagesResponse.data)
            setStats(statsResponse.data)
        } catch (error) {
            console.error ('Σφάλμα κατά τη φόρτωση των στατιστικών' , error)
        }
    }
    

    // φέρνει τους παίκτες και αγώνες για τον admin
    useEffect (() => {
        const loadInitial = async () => {
            try {
                const response = await api.get('/players')
                const all: PlayerOption[] = response.data
                const visible = isAdmin ? all : all.filter((p) => p.user._id === user?.id)
                setPlayers(visible)
                if (visible.length > 0) setSelectedPlayerId(visible[0]._id)

                if (isAdmin) {
                    const matchesResponse = await api.get ('/matches')
                    setMatches(matchesResponse.data)
                } 
               } catch (error) {
                console.error('Σφάλμα κατά τη φόρτωση:' , error)
               }
        }
                loadInitial()
    
    } , [])


            // 2) Kάθε φορά που αλλα΄ζει ο επιλεγμ΄λενος παίκτης φέρε τα στατιστικά του
        useEffect(() => {
            if (selectedPlayerId) loadStats(selectedPlayerId)
        } , [selectedPlayerId])


        const resetForm = () => {
            setMatchId('')
            setMinutes('')
            setPoints('')
            setRebounds('')
            setAssists('')
            setFormError('')
            setShowForm(false)

        }

        const handleSubmit = async (e: SyntheticEvent) => {
            e.preventDefault()
            setFormError('')
            try {
                await api.post('/stats' , {
                    player: selectedPlayerId,
                    match: matchId,
                    minutes: Number(minutes),
                    points: Number(points),
                    rebounds: Number(rebounds),
                    assists: Number(assists),
                })
                resetForm()
                loadStats(selectedPlayerId)
            }catch (error: any) {
                setFormError (error.response?.data?.message || 'Κάτι πήγε στραβά')
            }
        }

        const handleDelete = async () => {
            try {
                await api.delete(`/stats/${deleteId}`)
                setDeleteId(null)
                loadStats(selectedPlayerId)
            } catch (error) {
                console.error ('Σφάλμα κατά την διαγραφή ', error)
                setDeleteId(null)
            }
        }

        return (
        <div className="stats-page">
                <h1>ΣΤΑΤΙΣΤΙΚΑ</h1>

         {isAdmin && (
        <select
          className="stats-select"
          value={selectedPlayerId}
          onChange={(e) => setSelectedPlayerId(e.target.value)}
        >
          {players.map((p) => (
            <option key={p._id} value={p._id}>
              #{p.jerseyNumber} {p.user.name}
            </option>
          ))}
        </select>
      )}    

      {averages && (
        <div className="stats-averages" >
            <StatBox label= "Αγώνες" value ={averages.games} />
            <StatBox label="Λεπτά" value={averages.minutes} />
            <StatBox label="Πόντοι" value={averages.points} />
            <StatBox label="Ριμπάουντ" value={averages.rebounds} />
            <StatBox label="Ασίστ" value={averages.assists} />
        </div>
      )} 


     {isAdmin && (
        <button className="new-btn" onClick={() => (showForm ? resetForm() : setShowForm(true))}>
          {showForm ? 'Ακύρωση' : '+ Νέα στατιστικά'}
        </button>
      )}



        </div>

        )



}

export default StatsPage