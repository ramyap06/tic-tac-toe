import { EMPTY, X } from '../types'
import type { Cell } from '../types'
import oPiece from '../assets/o-piece.svg'
import xPiece from '../assets/x-piece.svg'

interface BoxProps {
  value: Cell
  onClick: () => void
}

function Box({ value, onClick }: BoxProps) {
  return (
    <div className={value === EMPTY ? 'box box-empty' : 'box'} onClick={onClick}>
      {value !== EMPTY && (
        <img className="piece" src={value === X ? xPiece : oPiece} alt={value === X ? 'X' : 'O'} />
      )}
    </div>
  )
}

export default Box
