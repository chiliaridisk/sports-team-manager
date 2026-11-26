import '../css/LoginPage.css'
import React, { useState } from "react";
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

function LoginPage() {
    //ΕΔΩ Η ΛΟΓΙΚΗ
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const response = await axios.post('http://localhost:5000/api/auth/login' , {
                email ,
                password
            })
           localStorage.setItem('token' , response.data.token)
           localStorage.setItem('user', JSON.stringify(response.data.user))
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