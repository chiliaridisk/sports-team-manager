import {createContext , useContext , useState} from "react"
import type { ReactNode } from "react"


type User = {
    id:string
    name:string
    email:string
    role: 'admin' | 'player'
}

type AuthContextType = {
    user: User | null
    login: (token: string , user: User) => void
    logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider( {children}: {children: ReactNode}) {
    const [user , setUser] = useState<User | null>(() => {
        const saved = localStorage.getItem('user')
        return saved ? JSON.parse(saved) : null
    })

    //login saved token and user
    const login = (token:string , user:User) => {
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(user))
        setUser(user)
    }

    // Logout: σβήσε τα πάντα και άδειασε το κουτί
  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }


  //reuseable to all components(children)

  return (
    <AuthContext.Provider value= {{user, login , logout}}>
        {children}
    </AuthContext.Provider>
  )
}

export function useAuth () {
    const context = useContext(AuthContext)
    if(!context) {
        throw new Error ('useAuth must be used inside AuthProvider')
    }
    return context
}