import {Routes ,Route, Navigate} from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import PlayersPage from './pages/PlayersPage'

function App() {
  return (
    <Routes>
        <Route path='/' element={<Navigate to="/login" replace />} />
        <Route path='/players' element={<PlayersPage/>} />
        <Route path='/login' element={<LoginPage />} />

    </Routes>
  )
}

export default App;