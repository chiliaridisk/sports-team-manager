import PlayerCard from "../components/PlayerCard";

const players = [
  {id: 1, number: 7, name: 'Steph Cariotakis' ,position:'SG',},
  { id: 2, number: 23, name: 'Νίκος Δημητρίου', position: 'SF' },
  { id: 3, number: 11, name: 'Μάριος Αντωνίου', position: 'PG' },
  { id: 4, number: 5, name: 'Δημήτρης Κωνσταντίνου', position: 'PF' },
]

function PlayersPage() {
    return (
        <div>
            <h1>Παίκτες</h1>
             {players.map( (p) => (
        <PlayerCard key={p.id} number={p.number} name={p.name} position={p.position} />
      ))}
        </div>
    )
}

export default PlayersPage