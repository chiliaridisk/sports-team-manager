import {useState, useEffect} from 'react';
import api from '../services/api';
import TaskCard from '../components/TaskCard';
import '../css/TasksPage.css';
import type { SyntheticEvent } from 'react'
import { useAuth } from '../context/AuthContext'


type Task = {
   _id: string
  title: string
  description?: string
  status: 'pending' | 'done'
  dueDate?: string
  training: { _id: string; title: string; date: string } | null
  assignedTo: { _id: string; jerseyNumber: number; position: string; user?: { name: string } } | null
  createdBy: { _id: string; name: string }
}

function TasksPage() {
    const [tasks , setTasks] = useState<Task[]>([])

    const { user } = useAuth()
    const [showForm, setShowForm] = useState(false)
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [trainingId, setTrainingId] = useState('')
    const [playerIds, setPlayerIds] = useState<string[]>([])
    const [dueDate, setDueDate] = useState('')
    const [trainings, setTrainings] = useState<{ _id: string; title: string }[]>([])
    const [editingId , setEditingId] = useState<string | null>(null)
    const [players, setPlayers] = useState<{ _id: string; jerseyNumber: number; user: { name: string } }[]>([])

     const loadTasks = async () => {
            try {
                const response = await api.get('/tasks')
                console.log('Tasks from backend:', response.data)
                setTasks(response.data)
            } catch (error) {
                console.error('Error loading tasks:', error)
            }
        }


        const loadOptions = async () => {
            try {
                const [trainingRes , playerRes] = await Promise.all([
                    api.get('/trainings'),
                    api.get('/players')
                ])
                setTrainings(trainingRes.data)
                setPlayers(playerRes.data)      
            } catch (error) {
                console.error('Error loading options:', error)
            }
        }


    useEffect(() => {
       loadTasks()
       if(user?.role === 'admin') {
        loadOptions()
       }
    }, [])


    const handleToggle = async (task: Task) => {
    const newStatus = task.status === 'done' ? 'pending' : 'done'
     try {
    const response = await api.put(`/tasks/${task._id}`, { status: newStatus })
    setTasks(tasks.map((t) => (t._id === task._id ? response.data : t)))
  } catch (error) {
    console.error('Σφάλμα κατά την αλλαγή κατάστασης:', error)
  }
}


const togglePlayer = (id:string) => {
  setPlayerIds(playerIds.includes(id) ? playerIds.filter((p) => p !== id) : [...playerIds ,id])
}



const handleCreate = async (e: SyntheticEvent) => {
    e.preventDefault()
    try {
        if (editingId) {
          await api.put(`/tasks/${editingId}` , {
            title,
            description,
            dueDate: dueDate ? new Date(dueDate).toISOString() : undefined,

          })
        } else {
          await Promise.all(
            playerIds.map((id) =>
              api.post(`/tasks` , {
                title,
                description,
                training: trainingId,
                assignedTo: id,
                dueDate: dueDate ? new Date(dueDate).toISOString() : undefined,
              })
          )
          )
        }

        resetForm()
        loadTasks()
} catch (error) {
  console.error('Σφάλμα κατα την αποθηκευση του task' , error)
}
}

const resetForm = () => {
  setTitle('')
    setDescription('')
    setTrainingId('')
    setPlayerIds([])
    setDueDate('')
    setEditingId(null)
    setShowForm(false)
}

const handleEdit = (task: Task) => {
   setEditingId(task._id)
    setTitle(task.title)
    setDescription(task.description ?? '')
    setDueDate(task.dueDate ? task.dueDate.slice(0, 10) : '')
    setShowForm(true)
}


    return (
  <div className="tasks-page">
    <h1>Tasks</h1>

    {user?.role === 'admin' && (
      <button className="new-btn" onClick={() => (showForm ? resetForm() : setShowForm(true))}>
        {showForm ? 'Ακύρωση' : 'Νέο Task'}
      </button>
    )}

    {showForm && (
    <form className="training-form" onSubmit={handleCreate}>
    <input
      placeholder="Τίτλος"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      required
    />

          {!editingId && (
      <>
        <select value={trainingId} onChange={(e) => setTrainingId(e.target.value)} required>
          <option value="">Διάλεξε προπόνηση</option>
          {trainings.map((t) => (
            <option key={t._id} value={t._id}>{t.title}</option>
          ))}
        </select>
        <button type="button" className="status-btn" onClick={() => setPlayerIds(players.map((p) => p._id))}>
          Όλοι οι παίκτες
        </button>
        <div className="player-checks">
          {players.map((p) => (
            <label key={p._id}>
              <input
                type="checkbox"
                checked={playerIds.includes(p._id)}
                onChange={() => togglePlayer(p._id)}
              />
              #{p.jerseyNumber} {p.user.name}
            </label>
          ))}
        </div>
      </>
    )}

     <input
      type="date"
      value={dueDate}
      onChange={(e) => setDueDate(e.target.value)}
    />
    <textarea
      placeholder="Περιγραφή (προαιρετικά)"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
    />
        <button type="submit" className="new-btn" disabled={!editingId && playerIds.length === 0}>
          {editingId ? 'Αποθήκευση αλλαγών' : 'Αποθήκευση'}
          </button>
  </form>
    )}




    <div className="tasks-list">
      {tasks.map((t) => (
        <TaskCard
          key={t._id}
          title={t.title}
          description={t.description}
          trainingTitle={t.training?.title}
          dueDate={t.dueDate}
          status={t.status}
          onToggle={() => handleToggle(t)}
          onEdit={user?.role === 'admin' ? () => handleEdit(t) : undefined}
          assignee={user?.role === 'admin' && t.assignedTo ? `#${t.assignedTo.jerseyNumber} ${t.assignedTo.user?.name ?? ''}` : undefined}
        />
      ))}
    </div>
  </div>
)
}


export default TasksPage