import {Routes ,Route, Navigate} from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import PlayersPage from './pages/PlayersPage'
import ProtectedRoute from './components/ProtectedRoute'
import TrainingsPage from './pages/TrainingsPage'
import TasksPage from './pages/TasksPage'
import MatchesPage from './pages/MatchesPage'
import NavBar from './components/NavBar'
import StatsPage from './pages/StatsPage'

function App() {
  return (
<>
    <NavBar />
    <Routes>
        <Route path='/' element={<Navigate to="/login" replace />} />
        <Route path='/players' element={<ProtectedRoute><PlayersPage /></ProtectedRoute>} />
        <Route path='/trainings' element={<ProtectedRoute><TrainingsPage /></ProtectedRoute>} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/tasks' element={<ProtectedRoute><TasksPage /></ProtectedRoute>} />
        <Route path="/matches" element={<ProtectedRoute><MatchesPage /></ProtectedRoute>} />
        <Route path="/stats" element={<ProtectedRoute><StatsPage /></ProtectedRoute>} />


    </Routes>
    </>
  )
}

export default App;