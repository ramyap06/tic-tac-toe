import type { Cell } from '../types'
import Box from './Box'

interface BoardProps {
  board: Cell[]
  onBoxClick: (i: number) => void
}

function Board({ board, onBoxClick }: BoardProps) {
  return (
    <div className="main-box">
      {board.map((value, i) => (
        <Box key={i} value={value} onClick={() => onBoxClick(i)} />
      ))}
    </div>
  )
}

export default Board
