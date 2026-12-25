import { useState } from 'react'
import { EMPTY, O, X } from './types'
import type { Board as BoardState, GameMode, Player } from './types'
import { firstBestMove } from './utils/firstBestMove'
import { isFull } from './utils/isFull'
import { win } from './utils/win'
import ModeTabs from './components/ModeTabs'
import Header from './components/Header'
import Board from './components/Board'
import PlayerLabel from './components/PlayerLabel'
import ResetButton from './components/ResetButton'
import WinMessage from './components/WinMessage'

const emptyBoard: BoardState = [
  [EMPTY, EMPTY, EMPTY],
  [EMPTY, EMPTY, EMPTY],
  [EMPTY, EMPTY, EMPTY],
]

// One player mode: X moves first, so the human starts
const HUMAN: Player = X
const AI: Player = O

function App() {
  const [mode, setMode] = useState<GameMode>('two-player')
  const [board, setBoard] = useState<BoardState>(emptyBoard)
  const [counter, setCounter] = useState(1)

  const onePlayer = mode === 'one-player'
  const winner = win(board)
  const draw = winner === EMPTY && isFull(board)
  const gameOver = winner !== EMPTY || draw

  function boxClicked(i: number, j: number) {
    if (board[i][j] === EMPTY && winner === EMPTY) {
      const newBoard = board.map((row) => [...row])
      newBoard[i][j] = counter % 2 === 1 ? X : O
      let nextCounter = counter + 1

      if (onePlayer && win(newBoard) === EMPTY) {
        const move = firstBestMove(newBoard, AI, HUMAN)
        if (move) {
          newBoard[move[0]][move[1]] = AI
          nextCounter++
        }
      }

      setBoard(newBoard)
      setCounter(nextCounter)
    }
  }

  function newGame() {
    setBoard(emptyBoard)
    setCounter(1)
  }

  function changeMode(newMode: GameMode) {
    if (newMode !== mode) {
      setMode(newMode)
      newGame()
    }
  }

  function reset() {
    if (gameOver) {
      newGame()
    }
  }

  return (
    <>
      <ModeTabs mode={mode} onChange={changeMode} />
      <Header title={onePlayer ? 'One Player Tic Tac Toe' : 'Two Player Tic Tac Toe'} />
      <main>
        <div className="container">
          <Board board={board} onBoxClick={boxClicked} />

          <PlayerLabel player={X} name={onePlayer ? 'You' : 'Player 1'} active={counter % 2 === 1} />
          <ResetButton visible={gameOver} onClick={reset} />
          <PlayerLabel player={O} name={onePlayer ? 'AI' : 'Player 2'} active={counter % 2 === 0} />

          <WinMessage text={onePlayer ? 'You win!' : 'Congrats Player 1!'} visible={winner === X} />
          <WinMessage text="Draw!" visible={draw} />
          <WinMessage text={onePlayer ? 'AI wins!' : 'Congrats Player 2!'} visible={winner === O} />
        </div>

        <div style={{ marginTop: '100px' }}></div>
      </main>
    </>
  )
}

export default App
