type PlayerCardProps = {
  number: number
  name: string
  position: string
  height: number
  age: number
  status: string
}

function PlayerCard({ number, name, position, height, age, status }: PlayerCardProps) {
  const statusLabel = status === 'injured' ? 'Τραυματίας' : 'Ενεργός'

  return (
    <div>
      <h2>#{number}</h2>
      <p>{name}</p>
      <p>{position}</p>
      <p>{height} εκ. · {age} ετών</p>
      <p>{statusLabel}</p>
    </div>
  )
}

export default PlayerCard