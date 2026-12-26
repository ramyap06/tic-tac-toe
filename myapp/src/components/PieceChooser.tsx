import { O, X } from '../types'
import type { Player } from '../types'
import oPiece from '../assets/o-piece.svg'
import xPiece from '../assets/x-piece.svg'

interface PieceChooserProps {
  onChoose: (player: Player) => void
}

function PieceChooser({ onChoose }: PieceChooserProps) {
  return (
    <div className="chooser">
      <h2>Choose your piece</h2>
      <div className="chooser-options">
        <button type="button" className="choice" onClick={() => onChoose(X)}>
          <img src={xPiece} alt="X" />
          Goes first
        </button>
        <button type="button" className="choice" onClick={() => onChoose(O)}>
          <img src={oPiece} alt="O" />
          Goes second
        </button>
      </div>
    </div>
  )
}

export default PieceChooser
