import { useState } from 'react'
import type { Cell } from './types'
import { playerWin } from './utils/playerWin'
import Header from './components/Header'
import Board from './components/Board'
import PlayerLabel from './components/PlayerLabel'
import ResetButton from './components/ResetButton'
import WinMessage from './components/WinMessage'

const emptyBoard: Cell[] = [0, 0, 0, 0, 0, 0, 0, 0, 0]

function App() {
  const [board, setBoard] = useState<Cell[]>(emptyBoard)
  const [counter, setCounter] = useState(1)

  const winner = playerWin(board)
  const draw = winner === 0 && !board.includes(0)
  const gameOver = winner !== 0 || draw

  function boxClicked(i: number) {
    if (board[i] === 0 && winner === 0) {
      const newBoard = [...board]
      newBoard[i] = counter % 2 === 1 ? 1 : 2
      setBoard(newBoard)
      setCounter(counter + 1)
    }
  }

  function reset() {
    if (gameOver) {
      setBoard(emptyBoard)
      setCounter(1)
    }
  }

  return (
    <>
      <Header />
      <main>
        <div className="container">
          <Board board={board} onBoxClick={boxClicked} />

          <PlayerLabel player={1} active={counter % 2 === 1} />
          <ResetButton visible={gameOver} onClick={reset} />
          <PlayerLabel player={2} active={counter % 2 === 0} />

          <WinMessage text="Congrats Player 1!" visible={winner === 1} />
          <WinMessage text="Draw!" visible={draw} />
          <WinMessage text="Congrats Player 2!" visible={winner === 2} />
        </div>

        <div style={{ marginTop: '100px' }}></div>
      </main>
    </>
  )
}

export default App
