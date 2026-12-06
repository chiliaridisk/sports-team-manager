import '../css/TrainingPage.css';

type TrainingCardProps =  {
    title: string;
    date: string;
    location: string;
    description?: string;
    onDelete?: () => void
}

function TrainingCard({ title, date, location, description , onDelete }: TrainingCardProps) {
    const day = new Date(date).toLocaleDateString('el-GR', 
        {
         weekday: 'long' ,
         day: 'numeric',
         month: 'long',
        });

        const time = new Date(date).toLocaleTimeString('el-GR',

            {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false,
            }
        )

        return (
      <div className="training-card">
      <div className="training-date">{day} · {time}</div>
      <div className="training-title">{title}</div>
      <div className="training-location">📍 {location}</div>
      {description && <p className="training-desc">{description}</p>}
      {onDelete && (
        <button className="delete-btn" onClick={onDelete}>
          Διαγραφή
        </button>
      )}
    </div>
        )

            
        
}

export default TrainingCard;