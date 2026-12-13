import '../css/StatsPage.css'

type StatBoxProps = {
    label: string
    value: number
}

function StatBox({label,value} : StatBoxProps) {
    return (
        <div className="stat-box">
            <div className ="stat-value">{value}</div>
            <div className='stat-label'>{label}</div>
        </div>

    )
}

export default StatBox