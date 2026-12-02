import {useState, useEffect} from 'react'
import api from '../services/api'

type Training = {
  _id: string
  title: string
  date: string
  location: string
  description?: string
  createdBy: { _id: string; name: string }
}

function TrainingsPage()  {
    const [trainings, setTrainings] = useState<Training[]>([])

    useEffect(() => {
        const loadTrainings = async () => {
            try {
                const response = await api.get('/trainings')
                console.log('Trainings from backend:', response.data)
                setTrainings(response.data)
            } catch (error) {
                console.error('Error loading trainings:', error)
            }
        } 
        loadTrainings()  
} , []) 

return (
    <div>
        <h1>Προπονήσεις</h1>
        {trainings.map((t) => (
            <p key={t._id}>{t.title} · {t.location}</p>
            ))}
    </div>
)
}
export default TrainingsPage
  