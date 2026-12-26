import { useEffect, useState } from 'react'
import { EMPTY, O, X } from './types'
import type { Board as BoardState, GameMode, Move, Player } from './types'
import { bestMove } from './utils/bestMove'
import { isFull } from './utils/isFull'
import { win } from './utils/win'
import ModeTabs from './components/ModeTabs'
import Header from './components/Header'
import Board from './components/Board'
import PieceChooser from './components/PieceChooser'
import PlayerLabel from './components/PlayerLabel'
import ResetButton from './components/ResetButton'
import WinMessage from './components/WinMessage'

const emptyBoard: BoardState = [
  [EMPTY, EMPTY, EMPTY],
  [EMPTY, EMPTY, EMPTY],
  [EMPTY, EMPTY, EMPTY],
]

const AI_DELAY_MS = 2000

// Returns a copy of the board with the piece added
function placePiece(board: BoardState, [row, col]: Move, player: Player): BoardState {
  const newBoard = board.map((cells) => [...cells])
  newBoard[row][col] = player
  return newBoard
}

function App() {
  const [mode, setMode] = useState<GameMode>('two-player')
  const [human, setHuman] = useState<Player | null>(null) // one player mode only, null until chosen
  const [board, setBoard] = useState<BoardState>(emptyBoard)
  const [counter, setCounter] = useState(1)

  const onePlayer = mode === 'one-player'
  const turn = counter % 2 === 1 ? X : O // X always goes first
  const winner = win(board)
  const draw = winner === EMPTY && isFull(board)
  const gameOver = winner !== EMPTY || draw

  const aiTurn = onePlayer && human !== null && turn !== human && !gameOver

  // Wait before the AI moves so it looks like it's thinking.
  // The cleanup cancels the move if the game changes first, such as by switching tabs.
  useEffect(() => {
    if (!aiTurn) return

    const timer = setTimeout(() => {
      const move = bestMove(board, turn, turn === X ? O : X)
      if (move) {
        setBoard(placePiece(board, move, turn))
        setCounter((c) => c + 1)
      }
    }, AI_DELAY_MS)

    return () => clearTimeout(timer)
  }, [aiTurn, board, turn])

  function boxClicked(i: number, j: number) {
    if (board[i][j] === EMPTY && !gameOver && !aiTurn) {
      setBoard(placePiece(board, [i, j], turn))
      setCounter(counter + 1)
    }
  }

  function newGame() {
    setHuman(null)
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

  function playerName(player: Player) {
    if (onePlayer) return player === human ? 'You' : 'AI'
    return player === X ? 'Player 1' : 'Player 2'
  }

  function winText(player: Player) {
    if (onePlayer) return player === human ? 'You win!' : 'AI wins!'
    return `Congrats ${playerName(player)}!`
  }

  return (
    <>
      <ModeTabs mode={mode} onChange={changeMode} />
      <Header title={onePlayer ? 'One Player Tic Tac Toe' : 'Two Player Tic Tac Toe'} />
      <main>
        <div className="container">
          {onePlayer && human === null ? (
            <PieceChooser onChoose={setHuman} />
          ) : (
            <>
              <Board board={board} disabled={aiTurn} onBoxClick={boxClicked} />

              <div className="controls">
                <PlayerLabel player={X} name={playerName(X)} active={turn === X} />
                <PlayerLabel player={O} name={playerName(O)} active={turn === O} />
              </div>

              {aiTurn ? (
                <p className="thinking" role="status">AI is thinking...</p>
              ) : (
                <ResetButton visible={gameOver} onClick={reset} />
              )}

              <WinMessage text={winText(X)} visible={winner === X} />
              <WinMessage text="Draw!" visible={draw} />
              <WinMessage text={winText(O)} visible={winner === O} />
            </>
          )}
        </div>
      </main>
    </>
  )
}

export default App
