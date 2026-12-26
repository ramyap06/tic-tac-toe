import { X } from '../types'
import type { Player } from '../types'
import oPiece from '../assets/o-piece.svg'
import xPiece from '../assets/x-piece.svg'

interface PlayerLabelProps {
  player: Player
  name: string
  active: boolean
}

function PlayerLabel({ player, name, active }: PlayerLabelProps) {
  return (
    <div className={active ? 'player player-active' : 'player'}>
      <span className="player-icon">
        <img src={player === X ? xPiece : oPiece} alt={player === X ? 'X' : 'O'} />
      </span>
      {name}
    </div>
  )
}

export default PlayerLabel
