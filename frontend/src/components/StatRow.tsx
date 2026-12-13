import '../css/StatsPage.css'

type StatRowProps = {
    opponent: string
    date: string
    minutes: number
    points: number
    rebounds: number
    assists: number
    onDelete?: () => void

}

function StatRow({ opponent, date, minutes, points, rebounds, assists, onDelete }: StatRowProps) {
    const dateLabel = new Date(date).toLocaleDateString('el-GR', { day: 'numeric', month: 'long' })

    return (
        <div className="stat-row">
      <div className="stat-row-top">
        <span className="stat-row-opponent">vs {opponent}</span>
        <span className="stat-row-date">{dateLabel}</span>
      </div>

      <div className="stat-row-numbers">
        <div className="stat-mini"><b>{minutes}</b><span>Λεπτά</span></div>
        <div className="stat-mini"><b>{points}</b><span>Πόντοι</span></div>
        <div className="stat-mini"><b>{rebounds}</b><span>Ριμπάουντ</span></div>
        <div className="stat-mini"><b>{assists}</b><span>Ασίστ</span></div>
      </div>

      {onDelete && (
        <button className="player-delete-btn" onClick={onDelete}>
          Διαγραφή
        </button>
      )}
    </div>
  )
}


export default StatRow