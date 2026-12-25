import type { Player } from '../types'

interface PlayerLabelProps {
  player: Player
  active: boolean
}

function PlayerLabel({ player, active }: PlayerLabelProps) {
  const style = active
    ? { background: player === 1 ? 'blue' : 'red', color: 'white' }
    : undefined

  return (
    <div className={`player-${player} player`} style={style}>
      <h2>Player {player}</h2>
    </div>
  )
}

export default PlayerLabel
