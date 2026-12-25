import type { Board as BoardState } from '../types'
import Box from './Box'

interface BoardProps {
  board: BoardState
  onBoxClick: (i: number, j: number) => void
}

function Board({ board, onBoxClick }: BoardProps) {
  return (
    <div className="main-box">
      {board.map((row, i) =>
        row.map((value, j) => (
          <Box key={`${i}-${j}`} value={value} onClick={() => onBoxClick(i, j)} />
        ))
      )}
    </div>
  )
}

export default Board
