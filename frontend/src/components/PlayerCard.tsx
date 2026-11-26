import { useState } from "react"

//Τι δεδομένα περιμένει ένα component
type PlayerCardProps = {
    number: number
    name: string
    position: string
}

function PlayerCard ({number , name, position}: PlayerCardProps) {
    const [injured , setInjured] = useState(false)
    return (
        <div>
            <h2>#{number}</h2>
            <p>{name}</p>
            <p>{position}</p>
            <p>{injured ? 'Τραυματίας' : 'Ενεργός'}</p>
            <button onClick={() => setInjured(!injured)}>Αλλαγή κατάστασης</button>

        </div>
    )

}

export default PlayerCard