import '../css/PlayerCard.css'

// dβαση καθοριθζει τα data και επιλγω ποια θα δειξω
type PlayerCardProps = {
  number: number
  name: string
  position: string
  height: number
  age: number
  status: string
  photo: string
  onToggleStatus?: () => void
  onDelete?: () => void
  onEdit?: () => void

 
}

function PlayerCard({ number, name, position, height, age, status , photo, onToggleStatus , onDelete , onEdit}: PlayerCardProps) {
  const statusLabel = status === 'injured' ? 'Τραυματίας' : 'Ενεργός'

  return (
   <div className="player-card">
    <div className="player-top">
  <div className="player-number">{number}</div>
  {photo && <img className="player-photo" src={photo} alt={name} />}
</div>
    <div className="player-name">{name}</div>
    <div className="player-position">{position}</div>
    <div className="player-meta">{height} εκ. {age} ετών</div>
    <span className={status === 'injured' ? 'badge badge-injured' : 'badge badge-active'}>
      {statusLabel}
    </span>

    {onToggleStatus && (
      <button className ="status-btn" onClick={onToggleStatus}>
        Αλλαγή Κατάστασης
      </button>
    )}

    {onDelete && (
      <button className="player-delete-btn" onClick={onDelete}>
        Διαγραφή
      </button>
    )}

    {onEdit && (
      <button className="status-btn" onClick={onEdit}>
        Επεξεργασία
      </button>
    )}

   </div>
  )
}

export default PlayerCard