import '../css/TasksPage.css'

type TaskCardProps = {
  title: string
  description?: string
  trainingTitle?: string
  dueDate?: string
  status: 'pending' | 'done'
  assignee?: string
  onEdit?: () => void
  onToggle: () => void
}

function TaskCard({ title, description, trainingTitle, dueDate, status, assignee, onEdit , onToggle }: TaskCardProps) {
  const done = status === 'done'

  const due = dueDate
    ? new Date(dueDate).toLocaleDateString('el-GR', { day: 'numeric', month: 'long' })
    : null

  const meta = [assignee , trainingTitle, due ? `προθεσμία ${due}` : null].filter(Boolean).join(' · ')

  return (
    <div className="task-card">
      <button
        className={done ? 'task-check task-check-done' : 'task-check'}
        onClick={onToggle}
      >
        {done && '✓'}
      </button>

      <div className="task-body">
        <div className={done ? 'task-title task-title-done' : 'task-title'}>{title}</div>
        {meta && <div className="task-meta">{meta}</div>}
        {description && <p className="task-desc">{description}</p>}
      </div>

      <span className={done ? 'task-badge task-badge-done' : 'task-badge'}>
        {done ? 'Έγινε' : 'Εκκρεμεί'}
      </span>

      {onEdit && (
        <button type="button" className= "task-edit" onClick={onEdit}>Επεξεργασία</button>
      )}
    </div>
  )
}

export default TaskCard