import { X } from '../types'
import type { Player } from '../types'

interface PlayerLabelProps {
  player: Player
  name: string
  active: boolean
}

function PlayerLabel({ player, name, active }: PlayerLabelProps) {
  const style = active
    ? { background: player === X ? 'red' : 'blue', color: 'white' }
    : undefined

  return (
    <div className={`player-${player} player`} style={style}>
      <h2>{name}</h2>
    </div>
  )
}

export default PlayerLabel
