import type { SyntheticEvent } from 'react'
import { useAuth } from '../context/AuthContext'
import { useEffect, useState } from 'react'
import api from '../services/api'
import TrainingCard from '../components/TrainingCard'
import ConfirmModal from '../components/ConfirmModal'
import '../css/TasksPage.css'


type Training = {
  _id: string
  title: string
  date: string
  location: string
  description?: string
  createdBy: { _id: string; name: string }
}

const timeOptions : string[] = []
    for (let h =8; h <=22; h++) {
        const hour = String(h).padStart(2, '0')
        timeOptions.push(`${hour}:00`)
        timeOptions.push(`${hour}:30`) 
    }


function TrainingsPage()  {
    const [trainings, setTrainings] = useState<Training[]>([])
    const { user } = useAuth()
    const [showForm, setShowForm] = useState(false)
    const [title, setTitle] = useState('')
    const [date, setDate] = useState('')
    const [location, setLocation] = useState('')
    const [description, setDescription] = useState('')
    const [time, setTime] = useState('18:00')
    const [deleteId, setDeleteId] = useState<string | null>(null)

     const loadTrainings = async () => {
            try {
                const response = await api.get('/trainings')
                console.log('Trainings from backend:', response.data)
                setTrainings(response.data)
            } catch (error) {
                console.error('Error loading trainings:', error)
            }
        } 

        const handleSubmit = async (e: SyntheticEvent) => {
            e.preventDefault()
            try {
                await api.post('/trainings', {
                title,
                date: new Date(`${date}T${time}`).toISOString(),
                location,
                description,
                })
                setTitle('')
                setDate('')
                setTime('18:00')
                setLocation('')
                setDescription('')
                setShowForm(false)
                loadTrainings()
            } catch (error) {
                console.error('Σφάλμα κατά τη δημιουργία προπόνησης:', error)
            }
            }

            const handleDelete = async () => {
            if (!deleteId) return
            try {
                await api.delete(`/trainings/${deleteId}`)
                setTrainings(trainings.filter((t) => t._id !== deleteId))
            } catch (error) {
                console.error('Σφάλμα κατά τη διαγραφή:', error)
            }
            setDeleteId(null)
            }

    useEffect(() => {
       
        loadTrainings()  
} , []) 

return (
    <div className="trainings-page">
      <h1>Προπονήσεις</h1>
      {user?.role === 'admin' && (
  <button className="new-btn" onClick={() => setShowForm(!showForm)}>
    {showForm ? 'Ακύρωση' : '+ Νέα προπόνηση'}
  </button>
)}

{showForm && (
  <form className="training-form" onSubmit={handleSubmit}>
    <input
      placeholder="Τίτλος"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      required
    />
    <div className = "form-row">
        <input 
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
        />
        <select
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
        >
            {timeOptions.map((t) => (
                <option key={t} value={t}>
                    {t}
                </option>
            ))}
        </select>
    </div>
    <input
      placeholder="Τοποθεσία"
      value={location}
      onChange={(e) => setLocation(e.target.value)}
      required
    />
    <textarea
      placeholder="Περιγραφή (προαιρετικά)"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
    />
    <button type="submit" className="new-btn">Αποθήκευση</button>
  </form>
)}
      <div className="trainings-list">
        {trainings.map((t) => (
          <TrainingCard
            key={t._id}
            title={t.title}
            date={t.date}
            location={t.location}
            description={t.description}
             onDelete={user?.role === 'admin' ? () => setDeleteId(t._id) : undefined}   // 
          />
        ))}
      </div>


      {deleteId && (
        <ConfirmModal
          title="Διαγραφή Προπόνησης"
            message="Είστε σίγουροι ότι θέλετε να διαγράψετε αυτή την προπόνηση;"
            onConfirm={handleDelete}
            onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  )
}
export default TrainingsPage
  