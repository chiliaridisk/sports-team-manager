import '../css/MatchesPage.css'

type MatchCardProps = {
    opponent: string;
    date: string;
    location: string;
    isHome: boolean;
    ourScore?: number;
    opponentScore?: number;
    onDelete?: () => void;
    onEdit?: () => void;
}

function MatchCard({ opponent, date, location, isHome, ourScore, opponentScore, onDelete , onEdit }: MatchCardProps) {

    const d = new Date(date);
    const dateLabel = d.toLocaleDateString('el-GR', { weekday: 'long', day: 'numeric', month: 'long' })
    const timeLabel = d.toLocaleTimeString('el-GR', { hour: '2-digit', minute: '2-digit', hour12: false })
    let result : 'win' | 'loss' | null = null
    if (ourScore !== undefined && opponentScore !== undefined) {
      result = ourScore > opponentScore ? 'win' : 'loss'
    }
    const played = result != null

    return (
        <div className="match-card">
            <div className="match-top">
            <span className={isHome ? 'match-badge match-badge-home' : 'match-badge match-badge-away'}>
              {isHome ? 'Εντός έδρας' : 'Εκτός έδρας'}
            </span>
              {result === 'win' && (
              <span className="match-result match-result-win">ΝΙΚΗ</span>
            )}

            {result === 'loss' && (
              <span className="match-result match-result-loss">ΗΤΤΑ</span>
            )}
        </div>

<div className="match-date">{dateLabel} · {timeLabel}</div>

      <div className="match-opponent">vs {opponent}</div>
      <div className="match-location">{location}</div>

      {played ? (
        <div className="match-score">{ourScore} - {opponentScore}</div>
      ) : (
        <div className="match-upcoming">Προσεχώς</div>
      )}

      {onDelete && (
        <button className="player-delete-btn" onClick={onDelete}>
          Διαγραφή
        </button>
      )}

      {onEdit && (
        <button className="match-edit-btn" onClick={onEdit}>
          Επεξεργασία Σκορ
        </button>
      )}
    </div>
  )
}

export default MatchCard;