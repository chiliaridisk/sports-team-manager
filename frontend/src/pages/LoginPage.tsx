import '../css/LoginPage.css'
import React, { useState } from "react";


function LoginPage() {
    //ΕΔΩ Η ΛΟΓΙΚΗ
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('Στέλνω' , email , password)
    }
    

     return (
  <div className="login-page">
    <form className="login-card" onSubmit={handleSubmit}>
      <h1>Σύνδεση</h1>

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