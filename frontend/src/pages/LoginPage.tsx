import '../css/LoginPage.css'
import React, { useState } from "react";
import api from '../services/api'
import {useNavigate} from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function LoginPage() {
    //ΕΔΩ Η ΛΟΓΙΚΗ
    const navigate = useNavigate()
    const {login} = useAuth()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const response = await api.post('/auth/login' , {
                email ,
                password
            })
           login(response.data.token, response.data.user)
           navigate('/players')
        }catch (error) {
            console.log('Σφάλμα:' , error)
        }
    }
    

     return (
  <div className="login-page">
    <form className="login-card" onSubmit={handleSubmit}>
      <h1>ΣΥΝΔΕΣΗ</h1>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="password">Κωδικός</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button type="submit">Είσοδος</button>
    </form>
  </div>
)

}



export default LoginPage